// A still, seeded dusk landscape. No external artwork or animation loop.
const canvas = document.querySelector('#sky');
function paint() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = w * scale;
  canvas.height = h * scale;
  const pen = canvas.getContext('2d');
  pen.scale(scale, scale);
  let seed = 37;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const horizon = h * .84;
  function wash(y, end, colors) {
    const gradient = pen.createLinearGradient(0, y, 0, end);
    colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
    pen.fillStyle = gradient;
    pen.fillRect(0, y, w, end-y);
  }
  wash(0, horizon, ['#070e20','#0c1c38','#183a64','#4776a6','#97cdff']);
  for (let i=0; i<w*.44; i++) {
    pen.fillStyle = 'rgba(255,255,225,' + random()*.7 + ')';
    pen.fillRect(random()*w, random()*h*.57, random()*1.6, 1.3);
  }
  const xSun = w*.73, ySun = h*.72;
  const glow = pen.createRadialGradient(xSun,ySun,0,xSun,ySun,h*.33);
  glow.addColorStop(0,'#9fd4ffdf');
  glow.addColorStop(1,'#76b9ff00');
  pen.fillStyle = glow;
  pen.fillRect(0,0,w,horizon);
  pen.fillStyle = '#eaf7ff';
  pen.beginPath();
  pen.arc(xSun,ySun,h*.041,0,Math.PI*2);
  pen.fill();
  wash(horizon,h,['#7eb1e1','#1a426e','#080f1b']);
  for (let i=0;i<w*2;i++) {
    const x = random()*w, y = random()*(h-horizon);
    pen.fillStyle = Math.abs(x-xSun)<random()*65 ? '#c6eeff80' : '#06153729';
    pen.fillRect(x,horizon+y,random()*48,random()*2);
  }
  function pine(x,y,size) {
    pen.fillRect(x-size*.014,y-size,size*.028,size);
    for(let i=1;i<=16;i++) {
      const level = y-size+i*size/19;
      const length = size*(.015+i*.012)*(.65+random()*.45);
      pen.beginPath();
      pen.moveTo(x,level-size*.09);
      pen.lineTo(x-length,level+length*.42);
      pen.lineTo(x,level);
      pen.lineTo(x+length,level+length*.4);
      pen.fill();
    }
  }
  ['#506f99','#314f78','#1a365c','#102745','#0a1931','#060e1e'].forEach((color,j)=>{
    pen.fillStyle = color;
    let noise=0;
    for(let x=0;x<w;x++) {
      noise=noise*.965+random()*3-1.5;
      const t=x/w;
      const rise = Math.pow(Math.abs(t-.57)*1.8,1.6);
      const wave = Math.sin(t*16+j*2)*.024 + Math.cos(t*35+j)*.012;
      const bottom=horizon+j*j*h*.0066;
      const y=h*(.761+j*.047-rise*(.19+j*.017)+wave)+noise;
      if(y>bottom) continue;
      pen.fillRect(x,y,1.3,bottom-y);
      if(j>1 && random()<.23) pine(x,y+3,6+random()*j*j*1.9);
    }
  });
  for(let i=0;i<100;i++) {
    const x=random()<.5 ? random()*.24 : 1-random()*.22;
    pine(x*w,h+30,h*(.04+random()*.52)*(1-Math.min(x,1-x)*4));
  }
}
paint();
new ResizeObserver(paint).observe(canvas);
