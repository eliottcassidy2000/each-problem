# A literal 3→5 carry transition and uniform fixed-moment matrices on the one-even rail

Let A=3^h,B=2^(h+1), d_t=2^t3^(h−t) for t=0,...,h, h≥2. This is the shifted shortcut block alphabet with h odd steps and one even from [the reverse rail](https://github.com/eliottcassidy2000/each-problem/commit/b9797ba10f6000577a86d2f433fd0d68383ce306). Extend the [third-moment four-state result](https://github.com/eliottcassidy2000/each-problem/commit/d3f2ef8f8d133ecffd8e6780be202d9807797f27) and the [sharp cover](https://github.com/eliottcassidy2000/each-problem/commit/e7821dc920916714333ffc97afa48c3c75a9574a).

## Exact integer versus modular first collision

The basic normalization is 3d_t=2d_(t−1) for t≥1. Repeatedly reduce occupancies at t≥1 to {0,1,2} (process t=h down to1), leaving the top d_0 occupancy unrestricted. This gives a unique canonical nonnegative digit expansion of an integer: compare minimum valuation one place at a time modulo3, removing the matching coefficient, then the remaining multiple of A. Each reduction decreases total occupancy by one.

For equal-size multisets with m≤4, exact integer sums determine the multiset. To prove this, fix its normalized form of size r≤m, and expand r to m by the reverse move 2d_j→3d_(j+1), j<h. If r=3 or less, at most one digit is duplicated. After the first expansion at most one residual digit remains (when r=3), and the only duplicated digit is the new triple, so the next expansion, when needed, is also forced. If r=2 there is at most one duplicate and subsequent expansions create a triple plus the residual singles at earlier sites; through size 5 only the newest triple is repeatedly expandable. For r=m no expansion is needed. Thus for m≤4 there is at most one preimage.

At m=5, all ambiguity is exactly r=4 with two repeated locations j,l in {0,...,h−1}. Either double can be expanded, producing two different 5-multisets; no third option. All other normalized forms give ≤1 preimage by the same forced expansion argument. Hence the exact integer five-sum support is
```
binom(h+5,5) − binom(h,2).
```
Each of the binom(h,2) defects is a pair, not a larger collision fiber. At adjacent j,l the two preimages have multiplicities 1 (all five equal) and 10 (three plus two); at nonadjacent j,l both multiplicities are 10. Thus the ordered fifth additive energy of the integer digit set is the permutation-only baseline plus exactly
```
200 binom(h,2) − 180(h−1).
```
For h=2 the collision is 5·6=2·9+3·4. This is the literal integer first-collision threshold 5.

By contrast **mod A the first collision is 3**: 3d_t=2d_(t−1), and the latter can be padded by d_0=A without changing its residue. For m≤2 occupancies at t≥1 are already in {0,1,2} and the top occupancy recovered from the prescribed m, so no collisions. For m≥5 integer collisions persist when both words are padded. The 3→5 distinction concerns equal-cardinality occupancy, not the abstract number of Platonic solids or the Moore degree transition; those are separate exploratory analogies.

## Fixed arbitrary additive moment on endpoint decks

Let E_m(n) count equal ordered m-sums mod A^n from D_n. The physical signed carry is k'=(Bk+Δ)/A, where Δ is the difference of two m-sums of the current block alphabet. Starting zero, |k|≤m(A−2^h)/(A−B). If (3/2)^h>m+2, this is <m+1 and folding by sign gives exactly at most m+1 magnitude states. Each weight counts digit-multiset occupancies with multinomial factors; all terminal carries accepted. Thus one fixed matrix of order ≤m+1 determines the moment at every depth for sufficiently large h.

More strongly **each transition entry is a polynomial in h of degree at most 2m eventually**. The internal base-three transfer starts c=2k, stores the left/right occupancy totals p,q≤m, chooses u≤m−p,v≤m−q, requires 3|(c+u−v), then c↦2(c+u−v)/3 and increments totals. The weight binom(m−p,u)binom(m−q,v) selects literal ordered slots. At the final top digit read j=c+(m−p)−(m−q). The internal carry always has |c|≤2m. Every occupancy change consumes at least one out of 2m slots. At a nonzero carry, occupancy-zero steps each reduce its 3-adic valuation by one until impossible, so at most ell=floor(log_3(2m)) such steps in any gap. Remove all weight-one idle loops c=0 with fixed p,q. Each skeleton then has length at most
```
L_m=2m+(2m+1)ell,
```
and at most 2m+1 locations to insert arbitrary idle runs. Its weight at length h is a binomial polynomial of degree ≤2m for h>L_m, or zero if there were no idle locations. Finite weighted sum proves eventual polynomiality. Consequently for any fixed m an exact table of at most 2m+1 consecutive h values above max(L_m, log_{3/2}(m+2)) certifies the polynomial entries, with finite smaller h handled directly. This generalizes the third-moment row certification without supposing independence of parent-dependent exponent digits.

## Exact finite replay of collision thresholds

Enumerated every sorted multiset for h=2,...,15 and m=1,...,5. The first integer collision was five and first modular collision three for every h. The exact support deficits at m=5 for h=2,3,4,5,6 are 1,3,6,10,15. For each h the identities above prove the count without enumeration.

```js
for(let h=2;h<=15;h++){
 let D=Array.from({length:h+1},(_,t)=>2n**BigInt(t)*3n**BigInt(h-t));
 for(let m=1;m<=5;m++){
  let E=new Set,M=new Set,count=0;
  function f(i,r,s){if(!r){E.add(s);M.add(s%D[0]);count++;return}for(let j=i;j<D.length;j++)f(j,r-1,s+D[j])}
  f(0,m,0n);
  if(E.size!==count-(m===5?h*(h-1)/2:0))throw Error("integer");
  if((m<3)!==(M.size===count))throw Error("mod");
 }
}
```
This is an exact additive hierarchy for backward residue alphabets, not an integer forward Collatz convergence proof.
