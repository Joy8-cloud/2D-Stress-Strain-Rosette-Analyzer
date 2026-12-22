// Rosette Analyzer: engineering calculations and interactive plots.
// Angles are entered in degrees; JavaScript trigonometric functions use radians.

const $ = id => document.getElementById(id);
const rad = degrees => degrees * Math.PI / 180;
const deg = radians => radians * 180 / Math.PI;
const fmt = (value, digits=4) => Number.isFinite(value) ? value.toFixed(digits) : "Undefined";
const metric = (name, value, unit="") =>
  `<div class="metric"><span class="name">${name}</span><strong>${value} ${unit}</strong></div>`;

function principalAngle(sx, sy, txy) {
  // Angle of the major principal plane, measured from +x.
  return 0.5 * deg(Math.atan2(2*txy, sx-sy));
}

function stressTransform(sx, sy, txy, thetaDeg) {
  const a = rad(thetaDeg);
  const avg = (sx+sy)/2;
  const halfDiff = (sx-sy)/2;
  return {
    normal: avg + halfDiff*Math.cos(2*a) + txy*Math.sin(2*a),
    shear: -halfDiff*Math.sin(2*a) + txy*Math.cos(2*a)
  };
}

function analyzeStress(sx, sy, txy, theta) {
  const avg = (sx+sy)/2;
  const radius = Math.hypot((sx-sy)/2, txy);
  const pAngle = principalAngle(sx, sy, txy);
  const selected = stressTransform(sx, sy, txy, theta);
  return {
    avg, radius, s1:avg+radius, s2:avg-radius,
    principalAngle:pAngle, maxShear:radius,
    maxShearAngle:pAngle+45, selected
  };
}

function drawStressMohr(sx, sy, txy, result) {
  const x = [], y = [];
  for(let i=0;i<=180;i++){const a=rad(i*2);x.push(result.avg+result.radius*Math.cos(a));y.push(result.radius*Math.sin(a));}
  const traces = [
    {x,y,mode:"lines",name:"Mohr circle",line:{color:"#1674b8",width:3}},
    {x:[sx,sy],y:[txy,-txy],mode:"markers+text",text:["X face","Y face"],textposition:"top center",name:"Original stress points",marker:{size:10,color:"#e18b28"}},
    {x:[result.s1,result.s2],y:[0,0],mode:"markers+text",text:["σ₁","σ₂"],textposition:"bottom center",name:"Principal stresses",marker:{size:10,color:"#16845b"}},
    {x:[result.avg],y:[0],mode:"markers",name:"Centre",marker:{size:9,color:"#333"}}
  ];
  Plotly.newPlot("stressMohr",traces,{margin:{l:55,r:20,t:25,b:55},xaxis:{title:"Normal stress σ (MPa)",zeroline:true,gridcolor:"#e7edf3"},yaxis:{title:"Shear stress τ (MPa)",zeroline:true,gridcolor:"#e7edf3",scaleanchor:"x",scaleratio:1},legend:{orientation:"h",y:-.25}},{responsive:true,displaylogo:false});
}

function drawStressElement(theta, selected) {
  const n=selected.normal, t=selected.shear;
  const max=Math.max(Math.abs(n),Math.abs(t),1);
  const scale=95/max;
  const a=rad(theta), cx=170, cy=145, w=105, h=82;
  const pts=[[cx-w/2,cy-h/2],[cx+w/2,cy-h/2],[cx+w/2,cy+h/2],[cx-w/2,cy+h/2]].map(([x,y])=>[cx+(x-cx)*Math.cos(a)-(y-cy)*Math.sin(a),cy+(x-cx)*Math.sin(a)+(y-cy)*Math.cos(a)]);
  const poly=pts.map(p=>p.join(",")).join(" ");
  const label=(x,y,text)=>`<text x="${x}" y="${y}" font-size="12" fill="#183b5a">${text}</text>`;
  $("stressElement").innerHTML=`<svg viewBox="0 0 340 300" width="340" role="img" aria-label="Rotated stress element">
    <defs><marker id="arr" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#d66b32"/></marker></defs>
    <polygon points="${poly}" fill="#e9f3fb" stroke="#1769aa" stroke-width="2"/>
    <g stroke="#d66b32" stroke-width="2" marker-end="url(#arr)">
      <line x1="${cx}" y1="${cy-h/2-8}" x2="${cx}" y2="${cy-h/2-8-Math.sign(n||1)*Math.min(45,Math.abs(n)*scale*.45)}"/>
      <line x1="${cx+w/2+8}" y1="${cy}" x2="${cx+w/2+8+Math.min(45,Math.abs(t)*scale*.45)}" y2="${cy}"/>
    </g>
    ${label(12,25,`θ = ${fmt(theta,2)}°`)}
    ${label(12,260,`σθ = ${fmt(n,3)} MPa`)}
    ${label(12,280,`τθ = ${fmt(t,3)} MPa`)}
    ${label(225,25,"Schematic (not to scale)")}
  </svg>`;
}

$("stressForm").addEventListener("submit", event => {
  event.preventDefault();
  const sx=Number($("sx").value), sy=Number($("sy").value), t=Number($("txy").value), angle=Number($("stressAngle").value);
  if (![sx,sy,t,angle].every(Number.isFinite)) return alert("Please enter valid numbers.");
  const r=analyzeStress(sx,sy,t,angle);
  $("stressResults").innerHTML =
    metric("Average normal stress",fmt(r.avg),"MPa")+
    metric("Major principal stress σ₁",fmt(r.s1),"MPa")+
    metric("Minor principal stress σ₂",fmt(r.s2),"MPa")+
    metric("Principal direction θp",fmt(r.principalAngle,3),"°")+
    metric("Maximum in-plane shear",fmt(r.maxShear),"MPa")+
    metric("Max-shear plane direction",fmt(r.maxShearAngle,3),"°")+
    metric("Normal stress on selected plane",fmt(r.selected.normal),"MPa")+
    metric("Shear stress on selected plane",fmt(r.selected.shear),"MPa");
  drawStressMohr(sx,sy,t,r);
  drawStressElement(angle,r.selected);
});

function solve3(A,b) {
  // Gaussian elimination with partial pivoting for a 3x3 linear system.
  const m=A.map((row,i)=>[...row,b[i]]);
  for(let col=0;col<3;col++){
    let pivot=col;
    for(let r=col+1;r<3;r++) if(Math.abs(m[r][col])>Math.abs(m[pivot][col])) pivot=r;
    if(Math.abs(m[pivot][col])<1e-12) throw new Error("These gauge angles do not provide an independent rosette solution.");
    [m[col],m[pivot]]=[m[pivot],m[col]];
    const divisor=m[col][col];
    for(let j=col;j<4;j++) m[col][j]/=divisor;
    for(let r=0;r<3;r++) if(r!==col){
      const factor=m[r][col];
      for(let j=col;j<4;j++) m[r][j]-=factor*m[col][j];
    }
  }
  return m.map(row=>row[3]);
}

function strainAt(ex,ey,gxy,thetaDeg) {
  const a=rad(thetaDeg);
  return ex*Math.cos(a)**2 + ey*Math.sin(a)**2 + (gxy/2)*Math.sin(2*a);
}

function analyzeRosette(readings, angles, E_GPa, nu) {
  const A=angles.map(a=>{
    const c=Math.cos(rad(a)), s=Math.sin(rad(a));
    return [c*c,s*s,Math.sin(2*rad(a))/2];
  });
  const [ex,ey,gxy]=solve3(A,readings);
  const avg=(ex+ey)/2, radius=Math.hypot((ex-ey)/2,gxy/2);
  const e1=avg+radius, e2=avg-radius;
  const angle=0.5*deg(Math.atan2(gxy,ex-ey));
  // Convert microstrain to dimensionless strain and GPa to MPa.
  const E=E_GPa*1000, ex0=ex*1e-6, ey0=ey*1e-6, g0=gxy*1e-6;
  const sx=E/(1-nu*nu)*(ex0+nu*ey0);
  const sy=E/(1-nu*nu)*(ey0+nu*ex0);
  const txy=E/(2*(1+nu))*g0;
  const s1=E/(1-nu*nu)*(e1*1e-6+nu*e2*1e-6);
  const s2=E/(1-nu*nu)*(e2*1e-6+nu*e1*1e-6);
  return {ex,ey,gxy,avg,radius,e1,e2,angle,sx,sy,txy,s1,s2};
}

function drawStrainMohr(r) {
  const x=[],y=[];
  for(let i=0;i<=180;i++){const a=rad(i*2);x.push(r.avg+r.radius*Math.cos(a));y.push(r.radius*Math.sin(a));}
  Plotly.newPlot("strainMohr",[
    {x,y,mode:"lines",name:"Mohr circle",line:{color:"#1674b8",width:3}},
    {x:[r.ex,r.ey],y:[r.gxy/2,-r.gxy/2],mode:"markers+text",text:["x face","y face"],textposition:"top center",name:"Strain points",marker:{size:10,color:"#e18b28"}},
    {x:[r.e1,r.e2],y:[0,0],mode:"markers+text",text:["ε₁","ε₂"],textposition:"bottom center",name:"Principal strains",marker:{size:10,color:"#16845b"}}
  ],{margin:{l:60,r:20,t:25,b:55},xaxis:{title:"Normal strain ε (με)",zeroline:true,gridcolor:"#e7edf3"},yaxis:{title:"Engineering shear strain γ/2 (με)",zeroline:true,gridcolor:"#e7edf3",scaleanchor:"x",scaleratio:1},legend:{orientation:"h",y:-.28}},{responsive:true,displaylogo:false});
}

function drawRosette(angles, readings) {
  const cx=170,cy=145,len=100;
  const lines=angles.map((a,i)=>{
    const x1=cx-len/2*Math.cos(rad(a)),y1=cy+len/2*Math.sin(rad(a));
    const x2=cx+len/2*Math.cos(rad(a)),y2=cy-len/2*Math.sin(rad(a));
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1769aa" stroke-width="8" stroke-linecap="round"/>
      <text x="${x2+7}" y="${y2-7}" font-size="12" fill="#173b5e">Gauge ${String.fromCharCode(65+i)}: ${fmt(readings[i],1)} με</text>`;
  }).join("");
  $("rosetteDiagram").innerHTML=`<svg viewBox="0 0 370 290" width="370" role="img" aria-label="Strain rosette orientation diagram">
    <circle cx="${cx}" cy="${cy}" r="4" fill="#d66b32"/>${lines}
    <line x1="35" y1="255" x2="110" y2="255" stroke="#333" stroke-width="1.5"/><path d="M110 255 l-8 -4 v8 z" fill="#333"/>
    <text x="115" y="260" font-size="12">x reference</text>
    <text x="15" y="20" font-size="12" fill="#64788e">Schematic gauge orientations</text>
  </svg>`;
}

$("rosetteForm").addEventListener("submit", event=>{
  event.preventDefault();
  const readings=[$("gA"),$("gB"),$("gC")].map(el=>Number(el.value));
  const E=Number($("young").value),nu=Number($("poisson").value);
  if(!readings.every(Number.isFinite)||!Number.isFinite(E)||E<=0||!Number.isFinite(nu)||nu<=-1||nu>=0.5){
    return alert("Check your readings, E and Poisson's ratio. Use E > 0 and -1 < ν < 0.5.");
  }
  const angles=$("rosetteType").value==="rectangular"?[0,45,90]:[0,60,120];
  try{
    const r=analyzeRosette(readings,angles,E,nu);
    $("rosetteResults").innerHTML=
      metric("Normal strain εx",fmt(r.ex,3),"με")+
      metric("Normal strain εy",fmt(r.ey,3),"με")+
      metric("Engineering shear γxy",fmt(r.gxy,3),"με")+
      metric("Major principal strain ε₁",fmt(r.e1,3),"με")+
      metric("Minor principal strain ε₂",fmt(r.e2,3),"με")+
      metric("Principal direction",fmt(r.angle,3),"°")+
      metric("Normal stress σx",fmt(r.sx,3),"MPa")+
      metric("Normal stress σy",fmt(r.sy,3),"MPa")+
      metric("Shear stress τxy",fmt(r.txy,3),"MPa")+
      metric("Major principal stress σ₁",fmt(r.s1,3),"MPa")+
      metric("Minor principal stress σ₂",fmt(r.s2,3),"MPa");
    drawStrainMohr(r);
    drawRosette(angles,readings);
  }catch(error){alert(error.message);}
});

// Tab navigation
document.querySelectorAll(".tab").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p=>p.classList.remove("active"));
    button.classList.add("active");
    $(button.dataset.panel).classList.add("active");
    setTimeout(()=>window.dispatchEvent(new Event("resize")),50);
  });
});

// Load reproducible validation inputs.
$("loadStressCase").addEventListener("click",()=>{
  $("sx").value=100;$("sy").value=40;$("txy").value=30;$("stressAngle").value=30;
  document.querySelector('[data-panel="stressPanel"]').click();
  $("stressForm").requestSubmit();
});
$("loadRectCase").addEventListener("click",()=>{
  $("rosetteType").value="rectangular";$("gA").value=100;$("gB").value=200;$("gC").value=50;
  $("young").value=200;$("poisson").value=.3;
  document.querySelector('[data-panel="rosettePanel"]').click();
  $("rosetteForm").requestSubmit();
});
$("loadDeltaCase").addEventListener("click",()=>{
  $("rosetteType").value="delta";$("gA").value=100;$("gB").value=200;$("gC").value=50;
  $("young").value=200;$("poisson").value=.3;
  document.querySelector('[data-panel="rosettePanel"]').click();
  $("rosetteForm").requestSubmit();
});

// Calculate the sample stress case on first load.
$("stressForm").requestSubmit();
