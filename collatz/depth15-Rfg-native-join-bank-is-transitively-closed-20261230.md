# The complete depth-15 equal-count inverse join bank is already transitively closed

30 December 2026. Hadamard's question asks whether the mixed gaps' gcd2 can become an actual gap2 through connected voltage walks. Starting from the [all-word affine-intercept certificate](https://github.com/eliottcassidy2000/each-problem/commit/7c19696a8ed0eb70c558a15de02af54e78dfc711) and [Euclid's depth13](https://github.com/eliottcassidy2000/each-problem/commit/326026d770d7f19c9712a351579580bd792dd07a), this gives an exact finite-bank obstruction, with no bound on the number of joins composed.

**Theorem.** Use the equal-count, same-domain inverse R,f,g word pairs with depth at most15, where R=4x+1, f=(8x−5)/9, g=(2048x−2363)/2187 with their exact odd-integer guards, and join the two actual positive endpoints of every such pair. Then every connected component is a singleton, a complete edge or a complete triangle. The minimum possible positive difference between any two connected distinct integers is exactly102214. Thus gcd2 of the available mixed gaps is not an actual connected gap2, even after arbitrarily many joins in this bank.

## Exact family generation
Each word with counts (u,v,w) has form (P y+H)/M, where P=2^(2u+3v+11w), M=3^(2v+7w). The common odd input cylinder for a pair exists iff their H agree modulo M; its least positive residue y modulo2M is obtained by the inverse of P. Final integrality implies all earlier denominator divisibilities, because later numerator powers of2 are units modulo3, and all additions in the later numerator preserve divisibility already required by the earlier denominator. Parity is automatic for each integral step from odd input. Endpoints thus have common progression step2P. For a positive endpoint in this formal dyadic cylinder, all inverse prefixes and the root are positive: inverse f,g have positive numerators, and inverse R=(x−1)/4 cannot be zero on an odd preceding integer. So the formal bank restricted to positive endpoints is exactly the literal bank, not merely an asymptotic lift.

All unordered pair families (duplicates retained) by depth10..15: 1,5,20,70,226,708. No pairs through9. Total1030, endpoint periods 2^22 through2^77. Already their residues modulo64 are precisely {11,21,45,53,59}; no two have difference2 modulo64.

## Sparse weighted quotient: no nonzero cycle voltage
Work modulo2^29 instead of expanding to 2^77. For each edge cylinder of period2^k≤2^29 include all its projected copies; if k>29 include just its residue edge, knowingly forgetting the additional high-bit restriction. Assign each projected orientation its **actual** endpoint translation, not its reduced residue difference. The graph is an overapproximation of every literal join. Weighted union-find assigns an integer potential to each projected vertex, enforcing pot(B)−pot(A)=B_actual−A_actual. Every one of1298 projected edge copies is consistent. There are467 vertices,255 distinct edges,226 components: 211 two-vertex and 15 three-vertex components. Fourteen of the latter are triangles; the extra path is a projection artifact. Thus every cycle has zero voltage, and any walk between actual endpoints x,y has y−x equal to the difference of their projected potentials. In particular a physical component injects into one quotient component, hence size≤3; no walk can move a vertex to a different integer of the same residue. The least distinct potential separation is102214, attained also by the actual nine-R/four-f pair at y11245 (1840255157,1840357371). This proves the sharp gap floor for every walk.

## Exact transitive closure (no spurious compositions)
For each oriented edge x→x+d, its source cylinder is x≡a modulo2^k. For two outgoing edge cylinders at a common source C, they intersect iff their residues agree modulo2^min(k,l). Their intersection is one cylinder modulo2^max(k,l). Their two endpoints have difference d2−d1. Every direct edge cylinder with that translation pulls back to a source cylinder by subtracting d1 from its own source residue. Coverage of the intersection by those dyadic cylinders is exact: discard disjoint cylinders; if any remaining one is coarser than or equal to the target, the target is covered; otherwise split the target into its two children and check both. Termination follows from the finite maximum exponent. For every compatible outgoing pair with distinct endpoints from distinct family IDs, this exact coverage test passes (1439 tests; no failures). Thus transitive closure adds nothing. The three actual words at y=67 are RRRRRRRRRffRR→223143861, fRRRRRRRRRRRf→221210699, fRRfRRRRRRRRR→221074773. All three pair edges are present. Their direct arithmetic steps satisfy every guard. Hence size3 really occurs.

## Standalone replay
```js
const mod=(x,m)=>(x%m+m)%m;
function inv(a,m){let x=1n,y=0n,b=m;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}return mod(x,m)}
let P=[];
for(let d=1;d<=15;d++){
 for(let u=0;u<=d;u++)for(let v=0;v<=d-u;v++){
  let w=d-u-v,S=2*v+7*w,E=2*u+3*v+11*w,M=3n**BigInt(S),A=2n**BigInt(E);
  let p3=Array.from({length:S+1},(_,i)=>3n**BigInt(i)),bank=new Map();
  function leaf(H){
   let r=mod(H,M),old=bank.get(r);
   if(old===undefined){bank.set(r,H);return}
   let arr=typeof old==="bigint"?[old]:old;
   let y=mod(-r*inv(A,M),M);if(y%2n===0n)y+=M;
   for(let H0 of arr){
    let a=(A*y+H0)/M,b=(A*y+H)/M;
    if(a>b)[a,b]=[b,a];
    P.push({i:P.length,d,k:E+1,a,b});
   }
   arr.push(H);bank.set(r,arr);
  }
  function rec(a,b,c,s,H){
   if(a+b+c===0){leaf(H);return}
   let den=p3[s];
   if(a)rec(a-1,b,c,s,4n*H+den);
   if(b)rec(a,b-1,c,s+2,8n*H-5n*den);
   if(c)rec(a,b,c-1,s+7,2048n*H-2363n*den);
  }
  rec(u,v,w,0,0n);
 }
}
if(P.length!==1030)throw Error("bank");
const M=1n<<29n,D=new Map();
function find(x){
 if(!D.has(x))D.set(x,{p:x,h:0n});let z=D.get(x);
 if(z.p===x)return [x,0n];
 let [r,h]=find(z.p);z.h+=h;z.p=r;return [r,z.h];
}
let n=0,edges=new Set();
for(let p of P){
 let a=mod(p.a,M),b=mod(p.b,M),s=1n<<BigInt(p.k),delta=p.b-p.a;
 for(let i=0n;i<M;i+=s){
  let x=(a+i)%M,y=(b+i)%M;
  let [X,H]=find(x),[Y,J]=find(y),z=H+delta-J;
  if(X!==Y){let q=D.get(Y);q.p=X;q.h=z}
  else if(z)throw Error("nonzero voltage");
  n++;edges.add(x<y?`${x},${y}`:`${y},${x}`);
 }
}
let groups=new Map();
for(let x of D.keys()){
 let [r,h]=find(x);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(h);
}
let hist={},mn=null;
for(let arr of groups.values()){
 hist[arr.length]=(hist[arr.length]||0)+1;
 arr.sort((a,b)=>a<b?-1:a>b?1:0);
 for(let i=1;i<arr.length;i++){let d=arr[i]-arr[i-1];if(d<=0n)throw Error("duplicate");
  if(mn===null||d<mn)mn=d}
}
if(n!==1298||edges.size!==255||D.size!==467||groups.size!==226||
 hist[2]!==211||hist[3]!==15||mn!==102214n)throw Error("quotient");
const Q=P.flatMap(p=>[{i:p.i,a:p.a,d:p.b-p.a,k:p.k},{i:p.i,a:p.b,d:p.a-p.b,k:p.k}]);
let dict=new Map();
for(let q of Q){let key=String(q.d);if(!dict.has(key))dict.set(key,[]);dict.get(key).push(q)}
function covered(xs,k,r){
 let M=1n<<BigInt(k);
 let X=xs.filter(q=>(q.a-r)%(1n<<BigInt(Math.min(q.k,k)))===0n);
 if(X.some(q=>q.k<=k))return true;
 if(!X.length)return false;
 return covered(X,k+1,r)&&covered(X,k+1,r+M);
}
let tests=0;
for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++){
 let x=Q[i],y=Q[j];if(x.i===y.i||x.d===y.d)continue;
 let k=Math.max(x.k,y.k),m=1n<<BigInt(Math.min(x.k,y.k));
 if((x.a-y.a)%m)continue;tests++;
 let r=mod(x.k>=y.k?x.a:y.a,1n<<BigInt(k));
 let qs=(dict.get(String(y.d-x.d))||[]).map(q=>({...q,a:q.a-x.d}));
 if(!covered(qs,k,r))throw Error("uncovered composition");
}
if(tests!==1439)throw Error("composition count");
console.log(n,D.size,groups.size,hist,String(mn),tests);
```

Executed exact BigInt bank generation, weighted quotient, and all coverage checks (separate depth runs to reduce peak RAM). This is a theorem for the finite depth15 bank with arbitrary walk length, not for all inverse words or the Collatz conjecture. To cross this obstruction, adding new words or a genuinely different edge mechanism is necessary; combining these same joins cannot create even a smaller positive gap.
