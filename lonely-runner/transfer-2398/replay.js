const text=x=>console.log(JSON.stringify(x)),store=()=>{},load=k=>k==='s15zeroAP'?[{z:[5,6,11,12,13,14,17,18,19,22,23,24,26,28,29,30,35,38,39,41,43,44,45,46,47,49,52,54,55,57,58,61]}]:null;
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),N=1<<14,pop=new Uint8Array(N),mask=new Uint8Array(N),h=new Float64Array(N*64),z=new Float64Array(N*64);for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);let P=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)P.add(j*D/(7*e));let bp=[...P].sort((a,b)=>a-b);
for(let i=0;i<bp.length-1;i++){let u=bp[i],v=bp[i+1],x=u+v,m=Array.from({length:14},(_,j)=>1<<Math.floor((j+1)*x/(2*D/7))%7);mask[0]=1;for(let s=1;s<N;s++){let b=s&-s;mask[s]=mask[s^b]|m[31-Math.clz32(b)];h[s*64+((127^mask[s])>>1)]+=v-u}}
let Z=load("s15zeroAP")[0].z,pc=x=>{let c=0;while(x){x&=x-1;c++}return c},ev=Z.filter(x=>pc(x)%2===0),od=Z.filter(x=>pc(x)%2===1);
function* multi(A,n,start=0,arr=[]){if(!n){yield arr;return}for(let i=start;i<A.length;i++)yield*multi(A,n-1,i,arr.concat(A[i]))}
const key=xs=>Array.from({length:6},(_,i)=>xs.reduce((a,x)=>a+((x>>i)&1),0)).join(","),MP=new Map;for(let a of multi(ev,3)){let k=key(a);if(!MP.has(k))MP.set(k,[]);MP.get(k).push(a)}
let bank=[];for(let b of multi(od,4)){let p=MP.get(key(b));if(p)for(let a of p){let wt=new Map;for(let m of a.concat(b))wt.set(m,(wt.get(m)||0)+1);bank.push({a,b,wt:[...wt]})}}
let S=[];for(let k=8;k<=11;k++){let ap=(1<<(k-1))-1;for(let s=1;s<N;s++)if(pop[s]===k-1)S.push({s,k,slack:h[ap*64]-h[s*64]})}
S.sort((a,b)=>a.slack-b.slack);let good=[],best=null,allChecks=0;for(let r of bank){let max=0,beater=null,num=0;for(let {s,k,slack} of S){let v=-slack;for(let [m,w]of r.wt)v+=w*h[s*64+m];if(v>0)num++;if(v>max){max=v;beater={s,k}}allChecks++;if(best&&max>best.max)break}if(max===0)good.push(r);if(!best||max<best.max)best={...r,max,beater,num}}
text({certificates:bank.length,shapes:S.length,good:good.length,first:good[0],best,allChecks});store("s16certs",{certificates:bank.length,shapes:S.length,good:good.length,first:good[0],best,allChecks,bank})
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,D=7*Array.from({length:16},(_,i)=>i+1).reduce(lcm,1),N=1<<16,pop=new Uint8Array(N),mask=new Uint8Array(N),h=new Float64Array(N*64),z=new Float64Array(N*64);for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);let P=new Set([0,D]);for(let e=1;e<=16;e++)for(let j=1;j<7*e;j++)P.add(j*D/(7*e));let bp=[...P].sort((a,b)=>a-b);
for(let i=0;i<bp.length-1;i++){let u=bp[i],v=bp[i+1],x=u+v,m=Array.from({length:16},(_,j)=>1<<Math.floor((j+1)*x/(2*D/7))%7);mask[0]=1;for(let s=1;s<N;s++){let b=s&-s;mask[s]=mask[s^b]|m[31-Math.clz32(b)];h[s*64+((127^mask[s])>>1)]+=v-u}}
let atoms=[0,23,30,43,11,19,22,44],maxH={8:16,9:15,10:14,11:14,12:14,13:14},out=[];let E=s=>[0,...Array.from({length:16},(_,i)=>i+1).filter(e=>s>>(e-1)&1)];for(let k=8;k<=13;k++){let ap=(1<<(k-1))-1,top=h[ap*64],best=top,bestS=ap,beat=0,ties=0,count=0,beatTruth=0;for(let s=1;s<(1<<maxH[k]);s++)if(pop[s]===k-1){let e=E(s);if(e.reduce(gcd,0)!==1)continue;count++;let v=atoms.reduce((a,m)=>a+h[s*64+m],0);if(v>top)beat++;if(v===top)ties++;if(h[s*64]>top)beatTruth++;if(v>best){best=v;bestS=s}}out.push({k,count,beat,ties,beatTruth,top,best,E:E(bestS)})}
text({D,cells:bp.length-1,out});store("s16pinWide",{D,cells:bp.length-1,out});
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,mod=(a,b)=>(a%b+b)%b,gB=(a,b)=>b?gB(b,a%b):a, norm=(n,d)=>{let g=gB(n<0n?-n:n,d);return [n/g,d/g]},str=x=>x[0]+"/"+x[1],cmp=(a,b)=>a[0]*b[1]>b[0]*a[1]?1:a[0]*b[1]<b[0]*a[1]?-1:0;
function base(B){let D=7*B.slice(1).reduce(lcm,1), grid=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)grid.add(j*D/(7*e));let bp=[...grid].sort((a,b)=>a-b),rows=[];for(let i=0;i<bp.length-1;i++){let l=bp[i],r=bp[i+1],v=l+r,mask=0;for(let e of B)mask|=1<<Math.floor(7*mod(e*v,2*D)/(2*D));rows.push([l,r,127^mask])}return{D,rows}}
function fast(A){let Q=7*A.reduce(lcm,1),grid=new Set([0,Q]);for(let e of A)for(let j=1;j<7*e;j++)grid.add(j*Q/(7*e));let bp=[...grid].sort((a,b)=>a-b),rows=[];for(let i=0;i<bp.length-1;i++){let l=bp[i],r=bp[i+1],v=l+r,mask=0;for(let e of A)mask|=1<<Math.floor(7*mod(e*v,2*Q)/(2*Q));rows.push([l,r,mask])}let cache=new Map;return{Q,profile(missing){if(cache.has(missing))return cache.get(missing);let sum=0,pre=[0];for(let [l,r,mask]of rows){if([0,23,30,43,11,19,22,44].includes((missing&~mask)>>1))sum+=r-l;pre.push(sum)}let lo=0,hi=0;for(let i=0;i<bp.length;i++){let v=pre[i]*Q-bp[i]*sum;lo=Math.min(lo,v);hi=Math.max(hi,v)}let o={sum,osc:hi-lo,G(r,D){let x=r*Q;let i=0,j=bp.length-1;while(i+1<j){let m=(i+j)>>1;if(bp[m]*D<=x)i=m;else j=m}let num=pre[i]*D+([0,23,30,43,11,19,22,44].includes((missing&~rows[i][2])>>1)?x-bp[i]*D:0);return num-r*sum }};cache.set(missing,o);return o}}}
let caps={8:[2243n,5880n],9:[1979n,4004n],10:[55n,91n],11:[66n,91n],12:[6n,7n],13:[1n,1n]},res=[],totChecks=0,totRows=0;
function compiled(B,A){let b=base(B),f=fast(A),D=b.D,Q=f.Q,phi=0,osc=0,terms=[],prev=0;for(let [l,r,m]of b.rows){let v=f.profile(m);phi+=(r-l)*v.sum;osc+=v.osc;if(prev!==m&&l>0)terms.push([l,prev,m]);prev=m}return{D,Q,phi:norm(BigInt(phi),BigInt(D*Q)),osc,terms,actual(d){let z=0;for(let [x,L,R]of terms){let t=mod(d*x,D);z+=f.profile(L).G(t,D)-f.profile(R).G(t,D)}return norm(BigInt(phi)*BigInt(d)+BigInt(z),BigInt(D*Q)*BigInt(d))}}}
function raw(E){let pts=new Map([["0",[0,1]],["1",[1,1]]]);for(let e of E)if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e);pts.set(j/g+"/"+e*7/g,[j/g,e*7/g])}let bp=[...pts.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),D=bp.reduce((a,v)=>a/gB(a,BigInt(v[1]))*BigInt(v[1]),1n),s=0n;for(let i=0;i<bp.length-1;i++){let [a,b]=bp[i],[c,d]=bp[i+1],x=a*d+c*b,y=2*b*d,mask=0;for(let e of E)mask|=1<<Math.floor(7*mod(e*x,y)/y);if(mask===127)s+=D/BigInt(d)*BigInt(c)-D/BigInt(b)*BigInt(a)}return norm(s,D)}
let g=new Set([0,23,30,43,11,19,22,44]),targets={8:[481n,1470n],9:[2447n,5880n],10:[8899n,17640n],11:[1n,1n]},out=[];
function directG(E){let b=base(E),s=0;for(let [l,r,m]of b.rows)if(g.has(m>>1))s+=r-l;return norm(BigInt(s),BigInt(b.D))}
for(let k=8;k<=11;k++){let target=directG(Array.from({length:k},(_,i)=>i)),rows=0,checks=0,maxCut=0,fail=[],frozenFail=0,top=[0n,1n],winner;
for(let mask=0;mask<1<<14;mask++){let B=[0,...Array.from({length:14},(_,i)=>i+1).filter(a=>mask>>(a-1)&1)];if(B.length!==k-1)continue;let s=compiled(B,[1]),margin=norm(target[0]*s.phi[1]-s.phi[0]*target[1],target[1]*s.phi[1]);rows++;
if(margin[0]<=0n){frozenFail++;if(fail.length<10)fail.push({B,kind:'frozen',phi:str(s.phi)});continue}
let cut=Number(BigInt(s.osc)*margin[1]/(BigInt(s.Q*s.Q)*margin[0]))+1;maxCut=Math.max(maxCut,cut);
for(let f=15;f<cut;f++){let v=s.actual(f);checks++;if(cmp(v,top)>0){top=v;winner={B,f}}if(cmp(v,target)>0&&fail.length<10)fail.push({B,f,v:str(v)})}}
out.push({k,target:str(target),rows,checks,maxCut,frozenFail,fail,top:str(top),winner});text(out.at(-1))}
store("s16singleFar",out);
}
