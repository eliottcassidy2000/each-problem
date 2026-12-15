# Joint cap-three height pins from a single run-parity vector

[One-apex run count](cap-three-one-apex-exact-run-count.md) · [Fixed-parity high-bit formula](https://github.com/eliottcassidy2000/math/commit/d87fd1464ce47a8967babd0feb47b5ca6b5ea1e9) · [Cap-two global linear screen](cap-two-fixed-parity-global-pascal-screen.md).

For a supplied cap-three seed of n letters with fixed parity and independent unary seed masks, the **joint** height support and exact counts of r named cells anywhere in its triangle can be computed with O(n(r+1)2^r) count arithmetic after building the r Pascal stencils. This can enforce any selected intermediate pins jointly, rather than intersect their separate feasibility answers. It does not give a polynomial-time claim when r grows without bound.

For every seed let b_i=1 iff the height is 0 or 3. Each target high bit is, up to a known constant, the XOR of the selected all-ones intervals of one length L_j in this *same* b tape. The length and selection for each named cell are taken from its own source hull and last nonzero Rule 90 row. An all-even source hull uses length-one terms, since its divided high bits are 1 XOR b_i there. Odd targets with a known 1-or-2 seed are simply forced down to 1, without the algorithm.

Let P_j(k) be the XOR of target j's interval-start weights up to position k. In a run of ones between zeros s and i, target j is active if i−s−1≥L_j, and contributes P_j(i−L_j) XOR P_j(s) in that case, zero otherwise. Sort the distinct lengths. For fixed next zero i, partition possible prior zeros s into at most r+1 consecutive ranges with the same active target set M. Also clip s at the last preceding position forbidden to be 1; if i cannot be zero, its contribution is zero.

Store a vector of 2^r prefix counts for each possible active set M. For the table in mode M, shift each preceding vector by the XOR mask consisting of the P_j(s) for j∈M, so a range sum uses two table reads per component. Then shift that range by the known P_j(i−L_j) in the same active coordinates and add it into the next zero's vector. Virtual endpoint zeros start and finish the computation. There are O(n(r+1)2^r) additions or subtractions with polynomially many bits per count (each counts assignments among at most 2^n). The literal vectors are at the named cells; infeasibility, a count for any conjunction of height pins, or a ranked seed witness follows by the usual exact prefix-count restriction.

This goes beyond scalar tag prices in one narrow direction: the two arms' high bits and the apex high bit can all be requested together, and the output vector distinguishes which outcomes coexist. It makes no assumption their separate feasible sets glue and gives no cap or wall on genuine primes.

## Checks

7,000 deterministic finite cones with random fixed seed parity, unary masks, arbitrary selected depth/position targets, and up to four marked cells. Compared the joint vector against direct ordinary absolute differences on every allowed seed, not just the interval formula.

```js
function joint(A,tests){
 const n=A.length,r=tests.length,M=1<<r;
 const P=Array(n+1).fill(0);
 for(let j=1;j<=n;j++)P[j]=P[j-1]^tests.reduce((a,t,i)=>a^((t.weights[j-1]||0)<<i),0);
 const lengths=[...new Set(tests.map(t=>t.L))].sort((a,b)=>a-b);
 const groups=lengths.map(l=>tests.reduce((a,t,i)=>t.L===l?a|(1<<i):a,0));
 const masks=[0];for(let g of groups)masks.push(masks.at(-1)|g);
 const C=masks.map(()=>[Array(M).fill(0n),Array(M).fill(0n)]);C.forEach(T=>T[1][0]=1n);
 let lo=0;
 for(let i=1;i<=n+1;i++){
   let a=Array(M).fill(0n),end=i-1,shift=0;
   if(i===n+1||(A[i-1]&1)){
     for(let k=0;k<masks.length;k++){
       if(k){const l=lengths[k-1];shift|=P[Math.max(0,i-l)]&groups[k-1];}
       let u=Math.max(lo,k<lengths.length?end-lengths[k]+1:0),v=k?end-lengths[k-1]:end;
       if(u>v)continue;
       for(let s=0;s<M;s++)a[s]+=C[k][v+1][s^shift]-C[k][u][s^shift];
     }
   }
   if(i===n+1)return a;
   for(let k=0;k<masks.length;k++)C[k][i+1]=C[k][i].map((b,s)=>b+a[s^(P[i]&masks[k])]);
   if(!(A[i-1]&2))lo=i;
 }
}
function target(p,a,h){
 let q=p.slice(a,a+h+1),t=-1;for(let j=0;q.length;j++){if(q.some(Boolean))t=j;q=q.slice(1).map((x,i)=>x^q[i]);}
 let c=0,w=Array(p.length).fill(0);
 if(t<0){for(let j=h;;j=(j-1)&h){w[a+j]=1;c^=1;if(!j)break;}return {L:1,weights:w,c};}
 const d=h-t;for(let j=d;;j=(j-1)&d){w[a+j]=1;if(!j)break;}
 return {L:t+1,weights:w,c};
}
let s=173;const R=n=>(s=(Math.imul(s,1664525)+1013904223)>>>0,(s>>>9)%n);
for(let t=0;t<7000;t++){let n=1+R(10),r=1+R(4),p=Array.from({length:n},()=>R(2)),A=p.map(()=>1+R(3));let cuts=Array.from({length:r},()=>{let a=R(n);return[a,R(n-a)];}),T=cuts.map(([a,h])=>target(p,a,h)),ans=Array(1<<r).fill(0n);
 for(let z=0;z<2**n;z++){if(A.some((m,i)=>!(m&(1<<(z>>i&1)))))continue;const u=p.map((b,i)=>b+2*(1^b^(z>>i&1)));let k=0;
  for(let d=0;d<r;d++){let [a,h]=cuts[d],v=u.slice(a,a+h+1);while(v.length>1)v=v.slice(1).map((x,i)=>Math.abs(x-v[i]));k|=((v[0]>>1)^T[d].c)<<d;}
  ans[k]++;
 }
 if(String(ans)!==String(joint(A,T)))throw Error(JSON.stringify({n,p,A,cuts}));
}
console.log(7000);
```
