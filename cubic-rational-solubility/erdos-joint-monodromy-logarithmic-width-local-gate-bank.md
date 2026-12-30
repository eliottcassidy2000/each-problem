# Joint monodromy gate bank: logarithmically many simultaneous local cubic roots

30 December 2026. Extend [Nemenyi's all-prime two-scale gate theorem](https://github.com/eliottcassidy2000/each-problem/commit/5eb9039a52e052232e0822f5b8d2db6f2584467d) to arbitrary width, with explicit error constants retaining the physical scale parameter. This is a genuine local phase construction and not yet a primitive-recursive global cubic rational point search.

## Statement

Let p>3 be prime, and A_1,…,A_r be DISTINCT nonzero elements of F_p. At parameter kappa consider the polynomials A_i t³−kappa t−1. Let U remove the finite branch parameters 4 kappa³=27 A_i from A¹. Write e for the number of removed rational parameters, so |U(F_p)|=p−e and e≤3r.

Specify any binary pattern declaring g of the gates soluble (at least one F_p root) and r−g rootless. Its count N among U(F_p) satisfies

$$
\left|N-(p-e)(2/3)^g(1/3)^{r-g}\right|
\le (3r-1)\sqrt p\left[(5/3)^g(4/3)^{r-g}-(2/3)^g(1/3)^{r-g}\right].
$$

Thus every gate in the bank can be made simultaneously soluble at an unramified nonzero kappa if

$$
p-3r-(3/2)^r>(3r-1)\sqrt p\left[(5/2)^r-1\right].
$$

As a sufficient explicit cutoff, sqrt(p)≥3r(5/2)^r+1 works for r≥1. In particular any r≤c log p with c<1/(2 log(5/2)) satisfies the assertion for all sufficiently large p (uniformly in the distinct scales). The same argument gives every binary pattern if sqrt(p)≥3r·4^r+1. There is no statistical independence hypothesis.

A more detailed named root-count pattern of n0 rootless, n1 one-root, and n3 three-root gates (sum r) has expected density a=(1/3)^n0(1/2)^n1(1/6)^n3. Its deviation from (p−e)a is bounded by (3r−1)√p·((4/3)^n0−a). The complete three-way histogram therefore also has a controlled simultaneous phase resolution.

## Proof

The rational map kappa=A t²−1/t is a degree-three connected cover. Its three finite ramification values are 4 kappa³=27 A and each has inertia a transposition, because d(kappa)/dt=2At+1/t² has three simple zeros (p>3). Infinity also has transposition inertia: t=∞ has order two and t=0 order one. The geometric group is S3, since the connected three-sheet cover is transitive and contains a transposition.

Take the compositum of all Galois closures. Its geometric group G is a subgroup of S3^r surjecting on each factor. At every finite branch of factor i, all other factors are unramified because the A_i are distinct. Hence G contains a transposition supported solely in factor i. Conjugating by G generates the whole i-th S3 (the projection is onto). This works for every i, so G=S3^r. Its arithmetic group lies in the same product and contains G, so arithmetic and geometric groups coincide. All covers are tame since p>3.

Write 1, eps, chi for the trivial, sign, and two-dimensional standard irreducible characters of S3. On its three conjugacy classes (identity, transposition, 3-cycle), exactly the root counts 3,1,0 occur. The class indicators are

- no root: (1+eps−chi)/3,
- exactly one: (1−eps)/2,
- exactly three: (1+eps+2chi)/6,
- at least one: (2−eps+chi)/3.

For a nontrivial tensor character rho of S3^r, use its finite-monodromy lisse sheaf on U. The sheaf is geometrically nontrivial (full geometric group just proved), pure weight zero, and tame at all 3r+1 geometric missing points including infinity. Compactly supported H⁰ and H² vanish; the former because U is affine and connected, the latter by duality and absence of geometric invariants. Grothendieck–Ogg–Shafarevich gives dim H_c¹=(3r−1)dim rho. By the trace formula and the finite-field Riemann hypothesis (see Fouvry–Kowalski–Michel, [Algebraic trace functions over the primes, §6](https://arxiv.org/pdf/1211.6043#page=34), for the character-sheaf expansion), the sum of rho(Frob_kappa) over U(F_p) has absolute value at most (3r−1)dim rho√p.

Now tensor the class indicator expansions. The trivial tensor contributes exactly main density a times |U(F_p)|. The sum of absolute coefficients weighted by their representation dimensions is multiplicative. For soluble gates it is (2+1+2)/3=5/3; for rootless it is (1+1+2)/3=4/3; for one-root and three-root it is 1 in each case. Apply the character-sum estimate to the nontrivial tensors, subtracting the trivial coefficient from that sum. This proves both displayed bounds. Requiring the lower bound to exceed 1 ensures a nonzero allowed kappa, since at most one counted parameter can equal zero. That is exactly the first sufficient inequality. The convenient cutoff sqrt(p)≥3r(5/2)^r+1 implies it (likewise sqrt(p)≥3r·4^r+1 gives every binary pattern on U).

## Consequence for an actual local determinant dial

For finitely many tame primes with unit c_i,d_i, scale the equation c_i t³−kappa t−d_i by t=d_i u. The invariant gate is A_i=c_i d_i², after deduplicating repeats. At every prime satisfying the sufficient threshold, enumerate p possible kappa and select a nonzero common soluble value with simple roots. Hensel then supplies one root for each equation locally at each selected prime. If kappa_p=lambda/p² in the local chart, choose lambda satisfying lambda≡p² kappa_p mod p³ for those primes. CRT gives a representative of magnitude at most half the product of p³, and v_p(lambda)=2. This is an explicit finite balanced determinant dial, not an assertion that the complete original cubic has a global point, nor even that unrelated local constraints at omitted primes disappear. The all-width bound only concerns this precisely named family of residue tests.

## Replay

The following four banks were counted by evaluating A_i t²−1/t at every t≠0. All possible 3^r named unramified root-count patterns appeared, and all binary and three-way counts obeyed the bounds. Ratios are maximum actual error divided by the proved bound (not optimized):

|p|scales|removed branch phases|all soluble|all rootless|patterns|maximum binary ratio|maximum full ratio|
|---:|---|---:|---:|---:|---:|---:|---:|
|1009|1,2,3|0|285|45|27|0.02079|0.05640|
|100003|1,3,7,11|3|19812|1272|81|0.01119|0.04365|
|1000003|1,2,3,4|3|197694|11859|81|0.01405|0.03904|
|1000003|4,13,17,29,57|6|130947|4122|243|0.00577|0.01740|

```js
for(let [p,As] of [[1009,[1,2,3]],[100003,[1,3,7,11]],[1000003,[1,2,3,4]],[1000003,[4,13,17,29,57]]]){
 let inv=new Int32Array(p);inv[1]=1;
 for(let i=2;i<p;i++)inv[i]=(p-Math.floor(p/i)*inv[p%i]%p)%p;
 let gates=As.map(A=>{
  let roots=new Uint8Array(p);
  for(let t=1;t<p;t++)roots[((A*t%p)*t%p-inv[t]+p)%p]++;
  return roots;
 });
 let hist=Array(1<<As.length).fill(0),full={},e=0;
 for(let k=0;k<p;k++){
  if(As.some(A=>((4*k%p)*k%p)*k%p===27*A%p)){e++;continue;}
  let v=0,word="";
  for(let j=0;j<As.length;j++){let z=gates[j][k];if(![0,1,3].includes(z))throw Error("unramified root count");if(z)v|=1<<j;word+=z;}
  hist[v]++;full[word]=(full[word]||0)+1;
 }
 console.log(p,As,e,hist,full);
}
```
