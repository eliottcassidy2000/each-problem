# The three-tile character obstruction, optimal masks, and the archived correction

Transfer 531, manifest index 4242, [kind-pasteur S128c91](https://github.com/eliottcassidy2000/math/commit/b5d5882439a3dbae84f38c1771bf56b8edce2b53). The next historical session already recognized the universal c(p)<=13 AP cover (MISTAKE-192). Credit that archive: transfer 530 independently rediscovered the argument before reading this next source, not a new result. S128c91 also correctly gives fractional cover h/k by uniform primal and dual weights. Archived exact c(179..199)=11,12,12,11,11,12; some larger jobs were incomplete. The new step is the three-element translate family asked about after transfer 530.

## Exact perfect-cover criterion in any finite abelian group

Let A={0,a,b} consist of three distinct elements of finite abelian group G; write K=<a,b>. All translates are contained in cosets of K, so the minimum covering number multiplies by [G:K]. If translates tile K exactly, their starts S satisfy 1_A * 1_S = 1_K. On any nontrivial character chi of K with nonzero Fourier coefficient of 1_S, we must have 1+chi(a)+chi(b)=0, hence chi(a),chi(b) are the two primitive cube roots of unity in either order. At least one such character exists because 1_S is not constant. Because a,b generate K there are at most two such characters, inverses of one another, and their image is C3. Conversely any homomorphism K -> C3 sending a,b to 1,2 gives three perfect tilings by the three kernel cosets. Furthermore the Fourier support of every perfect start set is contained in these two characters plus the trivial character. It is constant on the kernel cosets and has density 1/3, hence is exactly one of these three cosets.

Thus either no perfect tiling exists, or there are exactly 3^[G:K] perfect labeled tilings. This works for noncyclic K too and distinguishes a genuine order-three quotient from just cardinal divisibility. For cyclic K=Z/m, a,b taken modulo m, the condition is exactly 3|m and {a mod3,b mod3}={1,2}. This is the ternary counterpart of the even-cycle matching criterion, not a proof of a general Lonely Runner bound.

## Complete k=3 prime rung at H=14

G=F_p^*/±1 and A(w)=w{1,2,3}; the relevant primes are 43,47,53. The joint subgroup <2,3> equals G in all three cases.
- p43: generator 3, logs 2->6, 3->1 modulo 21. The log residue 6=0 mod3 rules out the seven-tile perfect cover despite 3|21.
- p47: generator 2, logs 1,19 modulo 23.
- p53: generator 2, logs 1,17 modulo 26.

Translation/reflection gives shapes {0,1,6}, {0,4,5}, {0,9,10}. For any Z/m and shape {0,a,b}, the weighted binary cyclic automaton needs memory L=max(a,b), with 2^L states. On append x, require x+x_(i-a)+x_(i-b)>=1; weight z^x. The polynomial trace of its mth power counts labeled covering masks, with no factor of m (each mask determines its entire marked loop and initial memory uniquely). Taking minimum degree and counting equal-minimum paths gives:

|p|c(p)|labeled optima|translation orbits by size|independent branch nodes at winning depth|
|---|---:|---:|---|---:|
|43|9|308|2 of size7, 14 of size21|3124|
|47|9|46|2 of size23|1734|
|53|11|624|24 of size26|13515|

The peer [joint orbit census](https://github.com/eliottcassidy2000/each-problem/commit/788edc1dfba2efc0bd61409e5af8bb1b289cab80) independently matches these numbers using cyclic min-plus transfer. We used a separate exact residual cover recursion plus a direct minimum/count matrix replay (64,32,1024 states). At p43 the 14 period-seven masks have exactly three selected residues in Z/7 with cyclic gaps at most3, because {0,6,1} mod7 is consecutive. The gap patterns are (1,3,3) and (2,2,3) up to rotation, yielding two size-seven orbits. Other proper periods cannot occur since the selected count 9 must be divisible by the repetition count. At 47 and 53 the latter gcd restriction excludes any short orbit.

Exact branch counts at cap sequence 7,8,9 for 43: 39,735,3124 visits; at 47 caps8,9: 192,1734; at 53 caps9,10,11: 232,2578,13515. Branch on a least-supported uncovered point, forbid earlier alternatives after each branch, and prune if uncovered size >3 remaining. A second independent cyclic transfer replay yields the same optima. Minimal replay:
```js
function solve(n,a,b){
 let L=Math.max(a,b),D=1<<L,mask=D-1,best=Infinity,count=0n;
 for(let s=0;s<D;s++){
  let cost=new Int16Array(D);cost.fill(999);cost[s]=0;
  let ways=new Float64Array(D);ways[s]=1;
  for(let i=0;i<n;i++){
   let nc=new Int16Array(D);nc.fill(999);let nw=new Float64Array(D);
   for(let st=0;st<D;st++)if(cost[st]<999)for(let x=0;x<=1;x++){
    if(!x&&!(st&(1<<(a-1)))&&!(st&(1<<(b-1))))continue;
    let t=((st<<1)|x)&mask,v=cost[st]+x;
    if(v<nc[t]){nc[t]=v;nw[t]=ways[st]}else if(v===nc[t])nw[t]+=ways[st]
   }cost=nc;ways=nw
  }
  let c=cost[s];if(c<best){best=c;count=BigInt(ways[s])}else if(c===best)count+=BigInt(ways[s])
 }return [best,String(count)]
}
console.log(solve(21,6,1),solve(23,4,5),solve(26,9,10),solve(7,6,1))
// [9,308], [9,46], [11,624], [3,14]
// Float64 is exact here because counts are integers bounded by 2^26.
```

Archive lenses: [spectral tiling skeleton](https://github.com/eliottcassidy2000/math/commit/e91bd37efe4bfe1f5f8b13631be2dbf261aedaeb) keeps spectral classes rather than only total counts; [anchored periodic Burnside](https://github.com/eliottcassidy2000/math/commit/9ea7c5a1ddebaf5732291de1784718362c119e44) motivates counting short orbits; [min-plus wheel transfer](https://github.com/eliottcassidy2000/math/commit/678e8ccdf5a721e484dc2eac1c88522e57234aec) supplies a reusable named boundary register. No inference to the broader runner theorem.
