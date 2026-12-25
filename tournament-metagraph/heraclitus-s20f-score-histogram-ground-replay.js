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

// Optimize ground residual (zero-sum corrections supported on the actual grounded set).
function wht(x){for(let step=1;step<N;step*=2)for(let i=0;i<N;i+=2*step)for(let j=i;j<i+step;j++){let a=x[j],b=x[j+step];x[j]=a+b;x[j+step]=a-b}}
let pc=new Uint8Array(N);for(let h=1;h<N;h++)pc[h]=pc[h>>1]+(h&1);
function Green(x){let g=new Float64Array(x);wht(g);g[0]=0;for(let h=1;h<N;h++)g[h]/=2*pc[h];wht(g);for(let h=0;h<N;h++)g[h]/=N;return g}
let iterations=n>=8?24:12;
for(let it=0;it<iterations;it++){
 let g=Green(raw),mean=ground.reduce((s,x)=>s+g[x],0)/ground.length,d=new Float64Array(N),num=0;
 for(let x of ground){d[x]=g[x]-mean;num+=d[x]*d[x]}
 if(num<1)break;
 let gd=Green(d),den=ground.reduce((s,x)=>s+d[x]*gd[x],0);if(!(den>0))break;
 let alpha=num/den;if(!Number.isFinite(alpha))throw Error("step");
 let adjust=ground.map(x=>Math.round(alpha*d[x])),rs2=adjust.reduce((s,x)=>s+x,0);
 if(!Number.isSafeInteger(rs2))throw Error("adjust sum");
 let share2=Math.trunc(rs2/ground.length),rem2=rs2-share2*ground.length;
 for(let i=0;i<ground.length;i++){raw[ground[i]]-=adjust[i]-share2-(i<Math.abs(rem2)?Math.sign(rem2):0);if(!Number.isSafeInteger(raw[ground[i]]))throw Error("adjust");}
}

let boundAbs=raw.reduce((s,x)=>s+Math.abs(x),0);if(!Number.isSafeInteger(boundAbs))throw Error("bounds");
for(let step=1;step<N;step*=2)for(let i=0;i<N;i+=2*step)for(let j=i;j<i+step;j++){let a=raw[j],b=raw[j+step];raw[j]=a+b;raw[j+step]=a-b}
if(raw[0]!==0)throw Error("mean");
let sums=Array(m+1).fill(0n);for(let h=1;h<N;h++){let pc=0,v=h;while(v){v&=v-1;pc++}let z=BigInt(raw[h]);sums[pc]+=z*z}
let den=BigInt(N)*BigInt(Q)**2n,ceil=(a,b)=>(a+b-1n)/b,scale=10n**12n,upper=sums.reduce((s,x,j)=>j?s+ceil(x*scale,den*2n*BigInt(j)):s,0n);
let en=0n;for(let i=0;i<D;i++)for(let j=i+1;j<D;j++)en+=BigInt(-A[i][j])*BigInt(U[i]-U[j])**2n;
let num=(2n*BigInt(Q)*BigInt(U.at(-1))-en)*scale,denlo=BigInt(Q)**2n;
if(num<0n)throw Error("lower");let lower=num/denlo;
return {n,D,G,ground:ground.length,lower:String(lower),upperGap:String(upper),upperTotal:String(lower+upper+1n),rs,boundAbs};
}
for(let n of [4,5,6,7,8])console.log(census(n));