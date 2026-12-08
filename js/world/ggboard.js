/* 출처: SSG 팬 레디코더의 문학야구장 (가져다 써도 되지만 돈 받고 쓰면 안 돼요. 'SSG 팬 레디코더의 문학야구장 참조'를 남겨 주세요) */
/* ================= 빅보드 '골든글러브 2관왕' 화면 (2026-12-08~) =================
   todayboard.js에서 TD.PICK='gg'일 때 이 그림을 그려요(ggDraw).
   바탕은 다른 웰컴보드와 똑같은 빨간 경기장 조명(tdBg), 왼쪽은 황금 글러브, 오른쪽은
   윗줄(No.2 박성한 & No.5 구자욱) / 큰 금색 GOLDEN GLOVE / 아랫줄(2026 SHORTSTOP & OUTFIELDER).
   문구는 todayboard.js의 TD.BOARDS.gg에서 바꿔요(no·a·c).
   움직이지 않는 한 장 그림이에요(폰 가볍게). 반짝이 별은 그림 안에 고정. */

/* 금속 금색 (위→아래) */
function ggGold(x,y0,y1){var g=x.createLinearGradient(0,y0,0,y1);
  g.addColorStop(0,'#fff7d6');g.addColorStop(.3,'#f7d97c');g.addColorStop(.52,'#c4912b');
  g.addColorStop(.64,'#f4d27a');g.addColorStop(.86,'#b27c1e');g.addColorStop(1,'#7a5011');return g}

/* ---- 황금 글러브 (단위 좌표: 높이 1 기준, ggGlove에서 S배) ---- */
function ggCap(x,cx,cy,len,wd,ang){x.save();x.translate(cx,cy);x.rotate(ang);var r=wd/2;
  x.moveTo(-r,len/2);x.lineTo(-r,-len/2+r);x.arc(0,-len/2+r,r,Math.PI,0);x.lineTo(r,len/2);x.lineTo(-r,len/2);x.restore()}
var GG_FG=[[-.155,-.56,.06,-.07],[-.015,-.6,.06,-.02],[.125,-.555,.06,.05],[.255,-.45,.06,.13]]; // 손가락: x, 끝, 밑, 기울기
var GG_FW=.165,GG_TH={x:-.385,y:-.02,len:.52,w:.2,a:-.4};                                 // 손가락 굵기, 엄지
function ggPalm(x){x.moveTo(-.3,-.08);x.bezierCurveTo(-.36,.12,-.34,.34,-.22,.44);x.lineTo(.22,.44);
  x.bezierCurveTo(.33,.33,.37,.12,.33,-.06);x.bezierCurveTo(.15,-.13,-.12,-.13,-.3,-.08)}
function ggFinger(x,f){var len=f[2]-f[1];ggCap(x,f[0],f[1]+len/2,len,GG_FW,f[3])}
function ggCyl(x,cx,cy,ang,wd,len){ // 둥근 기둥처럼 보이게 가로 명암
  x.save();x.translate(cx,cy);x.rotate(ang);var g=x.createLinearGradient(-wd/2,0,wd/2,0);
  g.addColorStop(0,'rgba(90,50,5,.55)');g.addColorStop(.28,'rgba(255,250,220,.55)');g.addColorStop(.45,'rgba(255,240,190,.15)');g.addColorStop(1,'rgba(80,45,5,.6)');
  x.fillStyle=g;x.fillRect(-wd/2,-len,wd,len*2);x.restore()}
function ggGlove(x,cx,cy,S,font){
  var TH=GG_TH,FG=GG_FG,FW=GG_FW,i;
  x.save();x.translate(cx,cy);x.scale(S,S);x.rotate(-.12);x.lineJoin='round';x.lineCap='round';
  var hg=x.createRadialGradient(0,-.05,.05,0,-.05,.85);hg.addColorStop(0,'rgba(255,226,150,.5)');hg.addColorStop(1,'rgba(255,226,150,0)');x.fillStyle=hg;x.fillRect(-1,-1,2,2);
  var base=x.createLinearGradient(-.4,-.6,.4,.5);base.addColorStop(0,'#fbe39a');base.addColorStop(.45,'#d9a845');base.addColorStop(1,'#9a6716');
  // 그물(엄지~검지 사이)
  x.beginPath();x.moveTo(-.47,-.22);x.quadraticCurveTo(-.4,-.47,-.23,-.5);x.lineTo(-.22,-.1);x.lineTo(-.33,-.04);x.closePath();
  x.fillStyle='rgba(70,35,5,.55)';x.fill();x.strokeStyle='#8a5c14';x.lineWidth=.028;
  [[-.4,-.4,-.31,-.08],[-.3,-.47,-.26,-.08]].forEach(function(l){x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(l[2],l[3]);x.stroke()});
  x.lineWidth=.022;for(var k=0;k<6;k++){var t=k/5,y=-.42+t*.32;x.beginPath();x.moveTo(-.44+t*.09,y+.02);x.lineTo(-.24,y-.03+t*.02);x.strokeStyle=k%2?'#f2cf73':'#b98a2a';x.stroke()}
  // 겉테두리: 조각 전부를 굵게 칠한 뒤 위에 채워서 바깥 윤곽만 남김
  x.save();x.shadowColor='rgba(50,0,8,.55)';x.shadowBlur=.07*S;x.shadowOffsetY=.03*S;
  x.beginPath();ggCap(x,TH.x,TH.y,TH.len,TH.w,TH.a);FG.forEach(function(f){ggFinger(x,f)});ggPalm(x);
  x.strokeStyle='#5a370a';x.lineWidth=.05;x.stroke();x.restore();
  x.beginPath();ggCap(x,TH.x,TH.y,TH.len,TH.w,TH.a);FG.forEach(function(f){ggFinger(x,f)});x.fillStyle=base;x.fill();
  x.save();x.beginPath();ggCap(x,TH.x,TH.y,TH.len,TH.w,TH.a);x.clip();ggCyl(x,TH.x,TH.y,TH.a,TH.w,.4);x.restore();
  FG.forEach(function(f){var len=f[2]-f[1];x.save();x.beginPath();ggFinger(x,f);x.clip();ggCyl(x,f[0],f[1]+len/2,f[3],FW,.5);x.restore()});
  // 손가락 사이 홈
  x.strokeStyle='rgba(80,45,5,.85)';x.lineWidth=.016;
  for(i=0;i<3;i++){var a=FG[i],b=FG[i+1],mx=(a[0]+b[0])/2;x.beginPath();x.moveTo(mx+.01,Math.max(a[1],b[1])+.1);x.lineTo(mx+.005,-.02);x.stroke()}
  // 손끝 가죽끈
  FG.forEach(function(f){x.save();x.translate(f[0],f[1]+FW/2);x.rotate(f[3]);
    for(var j=-1;j<=1;j++){var an=-Math.PI/2+j*.65;x.beginPath();x.moveTo(Math.cos(an)*FW*.3,Math.sin(an)*FW*.3);x.lineTo(Math.cos(an)*FW*.44,Math.sin(an)*FW*.44);
      x.strokeStyle='rgba(110,70,10,.8)';x.lineWidth=.016;x.stroke()}x.restore()});
  // 손바닥 + 주머니 그늘 + 빛
  x.beginPath();ggPalm(x);x.fillStyle=base;x.fill();
  var pk=x.createRadialGradient(.03,.1,.02,.03,.1,.32);pk.addColorStop(0,'rgba(110,65,8,.55)');pk.addColorStop(1,'rgba(110,65,8,0)');x.fillStyle=pk;x.fill();
  var hl=x.createRadialGradient(-.18,-.02,.01,-.18,-.02,.22);hl.addColorStop(0,'rgba(255,250,215,.6)');hl.addColorStop(1,'rgba(255,250,215,0)');x.fillStyle=hl;x.fill();
  x.strokeStyle='rgba(90,55,10,.6)';x.lineWidth=.014;x.beginPath();x.moveTo(-.28,-.07);x.bezierCurveTo(-.1,-.12,.15,-.12,.32,-.05);x.stroke();
  // 박음질
  x.setLineDash([.018,.016]);x.strokeStyle='rgba(255,246,210,.85)';x.lineWidth=.009;
  x.beginPath();x.moveTo(-.27,.33);x.bezierCurveTo(-.1,.27,.12,.27,.27,.33);x.stroke();
  x.beginPath();x.moveTo(-.29,0);x.bezierCurveTo(-.33,.15,-.3,.28,-.24,.36);x.stroke();x.setLineDash([]);
  // 공
  var bx=.04,by=.1,br=.125;x.save();x.shadowColor='rgba(70,35,0,.55)';x.shadowBlur=.04*S;x.shadowOffsetY=.015*S;
  var bg=x.createRadialGradient(bx-br*.35,by-br*.4,br*.1,bx,by,br*1.05);bg.addColorStop(0,'#ffffff');bg.addColorStop(1,'#ddd6c6');
  x.beginPath();x.arc(bx,by,br,0,TAU);x.fillStyle=bg;x.fill();x.restore();
  x.save();x.beginPath();x.arc(bx,by,br,0,TAU);x.clip();x.strokeStyle='#d01c34';x.lineWidth=.01;
  [[-1,0],[1,Math.PI]].forEach(function(sd){var ox=bx+sd[0]*br*1.3,R=br*.98;x.beginPath();x.arc(ox,by,R,sd[1]-.7,sd[1]+.7);x.stroke();
    for(var q=-3;q<=3;q++){var an=sd[1]+q*.19,px=ox+Math.cos(an)*R,py=by+Math.sin(an)*R,nx=Math.cos(an),ny=Math.sin(an);
      x.beginPath();x.moveTo(px-nx*.022-ny*.008,py-ny*.022+nx*.008);x.lineTo(px+nx*.022-ny*.008,py+ny*.022+nx*.008);x.stroke()}});
  x.restore();
  // 손목 띠 + 끈 매듭
  x.beginPath();x.moveTo(-.23,.42);x.lineTo(.23,.42);x.lineTo(.22,.56);x.quadraticCurveTo(0,.6,-.21,.56);x.closePath();
  var wb=x.createLinearGradient(0,.42,0,.6);wb.addColorStop(0,'#f0c860');wb.addColorStop(1,'#875a12');x.fillStyle=wb;x.fill();
  x.strokeStyle='#5a370a';x.lineWidth=.02;x.stroke();
  x.fillStyle='#fff3c8';x.font='.07px '+font;x.textAlign='center';x.textBaseline='middle';x.fillText('2026',0,.495);
  x.fillStyle='#7a4f10';x.beginPath();x.arc(.17,.47,.018,0,TAU);x.fill();x.strokeStyle='#f2cf73';x.lineWidth=.012;x.beginPath();x.moveTo(.17,.47);x.quadraticCurveTo(.22,.55,.2,.62);x.stroke();
  x.restore();
}

/* 반짝이 별 (네 갈래) */
function ggSpark(x,px,py,r,a){x.save();x.globalAlpha=a;x.globalCompositeOperation='lighter';
  var g=x.createRadialGradient(px,py,0,px,py,r*1.6);g.addColorStop(0,'rgba(255,245,200,.9)');g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r*1.6,0,TAU);x.fill();
  x.fillStyle='#fffbe8';x.beginPath();for(var i=0;i<4;i++){var an=i*Math.PI/2;x.lineTo(px+Math.cos(an)*r*2.2,py+Math.sin(an)*r*2.2);x.lineTo(px+Math.cos(an+Math.PI/4)*r*.28,py+Math.sin(an+Math.PI/4)*r*.28)}x.closePath();x.fill();x.restore()}
/* 별 자리: 글러브 둘레 + GOLDEN GLOVE 둘레 [x비율, y비율, 크기, 밝기] */
var GG_SP=[[.07,.22,13,1],[.27,.3,11,.8],[.25,.82,9,.9],[.05,.72,8,.7],[.33,.42,12,1],[.92,.4,12,1],[.55,.74,9,.8],[.7,.38,8,.7],[.86,.76,10,.9]];

/* 화면 전체: L = {no, a, c} */
function ggDraw(x,w,h,L,BH){
  tdBg(x,w,h);
  ggGlove(x,w*.17,h*.53,h*.66,BH);
  var cx=w*.62;x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
  // 큰 금색 글자
  x.font='200px '+BH;var bw=x.measureText(L.a).width,s=Math.min(1,(w*.66)/bw),aw=bw*s,by=h*.66;
  x.save();x.translate(cx,by);x.scale(s,1);
  x.fillStyle='rgba(70,0,12,.55)';x.fillText(L.a,7,9);
  x.lineWidth=8;x.strokeStyle='#6a420c';x.strokeText(L.a,0,0);
  x.fillStyle=ggGold(x,-h*.3,0);x.fillText(L.a,0,0);
  x.lineWidth=2;x.strokeStyle='rgba(255,248,215,.75)';x.strokeText(L.a,0,-3);
  x.restore();
  var Lx=cx-aw/2;
  // 윗줄 + 흰 가로줄
  x.save();x.textAlign='left';x.font='56px '+BH;x.fillStyle='rgba(70,0,12,.5)';x.fillText(L.no,Lx+4,h*.2+5);
  x.fillStyle='#ffe9a8';x.fillText(L.no,Lx,h*.2);var nw=x.measureText(L.no).width;
  x.fillStyle='rgba(255,255,255,.75)';x.fillRect(Lx+nw+24,h*.2-22,Math.max(0,aw-nw-24),5);x.restore();
  // 아랫줄
  if(L.c){x.save();x.font='50px '+BH;x.textAlign='center';x.fillStyle='rgba(255,236,200,.92)';x.fillText(L.c,cx,h*.88);x.restore()}
  GG_SP.forEach(function(p){ggSpark(x,p[0]*w,p[1]*h,p[2],p[3])});
}
