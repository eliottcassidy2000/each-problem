const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const D=420,B=[0,1,2,3,4,5,6], bounds=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)bounds.add(j*D/(7*e));
for(let a=0;a<=7;a++)for(let v of [2*a-1,2*a+1])if(v>0&&v<14)bounds.add(v*D/14);
let bp=[...bounds].sort((a,b)=>a-b), rows=[];
for(let i=0;i<bp.length-1;i++){let l=bp[i],r=bp[i+1],mask=0;for(let e of B)mask|=1<<Math.floor(7*((e*(l+r))%(2*D))/(2*D));let a=Math.floor(7*(l+r)/(2*D)+.5);rows.push([l,r,127^mask,a]);}
// periodic centered primitive of one sector at u=t/D, scaled 7D: G=7*clamp(t-jD/7,0,D/7)-t.
let G=(j,t)=>7*Math.max(0,Math.min(D/7,t-j*D/7))-t;
const raw=(f)=>{let P=Array(8).fill(0),Z=Array(8).fill(0);for(let [l,r,m,a]of rows){if(!m)P[a]+=7*(r-l);else if(!(m&(m-1))){let j=31-Math.clz32(m);P[a]+=r-l;Z[a]+=G(j,(f*r)%D)-G(j,(f*l)%D)}}return {P,Z,N:P.map((p,a)=>p*f+Z[a]),den:7*D*f}};
const frac=(a,b)=>{let g=gcd(Math.abs(a),b);return a/g+"/"+b/g};
const sum=a=>a.reduce((x,y)=>x+y,0);
let maxima=[],mono=[];
for(let r=0;r<7;r++){let first=r+7,best=null,prev=null,viol=null,inc=0;for(let f=first;f<first+D;f+=7){let v=raw(f),n=sum(v.N),den=v.den;if(!best||n*best.den>best.n*den)best={f,n,den,ties:1};else if(n*best.den===best.n*den)best.ties++;if(prev&&n*prev.den>prev.n*den){inc++;if(!viol)viol={f0:f-7,f1:f,v0:frac(prev.n,prev.den),v1:frac(n,den)}}prev={n,den}}maxima.push({r,f:best.f,max:frac(best.n,best.den),ties:best.ties,inc,viol})}
const v=raw(7);console.log(JSON.stringify({maxima,APwidths:v.N.map(n=>frac(n,v.den)),plateau:frac(sum(v.P),7*D),P:v.P,Z:v.Z}));
let directCount=0,cellCount=0;
for(let f=7;f<=426;f++){
let L=lcm(D,7*f),pts=new Set([0,L]); for(let e of [...B,f])if(e)for(let j=1;j<7*e;j++)pts.add(j*L/(7*e));for(let a=1;a<14;a+=2)pts.add(a*L/14);
let p=[...pts].sort((a,b)=>a-b),counts=Array(8).fill(0);
for(let i=0;i<p.length-1;i++){let l=p[i],r=p[i+1],mask=0;for(let e of [...B,f])mask|=1<<Math.floor(7*(e*(l+r)%(2*L))/(2*L));if(mask===127)counts[Math.floor(7*(l+r)/(2*L)+.5)]+=r-l;cellCount++;}
let w=raw(f);for(let a=0;a<8;a++)if(counts[a]*w.den!==w.N[a]*L)throw Error([f,a,counts[a],w.N[a]]);directCount++;
}
let v42=raw(42),v49=raw(49);console.log(JSON.stringify({directCount,cellCount,z42:sum(v42.Z),z49:sum(v49.Z)}));
