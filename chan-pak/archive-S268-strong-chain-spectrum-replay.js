// Run with node. Exact compressed strong-chain bins and literal word comparisons.
const H=[215n,179n,245n,201n],Q=[13064n,11456n,14888n,12864n],L=[747n,745n,915n,913n],R=[375n,311n,339n,275n];
function choose(n,r){if(n<0||r<0||r>n)return 0n;let v=1n;for(let j=1;j<=r;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}
function comp(n,r){return r===0?(n===0?1n:0n):choose(n-1,r-1)}
let ratios=[];for(let u=0;u<2;u++)for(let v=0;v<2;v++)for(let w=0;w<2;w++){let f=2*v+w,l=2*u+v,n=L[f]*R[l],d=Q[f]*Q[l];if(ratios.some(([a,b])=>a*d===b*n))throw Error("ratio");ratios.push([n,d])}
function hist(N){let M=new Map(),keys=0,total=0n;for(let n0=0;n0<=N;n0++)for(let k=0;k<=Math.min(n0,N-n0);k++){
 if(k===0&&n0>0&&n0<N)continue;
 let counts=[n0-k,k,k,N-n0-k],hp=counts.reduce((p,e,i)=>p*H[i]**BigInt(e),1n),qp=counts.reduce((p,e,i)=>p*Q[i]**BigInt(e),1n);
 for(let u=0;u<2;u++)for(let v=0;v<2;v++)for(let w=0;w<2;w++){
  let f=2*v+w,l=2*u+v,t=2*k-+(u!==v)-+(v!==w),z=n0-+(v===0),o=N-1-z;if(t<0||t>N-2||(w^(t%2))!==u||z<0||o<0)continue;
  let r0=Math.floor((t+1)/2)+ +((t+1)%2===1&&w===0),r1=t+1-r0,mul=comp(z,r0)*comp(o,r1);if(!mul)continue;
  if(counts[f]===0||counts[l]===0||(f===l&&counts[f]<2))throw Error("boundary");
  let K=hp+qp/Q[f]/Q[l]*L[f]*R[l],s=K.toString();M.set(s,(M.get(s)||0n)+mul);total+=mul;keys++
 }
}
if(total!==1n<<BigInt(N)||keys!==2*N*N-6*N+8)throw Error("sum");return {M,keys}}
let literal=0;for(let N=3;N<=60;N++){let {M,keys}=hist(N);if(N<=16){let brute=new Map();for(let s=0;s<(1<<N);s++){let hp=1n,qp=1n;for(let i=0;i<N;i++){let z=2*(s>>i&1)+(s>>((i+1)%N)&1);hp*=H[z];if(i===0)qp*=L[z];else if(i===N-1)qp*=R[z];else qp*=Q[z]}let key=(hp+qp).toString();brute.set(key,(brute.get(key)||0n)+1n);literal++}if(brute.size!==M.size||[...brute].some(([k,v])=>M.get(k)!==v))throw Error("literal "+N)}
 if(M.size!==keys)throw Error("key collision observed "+N);if(N<=18||N%10===0)console.log(N,keys,M.size);
}
console.log({literal});
