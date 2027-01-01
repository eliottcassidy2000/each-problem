const text=x=>console.log(JSON.stringify(x)),store=()=>{};
const C=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}, assert=(x,m)=>{if(!x)throw Error(m)};
const floorPoly=(q,t)=>C(q-4,t-1)+BigInt(2*q-4)*C(q-4,t-2)+C(q-4,t-3);
let maskChecks=0,tupleReads=0;
for(let q of [5,7,11,13]){let sums=Array.from({length:q+1},()=>Array(q).fill(0));for(let mask=1;mask<1<<q;mask+=2){let T=[];for(let i=0;i<q;i++)if(mask>>i&1)T.push(i);for(let a of T)for(let b of T)for(let c of T){sums[T.length][(a+b-c+q)%q]++;tupleReads++}maskChecks++}
 for(let t=1;t<=q;t++){assert(sums[t].slice(1).every(x=>x===sums[t][1]),'cyclotomic invariance');assert(BigInt(sums[t][0]-sums[t][1])===floorPoly(q,t),'moment formula')}}
let S=[],shapeChecks=0,eqchecks=0;for(let mask=1;mask<512;mask+=2)S.push(Array.from({length:9},(_,i)=>i).filter(i=>mask>>i&1));
const schur=(B,A,M)=>{let E=B.concat(A.map(x=>x+M)), s=new Set(E),hi=new Set(A.map(x=>x+M)),ct=0;for(let a of E)for(let b of E)if(s.has(a+b)&&Number(hi.has(a))+Number(hi.has(b))+Number(hi.has(a+b))!==0&&Number(hi.has(a))+Number(hi.has(b))+Number(hi.has(a+b))!==3)ct++;return ct};
const en=(A,B)=>{let sums=new Map;for(let a of A)for(let b of B)sums.set(a+b,(sums.get(a+b)||0)+1);return [...sums.values()].reduce((s,x)=>s+x*x,0)};
const ap=A=>A.length<=2||A.every((x,i)=>x===A[0]+i*(A[1]-A[0]));
for(let B of S)for(let A of S){let p=B.length,r=A.length,b=p-1,ell=Math.min(b,r-1),cross=0,inside=0;for(let i=0;i<r;i++)for(let j=0;j<i;j++)if(B.includes(A[i]-A[j]))cross++;for(let i=1;i<p;i++)for(let j=1;j<i;j++)if(B.includes(B[i]+B[j]))inside++;
let M=17,E=B.concat(A.map(x=>x+M));assert(schur(B,A,M)===2*r+2*cross,'cross schur');
let mixed=en(B,A),literal=en(E,E)-en(B,B)-en(A,A);assert(literal===4*mixed,'mixed energy');
let bound=ell*r-ell*(ell+1)/2;assert(cross<=bound && inside<=Math.floor((b-1)**2/4),'bound');
if(b>=1&&b<r-1&&cross===bound){assert(ap(A)&&ap(B)&&A[1]-A[0]===B[1]-B[0],'Schur equality');eqchecks++}
let eb=p*r;for(let j=1;j<Math.min(p,r);j++)eb+=2*(p-j)*(r-j);assert(mixed<=eb,'energy bound');
if(p>=2&&r>=2&&mixed===eb){assert(ap(A)&&ap(B)&&A[1]-A[0]===B[1]-B[0],'energy equality');eqchecks++}
shapeChecks++}
let thresholds=[];for(let q of [5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]){let P=Array.from({length:q},(_,t)=>floorPoly(q,t));let v=m=>P.reduce((a,n,t)=>a+(t?BigInt((-1)**(q-t))*n*BigInt(t)**BigInt(m):0n),0n);let m=q-4;while(v(m)>0n)m++;thresholds.push([q,m+3,m+4,v(m)===0n]);}
text({maskChecks,tupleReads,shapeChecks,eqchecks,thresholds});store("s9replayResults",{maskChecks,tupleReads,shapeChecks,eqchecks,thresholds});