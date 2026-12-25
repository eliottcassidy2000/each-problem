function census(n){
let pairs=[];for(let y=0;y<n-2;y++)for(let x=n-1;x>=y+2;x--)pairs.push([x,y]);let m=pairs.length,N=1<<m,keys=new Uint32Array(N),deg=new Int32Array(n),base=n+1,pow=Array.from({length:n},(_,i)=>base**i);
for(let i=1;i<n;i++)deg[i]++;for(let[x,y]of pairs)deg[y]++;
function hist(){return deg.reduce((a,d)=>a+pow[d],0)}
function sq(k){let t=0;for(let d=0;d<n;d++){t+=(k%base)*(2*d-(n-1))**2;k=Math.floor(k/base)}return t}
keys[0]=hist();let prev=0;for(let k=1;k<N;k++){let g=k^(k>>1),bit=31-Math.clz32(g^prev),[x,y]=pairs[bit],d=(g>>bit&1)?1:-1;deg[x]+=d;deg[y]-=d;keys[g]=hist();prev=g}
let lev=[...new Set(keys)].sort((a,b)=>sq(a)-sq(b)||a-b),idx=new Map(lev.map((v,i)=>[v,i])),D=lev.length,ord=new Uint16Array(N),count=new Float64Array(D);for(let k=0;k<N;k++){ord[k]=idx.get(keys[k]);count[ord[k]]++}
const G=lev.filter(x=>sq(x)===sq(lev[0])).length;
let A=Array.from({length:D},()=>new Float64Array(D));
for(let z=0;z<N;z++)for(let i=0;i<m;i++){let a=ord[z],b=ord[z^(1<<i)];if(a!==b){A[a][a]++;A[a][b]--}}
let K=D-G,B=Array.from({length:K},(_,i)=>[...A[i+G].slice(G),Number(i===K-1)]);for(let i=0;i<K;i++){let v=B[i][i];if(!(v>0))throw Error("pivot");for(let j=i;j<=K;j++)B[i][j]/=v;for(let z=0;z<K;z++)if(z!==i){let v=B[z][i];for(let j=i;j<=K;j++)B[z][j]-=v*B[i][j]}}
let Q=1000000000000, U=[...Array(G).fill(0),...B.map(v=>Math.round(v[K]*Q))],raw=new Float64Array(N),rs=0,ground=[];
for(let z=0;z<N;z++){let a=ord[z];if(a<G){ground.push(z);continue}let rr=(a===D-1?Q:0);for(let i=0;i<m;i++)rr-=U[a]-U[ord[z^(1<<i)]];if(!Number.isSafeInteger(rr))throw Error("residual");raw[z]=rr;rs+=rr;if(!Number.isSafeInteger(rs))throw Error("total")}
let share=Math.trunc(-rs/ground.length),rem=-rs-share*ground.length;
for(let i=0;i<ground.length;i++)raw[ground[i]]=share+(i<Math.abs(rem)?Math.sign(rem):0);
const rawOriginal=new Float64Array(raw);let boundAbs=raw.reduce((s,x)=>s+Math.abs(x),0);if(!Number.isSafeInteger(boundAbs))throw Error("bounds");
for(let step=1;step<N;step*=2)for(let i=0;i<N;i+=2*step)for(let j=i;j<i+step;j++){let a=raw[j],b=raw[j+step];raw[j]=a+b;raw[j+step]=a-b}
if(raw[0]!==0)throw Error("mean");
let sums=Array(m+1).fill(0n);for(let h=1;h<N;h++){let pc=0,v=h;while(v){v&=v-1;pc++}let z=BigInt(raw[h]);sums[pc]+=z*z}
let den=BigInt(N)*BigInt(Q)**2n,ceil=(a,b)=>(a+b-1n)/b,scale=10n**12n,upper=sums.reduce((s,x,j)=>j?s+ceil(x*scale,den*2n*BigInt(j)):s,0n);
let en=0n;for(let i=0;i<D;i++)for(let j=i+1;j<D;j++)en+=BigInt(-A[i][j])*BigInt(U[i]-U[j])**2n;
let num=(2n*BigInt(Q)*BigInt(U.at(-1))-en)*scale,denlo=BigInt(Q)**2n;
if(num<0n)throw Error("lower");let lower=num/denlo;

// approximate Green vector to choose a set of literal same-class constraints. Only final integer certificate is trusted.
let gf=new Float64Array(raw);
const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s};
for(let h=1;h<N;h++)gf[h]/=2*pop(h);
for(let step=1;step<N;step*=2)for(let i=0;i<N;i+=2*step)for(let j=i;j<i+step;j++){let a=gf[j],b=gf[j+step];gf[j]=a+b;gf[j+step]=a-b}
for(let z=0;z<N;z++)gf[z]/=N;
const comb=(a,b)=>{if(b<0||b>a)return 0;let s=1;for(let i=1;i<=b;i++)s=s*(a-i+1)/i;return s};
const green=Array.from({length:m+1},(_,d)=>{let z=0;for(let h=1;h<=m;h++){let c=0;for(let j=0;j<=h;j++)c+=(-1)**j*comb(d,j)*comb(m-d,h-j);z+=c/(2*h)}return z/N});
const ker=(x,y)=>green[pop(x^y)];
let cand=[],pairmap=new Map(pairs.map(([x,y],i)=>[x*n+y,i]));
function arc(z,a,b){if(a===b)return false;if(b===a+1)return false;if(a===b+1)return true;let bit=pairmap.get(Math.max(a,b)*n+Math.min(a,b));return a<b?!(z>>bit&1):!!(z>>bit&1)}
function moved(z,perm){
 for(let i=0;i<n-1;i++)if(!arc(z,perm[i+1],perm[i]))return -1;
 let v=0;for(let i=0;i<m;i++){let [x,y]=pairs[i];if(arc(z,perm[x],perm[y]))v|=1<<i}return v;
}
function scan(z){
 for(let i=0;i<n-2;i++)for(let dir of [1,2]){
  let perm=Array.from({length:n},(_,i)=>i);
  for(let j=0;j<3;j++)perm[i+j]=i+((j+dir)%3);
  let v=moved(z,perm);if(v<0||v===z)continue;
  if(keys[z]!==keys[v])throw Error("same score invariant");
  let diff=gf[z]-gf[v],d=2*(green[0]-ker(z,v));
  cand.push([diff*diff/d,z,v,diff]);
 }
}
if(n>=6){for(let z=0;z<N;z++)if(pop(z)<=4){scan(z);scan((N-1)^z)}
let seed=123456789;for(let q=0;q<40000;q++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;scan(seed&(N-1))}
}
// Include ground pair constraints: same zero voltage even if not same isomorphism type.
let gg=ground.slice().sort((a,b)=>gf[a]-gf[b]);let L=Math.min(200,Math.floor(gg.length/2));
for(let i=0;i<L;i++){let z=gg[i],v=gg[gg.length-1-i],diff=gf[z]-gf[v],d=2*(green[0]-ker(z,v));if(d>0)cand.push([diff*diff/d,z,v,diff])}
cand.sort((a,b)=>b[0]-a[0]);const par=new Map;function root(x){if(!par.has(x))par.set(x,x);while(par.get(x)!==x)x=par.get(x);return x}
let chosen=[];for(let c of cand){if(c[0]<1e-15)break;let u=root(c[1]),v=root(c[2]);if(u===v)continue;par.set(u,v);chosen.push(c);if(chosen.length>=192)break}
let J=chosen.length;
let mat=chosen.map(([_,x,y,diff])=>[...chosen.map(([__,u,v])=>ker(x,u)-ker(x,v)-ker(y,u)+ker(y,v)),diff]);
for(let i=0;i<J;i++){let v=mat[i][i];if(!(v>0))throw Error("constraint pivot");for(let j=i;j<=J;j++)mat[i][j]/=v;for(let z=0;z<J;z++)if(z!==i){let v=mat[z][i];for(let j=i;j<=J;j++)mat[z][j]-=v*mat[i][j]}}
raw.set(rawOriginal);
for(let i=0;i<J;i++){let d=Math.round(mat[i][J]),[,x,y]=chosen[i];raw[x]-=d;raw[y]+=d;if(!Number.isSafeInteger(raw[x])||!Number.isSafeInteger(raw[y]))throw Error("optimal residual int")};
let abs2=raw.reduce((s,x)=>s+Math.abs(x),0);if(!Number.isSafeInteger(abs2))throw Error("new bound");
for(let step=1;step<N;step*=2)for(let i=0;i<N;i+=2*step)for(let j=i;j<i+step;j++){let a=raw[j],b=raw[j+step];raw[j]=a+b;raw[j+step]=a-b}
if(raw[0]!==0)throw Error("new mean");
let newsum=Array(m+1).fill(0n);for(let h=1;h<N;h++){let z=BigInt(raw[h]);newsum[pop(h)]+=z*z}
let upper2=newsum.reduce((s,x,j)=>j?s+ceil(x*scale,den*2n*BigInt(j)):s,0n);

return {n,D,G,J,candidates:cand.length,upper2:String(upper2),upperTotal2:String(lower+upper2+1n),ground:ground.length,lower:String(lower),upperGap:String(upper),upperTotal:String(lower+upper+1n),rs,boundAbs};
}
for(let n of [4,5,6,7,8])console.log(census(n));