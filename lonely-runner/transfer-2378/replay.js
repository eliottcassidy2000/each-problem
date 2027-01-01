const D=2522520; const den={8:40,9:36,10:36,11:12,12:12,13:12};const g=(k,t)=>k===8?(t-1)*(t-2)*(t-4)*(t-5):k<=10?-(t-2)*(t-3)*(t-6):(t-3)*(t-4);
const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c;}return a<0?-a:a};const frac=(n,d)=>{let h=gcd(n,d);return n/h+"/"+d/h}; const pop=x=>{let n=0;while(x){n++;x&=x-1;}return n};
const wall=(E)=>[...new Set([0,D,...[...new Set(E.flatMap(a=>E.map(b=>Math.abs(a-b))))].filter(x=>x).flatMap(i=>Array.from({length:7*i-1},(_,j)=>D*(j+1)/(7*i)))])].sort((a,b)=>a-b);
function calc(E,k=E.length){let W=wall(E),P=Array(8).fill(0),bad=0,limP=0,limL=0,limGap=0n;for(let i=1;i<W.length;i++){let a=W[i-1],b=W[i],m=a+b,len=b-a,phase=E.map(e=>((e*m)%(2*D)+2*D)%(2*D)),mask=0;for(let x of phase) mask|=1<<Math.floor(7*x/(2*D));let t=7-pop(mask);P[t]+=len;let X=phase.sort((a,b)=>a-b),G=X.map((x,j)=>(j===X.length-1?X[0]+2*D:X[j+1])-x),large=G.filter(x=>7*x>2*D);if(large.length)bad+=len;let z=large.length===0?2*D:large.length===1?Math.max(0,4*D/7-large[0]):0;limGap+=BigInt(len)*BigInt(z);if(t===0)limP+=7*len;else if(t===1)limP+=len;limL+=len*((7-t)*g(k,t)+(t? t*g(k,t-1):0))}
let L=P.reduce((a,v,t)=>a+v*g(k,t),0);return{P,L,bad,limP,limL,limGap:limGap.toString()}}
function tracks(k){const W=wall(Array.from({length:k},(_,i)=>i)),T=2*D/7,c=W.slice(1).map((b,i)=>{let a=W[i],m=a+b,pos=Array.from({length:k},(_,e)=>e*m%(2*D)),sector=pos.map(x=>Math.floor(x/T)),rem=pos.map(x=>T-x%T),order=Array.from({length:k},(_,i)=>i).sort((a,b)=>rem[a]-rem[b]);return{len:b-a,sector,rem,order}}),Q=[0,0,0,0,0,0,0,0,289/1470,621/1715,1229/2744,65599/123480,14873/24696,872189/1358280][k];let max=-1,wm=0,maxCut=0,wcut=0,coeff=0,marg=1,patt=0,bank=[];const LU=27720,qstr=['289/1470','621/1715','1229/2744','65599/123480','14873/24696','872189/1358280'][k-8],[qn,qd]=qstr.split('/').map(BigInt),baseDen=BigInt(2*D*D),N=W.length;
for(let mask=0;mask<(1<<k);mask++){if(mask&1||pop(mask)<2||pop(mask)>k-2)continue;patt++;let num=0,charges=0,prev=new Int8Array(k*7),now=new Int8Array(k*7),weight=0,ci=[],cv=[],wallindex=0;
for(let {len,sector,rem,order} of c){now.fill(0);let base=0,C=Array(7).fill(0),far=0,last=0;for(let i=0;i<k;i++){let j=sector[i];if(mask>>i&1){C[j]++;far|=1<<j}else base|=1<<j};
let cover=(m)=>{let z=0;for(let r=0;r<7;r++)if((base|((m<<r)|(m>>(7-r)))&127)===127)z|=1<<r;return z};let f=cover(far);for(let i of order){if(!(mask>>i&1))continue;num+=len*(rem[i]-last)*pop(f);last=rem[i];let j=sector[i];if(--C[j]===0)far&=~(1<<j);let n=(j+1)%7;if(C[n]++===0)far|=1<<n;
let fp=cover(far),diff=f^fp;for(let r=0;r<7;r++)if(diff>>r&1)now[i*7+(n+r)%7]=(fp>>r&1)?1:-1;f=fp}
num+=len*(T-last)*pop(f);
for(let i=1;i<k;i++)for(let r=0;r<7;r++){let delta=now[i*7+r]-prev[i*7+r],diff=Math.abs(delta);charges+=diff;weight+=diff*(LU/i);if(delta){ci.push((i*7+r)*N+wallindex);cv.push(delta)}}
[prev,now]=[now,prev];wallindex++}
for(let i=1;i<k;i++)for(let r=0;r<7;r++){let delta=-prev[i*7+r],diff=Math.abs(delta);charges+=diff;weight+=diff*(LU/i);if(delta){ci.push((i*7+r)*N+wallindex);cv.push(delta)}}
let lim=num/(D*T*7),margin=Q-lim;if(!(margin>0))throw Error("limit over Q");let diff=qn*baseDen-BigInt(num)*qd;if(diff<=0n)throw Error('nonpositive');let cutoff=1;while(BigInt(weight)*qd*baseDen>=12n*BigInt(LU)*BigInt(cutoff*cutoff)*diff)cutoff++;if(cutoff>maxCut){maxCut=cutoff;wcut=mask;coeff=weight/LU; marg=margin}if(num>max){max=num;wm=mask}bank.push([mask,num,weight,cutoff,Int32Array.from(ci),Int8Array.from(cv)]);}
return{k,patt,max:frac(max,D*T*7),group:Array.from({length:k},(_,i)=>i).filter(i=>wm>>i&1),maxCut,wcut,cutGroup:Array.from({length:k},(_,i)=>i).filter(i=>wcut>>i&1),coeff,marg,bank,W,N,qn:String(qn),qd:String(qd)}}

function checkPrefix(k){let R=tracks(k),W=R.W,N=R.N,qnum=BigInt(R.qn),qden=BigInt(R.qd),baseDen=BigInt(2*D*D),F=[],Pd=[],Fac=[];for(let d=2;d<R.maxCut;d++){F[d]=new Float64Array(k*7*N);for(let i=1;i<k;i++)for(let r=0;r<7;r++)for(let z=0;z<N;z++){let j=(d*(r*D/7)-(d*i+1)*W[z])%D;if(j<0)j+=D;F[d][(i*7+r)*N+z]=j*(j-D)}let p=1n;for(let i=1;i<k;i++)p*=BigInt(d*i+1);Pd[d]=p;Fac[d]=Array.from({length:k},(_,i)=>p/BigInt(d*i+1))}
const G=(a,b)=>{if(a<0n)a=-a;while(b){let c=a%b;a=b;b=c}return a};
function reduction(E){let g=E.reduce(gcd,0);if(g!==1)E=E.map(x=>x/g);if(E.at(-1)<=14)return{E,genuine:false};for(let i=0;i<E.length;i++){let C=E.filter((_,j)=>j!==i),h=C.slice(1).map(x=>x-C[0]).reduce(gcd,0);if(C.at(-1)-C[0]<=14*h)return{E,genuine:false}}return{E,genuine:true}}
let all=0,gen=0,viol=0,genMaxN=-1n,genMaxD=1n,win=null,allN=-1n,allD=1n,allWin=null,first=null,sm=0,tailCount=0;
for(let [mask,num,weight,cut,ci,cv] of R.bank){let A=Array.from({length:k},(_,i)=>i),cc=Array(k).fill(0);for(let j=0;j<ci.length;j++)cc[Math.floor(ci[j]/(7*N))]+=Math.abs(cv[j]);if(Math.max(...cc)*D*D/4>Number.MAX_SAFE_INTEGER)throw Error('potential inexact');
for(let d=2;d<cut;d++){
let K=Array(k).fill(0),f=F[d];for(let j=0;j<ci.length;j++){let ind=ci[j],i=Math.floor(ind/(7*N));K[i]+=cv[j]*f[ind]}let p=Pd[d],n=BigInt(num)*BigInt(d)*p;for(let i=1;i<k;i++)n+=BigInt(K[i])*Fac[d][i];let den=baseDen*BigInt(d)*p;all++;
if(!(n>=0n&&n<=den))throw Error('bad p0');
let E=A.map(i=>d*i+((mask>>i)&1)),rr=reduction(E);
if(n*allD>allN*den){allN=n;allD=den;allWin=[d,mask,E,rr]}
if(rr.genuine){gen++;if(n*genMaxD>genMaxN*den){genMaxN=n;genMaxD=den;win=[d,mask,E,rr]};if(n*qden>den*qnum){viol++;if(!first)first=[d,mask,E,n.toString(),den.toString()]}}
}}
let a=G(allN,allD),b=G(genMaxN,genMaxD);return{k,patt:R.patt,lim:R.max,maxCut:R.maxCut,finite:all,genuine:gen,viol,maxAll:(allN/a)+'/'+(allD/a),allWin,maxGenuine:(genMaxN/b)+'/'+(genMaxD/b),win,first}}

function census(W){const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return a};const lcm=(a,b)=>a/gcd(a,b)*b;const pop=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24};let D=7;for(let i=1;i<=W;i++)D=lcm(D,7*i);const P=1<<W,full=P-1,T=new Float64Array(P),walls=[...new Set([0,D,...Array.from({length:W},(_,j)=>j+1).flatMap(i=>Array.from({length:7*i-1},(_,j)=>(D/(7*i))*(j+1)))])].sort((a,b)=>a-b);
for(let j=1;j<walls.length;j++){let a=walls[j-1],b=walls[j],len=b-a,m=a+b,ss=Array(7).fill(0);for(let i=1;i<=W;i++){let s=Math.floor(7*i*m/(2*D))%7;ss[s]|=1<<(i-1)}let masks=Array(64).fill(0);for(let s=0;s<64;s++){if(s){let bit=s&-s;let n=31-Math.clz32(bit);masks[s]=masks[s-bit]|ss[n+1]}T[full^masks[s]]+=(pop(s)%2?-len:len)}}
for(let b=1;b<P;b*=2)for(let i=0;i<P;i+=b*2)for(let j=i;j<i+b;j++)T[j]+=T[j+b];
let rows=Array.from({length:7},()=>({genuine:{n:0,max:-1,w:null},one:{n:0,max:-1,w:null},multiple:{n:0,max:-1,w:null},origSlack:{n:0,max:-1,w:null},deep:{n:0,max:-1,w:null},sourceBoundary:{n:0,max:-1,w:null},byWidth:{}}));let q=[0,0,0,0,0,0,0,0,289/1470,621/1715,1229/2744,65599/123480,14873/24696,872189/1358280];let maxabove=[];let overByK={};let prim=0;
function test(row,v,E){row.n++;if(v>row.max){row.max=v;row.w=E}}
for(let mask=1<<14;mask<P;mask++){let k=pop(mask)+1;if(k<8||k>13)continue;let E=[0];for(let x=mask;x;){let b=x&-x,j=32-Math.clz32(b);E.push(j);x-=b}let g=E.reduce(gcd,0);if(g!==1)continue;let w=E[k-1],B=E.filter(x=>x<=14),r=k-B.length,nonblock=B.some((x,i)=>x!==i),R=rows[k-8],v=T[mask],n=0;if(v<0||v>D||!Number.isInteger(v))throw Error("nonexact");prim++;
let Gp=Array(k).fill(0),Gs=Array(k).fill(0);for(let i=1;i<k;i++)Gp[i]=gcd(Gp[i-1],E[i]-E[i-1]);for(let i=k-2;i>=0;i--)Gs[i]=gcd(Gs[i+1],E[i+1]-E[i]);
if((w-E[1])<=14*Gs[1])n++;if(E[k-2]<=14*Gp[k-2])n++;for(let i=1;i<k-1;i++){let h=gcd(gcd(Gp[i-1],Gs[i+1]),E[i+1]-E[i-1]);if(w<=14*h)n++}
let key=n===0?'genuine':n===1?'one':'multiple';test(R[key],v,E);if(!R.byWidth[w])R.byWidth[w]={n:0,max:-1,w:null};if(!n){test(R.byWidth[w],v,E);if(v/D>q[k]){overByK[k]=(overByK[k]||0)+1;maxabove.push([k,E,v/D,q[k]])}};
if(r>=3||nonblock)test(R.origSlack,v,E);if(r>=3&&w<=(k<=9?24:21)&&k<=10)test(R.deep,v,E);if(r<=2&&nonblock&&w<=26)test(R.sourceBoundary,v,E)
}
function frac(n,d){if(n<0)return null;let g=gcd(n,d);return n/g+"/"+d/g}
for(let R of rows){for(let [k,v] of Object.entries(R)){if(k==='byWidth'){for(let t of Object.values(v))t.max=frac(t.max,D)}else v.max=frac(v.max,D)}}
return {D,W,walls:walls.length,prim,rows:rows.slice(0,6),genuineOverQ:maxabove.slice(0,30),numOverQ:maxabove.length,overByK}}
function markCompiler(k,W){const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},pop=x=>{let n=0;while(x){n++;x&=x-1}return n};const R=new Map(),byM={};let marks=0,formula=0;
const C=(d,N)=>{let n=0;for(let i=1;i<=N;i++)if(gcd(d,i)===1)n++;return n};
function add(E){let a=E.sort((a,b)=>a-b);if(a.at(-1)<=14)return;marks++;let key=a.join(',');R.set(key,(R.get(key)||0)+1)}
for(let mask=0;mask<1<<14;mask++){if(pop(mask)!==k-2)continue;let B=[0,...Array.from({length:14},(_,i)=>i+1).filter((x,i)=>mask>>i&1)];if(B.reduce(gcd,0)!==1)continue;let m=B.at(-1);byM[m]=(byM[m]||0)+1;for(let d=1;d*m<=W;d++){let X=B.map(b=>d*b);formula+=C(d,W)+C(d,W-d*m)-(d===1?k-2:0);for(let x=1;x<=W;x++)if(gcd(d,x)===1&&!X.includes(x))add([...X,x]);for(let a=1;a<=W-d*m;a++)if(gcd(d,a)===1)add([0,...X.map(x=>x+a)])}}
let one=0,multi=0,maxWidth=0,wm=null,counts={};for(let [s,c] of R){counts[c]=(counts[c]||0)+1;if(c===1)one++;else{multi++;let A=s.split(',').map(Number);if(A.at(-1)>maxWidth){maxWidth=A.at(-1);wm=A}}}
let l=360360,n=Object.entries(byM).reduce((a,[m,b])=>a+(l/m)*b,0),g=gcd(n,l);return{k,W,marks,formula,one,multi,maxWidth,wm,counts,byM,sum:(n/g)+'/'+(l/g)}
}
function p0Direct(E){const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a},lcm=(a,b)=>a/gcd(a,b)*b;let A=E.filter(e=>e).map(BigInt),L=A.reduce(lcm,1n),D=7n*L,W=new Set([0n,D]);for(let e of A){let step=L/e;for(let j=0n;j<=7n*e;j++)W.add(j*step)}W=[...W].sort((a,b)=>a<b?-1:a>b?1:0);let p=0n;for(let j=1;j<W.length;j++){let m=W[j-1]+W[j],mask=1;for(let e of A)mask|=1<<Number((e*m/(2n*L))%7n);if(mask===127)p+=W[j]-W[j-1]}let g=gcd(p,D);return[p/g,D/g]}
function assert(v,s){if(!v)throw Error(s)}
const R=census(24),expected=[[277450,"929/5390",56792,"82169/366520",7631,"23827/105105","23827/105105","1217/5880"],[660115,"7328/24255",65019,"157/420",6838,"437/1176","157/420","157/420"],[1244115,"1301/2940",56104,"6005/12936",5063,"233/490","233/490","36907/83790"],[1920446,"463/882",36740,"1943/3528",3003,"1207/2205","1943/3528",null],[2476309,"238949/388080",18094,"4973/7920",1365,"21907/35280","4973/7920",null],[2697094,"29231/43120",6515,"863/1260",455,"12029/17640","863/1260",null]];
assert(R.prim===9539148,"primitive count");assert(R.overByK[12]===7&&R.overByK[13]===220&&R.numOverQ===227,"Q exceptions");
R.rows.forEach((x,j)=>{let z=[x.genuine.n,x.genuine.max,x.one.n,x.one.max,x.multiple.n,x.multiple.max,x.origSlack.max,x.deep.max];assert(JSON.stringify(z)===JSON.stringify(expected[j]),"width24");console.log(j+8,z);});
const A=[8,9,10,11,12,13].map(checkPrefix), ex=[[119,"841/7056",14,716,0,"31/231","37/308"],[246,"92339/352800",16,1442,0,"1291/4760","1291/4760"],[501,"7895/19208",21,3474,0,"31327/75460","31327/75460"],[1012,"23557/48020",23,7780,0,"15019/30380","15019/30380"],[2035,"14085881/24893568",27,17211,0,"40739/71400","40739/71400"],[4082,"55931399/88905600",34,39008,0,"1134409/1793400","1134409/1793400"]];
A.forEach((x,j)=>{let z=[x.patt,x.lim,x.maxCut,x.finite,x.viol,x.maxAll,x.maxGenuine];assert(JSON.stringify(z)===JSON.stringify(ex[j]),"binary tracks");console.log(j+8,z);});
const marks=[[8,72214,56792,7631,31,"85124191/360360"],[9,78742,65019,6838,29,"95025779/360360"],[10,66236,56104,5063,28,"81627841/360360"],[11,42746,36740,3003,20,"26821147/180180"],[12,20824,18094,1365,19,"4419631/60060"],[13,7425,6515,455,18,"318475/12012"]];for(let [k,m,o,mu,w,s] of marks){let a=markCompiler(k,14),b=markCompiler(k,24),c=markCompiler(k,40);assert(b.formula-a.formula===m&&b.marks===m&&b.one===o&&b.multi===mu&&c.maxWidth===w&&a.sum===s,"marked compiler");console.log("marked",k,m,o,mu,w,s);}
let ct=0;for(let j=0;j<6;j++){for(let key of ["genuine","one","multiple","origSlack","deep","sourceBoundary"]){let x=R.rows[j][key];if(!x.w)continue;let [p,q]=p0Direct(x.w);assert(p+"/"+q===x.max,"direct census witness");ct++;}for(let [w,m] of [[A[j].allWin,A[j].maxAll],[A[j].win,A[j].maxGenuine]]){let [p,q]=p0Direct(w[2]);assert(p+"/"+q===m,"direct binary witness");ct++;}}
console.log("exact direct witnesses",ct,"genuine exceptions to Q",R.overByK);
