# Transfer 5401–5403: Batched disjoint swaps retain the e log n read coefficient

[Manifest entries 5401–5403](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5403-L5405).
- [S338 coverage board](https://github.com/eliottcassidy2000/math/commit/60890e6e55b07e5ce551309a668e9536858ab67c) distinguishes preserving an endpoint-ready baseline from extending a finite prefix. It is a research board, not a solved coverage assertion.
- [Erdős #23 synthesis](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/erdos23_session_synthesis_20261130/README.md) separates a distribution of actual cuts from proposed componentwise or fractional certificates; the middle-density problem stays open in that source.
- [Dec 22 all-period prime-square filtration](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_all_period_prime_square_filtration/README.md) distinguishes fully mixed period information from a fixed nine-clock. Only the finite-difference section count is transferred, not a conclusion on pi.

These are three views of the [atlas distinction](https://github.com/eliottcassidy2000/abstract-structures#readme) between the moves available and what the observer can recover. The [uniform-rewire decoder](https://github.com/eliottcassidy2000/each-problem/commit/033f3648dc9c76e1046431a3288cbf5d90075770) assumed an arbitrary permutation inside each current cycle. Here it suffices to permit an arbitrary **simultaneous disjoint swap matching** inside each cycle: even groups use a perfect matching, odd groups leave one unmatched. Those swaps must still actually be available together. The theorem does not say every physical port board supports them.

## One-step cycle statistics

Fix a current m-cycle rho and choose an independently uniform involution tau of type (2^h) if m=2h, or (2^h,1) if m=2h+1. The cycle-type law of rho*tau is within O(1/m) in total variation of uniform permutations of the prescribed parity. To see this, simultaneously randomize the conjugacy of rho, which does not change a cycle-type statistic against conjugacy-invariant tau. Apply central character orthogonality (the Diaconis–Shahshahani L2 bound; compare [Pittel's one-hook derivation for the even chord case](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v23i1p21)). The difference from uniform on the parity coset has trivial and sign modes zero. Only hooks r=1,...,m−2 survive because rho is a long cycle, with absolute character 1 and dimension binom(m−1,r). Consequently the squared TV is bounded by one quarter of

    sum_(r=1)^(m−2) ( |chi_r(tau)| / binom(m−1,r) )².

The hook characters are the exterior powers of the standard representation. Their generating polynomials are (1−t)(1−t²)^(h−1) and (1−t²)^h respectively. For the even case, the ratios at r=2j−1 and 2j are both (1·3···(2j−1))/[(2h−1)(2h−3)···(2h−2j+1)]. For the odd case, the nonzero ratios are the same product at r=2j. Pair each r with m−1−r and work on the lower half. The first at most two ratios there are 1/(2h−1), and the others are O(m^(−2)) since the second product factor is 3/(2h−3) and subsequent factors in the lower half are ≤1. Thus the sum is O(m^(−2)), as claimed. This is cycle-size proximity for a fixed anchor; it is not TV proximity of its *labeled* permutation to parity-uniform, which would be false by support size.

## From one-step law to decoder

For p=e, let f_p(m) be the truncated falling factorial from the previous decoder (zero below ceil(p)). On an m-cycle split by the matching, the observable potential is sum of f_p of the child sizes. It lies in [0,f_p(m)] since f_p(k)/k is nondecreasing. Under uniform permutation its expectation is at most f_p(m)/p. Conditioning on the appropriate parity changes expected counts of k-cycles only at k=m−1 or m: if there are at least two remaining labels, their two parities are equally frequent. At those two large k the expectation difference is at most 1/k in absolute value. The parity condition and the above TV bound therefore give the conditional contraction

    E child potential ≤ (1/e + O(1/m)) f_e(m).

Maintain the updated exterior permutation and jointly read all child label sets as in the uniform decoder. Freeze current circuits of size at most K=ceil(sqrt(ln n))+3 and apply uniform disjoint swap matchings only to larger circuits. The sum of active potentials contracts by at most 1/e+O(1/K) per round (drop frozen children). Starting from O(n^e), the expected rounds to freeze every group are e ln n+O(ln n/K+1). Finally finish with at most K−1 simultaneous single-swap rounds, one per unresolved circuit. The upper bound is **e ln n+O(sqrt(ln n))** expected reads with only disjoint swap batches, including the initial label read. Every decoding result is exact when it stops; the potential bound gives almost-sure stopping. Marks may still be large. A physical restriction forbidding some simultaneous pairs destroys the uniform matching argument unless an additional contraction theorem is proved for that actual allowed bank.

## Literal small-board check

```js
console.log((function(N){
const fact=n=>{let p=1;for(let i=2;i<=n;i++)p*=i;return p};
const choose=(n,k)=>k<0||k>n?0:Math.round(fact(n)/(fact(k)*fact(n-k)));
let diagrams=0,partitions=0,rows=[];
for(let n=2;n<=N;n++){
 const seen=new Map, a=Array(n).fill(-1);let count=0;
 function match(left){
 if(!left.length){let used=Array(n).fill(false),sizes=[];
 for(let i=0;i<n;i++)if(!used[i]){let j=i,s=0;do{used[j]=true;s++;j=(a[j]+1)%n}while(j!==i);sizes.push(s)}
 const key=sizes.sort((a,b)=>a-b).join(","); seen.set(key,1+(seen.get(key)||0));count++;return;}
 const [u,...R]=left;for(let i=0;i<R.length;i++){let v=R[i];a[u]=v;a[v]=u;match(R.filter(x=>x!==v));a[u]=a[v]=-1}
 }
 const I=Array.from({length:n},(_,i)=>i);
 if(n%2){for(const i of I){a[i]=i;match(I.filter(x=>x!==i));a[i]=-1}}else match(I);
 const pi=(n-1+Math.floor(n/2))%2;let absnum=0, high=0;
 function parts(L,rem,lo){
 if(!rem){
  if((n-L.length)%2!==pi)return;
  let z=1,countBy={};for(const x of L){z*=x;countBy[x]=(countBy[x]||0)+1}for(const e of Object.values(countBy))z*=fact(e);
  const expected=fact(n)/z,got=seen.get(L.join(","))||0;
  absnum+=Math.abs(fact(n)*got-2*expected*count);partitions++;return;
 }
 for(let j=lo;j<=rem;j++)parts([...L,j],rem-j,j)
 }
 parts([],n,1);
 const tv=absnum/(2*fact(n)*count); const h=n>>1;let sq=0;
 for(let k=1;k<n-1;k++){
 const m=n%2?(k%2?0:choose(h,k/2)):choose(h-1,k>>1);
 sq+=(m/choose(n-1,k))**2;
 }
 if(4*tv**2>sq+1e-12)throw Error("TV upper bound");
 diagrams+=count;rows.push([n,count,tv,Math.sqrt(sq)/2])
}
return {diagrams,partitions,rows};
})(12));
```

The replay enumerates 22,927 even or near-perfect odd involutions and 133 parity-admissible cycle partitions through order 12; cycle-type distances are computed by integer multiplicity comparisons and checked against the character upper bound. The asymptotic contraction uses the proof above, not extrapolation from those counts.
