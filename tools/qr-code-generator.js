(function(A){var $=A.$,lib=A.lib,add=A.add;
var BN=A.lg&&A.lg()==='bn';
function T(e,b){return BN?b:e}
var COL=['#000000','#a31d1d','#9a3d00','#166534','#0f5f78','#1e40af','#5b21b6','#9d174d'];
var CN=['Black','Red','Orange','Green','Teal','Blue','Purple','Magenta'];
var CNB=['কালো','লাল','কমলা','সবুজ','নীল-সবুজ','নীল','বেগুনি','গোলাপি'];
var PAT=[['square','Square','চৌকা'],['rounded','Rounded','গোল কোণা'],['dots','Dots','বিন্দু']];
var COR=[['square','Square','চৌকা'],['rounded','Rounded','গোল কোণা']];
var FRM=[['none','No frame','ফ্রেম ছাড়া'],['border','Border','বর্ডার'],['scan','Scan me','স্ক্যান মি']];
function opts(name,list,sel){return list.map(function(x){return '<button type="button" class="qo" data-g="'+name+'" data-v="'+x[0]+'" aria-label="'+(BN?x[2]:x[1])+'" aria-pressed="'+(x[0]===sel)+'"><canvas width="144" height="144" data-th="'+name+':'+x[0]+'"></canvas></button>'}).join('')}
var CSS='<style>.qx{display:grid;gap:14px}.qx *{box-sizing:border-box}.qx .qc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px}.qx h2{font-size:17px;margin:0 0 10px}.qx h3{font-size:14px;font-weight:600;margin:12px 0 8px;color:var(--muted)}.qx .qn{margin:0;color:var(--muted);font-size:14px}.qx .qg{display:flex;flex-wrap:wrap;gap:10px}.qx .qo{width:72px;height:72px;padding:3px;margin:0;border:2px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;display:grid;place-items:center}.qx .qo canvas{width:100%;height:100%;display:block}.qx .qo[aria-pressed=true]{border-color:var(--brand);box-shadow:0 0 0 2px var(--brand)}.qx .qk{width:36px;height:36px;padding:0;margin:0;border:2px solid var(--card);border-radius:50%;cursor:pointer}.qx .qk[aria-pressed=true]{box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--text)}.qx .qcs{display:flex;flex-wrap:wrap;gap:12px}.qx input{margin:6px 0 0}.qx .qr{text-align:center}.qx .qr canvas{max-width:100%;width:300px;height:auto;border:1px solid var(--line);border-radius:10px;background:#fff}.qx .qe{color:var(--muted);padding:18px 0;margin:0}.qx .qd{display:block;width:100%;margin:14px 0 8px;padding:14px;border:0;border-radius:10px;background:var(--brand);color:#fff;font-size:16px;font-weight:600;cursor:pointer}.qx .qd:disabled{opacity:.4;cursor:not-allowed}html[data-theme=dark] .qx .qd{color:#0b1120}</style>';
add('qr-code-generator',{cat:'image',ic:'🔳',t:'QR Code Generator',d:'Create a free QR code for any link or text. Choose the pattern, colour and frame, then download it as a PNG.',
h:CSS+'<div class="qx"><p class="qn">'+T('No sign-up. The code is made on your device. Your link is not sent to a server or saved.','সাইন-আপ লাগে না। কোডটা আপনার ডিভাইসেই তৈরি হয়। আপনার লিংক সার্ভারে যায় না বা সেভ হয় না।')+'</p>'+
'<div class="qc"><h2>1. '+T('Enter your link','লিংক লিখুন')+'</h2><label for="qt">'+T('Link or text','লিংক বা লেখা')+'</label><input id="qt" type="text" autocomplete="off" placeholder="https://example.com/page"></div>'+
'<div class="qc"><h2>2. '+T('Style','স্টাইল')+'</h2><h3>'+T('Pattern','নকশা')+'</h3><div class="qg">'+opts('pat',PAT,'square')+'</div><h3>'+T('Corners','কোণা')+'</h3><div class="qg">'+opts('cor',COR,'square')+'</div></div>'+
'<div class="qc"><h2>3. '+T('Colour','রং')+'</h2><div class="qcs">'+COL.map(function(c,i){return '<button type="button" class="qk" data-c="'+c+'" style="background:'+c+'" aria-label="'+(BN?CNB[i]:CN[i])+'" aria-pressed="'+(i===0)+'"></button>'}).join('')+'</div></div>'+
'<div class="qc"><h2>4. '+T('Frame','ফ্রেম')+'</h2><div class="qg">'+opts('frm',FRM,'border')+'</div></div>'+
'<div class="qc qr"><h2>'+T('Your QR code','আপনার QR কোড')+'</h2><p class="qe" id="qe">'+T('Your QR code appears here after you enter a link or text.','লিংক বা লেখা দিলে আপনার QR কোড এখানে দেখা যাবে।')+'</p><canvas id="qv" hidden></canvas><button type="button" class="qd" id="qd" disabled>'+T('Download QR code (PNG)','QR কোড ডাউনলোড (PNG)')+'</button><p class="qn">'+T('Scan it with a phone camera before you print or share it.','ছাপানো বা শেয়ার করার আগে ফোনের ক্যামেরা দিয়ে স্ক্যান করে দেখুন।')+'</p></div></div>',
f:function(){
var st={pat:'square',cor:'square',frm:'border',col:COL[0]},timer=0,ready=false;
function rr(x,a,b,w,h,r){r=Math.min(r,w/2,h/2);x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function modules(text,lvl){
  var d=document.createElement('div'),q=new QRCode(d,{text:text,width:10,height:10,correctLevel:QRCode.CorrectLevel[lvl]}),m=q._oQRCode;
  return {n:m.getModuleCount(),on:function(r,c){return m.isDark(r,c)}};
}
function finder(x,px,py,cell,style,col){
  x.fillStyle=col;
  if(style==='rounded'){rr(x,px,py,7*cell,7*cell,1.1*cell);x.fill();x.fillStyle='#fff';rr(x,px+cell,py+cell,5*cell,5*cell,.55*cell);x.fill();x.fillStyle=col;rr(x,px+2*cell,py+2*cell,3*cell,3*cell,.6*cell);x.fill()}
  else{x.fillRect(px,py,7*cell,7*cell);x.fillStyle='#fff';x.fillRect(px+cell,py+cell,5*cell,5*cell);x.fillStyle=col;x.fillRect(px+2*cell,py+2*cell,3*cell,3*cell)}
}
/* draws the QR itself (with a 4 module quiet zone) at x0,y0 and returns its size */
function drawQR(x,m,x0,y0,cell,o){
  var n=m.n,S=(n+8)*cell;
  x.fillStyle='#fff';x.fillRect(x0,y0,S,S);
  x.fillStyle=o.col;
  function inFinder(r,c){return (r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7)}
  for(var r=0;r<n;r++)for(var c=0;c<n;c++){
    if(!m.on(r,c)||inFinder(r,c))continue;
    var px=x0+(c+4)*cell,py=y0+(r+4)*cell;
    if(o.pat==='dots'){x.beginPath();x.arc(px+cell/2,py+cell/2,cell*.43,0,6.2832);x.fill()}
    else if(o.pat==='rounded'){rr(x,px+cell*.04,py+cell*.04,cell*.92,cell*.92,cell*.32);x.fill()}
    else{x.fillRect(px,py,cell+.6,cell+.6)}
  }
  finder(x,x0+4*cell,y0+4*cell,cell,o.cor,o.col);
  finder(x,x0+(n-3)*cell,y0+4*cell,cell,o.cor,o.col);
  finder(x,x0+4*cell,y0+(n-3)*cell,cell,o.cor,o.col);
  return S;
}
function render(cv,m,o,maxPx){
  var n=m.n,cell=Math.max(4,Math.floor(maxPx/(n+8))),S=(n+8)*cell,b=0,lab=0;
  if(o.frm==='border'){b=cell*2}
  if(o.frm==='scan'){b=cell*2.5;lab=cell*6}
  var W=Math.round(S+2*b),H=Math.round(S+2*b+lab);
  cv.width=W;cv.height=H;var x=cv.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,W,H);
  if(o.frm==='border'){x.strokeStyle=o.col;x.lineWidth=cell*1.1;rr(x,cell*.55,cell*.55,W-cell*1.1,H-cell*1.1,cell*2.5);x.stroke()}
  if(o.frm==='scan'){x.fillStyle=o.col;rr(x,0,0,W,H,cell*2.5);x.fill();x.fillStyle='#fff';rr(x,b*.7,b*.7,W-b*1.4,S+b*.6+b*.7,cell*1.5);x.fill()}
  drawQR(x,m,b,b,cell,o);
  if(o.frm==='scan'){x.fillStyle='#fff';x.font='700 '+Math.round(cell*3.2)+'px system-ui,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('SCAN ME',W/2,S+2*b+lab*.38-b*.2)}
}
function lvl(o){return o.pat==='square'?'M':'Q'}
function main(){
  var t=$('qt').value.trim(),cv=$('qv'),e=$('qe'),d=$('qd');
  if(!t){cv.hidden=true;e.hidden=false;e.textContent=T('Your QR code appears here after you enter a link or text.','লিংক বা লেখা দিলে আপনার QR কোড এখানে দেখা যাবে।');d.disabled=true;return}
  try{var m=modules(t,lvl(st));render(cv,m,st,720);cv.hidden=false;e.hidden=true;d.disabled=false}
  catch(er){cv.hidden=true;e.hidden=false;e.textContent=T('This text is too long for a QR code. Please shorten it.','লেখাটি QR কোডের জন্য অনেক বড়। ছোট করে লিখুন।');d.disabled=true}
}
function thumbs(){
  document.querySelectorAll('.qx canvas[data-th]').forEach(function(c){
    var p=c.getAttribute('data-th').split(':'),o={pat:st.pat,cor:st.cor,frm:'none',col:st.col};
    var x=c.getContext('2d');
    if(p[0]==='cor'){c.width=c.height=144;x.fillStyle='#fff';x.fillRect(0,0,144,144);finder(x,12,12,15.4,p[1],st.col);return}
    if(p[0]==='pat')o.pat=p[1];
    if(p[0]==='frm')o.frm=p[1];
    try{render(c,modules('AioFly',lvl(o)),o,130)}catch(er){}
  });
}
function start(){ready=true;thumbs();main()}
function later(){clearTimeout(timer);timer=setTimeout(main,150)}
document.querySelector('.qx').onclick=function(ev){
  var b=ev.target.closest?ev.target.closest('button'):null;if(!b||b.id==='qd')return;
  if(b.getAttribute('data-g')){
    var g=b.getAttribute('data-g');st[g]=b.getAttribute('data-v');
    document.querySelectorAll('.qo[data-g="'+g+'"]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});
  }else if(b.getAttribute('data-c')){
    st.col=b.getAttribute('data-c');
    document.querySelectorAll('.qk').forEach(function(z){z.setAttribute('aria-pressed',z===b)});
  }else return;
  if(ready){thumbs();main()}
};
$('qt').oninput=function(){if(ready)later()};
$('qd').onclick=function(){
  var cv=$('qv');if($('qd').disabled)return;
  cv.toBlob(function(bl){if(!bl)return;var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='qr-code.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)},'image/png');
};
lib('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',function(){return typeof QRCode!=='undefined'},function(ok){
  if(!ok){$('qe').textContent=T('The QR engine could not load. Please check your internet and refresh.','QR ইঞ্জিন লোড হয়নি। ইন্টারনেট দেখে পেজ রিফ্রেশ করুন।');return}
  start();
});
},
how:['Type or paste a link or any text.','Pick a pattern, corner shape, colour and frame.','Press <b>Download QR code (PNG)</b>. Scan it with your phone before you print or share it.'],
faq:[['Does the QR code expire?','No. The code simply contains your text, so it works forever.'],['Can I put a WhatsApp link in it?','Yes. Paste any link, such as https://wa.me/your-number, and people can scan it to chat with you.'],['Which colours scan best?','Dark colours on the white background scan best. Avoid light colours.']]});
})(AIO);
