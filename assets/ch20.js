/* 第 20 章 激光 */
(function(){
const F=QuantumFigure;
let s=F('processF');
['受激吸收','自发辐射','受激辐射'].forEach((name,i)=>{
 const x=89+i*181;
 s.label(x,24,name,'tb');
 [51,148].forEach((y,j)=>{s.line(x-55,y,x+65,y);s.label(x-68,y+5,j?'E_1':'E_2','ts');});
 s.arrow(x,i?57:142,x,i?141:57,'','red');
 s.dot(x,i?51:148,'red');
 if(i!==1)s.wave(x-69,101,53,'blue',5,2);
 if(i===1)s.wave(x+11,98,52,'blue',5,2);
 if(i===2)[86,115].forEach(y=>s.wave(x+11,y,52,'blue',5,2));
 s.label(x,184,['1 → 0','0 → 1','1 → 2'][i],'tval');
});
{
 const g=F('populationF');
 g.adjust(String,n=>{
  [n,20-n].forEach((num,i)=>{
   const y=i?130:54;
   g.line(40,y,321,y);
   for(let k=0;k<num;k++)g.dot(50+k*13.5,y-7,i?'blue':'red',5);
   g.label(181,y+24,(i?'N_1 = ':'N_2 = ')+num,'tb');
  });
  g.label(427,52,'净增加率系数','ts');g.label(427,90,'N_2 − N_1 = '+(2*n-20),'tval');
  g.label(427,132,n>10?'辐射占优':n===10?'恰好抵消':'吸收占优','tb');
 });
}
s=F('pumpF');
[[172,90,35],[172,131,73,35]].forEach((ys,i)=>{
 const x=61+i*264;
 ys.forEach((y,j)=>{s.line(x,y,x+177,y);s.label(x-20,y+5,'E_'+(j+1),'ts');});
 s.arrow(x+18,169,x+18,39,'','blue');
 s.arrow(x+63,37,x+88,ys[i+1]-3,'','ink');
 if(i)s.arrow(x+100,134,x+122,169,'','ink');
 s.arrow(x+132,ys[i+1]+3,x+132,ys[i]-3,'','red');
 s.wave(x+145,(ys[i+1]+ys[i])/2,55,'red',6,2);
 s.label(x+85,208,i?'四能级系统':'三能级系统','tb');
});
s=F('laserF');
s.label(236,22,'激励能源','tb');s.arrow(236,31,236,71,'','blue');
mk('rect',{x:143,y:75,width:186,height:63,rx:6,class:'body'},s.g);
[60,405].forEach((x,i)=>{
 mk('rect',{x:x,y:43,width:9,height:118,rx:2,class:'mk-blue',opacity:i?.5:1},s.g);
 s.label(x+4,184,i?'部分反射镜':'全反射镜','tb');
});
s.arrow(72,94,402,94,'','red');s.arrow(402,121,72,121,'','red');
s.label(236,165,'工作物质','tb');s.arrow(416,94,520,94,'','red');s.label(472,75,'输出','tred');
s.dash(69,91,153,26);
{
 const g=F('modesF');
 g.adjust(v=>v+' cm',v=>{
   const step=15000/v;
   g.plot(34,145,335,118);
   g.curve(34,312,t=>145-105*Math.exp(-11*(t-.5)**2),'red');
   for(let j=-6;j<=6;j++){
     const x=j*step/3000;
     if(Math.abs(x)<=.500001)g.line(190+312*x,145,190+312*x,145-105*Math.exp(-11*x*x),'arr-blue');
   }
   g.label(190,165,'0');g.label(55,165,'−1500');g.label(342,165,'1500');
   g.label(190,187,'频率偏移 / `MHz`','ts');
   g.label(450,56,'相邻纵模间隔','tb');g.label(450,91,step.toFixed(1)+' MHz','tval');
   g.label(450,123,'图中 '+(2*Math.floor(v/10)+1)+' 个模','ts');
 });
}
s=F('mirrorEx');
s.line(41,19,41,112);s.line(237,19,237,112);s.arrow(44,65,234,65,'','red');s.dash(44,85,177,11);
[304,349,394,439,484].forEach((x,i)=>s.line(x,95,x,[81,52,19,52,81][i],'arr-blue'));
s.line(288,95,501,95);s.label(139,130,'沿轴方向易返回','tb');s.label(395,126,'选出共振频率','tb');
s=F('conditionEx');
['放大机制','上能级积累','光学反馈'].forEach((t,i)=>{
 const x=87+180*i;
 s.label(x,36,t,'tb');s.label(x,101,['受激辐射','粒子数反转','谐振腔'][i],'tval');
 if(i<2)s.arrow(x+58,65,x+121,65,'','acc');
});
s=F('rangeF');
s.dot(67,84,'blue',32);s.dot(475,84,'amber',19);
s.arrow(102,70,455,70,'','red');s.arrow(455,99,102,99,'','blue');
s.label(275,45,'去程 1.28 s','tred');s.label(275,128,'回程 1.28 s','tval');
s.label(67,145,'地面站','tb');s.label(475,145,'月面反射器','tb');
initPage(20);
})();
