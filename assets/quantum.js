/* 两章共用的图形部件。坐标单位为 SVG 用户单位，颜色跟随主题。 */
function QuantumFigure(id) {
  const s = new Sch(id);
  s.label = (x,y,v,c='t',a='middle') => s.text(x,y,String(v),c,a);
  s.dot = (x,y,c='acc',r=4) => mk('circle',{cx:x,cy:y,r,class:'mk-'+c},s.g);
  s.curve = (x,w,fn,c='acc',steps=180) => s.hl(Array.from({length:steps+1},(_,i)=>[x+w*i/steps,fn(i/steps)]),'arr-'+c);
  s.dash = (x,y,u,v) => s.line(x,y,u,v,'arr-e');
  s.plot = (x,y,w,h) => {s.arrow(x,y,x+w,y,'','ink');s.arrow(x,y,x,y-h,'','ink');};
  s.wave = (x,y,w,c='blue',a=6,n=3) => s.curve(x,w,t=>y-a*Math.sin(2*Math.PI*t*n),c,100);
  s.adjust = (fmt,draw) => {
    const ctl=document.getElementById(id+'Ctl'), out=document.getElementById(id+'Out');
    function change(){
      const v=+ctl.value;
      s.g.replaceChildren();
      out.value=fmt(v);
      ctl.setAttribute('aria-valuetext',out.value);
      draw(v);
    }
    ctl.addEventListener('input',change);
    change();
  };
  return s;
}
