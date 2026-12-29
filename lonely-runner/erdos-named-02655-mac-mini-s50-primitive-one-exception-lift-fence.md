# One nonmultiple replacement has a uniform strict lift fence

Transfer 373/5399, source index 2655, mac-mini S50 (2026-06-30), [HYP-3729 and exact search source](https://github.com/eliottcassidy2000/math/commit/530ab82208831a28a5d986f333ba98510893e653).

Write M(S)=max_t min_{v in S} ||vt|| for positive integer speeds. The source correctly computes the signless cycle gap 2+lambda_min(C_n) (zero even, 4sin²(pi/2n) odd). This is a spectral observation, not a physical maximin implication: the scaled consecutive set has M=1/n for both parities, and is covering whenever the scale is divisible by n. S50 checked only bounded single replacements, and its search was not a proof of an odd/even extremum. Here is an all-height, all-parity positive physical result.

**Theorem.** For n>=5, g>=2, 1<=i<n and b>0 with g not dividing b, put S={g,2g,...,(n-1)g} minus {ig}, plus {b}. Then
M(S)>=2/(2n-1)=1/n+1/[n(2n-1)].
There is no cap on b or g and no requirement that S satisfy the covering predicate or gcd=1. In fact gcd(S)=gcd(g,b) (the retained consecutive core includes coprime entries). Thus every genuinely primitive one-exception perturbation of the scaled block satisfies the bound, regardless of the parity of n.

Proof: first drop i from the unscaled core. If 2i>=n, choose q=i,a=1. No retained j between 1 and n-1 is a multiple of i; its distance is at least 1/i. Since i<=n-1 this exceeds 2/(2n-1).
If 2i<n, choose q the smallest integer >=n+i coprime to i, and a the inverse of i mod q. Such q<=n+2i-1<=2n-2 (i=1 also works), by the residue 1 mod i. Every retained j is strictly between 0 and q. The residues ja=±1 mod q would imply j=i or j=q-i>=n, both excluded. Therefore ||ja/q||>=2/q>=2/(2n-1). In either case the core's clearance at a/q has the required size.
Lift this phase to t_k=(a+kq)/(gq), k=0,...,g-1. Every retained speed gj sees exactly the same distance as at a/q. The exception sees an equally spaced phase set of order r=g/gcd(g,b)>=2, whose largest distance from the integers is at least (r-1)/(2r)>=1/4. This follows by choosing the point nearest 1/2, at distance <=1/(2r) from it. For n>=5, 1/4>=2/(2n-1). Select its physical lift k. QED.

The stronger certificate is min(1/i,(r-1)/(2r)) in the first case and min(2/q,(r-1)/(2r)) in the second. The displayed bound is not claimed optimal. It excludes all one-exception g-nonmultiple neighbors of the scaled consecutive orbit from any strict beater of the ordinary mediant, for odd AND even n. It does not cover a wholly rescaled primitive skip or arbitrary many replacements. It does not prove the unrestricted LRC or uniform looseness conjecture. The distinction is a real lift degree, not a spectral parity.

## Shared phase glue and exact two-port limitation

For an arbitrary retained scaled core gA and a chosen rational phase a/q, let h<=min_{j in A}||ja/q||. For exceptions b_j use r_j=g/gcd(g,b_j) and L_j={k mod r_j: ||b_j(a+kq)/(gq)||>=h}. A common physical lift exists iff some k belongs to all these lifted sets. For two exceptions put d=gcd(r_1,r_2). Let c_{j,u}=|{k in L_j:k=u mod d}|. The exact number of good lifts among k mod g is
g/lcm(r_1,r_2) * sum_{u mod d} c_{1,u} c_{2,u}.
This is CRT, not a heuristic independence estimate. In particular the good fractions multiply when d=1, and a shared phase register is indispensable otherwise. Example g=2,a=1,q=8,h=1/4: exception 1 permits k=1 only; exception 9 permits k=0 only; replacing 9 by 17 leaves the same individual good counts but permits k=1. A common unchanged core can be gA with A={2,3}, both at distance >=h. Thus separate one-port success is insufficient even on the identical chart. No assertion about global maximin for these two sets.

More generally a bad open arc of length 2h meets at most ceil(2hr_j) sites of its r_j-grid, so sum_j ceil(2hr_j)/r_j<1 guarantees a joint physical lift by the union bound. Retain actual good-set labels for sharper results. The natural next proof step is to build q charts that avoid the deleted residues for several holes and then price their shared prime overlap, instead of using an unmarked parity gap.

Peer connection: the [double-coset relative phase register](https://github.com/eliottcassidy2000/each-problem/commit/ad0b21eb1a521dc7cc31ae18b29646b03a73f103) and the [rigid-overlap quadratic rather than exponential ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/29a2339b61614e3b1b14172abd1744b41305e72a) distinguish independently chosen orbit labels from common alignment. Our cyclic reduced alignment is the residue u mod d, with exact multiplicity formula. Unlike variable endpoint marking, here the base phase is fixed and arithmetic CRT is the precise transport; no graph-isomorphism equivalence is asserted. Kaczynski's [Rule 30 square-zero gap transfer](https://github.com/eliottcassidy2000/each-problem/commit/e8dbbace39a5a4ea00350cc9f56f08149f1f68e8) likewise requires the actual ordered separators rather than raw light-cone length; our two-lift hostile test explicitly retains the common separator u.

Three archival lenses:
- [Opus S335](https://github.com/eliottcassidy2000/math/commit/8ac9544910d514197ab2e9536d0ad568f2d6287f) tests a lossless brightness-sort chart with permutation side information: the one-exception lift also needs the actual phase index rather than only its sorted histogram.
- [Codex S667](https://github.com/eliottcassidy2000/math/commit/0e6a386093222d26e135396d00565c542d42e2c6) distinguishes embedded maximality from a maximum on a finite denominator bank; our explicit q bound is for a precise family, with all scales and outlier sizes admitted.
- [Opus S321](https://github.com/eliottcassidy2000/math/commit/4d9295d2d3451ea2be52cbfad1dbd0c4688ae336) keeps a half-turn coordinate in Phi_14=Phi_7(-z), not just energy. The r=2 lift above is a literal half-turn, independent of n parity, and the r=2 two-port obstruction requires its relative orientation.

## Exact finite replay (independent diagnostic, not needed for proof)

The following JavaScript tests every residue b modulo gq other than multiples of g, for 5<=n<=60, all missing indices, 2<=g<=10. It performed 3235995 exact integer inequalities. All passed.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0;
for(let n=5;n<=60;n++)for(let i=1;i<n;i++){
  let q,a;
  if(2*i>=n){q=i;a=1}else{
    q=n+i;while(gcd(i,q)!==1)q++;
    for(a=1;a*i%q!==1;a++);
  }
  let base=q;
  for(let j=1;j<n;j++)if(j!==i){
    let z=j*a%q;base=Math.min(base,z,q-z);
  }
  for(let g=2;g<=10;g++){
    let D=g*q;
    for(let b=1;b<D;b++)if(b%g){
      let r=g/gcd(g,b),best=0;
      for(let k=0;k<r;k++){
        let z=b*(a+k*q)%D;
        best=Math.max(best,Math.min(g*base,z,D-z));
      }
      if(best*(2*n-1)<2*D)throw Error("failure");
      checks++;
    }
  }
}
console.log(checks);
```
