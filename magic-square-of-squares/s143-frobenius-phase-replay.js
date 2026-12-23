// Exact replay for eventual odd-extension phase extinction and small magic arrangements.
function magic(v,m){let z=x=>((x%m)+m)%m;for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){let r=[0,1,2,3].filter(k=>k!==a&&k!==b);for(let s of [-1,1])for(let u of [-1,1]){let x=v[a]*s,y=v[b]*u,f=z(x+y),g=z(2*x+y);for(let k=0;k<2;k++)if((f===z(v[r[k]])||f===z(-v[r[k]]))&&(g===z(v[r[1-k]])||g===z(-v[r[1-k]])))return true}}return false}
let receipts=[];for(let k=1;k<=4;k++){let m=5**k,L=4*5**(k-1),u=[2,2,2,2],v=[1,2,3,4],hits=[];for(let n=1;n<=k+L;n++){if(n>=k&&n<k+L&&n%2&&magic(v,m))hits.push(n%L);let w=v.map((b,i)=>(((i+1)*b-5*u[i])%m+m)%m);u=v;v=w}receipts.push(hits.sort((a,b)=>a-b))}
if(JSON.stringify(receipts)!==JSON.stringify([[1,3],[3,13],[3,53],[]]))throw Error("phase extinction");
function tr(t,n){let a=2n,b=BigInt(t);if(n===0)return a;for(let i=1;i<n;i++){let c=BigInt(t)*b-5n*a;a=b;b=c}return b}
function exact(x){for(let a=0;a<3;a++){if(x.slice(3*a,3*a+3).reduce((s,v)=>s+v,0n)!==0n)return false;if(x[a]+x[a+3]+x[a+6]!==0n)return false}return x[0]+x[4]+x[8]===0n&&x[2]+x[4]+x[6]===0n}
function perm(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}
let ps=perm([1,2,3,4]);for(let n of [1,3]){let sum=0;for(let p of ps)for(let k=0;k<16;k++){let x=p.map((t,i)=>tr(t,n)*(k>>i&1?-1n:1n));let grid=[...x,0n,...x.slice().reverse().map(v=>-v)];if(exact(grid))sum++}if(sum!==8)throw Error("magic census");}console.log(receipts);
