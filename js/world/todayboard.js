/* 출처: SSG 팬 레디코더의 문학야구장 (가져다 써도 되지만 돈 받고 쓰면 안 돼요. 'SSG 팬 레디코더의 문학야구장 참조'를 남겨 주세요) */
/* ================= 빅보드 오늘의 화면 (2026-11-18~, 끝나는 날 없음) =================
   TD.PICK으로 띄울 화면을 골라요: 'gg' = 골든글러브 2관왕(2026-12-08~, 그림은 world/ggboard.js), 'koo' = 쓱자욱 웰컴보드(No.5, 2026-12-03~), '54' = '외야의 중심'(No.54). koo·54는 디자인이 같고 문구·등번호만 달라요.
   TD.ON이 true인 동안 계속(사용자가 바꾸라고 할 때까지). 날짜 제한은 11-25에 없앰.
   TD.FROM~TD.TO는 다시 기간을 둘 때만 씀(TD.ON=false로 바꾸면 그 기간에만) 빅보드 평소 화면(bbScreenTex)을 '외야의 중심' 화면으로 바꿔요.
   - 원래 화면은 따로 복사해 두었다가, 날짜가 지나면(1분마다 확인) 그대로 되돌려요.
   - 이벤트 화면(bbshow.js)이 끝나면 bbScreenTex로 돌아오니 이벤트도 그대로 돌아가요.
   - 미리 보기: 주소 끝에 ?bbday=1 을 붙이면 날짜와 상관없이 켜져요.
   빅보드 앞 공중 컨페티는 world/confetti.js. */
var TD={PICK:'gg',ON:true,FROM:'2026-11-18',TO:'2026-11-30',on:false,chk:0,bak:null};
/* 화면별 문구: no=왼쪽 위 번호, a=큰 첫 줄, b=둘째 줄, c=맨 아래 작은 줄(비우면 안 씀), num=유니폼 등번호 */
TD.BOARDS={
  gg:{kind:'gg',no:'No.2 박성한  &  No.5 구자욱',a:'GOLDEN GLOVE',b:'',c:'2026  SHORTSTOP  &  OUTFIELDER'},
  '54':{no:'No.54',a:'무낙에서 정라까지',b:'란더스 외야의 중심!!!!',c:'- 9시의 남자도 환영, 문마에도 환영 -',num:'54'},
  koo:{no:'No.5',a:'청라시대가 보인다',b:'쓱자욱 영입성공!!!!!!!!!!',c:'- 강쥐도 온다며요 강쥐도 환영이야 -',num:'5'}
};
TD.LINES=TD.BOARDS[TD.PICK]||TD.BOARDS['54'];
function tdIsDay(){if(TD.ON||/[?&]bbday=1/.test(location.search))return true;var d=new Date(Date.now()+9*36e5).toISOString().slice(0,10);return d>=TD.FROM&&d<=TD.TO}

/* 바탕: 빨강 그라데이션 + 위쪽 조명 번짐 + 관중석 점무늬 + 가장자리 어둡게 + 비스듬한 빛줄기 (모든 웰컴보드 공통) */
function tdBg(x,w,h){
  // 바탕: 빨강 그라데이션 + 위쪽 조명 번짐 + 관중석 점무늬 + 가장자리 어둡게
  var g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#e5263b');g.addColorStop(.55,'#c5162c');g.addColorStop(1,'#7e0a19');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(var i=0;i<7;i++){var lx=w*(.08+i*.14),rg=x.createRadialGradient(lx,-20,4,lx,-20,h*.7);rg.addColorStop(0,'rgba(255,236,220,.32)');rg.addColorStop(1,'rgba(255,236,220,0)');x.fillStyle=rg;x.fillRect(0,0,w,h)}
  x.fillStyle='rgba(255,255,255,.06)';for(var r=0;r<9;r++)for(var c=0;c<90;c++){var px=c*23+(r%2)*11,py=h*.52+r*30;x.beginPath();x.arc(px,py,4+r*.5,0,TAU);x.fill()}
  var vg=x.createRadialGradient(w*.5,h*.45,h*.3,w*.5,h*.5,w*.6);vg.addColorStop(0,'rgba(60,0,10,0)');vg.addColorStop(1,'rgba(60,0,10,.45)');x.fillStyle=vg;x.fillRect(0,0,w,h);
  // 비스듬한 빛줄기
  x.save();x.globalAlpha=.08;x.fillStyle='#fff';for(i=0;i<5;i++){x.beginPath();var sx=w*.3+i*260;x.moveTo(sx,0);x.lineTo(sx+90,0);x.lineTo(sx-140,h);x.lineTo(sx-230,h);x.fill()}x.restore();
}
/* 화면 그림: 빨간 경기장 조명 바탕 + 왼쪽 등번호 유니폼 + 오른쪽 큰 문구 ('gg'면 ggboard.js 그림) */
function tdDraw(x,w,h){
  var BH='"Black Han Sans","Apple SD Gothic Neo","Noto Sans KR",sans-serif';
  if(TD.LINES.kind==='gg'&&window.ggDraw){ggDraw(x,w,h,TD.LINES,BH);return}
  tdBg(x,w,h);
  tdJersey(x,w*.17,h*.54,h*.86,BH,TD.LINES.num);
  // 문구 (오른쪽 큰 덩어리, 가운데 정렬)
  var cx=w*.62;x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
  function line(t,size,y,fill,maxW){x.font=size+'px '+BH;var s=Math.min(1,maxW/x.measureText(t).width);x.save();x.translate(cx,y);x.scale(s,1);
    x.fillStyle='rgba(70,0,12,.5)';x.fillText(t,6,8);x.fillStyle=fill;x.fillText(t,0,0);x.restore();return x.measureText(t).width*s}
  x.font='64px '+BH;var aw=line(TD.LINES.a,150,h*.47,'#ffffff',w*.66);
  x.save();x.textAlign='left';x.font='60px '+BH;x.fillStyle='#ffe9a8';x.fillText(TD.LINES.no,cx-aw/2,h*.17);
  x.fillStyle='rgba(255,255,255,.75)';x.fillRect(cx-aw/2+x.measureText(TD.LINES.no).width+24,h*.17-24,aw-x.measureText(TD.LINES.no).width-24,5);x.restore();
  line(TD.LINES.b,118,h*.72,'#ffffff',w*.66);
  if(TD.LINES.c){x.save();x.font='50px '+BH;x.textAlign='center';x.fillStyle='rgba(255,236,200,.92)';x.fillText(TD.LINES.c,cx,h*.9);x.restore()}
}
/* 등번호 유니폼(등 쪽): 흰 바탕, 빨간 테두리, 빨간 번호 */
function tdJersey(x,cx,cy,H,BH,num){
  var W=H*1.15;x.save();x.translate(cx,cy);
  var sp=x.createRadialGradient(0,0,10,0,0,H*.75);sp.addColorStop(0,'rgba(255,240,230,.45)');sp.addColorStop(1,'rgba(255,240,230,0)');x.fillStyle=sp;x.fillRect(-H,-H,H*2,H*2);
  x.rotate(-.05);
  function body(){x.beginPath();x.moveTo(-W*.22,-H*.46);x.quadraticCurveTo(0,-H*.4,W*.22,-H*.46);x.lineTo(W*.5,-H*.3);x.lineTo(W*.42,-H*.04);x.lineTo(W*.3,-H*.1);x.lineTo(W*.31,H*.46);x.lineTo(-W*.31,H*.46);x.lineTo(-W*.3,-H*.1);x.lineTo(-W*.42,-H*.04);x.lineTo(-W*.5,-H*.3);x.closePath()}
  x.shadowColor='rgba(60,0,10,.45)';x.shadowBlur=30;x.shadowOffsetY=12;body();x.fillStyle='#fbfaf6';x.fill();x.shadowColor='transparent';
  x.lineWidth=9;x.strokeStyle='#c8102e';body();x.stroke();
  x.textAlign='center';x.textBaseline='middle';x.font=Math.round(H*.48)+'px '+BH;x.lineJoin='round';x.lineWidth=12;x.strokeStyle='#ffffff';
  x.fillStyle='#c8102e';x.fillText(num,0,H*.1);x.lineWidth=3;x.strokeStyle='#14213d';x.strokeText(num,0,H*.1);x.fillText(num,0,H*.1);
  x.restore();
}
function tdApply(on){
  var cv=bbScreenTex.image,x=cv.getContext('2d');
  if(!TD.bak){TD.bak=document.createElement('canvas');TD.bak.width=cv.width;TD.bak.height=cv.height;TD.bak.getContext('2d').drawImage(cv,0,0)}
  if(on)tdDraw(x,cv.width,cv.height);else{x.clearRect(0,0,cv.width,cv.height);x.drawImage(TD.bak,0,0)}
  bbScreenTex.needsUpdate=true;TD.on=on;if(window.cfShow)cfShow(on);
}
function tdTick(dt){TD.chk+=dt;if(TD.chk<60)return;TD.chk=0;var want=tdIsDay();if(want!==TD.on)tdApply(want)}
(function(){
  if(!tdIsDay())return;tdApply(true);
  // 글꼴이 늦게 오면 받은 뒤 한 번 더 그려요
  if(document.fonts&&document.fonts.load)document.fonts.load('60px "Black Han Sans"',TD.LINES.no+TD.LINES.a+TD.LINES.b+TD.LINES.c).then(function(){if(TD.on)tdApply(true)}).catch(function(){});
})();
