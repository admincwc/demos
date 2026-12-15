<?php
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function finish(int $code): void {
 http_response_code($code);
 echo json_encode(['ok'=>$code===200]);
 exit;
}
if ($_SERVER['REQUEST_METHOD']!=='POST') finish(405);
if ((int)($_SERVER['CONTENT_LENGTH']??0)>32768) finish(413);
foreach ($_POST as $v) if (!is_string($v)) finish(400);
$elapsed=time()-(int)($_POST['started']??0);
if (($_POST['website']??'')!=='' || $elapsed<2 || $elapsed>86400) finish(400);
$lines=[];
foreach (['name','email','phone','location','message'] as $key) {
 $v=trim($_POST[$key]??'');
 if (strlen($v)>($key==='message'?16000:720) || ($key!=='message' && preg_match('/[\x00-\x1f\x7f]/',$v))) finish(422);
 if ($v==='' && in_array($key,['name','email','message'],true)) finish(422);
 if ($v!=='') $lines[]=ucfirst($key).": ".$v;
}
$email=trim($_POST['email']);
if (!filter_var($email,FILTER_VALIDATE_EMAIL)) finish(422);
$sources=['index'=>'Home','contact'=>'Contact','service-areas'=>'Service Areas','restoration'=>'Fire Restoration','new-homes'=>'Custom Homes','renovations'=>'Renovations'];
$source=$sources[$_POST['source']??'']??'';
if (!$source) finish(422);
$kind='Consultation request ('.$source.')';
$lines[]='Submitted from: '.$source;
$env=@parse_ini_file(dirname(realpath($_SERVER['DOCUMENT_ROOT']) ?: __DIR__).'/emailit.env',false,INI_SCANNER_RAW)?:[];
function setting(array $keys): string {
 global $env;
 foreach ($keys as $key) {
  $value=getenv($key)?:($env[$key]??'');
  if ($value!=='') return trim($value);
 }
 return '';
}
$token=setting(['EMAILIT_API_KEY','EMAILIT_API_TOKEN']);
$from=setting(['EMAILIT_FROM_EMAIL','EMAILIT_FROM','EMAILIT_FROM_ADDRESS']);
$bcc=setting(['EMAILIT_BCC_EMAIL','EMAILIT_BCC','EMAILIT_BCC_ADDRESS']);
$url=setting(['EMAILIT_API_URL'])?:'https://api.emailit.com/v2/emails';
if (!$token || !$from || !filter_var($bcc,FILTER_VALIDATE_EMAIL) || !preg_match('~^https://api\.emailit\.com/v[12]/emails/?$~D',$url) || !function_exists('curl_init')) finish(503);
$path=sys_get_temp_dir().'/gateway-homes-'.hash_hmac('sha256',$_SERVER['REMOTE_ADDR'],$token);
$file=@fopen($path,'c+');
if (!$file || !flock($file,LOCK_EX)) finish(503);
$hits=array_filter(explode(',',stream_get_contents($file)),static function($t){return (int)$t>time()-900;});
if (count($hits)>=5) finish(429);
$hits[]=time();
rewind($file);
ftruncate($file,0);
fwrite($file,implode(',',$hits));
fclose($file);
$payload=json_encode(['from'=>$from,'to'=>['Frank.gatewayhomes@gmail.com'],'bcc'=>[$bcc],'reply_to'=>$email,
 'subject'=>'Gateway Homes - '.$kind.' - '.trim($_POST['name']),'text'=>implode("\n\n",$lines)]);
if (!$payload) finish(422);
$ch=curl_init($url);
curl_setopt_array($ch,[CURLOPT_POST=>true,CURLOPT_POSTFIELDS=>$payload,CURLOPT_RETURNTRANSFER=>true,
 CURLOPT_CONNECTTIMEOUT=>5,CURLOPT_TIMEOUT=>15,CURLOPT_HTTPHEADER=>['Content-Type: application/json','Authorization: Bearer '.$token]]);
$result=curl_exec($ch);
$code=curl_getinfo($ch,CURLINFO_HTTP_CODE);
finish($result!==false && $code>=200 && $code<300 ? 200:502);
