// कालचक्र कुंडली गणना (निरयण, लाहिरी)
const R=Math.PI/180,Dg=x=>x*R,mod=(x,m=360)=>((x%m)+m)%m,sn=x=>Math.sin(Dg(x));
const EL={su:[0,0,0,0,282.9404,4.70935e-5,1,.016709,-1.151e-9,356.0470,.9856002585],
mo:[125.1228,-.0529538083,5.1454,0,318.0634,.1643573223,60.2666,.0549,0,115.3654,13.0649929509],
me:[48.3313,3.24587e-5,7.0047,5e-8,29.1241,1.01444e-5,.387098,.205635,5.59e-10,168.6562,4.0923344368],
ve:[76.6799,2.4659e-5,3.3946,2.75e-8,54.891,1.38374e-5,.72333,.006773,-1.302e-9,48.0052,1.6021302244],
ma:[49.5574,2.11081e-5,1.8497,-1.78e-8,286.5016,2.92961e-5,1.523688,.093405,2.516e-9,18.6021,.5240207766],
ju:[100.4542,2.76854e-5,1.303,-1.557e-7,273.8777,1.64505e-5,5.20256,.048498,4.469e-9,19.895,.0830853001],
sa:[113.6634,2.3898e-5,2.4886,-1.081e-7,339.3939,2.97661e-5,9.55475,.055546,-9.499e-9,316.967,.0334442282]};
function kep(el,d){const[N0,N1,i0,i1,w0,w1,a,e0,e1,M0,M1]=el,N=Dg(N0+N1*d),i=Dg(i0+i1*d),w=Dg(w0+w1*d),e=e0+e1*d,M=mod(M0+M1*d),Mr=Dg(M);
let E=Mr+e*Math.sin(Mr)*(1+e*Math.cos(Mr));for(let k=0;k<6;k++)E-=(E-e*Math.sin(E)-Mr)/(1-e*Math.cos(E));
const xv=a*(Math.cos(E)-e),yv=a*Math.sqrt(1-e*e)*Math.sin(E),u=Math.atan2(yv,xv)+w,r=Math.hypot(xv,yv);
return{x:r*(Math.cos(N)*Math.cos(u)-Math.sin(N)*Math.sin(u)*Math.cos(i)),y:r*(Math.sin(N)*Math.cos(u)+Math.cos(N)*Math.sin(u)*Math.cos(i)),M}}
function lons(jd){const d=jd-2451543.5,S=kep(EL.su,d),o={su:mod(Math.atan2(S.y,S.x)/R)};
const Ms=mod(EL.su[9]+EL.su[10]*d),Ls=Ms+EL.su[4]+EL.su[5]*d,m=kep(EL.mo,d),Mm=m.M,Nm=EL.mo[0]+EL.mo[1]*d,Lm=Mm+EL.mo[4]+EL.mo[5]*d+Nm,Dm=Lm-Ls,F=Lm-Nm;
let ml=Math.atan2(m.y,m.x)/R;
ml+=-1.274*sn(Mm-2*Dm)+.658*sn(2*Dm)-.186*sn(Ms)-.059*sn(2*Mm-2*Dm)-.057*sn(Mm-2*Dm+Ms)+.053*sn(Mm+2*Dm)+.046*sn(2*Dm-Ms)+.041*sn(Mm-Ms)-.035*sn(Dm)-.031*sn(Mm+Ms)-.015*sn(2*F-2*Dm)+.011*sn(Mm-4*Dm);
o.mo=mod(ml);const Mj=EL.ju[9]+EL.ju[10]*d,Mt=EL.sa[9]+EL.sa[10]*d;
for(const k of['me','ve','ma','ju','sa']){const p=kep(EL[k],d);let L=Math.atan2(p.y,p.x)/R;const rr=Math.hypot(p.x,p.y);
if(k=='ju')L+=-.332*sn(2*Mj-5*Mt-67.6)-.056*sn(2*Mj-2*Mt+21)+.042*sn(3*Mj-5*Mt+21)-.036*sn(Mj-2*Mt)+.022*Math.cos(Dg(Mj-Mt))+.023*sn(2*Mj-3*Mt+52)-.016*sn(Mj-5*Mt-69);
if(k=='sa')L+=.812*sn(2*Mj-5*Mt-67.6)-.229*Math.cos(Dg(2*Mj-4*Mt-2))+.119*sn(Mj-2*Mt-3)+.046*sn(2*Mj-6*Mt-69)+.014*sn(Mj-3*Mt+32);
o[k]=mod(Math.atan2(rr*Math.sin(Dg(L))+S.y,rr*Math.cos(Dg(L))+S.x)/R)}
o.ra=mod(Nm);o.ke=mod(Nm+180);return o}
function asc(jd,lat,lon){const T=(jd-2451545)/36525,th=Dg(mod(280.46061837+360.98564736629*(jd-2451545)+lon)),ep=Dg(23.4393-.0130042*T);
return mod(Math.atan2(Math.cos(th),-(Math.sin(th)*Math.cos(ep)+Math.tan(Dg(lat))*Math.sin(ep)))/R)}

const RS=["मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुंभ","मीन"];
const NK=["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशीर्ष","आर्द्रा","पुनर्वसू","पुष्य","आश्लेषा","मघा","पूर्वा फाल्गुनी","उत्तरा फाल्गुनी","हस्त","चित्रा","स्वाती","विशाखा","अनुराधा","ज्येष्ठा","मूळ","पूर्वाषाढा","उत्तराषाढा","श्रवण","धनिष्ठा","शततारका","पूर्वाभाद्रपदा","उत्तराभाद्रपदा","रेवती"];
const PL=[["su","सूर्य","सू","#e08a1a"],["mo","चंद्र","चं","#6f8aa8"],["ma","मंगळ","मं","#c0281c"],["me","बुध","बु","#2e8b57"],["ju","गुरू","गु","#c9961a"],["ve","शुक्र","शु","#b8559f"],["sa","शनी","श","#3a4f9a"],["ra","राहू","रा","#4a4a58"],["ke","केतू","के","#8a5a3a"]];
const CITIES=[["पुणे",18.52,73.85],["मुंबई",19.076,72.878],["दिल्ली",28.614,77.209],["कोलकाता",22.573,88.364],["चेन्नई",13.083,80.27],["बेंगळुरू",12.972,77.594],["हैदराबाद",17.385,78.487],["अहमदाबाद",23.023,72.572],["नागपूर",21.146,79.088],["नाशिक",19.998,73.79],["कोल्हापूर",16.705,74.243],["छत्रपती संभाजीनगर",19.877,75.343],["जयपूर",26.912,75.787],["लखनौ",26.847,80.947]];
const p2=n=>String(n).padStart(2,"0");
const jdOf=(y,m,d,h,mi)=>Date.UTC(y,m-1,d,h,mi-330)/864e5+2440587.5;
const ayan=jd=>23.8533+.01397*(jd-2451545)/365.25;
function sid(jd){const L=lons(jd),a=ayan(jd),o={};for(const[k]of PL)o[k]=mod(L[k]-a);return o}
function retro(jd){const a=lons(jd-.25),b=lons(jd+.25),o={};for(const[k]of PL)o[k]=k=="ra"||k=="ke"||(((b[k]-a[k]+540)%360)-180)<0;return o}
function info(x){const s=Math.floor(x/30),n=Math.floor(x/(40/3)),pd=Math.floor((x%(40/3))/(10/3))+1;return{s,n,pd,d:x%30}}
function dm(x){const t=Math.round(x*60);return p2(Math.floor(t/60))+"°"+p2(t%60)+"′"}
function fmtDate(jd){const d=new Date((jd-2440587.5)*864e5+330*6e4);return p2(d.getUTCDate())+"-"+p2(d.getUTCMonth()+1)+"-"+d.getUTCFullYear()+" "+p2(d.getUTCHours())+":"+p2(d.getUTCMinutes())}
