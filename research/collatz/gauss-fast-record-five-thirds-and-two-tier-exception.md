# Fast physical height records and a two-tier exceptional bank

2026-12-30. Two separate refinements of the record compiler. Neither is a convergence proof. The first uses the entire named minimum-to-record history, not only the last ternary digits; the second makes the two-cap exceptional population power-sparse without pretending consecutive cap parities are independent.

## 1. A 3-to-5 fast-record tariff

Write a=log_2(3), n=ceil(log_3 y). Take a physical shortcut orbit segment from x to y, all sites at least x, with c x^a <= y <= C x^a for fixed positive constants c,C. This includes the high-record arm in [Hardy's exact-power minimum-restart compiler](https://github.com/eliottcassidy2000/each-problem/commit/ffc0c429928d6df3ebb16ca7555efe0f49b3c3ea), but not its small-cycle arm or the new logarithmic ratio-crossing terminal. Let m be the *total* number of odds, N the total number of shortcuts, e=N-m the evens.

For any fixed L>=1, suppose m<=Ln. Since all odd sites v>=x,
```
log_2(y/x) = (a-1)m - e + R,
0<=R=sum_odd log_2(1+1/(3v)) <= m/(3x ln2)=o(1).
```
Because log_2(y/x)=(a-1)n+O(1), we have
```
m>=n-O(1),  e<=(a-1)(m-n)+O(1).
```
Thus all such histories lie in the finite word rectangle m<=Ln, e<=(a-1)(L-1)n+O(1). Each word fixes the endpoint residue modulo 3^m by 2^N y=3^m x+C_word; 2 is a unit. Since m>=n-O(1), this residue identifies O(1) actual endpoints in the shell (3^(n-1),3^n]. Counting *all* words in that rectangle by binomial monotonicity, Stirling gives
```
# fast endpoints <= 3^(n f(L)+O(log n)),
f(L) = [L+ (a-1)(L-1)] H_2(L/[L+(a-1)(L-1)])/a.
```
This can overcount legal physical paths, never undercount. In particular L=5/3 gives f(L)=.9091873481...<.91, while L=17/10 gives .9449524300...<.945. So a universal first high-record search has a new exact split: the full history up through 5n/3 odd steps has output bank size O(X^.91), versus the .9499555 exponent for the last-n-odd word bank. Every physical witness in this fast class has the required scaled minimum-height ancestor, unlike mere positive suffix realizability. The complementary long phase need not hit the fast bank. The 7/4 debt of the whole segment satisfies 7m-4N=(7-4a)m+4(a-1)n+O(1)>=3n-O(1). This is a physical distant crossing mark, not a crossing within the short initial dyadic cap.

For the exponent comparison, use 1.5849<a<1.585 (integer power comparisons), increase the second box side and decrease the entropy denominator: at L=5/3 the conservative exponent <.90927, leaving room to absorb all logarithmic factors. Same procedure using a tighter bracket 1.58496250<a<1.58496251 certifies f(17/10)<.945. Formula itself is exact for the entropy upper exponent, not a claim that the upper bound is attained.

## 2. Two different guards make a paid exception branch

This strengthens [two-cap record-bank descent](https://github.com/eliottcassidy2000/each-problem/commit/a7d676ce8b5dd61558ea090dbbdb1f8977f949c5). Use the peer's sharper compiler having final height at most 18x^a. Let X=2^k, beta=a/2, and call a k-step physical parity word delta-good if every interval has odd count within delta*k of half its length. Exact parity cylinders and Hoeffding give shell count O(k^2 2^((1-eta)k)) for bad inputs, where eta=2delta^2/ln 2. Carry is bounded by the suffix guard:
```
2^((beta-a delta)k) <= y <= C0*2^((beta+a delta)k).
```
For fixed y and exact odd count m, the affine carry interval has width O(3^(delta*k)); division by the gain gives a source interval of width O(2^((1-beta+2a delta)k)), independently of the word. These are cardinality bounds, not independence assumptions.

Set delta_1=1/1000000 and delta_2=1/500, first and second guards respectively. A first good cap and a second good cap followed by the record compiler yield an actual B representative smaller than the original for every sufficiently large x: a*(beta+a delta_1)*(beta+a delta_2)=.9993820957...<1. Keep the actual first bad cap as the witness otherwise.

The first guard failure costs O(k^2 2^((1-eta_1)k)). For a first-good input whose endpoint fails the second guard, sum the exact fibre bound over at most k+1 odd counts and endpoints y in the second-guard exceptional population, all <=C0*2^((beta+a delta_1)k). This gives exponent
```
1-beta*eta_2 + a*delta_1*(3-eta_2)
= 1-.0000043916009...
```
up to polynomial factors. eta_1=2.88539008e-12. Therefore the union E_12 of input integers for which either stage fails satisfies the *power-sparse* bound #E_12∩[1,X]=O(X^(1-10^(-12))). All constants are absolute with the chosen rational guards; the small finite size threshold may be enormous. This fixes the previously unpriced log-sparse landing exception by intentionally allowing a wider second guard. No use of D2/D3/A7.

By induction within the record bank B**, every x there outside E_12 reaches 1 or a strictly smaller actual B** representative, using the minimum-restart compiler. Thus Collatz is equivalent, via the universal compiler, to convergence on B**∩E_12 plus a finite initial region (the region is not claimed computationally checked). The power saving on E_12 alone is weaker than the B** cardinality exponent; no independence or stronger bound on the intersection is asserted. The improvement is a summably paid deterministic two-cap exception branch, not a pointwise conclusion. The [new exact logarithmic-ratio minimum-owner decoder](https://github.com/eliottcassidy2000/each-problem/commit/9d201b57ea90770192fa7c8ae912b5d1c6912cca) is a distinct smaller-root equivalence; it allows rapid physical tests of the remaining owners. Its endpoint is not a high record, so section 1 cannot simply be applied to it.

## Archive links

- [Pell first-passage lattice prefactors](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-pell-first-passage-exact-oscillating-tail-prefactors.md): distinguishes endpoint probability and first passage.
- [Fibonacci marked table occupancy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-fibonacci-mark-sharp-entropy-orbit-occupancy.md): counts with a retained physical gap mark before taking entropy.
- [Full ballot-order interior least representatives](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz_first_hit_full_ballot_order_interior_least_representatives_20261225.md): explains why a real-shell terminal representative cannot replace a lower-scale source.
- [Same-address budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md), [first-exit vs first-return register](https://github.com/eliottcassidy2000/abstract-structures/blob/d1745f2f7a4965ee6da9c1ba3fa7d805d4380ab5/abstract-concepts/first-exit-first-return-shared-contact-register.md). In the hyperbolic heptagon picture, the cap guard prices a literal path with carry, not merely a vertex in the ternary covering tree.
