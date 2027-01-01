const text=x=>console.log(JSON.stringify(x)),store=()=>{};
{
const gcd=(a,b)=>b?gcd(b,a%b):a,C=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let j=1;j<=k;j++)a=a*(n-j+1)/j;return a},K=(j,t)=>Array.from({length:j+1},(_,i)=>(-1)**i*C(t,i)*C(6-t,j-i)).reduce((a,b)=>a+b,0);
const D=7*Array.from({length:15},(_,i)=>i+1).reduce((a,b)=>a/gcd(a,b)*b,1),N=1<<14,mask=new Uint8Array(N),tm=new Uint8Array(N),pop=new Uint8Array(N),p=Array.from({length:7},()=>new Float64Array(N)),a=Array.from({length:7},()=>new Float64Array(N)),tr=Array.from({length:7},()=>new Float64Array(N)),w=Array.from({length:7},()=>new Float64Array(N));for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);
let P=new Set([0,D]);for(let e=1;e<=15;e++)for(let j=1;j<7*e;j++)P.add(j*D/(7*e));let bp=[...P].sort((a,b)=>a-b);
const pc=m=>{let c=0;while(m){m&=m-1;c++}return c};
for(let i=0;i<bp.length-1;i++){let u=bp[i],v=bp[i+1],x=u+v,sector=Array.from({length:16},(_,e)=>1<<Math.floor(e*x/(2*D/7))%7);mask[0]=sector[1];tm[0]=1;for(let s=1;s<N;s++){let b=s&-s,j=31-Math.clz32(b);mask[s]=mask[s^b]|sector[j+2];tm[s]=tm[s^b]|sector[j+1];if(pop[s]!==7)continue;let t=7-pc(mask[s]),anch=7-pc(mask[s]|1),tt=7-pc(tm[s]);p[t][s]+=v-u;a[anch][s]+=v-u;tr[tt][s]+=v-u;if(!(mask[s]&1))w[t][s]+=v-u}}
let S=[];for(let s=0;s<N;s++)if(pop[s]===7)S.push(s);let E=s=>[1,...Array.from({length:14},(_,i)=>i+2).filter(e=>s>>(e-2)&1)],norm=(x,y)=>{let g=gcd(Math.abs(x),y);return x/g+"/"+y/g};
let rows=S.map(s=>{let T=Array.from({length:7},(_,j)=>p.reduce((sum,v,t)=>sum+K(j,t)*v[s],0)),wrong=10*D+T[3]+10*T[6],correct=10*p[0][s]+p[3][s]+10*p[6][s];for(let t=0;t<=6;t++)if(a[t][s]!==p[t][s]-w[t][s]+(w[t+1]?.[s]||0))throw Error("anchor");return {s,E:E(s),p0:p[0][s],a0:a[0][s],tr0:tr[0][s],gain:w[1][s],T,wrong,correct}});
let max=(key)=>rows.reduce((a,b)=>a[key]>=b[key]?a:b),maxK=rows.reduce((a,b)=>a.T[2]>=b.T[2]?a:b),mxDiff=rows.reduce((a,b)=>Math.abs(a.p0-a.tr0)>=Math.abs(b.p0-b.tr0)?a:b);
let inversions=0, AnchorInv=0;for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let x=rows[i],y=rows[j];if((x.T[2]-y.T[2])*(x.p0-y.p0)<0)inversions++;if((x.p0-y.p0)*(x.a0-y.a0)<0)AnchorInv++}
let out={D,cells:bp.length-1,shapes:rows.length,maxP:max('p0'),maxA:max('a0'),maxTr:max('tr0'),maxK,maxCorrect:max('correct'),maxWrong:max('wrong'),maxGain:max('gain'),mxDiff,inversions,AnchorInv,ap:rows.find(x=>x.s===127),ap9:rows.find(x=>x.s===191),odd:rows.find(x=>x.E.every(e=>e%2))};text(out);store("s13anchor",out);
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const gcdB=(a,b)=>b?gcdB(b,a%b):a,norm=(n,d)=>{let g=gcdB(n<0n?-n:n,d);return [n/g,d/g]},str=x=>x[0]+"/"+x[1],cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const mod=(a,b)=>(a%b+b)%b;
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Z=2*D,sector=Z/7,Fden=BigInt(2*D*D);
let grid=new Set([0,D]);for(let e=1;e<=14;e++){let step=D/(7*e);for(let t=step;t<D;t+=step)grid.add(t)}
let bp=[...grid].sort((a,b)=>a-b);
function seam(B,A,weights){
 let phi=0,terms=new Map(),segments=0;
 function push(a,j,t,c){let key=a+","+j+","+t;terms.set(key,(terms.get(key)||0)+c)}
 for(let ci=0;ci<bp.length-1;ci++){let u=bp[ci],v=bp[ci+1],x=u+v,base=0;for(let b of B)base|=1<<Math.floor(mod(b*x,Z)/sector);
 let ev=[];for(let a of A)for(let j=0;j<7;j++)ev.push({a,j,y:mod(j*sector-a*x,Z)});
 ev.sort((x,y)=>x.y-y.y);ev.push({a:0,j:0,y:Z});
 if(ev[0].y!==0)throw Error("anchor");
 for(let z=0;z<ev.length-1;z++){let L=ev[z],R=ev[z+1];if(R.y===L.y)continue;let y=L.y+R.y,mask=base;
 for(let a of A)mask|=1<<Math.floor(mod(2*a*x+y,2*Z)/(2*sector));
 let t=7-mask.toString(2).replace(/0/g,'').length,wt=weights[t];if(!wt)continue;
 phi+=wt*(v-u)*(R.y-L.y);segments++;
 push(R.a,R.j,v,wt);push(R.a,R.j,u,-wt);push(L.a,L.j,v,-wt);push(L.a,L.j,u,wt);
 }}
 let rows=[...terms].filter(([_,c])=>c).map(([key,c])=>[...key.split(",").map(Number),c]),L1=rows.reduce((s,x)=>s+Math.abs(x[3]),0);
 for(let a of A)if(rows.filter(x=>x[0]===a).reduce((s,x)=>s+x[3],0)!==0)throw Error("not balanced");
 if(!Number.isSafeInteger(phi))throw Error('precision');
 function actual(M){
 let coeff=new Map(A.map(a=>[a,0n]));
 for(let [a,j,t,c] of rows){let r=mod((M+a)*t-j*(D/7),D);coeff.set(a,coeff.get(a)+BigInt(c)*BigInt(r)*BigInt(r-D))}
 let N=BigInt(phi),den=1n;
 for(let [a,c]of coeff){if(!c)continue;
 let m=BigInt(M+a);N=N*m+c*den;den*=m;let g=gcdB(N<0n?-N:N,den);N/=g;den/=g}
 return norm(N,Fden*den)
 }
 return {phi:norm(BigInt(phi),Fden),L1,segments,terms:rows.length,actual};
}
function direct(E){let dots=new Map([["0/1",[0,1]],["1/1",[1,1]]]);for(let e of E)if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e),a=j/g,b=7*e/g;dots.set(a+"/"+b,[a,b])}let pts=[...dots.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let den=pts.reduce((L,[a,b])=>L/gcdB(L,BigInt(b))*BigInt(b),1n),mass=0n;for(let i=0;i<pts.length-1;i++){let [a,b]=pts[i],[c,d]=pts[i+1],X=a*d+c*b,Y=2*b*d,mask=0;for(let e of E)mask|=1<<Math.floor(7*mod(e*X,Y)/Y);if(mask===127)mass+=den/BigInt(d)*BigInt(c)-den/BigInt(b)*BigInt(a)}return norm(mass,den)}
let A=Array.from({length:8},(_,i)=>i),res=[];for(let [label,weights] of [['p0',[1,0,0,0,0,0,0]],['K2',[15,5,-1,-3,-1,5,15]],['10g',[10,0,0,1,0,0,10]],['wrong10',[40,0,16,0,24,0,0]]]){let s=seam([],A,weights),top=s.actual(1),topM=1, ties=[1];let checks=1;for(let M=2;;M++){let margin=norm(top[0]*s.phi[1]-s.phi[0]*top[1],top[1]*s.phi[1]);if(margin[0]>0n&&BigInt(M)*16n*margin[0]>BigInt(s.L1)*margin[1]){res.push({label,phi:str(s.phi),top:str(top),M:topM,ties,cut:M,checks,L1:s.L1,terms:s.terms});break}let v=s.actual(M);checks++;if(cmp(v,top)>0){top=v;topM=M;ties=[M]}else if(cmp(v,top)===0)ties.push(M);if(M>100000)throw Error("tail")}}text(res);store("s13translatedAll",res);
}