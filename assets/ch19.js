/* 第 19 章。练习图在答案折叠区内，数值使用课件精度。 */
(function(){
const F=QuantumFigure, pi=Math.PI, sin=Math.sin, cos=Math.cos;
let s=F('thermalF');
{
  const a=s;
  // 普朗克谱用微米计算，峰位由维恩常数给出。
  const M=(x,T)=>x<=0?0:1/(x**5*Math.expm1(14388/(x*T)));
  a.adjust(v=>v*100+' K',v=>{
    const T=v*100, peak=2898/T, top=M(peak,T);
    a.plot(33,175,300,141);
    a.label(31,21,'M_{0λ}','tb');
    [3000,T].forEach((t,i)=>{
      const c=i?'red':'blue',x=2898/t;
      a.curve(33,285,u=>175-126*M(u*3,t)/top,c);
      a.dot(33+95*x,175-126*M(x,t)/top,c,3);
      a.line(348,42+40*i,371,42+40*i,'arr-'+c);
      a.label(380,47+40*i,t+' K','t','start');
    });
    for(let j=0;j<=3;j++)a.label(33+95*j,195,j);
    a.label(351,196,'λ/`μm`');
    a.label(432,123,'红线峰值波长','ts');a.label(432,145,peak.toFixed(3)+' μm','tval');
    a.label(432,176,'总辐出度之比','ts');a.label(432,199,((T/3000)**4).toFixed(2),'tval');
  });
}
// 两行等比例横条，共用同一基准。
function compare(id,a,b,u,v,ratio){
  const g=F(id);
  if(id==='percentEx')g.label(261,126,'单位  `kg·m/s`','ts');
  [a,b].forEach((k,i)=>{
    const y=39+58*i,w=226*(i?ratio:1)/Math.max(1,ratio);
    g.label(131,y+5,k,'t','end');
    mk('rect',{x:151,y:y-8,width:w,height:16,rx:3,class:i?'mk-red':'mk-blue'},g.g);
    g.label(395,y+5,i?v:u,'tval','start');
  });
}
compare('heatEx','0.8 μm','0.4 μm','M_1','16 M_1',16);
s=F('photoF');
s.arrow(38,152,350,152,'','ink');
s.label(141,17,'I/μA','tb');
s.arrow(141,152,141,30,'','ink');
[1,2].forEach((v,i)=>{
  const y=152-v*52;
  s.curve(67,253,t=>152-v*52*(1-Math.exp(-7*t*t)),i?'red':'blue');
  s.label(371,y+5,(i?'两倍':'原来')+'光强  '+v+' μA','tval','start');
});
s.dot(67,152);s.label(67,174,'−1.0');s.label(141,174,'0');s.label(344,174,'U/V');
compare('doubleEx','ν','2ν','3 − 2 = 1 eV','6 − 2 = 4 eV',4);
s=F('stopEx');
s.plot(63,86,287,69);s.line(63,86,63,151);s.dash(63,146,193,86);
s.line(193,86,323,26,'arr-red');s.dot(193,86);s.label(193,107,'5');s.label(323,107,'10');
s.label(30,31,'U_s/V');s.label(39,150,'−2');s.label(43,89,'0');s.label(406,85,'ν/(10^{14} Hz)');
s.label(437,40,'A ≈ 2.07 eV','tval');s.label(308,148,'横轴截距给红限频率','ts');
function sequence(id,top,bottom){
  const a=F(id);
  [90,270,450].forEach((x,i)=>{
    a.label(x,37,top[i],'tb');a.label(x,98,bottom[i],'tval');
    if(i<2)a.arrow(x+54,65,x+122,65,'','ink');
  });
}
sequence('photonEx',['光子能量','动量','能量等效质量'],['hc/λ','h/λ','h/(λc)']);
{
 const g=F('scatterF');
 g.adjust(v=>v+'°',v=>{
   const t=v*pi/180, l=50+2.426*(1-cos(t)),r=50/l;
   const x=157,y=121,dx=90*r*cos(t),dy=-90*r*sin(t);
   g.dash(x,y,293,y);g.arrow(x-90,y,x,y,'','blue');
   g.arrow(x,y,x+dx,y+dy,'','red');
   if(v)g.arrow(x,y,x+90-dx,y-dy,'','violet');
   g.label(69,18,'入射 50 pm','tval');
   g.label(426,40,'散射光子','tb');g.label(426,67,'φ = '+v+'°','tval');
   g.label(426,97,'λ = '+l.toFixed(3)+' pm','tval');
   g.label(426,128,'Δλ = '+(l-50).toFixed(3)+' pm','tval');
   g.label(426,172,v?'电子反冲':'电子未反冲','tviolet');
 });
}
compare('angleEx','45°','60°','0.711 pm','1.213 pm',.5/(1-cos(pi/4)));
sequence('recoilEx',['入射光子','散射光子','反冲电子'],['24.80 keV','23.75 keV','1.05 keV']);
{
 const g=F('bohrF');
 g.adjust(String,n=>{
  const y=k=>28+616/k**2, w=1e9/(1.097e7*(.25-1/n**2));
  [2,3,4,5,6,Infinity].forEach((k,i)=>{
    const z=y(k),labelY=[182,110,88,65,42,18][i];
    g.line(95,z,231,z,k===n?'arr-red':'arr-ink');
    g.line(70,labelY,95,z,'arr-ink');
    g.label(61,labelY+5,k===Infinity?'电离限':'n = '+k,'t','end');
  });
  g.arrow(162,y(n)+2,162,y(2)-3,'','red');
  g.label(383,37,n+' → 2','tb');g.label(383,70,'λ ≈ '+w.toFixed(1)+' nm','tval');
  g.arrow(268,158,516,158,'','ink');
  for(let j=3;j<=12;j++){
    let x=273+(1e9/(1.097e7*(.25-1/j**2))-350)*.65;
    g.line(x,158,x,j===n?97:122,j===n?'arr-red':'arr-blue');
  }
  g.label(285,182,'365');g.label(473,182,'656');g.label(383,208,'λ/nm');
 });
}
compare('balmerEx','∞ → 2','3 → 2','364.6 nm','656.3 nm',9/5);
compare('absorbEx','2 → 3','2 → 4','1.89 eV','2.55 eV',2.55/1.89);
s=F('atomEx');s.dot(265,72,'ink',8);s.arrow(250,72,69,72,'','violet');s.wave(284,72,164,'red',9,5);s.arrow(448,72,481,72,'','red');
s.label(149,37,'原子反冲','tb');s.label(383,37,'光子','tb');s.label(149,111,'3.86 m/s','tval');s.label(383,111,'12.09 eV','tval');
compare('radiusEx','n = 1','n = 3','0.0529 nm','0.476 nm',9);
compare('ionEx','n = 1','n = 5','13.6 eV','0.544 eV',1/25);
s=F('linesEx');
[3,2,1].forEach((n,i)=>{s.line(86,20+48*i,347,20+48*i);s.label(53,25+48*i,'n = '+n);});
s.arrow(126,22,126,65,'','blue');s.arrow(210,71,210,113,'','blue');s.arrow(306,22,306,113,'','red');
s.label(433,47,'3 → 1','tb');s.label(433,76,'12.09 eV','tval');s.label(433,106,'共三条谱线','ts');
s=F('matterF');
[100,400].forEach((v,i)=>{
 const y=54+88*i;s.label(71,y+5,v+' V','tb');s.wave(129,y,266,'blue',25,4*(1+i));
 s.label(463,y+5,(1.225/Math.sqrt(v)).toFixed(4)+' nm','tval');
});
sequence('microscopeEx',['波长','动量','加速电压'],['0.040 nm','h/λ','940 V']);
s=F('alphaEx');
mk('circle',{cx:146,cy:68,r:52,class:'arr-violet'},s.g);s.arrow(146,68,196,68,'','ink');s.label(162,54,'R');s.arrow(198,68,198,20,'','violet');
s.label(361,39,'R = 1.66 cm','tb');s.label(361,74,'p = 2eBR','tval');s.label(361,108,'λ = 9.98 pm','tval');
compare('fastEx','相对论','低速近似','3.70 pm','3.88 pm',3.88/3.70);
s=F('slitF');
[51,145].forEach((y,i)=>{
 const a=14/(i+1),b=21*(i+1);
 s.line(124,y-40,124,y-a);s.line(124,y+a,124,y+40);s.arrow(24,y,116,y,'','blue');
 s.dash(124,y,376,y-b);s.dash(124,y,376,y+b);s.line(376,y-42,376,y+42);
 s.label(63,y-16,i?'a/2':'a','tb');s.label(454,y+5,i?'2h/a':'h/a','tval');
});
sequence('pairEx',['位置宽度减半','动量下界加倍','乘积下界'],['Δx/2','2Δp_{min}','ℏ/2']);
s=F('packetEx');
[4,1,3,2].forEach((k,i)=>{
 const y=25+40*i;
 s.label(42,y+4,'ABCD'[i],'tb');s.line(73,y,466,y);
 s.wave(269-k*45,y,k*90,'blue',14,k);
});
sequence('zeroEx',['阱宽','动量尺度','能量尺度'],['a','ℏ/a','ℏ^{2}/(2ma^{2})']);
sequence('gapEx',['位置宽度','题设估算','动量展宽'],['0.050 nm','h/Δx','1.33×10^{−23} kg·m/s']);
compare('percentEx','动量','展宽','1.71×10^{−23}','6.63×10^{−24}',.388);

function density(g,k,left,right,h,centered=false){
 const y=h-39, a=h-82;
 const value=t=>centered?cos(1.5*pi*(2*t-1))**2:sin(k*pi*t)**2;
 const path=Array.from({length:161},(_,i)=>{
   const t=left+(right-left)*i/160;return (42+t*332)+','+(y-a*value(t));
 });
 mk('polygon',{points:[(42+left*332)+','+y,...path,(42+right*332)+','+y].join(' '),class:'mk-blue',opacity:0.18},g.g);
 g.plot(42,y,349,a+19);g.curve(42,332,t=>y-a*value(t),'blue');
 g.label(42,y+22,centered?'−a':'0');g.label(374,y+22,'a');
 g.label(211,y+22,centered?'0':'a/2');g.label(19,28,'ρ');
 g.dot(42+right*332,y-a*value(right),'red');
}
{
 const g=F('bornF');
 g.adjust(v=>v+'%',v=>{
   const t=v/100;
   density(g,1,0,t,206);
   g.label(457,51,'密度','ts');g.label(457,78,(2*sin(pi*t)**2).toFixed(2)+' nm^{−1}','tval');
   g.label(457,118,'累计概率','ts');g.label(457,144,(t-sin(2*pi*t)/(2*pi)).toFixed(3),'tval');
 });
}
s=F('phaseF');
[0,1,2].forEach(i=>{
 const x=97+172*i,y=89;
 mk('circle',{cx:x,cy:y,r:48,class:'arr-ink'},s.g);
 s.arrow(x,y,x+46*cos(i*pi/2),y+46*sin(i*pi/2),'','blue');
 s.label(x,22,['0','T/4','T/2'][i],'tb');s.label(x,173,['1','−i','−1'][i],'tval');
});
[['cosEx',11/12,11/12,'x = 5a/6','ρ = 1/(2a)'],['peakEx',.5,.5,'x = a/2','ρ = 2/a'],['areaEx',.25,.75,'中央一半','P ≈ 0.818']].forEach(([id,l,r,a,b])=>{
 const g=F(id);density(g,1,l,r,166,id==='cosEx');g.label(457,58,a,'tb');g.label(457,92,b,'tval');
});
{
 const g=F('wellF');
 g.adjust(String,n=>{
   g.line(45,21,45,193);g.line(366,21,366,193);
   g.line(45,67,366,67);g.line(45,192,366,192);
   g.curve(45,321,t=>67-41*sin(n*pi*t),'blue');
   g.curve(45,321,t=>192-71*sin(n*pi*t)**2,'red');
   for(let i=1;i<n;i++)g.dot(45+321*i/n,67,'red',3);
   g.label(24,65,'ψ');g.label(24,187,'ρ');g.label(45,215,'0');g.label(366,215,'a');
   g.label(452,42,'n = '+n,'tb');g.label(452,78,'内部节点  '+(n-1),'tval');
   g.label(452,115,'密度峰  '+n,'tval');g.label(452,161,'E = '+n*n+' E_1','tval');
   g.label(452,190,(.376*n*n).toFixed(3)+' eV','tval');
 });
}
s=F('tunnelF');s.wire(37,87,208,87,208,23,316,23,316,87,492,87);
s.dash(37,53,492,53);s.label(17,57,'E');s.label(185,26,'U_0');
s.label(208,108,'0');s.label(316,108,'a');
s.wave(37,150,171,'blue',30,2.75);s.curve(208,108,t=>150+30*Math.exp(-1.5*t),'violet');
s.curve(316,176,t=>150+30*Math.exp(-1.5)*cos(2*pi*t*176*2.75/171),'red');
s.label(124,201,'入射侧');s.label(262,201,'垒内衰减');s.label(410,201,'透射侧');
sequence('tunnelEx',['左侧','有限势垒','右侧'],['ρ_1 ≠ 0','ρ_2 ≠ 0','ρ_3 ≠ 0']);
s=F('orbitalF');
s.arrow(119,194,119,13,'','ink');s.label(102,15,'z');
for(let m=-2;m<=2;m++){
 const y=107-m*39,x=119+39*Math.sqrt(6-m*m);
 s.dash(x,y,282,y);s.arrow(119,107,x,y,'','blue');
 s.label(305,y+4,m,'tval');s.label(397,y+4,'L_z = '+m+'ℏ','t');
}
s.label(73,110,'l = 2','tb');
s=F('spinF');s.box(132,41,172,104);s.label(218,26,'非均匀磁场','tb');
s.arrow(33,93,143,93,'','ink');s.line(143,93,397,41,'arr-blue');s.line(143,93,397,145,'arr-red');
s.line(397,19,397,171);s.dot(397,41,'blue',6);s.dot(397,145,'red',6);
s.label(463,45,'一条斑纹');s.label(463,149,'一条斑纹');s.label(218,174,'S_z = ±ℏ/2','tval');
sequence('stateEx',['2p','磁量子数','自旋投影'],['n = 2, l = 1','−1, 0, 1','m_s = ±1/2']);
s=F('fillEx');
[77,218,324,430].forEach((x,i)=>{
 mk('rect',{x:x-30,y:40,width:60,height:58,class:'body'},s.g);
 s.arrow(x,86,x,51,'','red');s.label(x,26,i?'2p':'2s','tb');s.label(x,121,'m_l = '+[0,-1,0,1][i],'tval');
});
sequence('missingEx',['已知 m_l = −1','已知 l = 0','自旋未限定'],['l = 1','m_l = 0','m_s = ±1/2']);
initPage(19);
})();
