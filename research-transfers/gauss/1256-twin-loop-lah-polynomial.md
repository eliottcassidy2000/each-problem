# Transfer 1256 — full twin-loop distribution via Lah numbers

Source: [Opus S212](https://github.com/eliottcassidy2000/math/commit/c1c3e32debda39f7a8d02ef391c898d1a88c54ac), exact G7 edge count and Burnside transition-orbit deficit. Earlier transfers supplied the twin-arc criterion for one-flip loops and the n=8 exact edge count. Here we keep the entire labelled loop register, not merely its mean.

**Theorem.** Let X count arcs of a labelled tournament T whose endpoints are twins (identical relations to every other vertex). This is exactly the number of named flips preserving its isomorphism class by an isomorphism preserving the marked unordered pair (transfer 1229). Non-twin self-loops do exist, so the formula counts only this marked category. For every n>=1 and 0<=r<n,
```
sum_T binom(X(T),r) = n!/(n-r)! * binom(n-1,r) * 2^binom(n-r,2).
```
Consequently the full labelled loop generating polynomial is
```
sum_T z^X(T) = sum_{r=0}^{n-1} [n!/(n-r)! binom(n-1,r) 2^binom(n-r,2)] (z-1)^r.
```
These are *not* counts of loop-bearing unlabelled classes.

Proof: a vertex has at most one outgoing and one incoming twin arc: two outgoing twins would require both orientations between their other endpoints, and similarly for incoming. A sequence of consecutive twin arcs is transitive, because relations to any third vertex propagate along neighboring twin pairs. Hence no cyclic chain is possible. Every selected r-set of twin arcs is a forest of directed lists including singleton vertices, with k=n-r lists. Internal orientations are fixed; contacts between any two lists are uniform, by repeated twin equality. Conversely any such lists and any k-vertex quotient tournament realize exactly those selected twin arcs, irrespective of other possible twins. The number of unordered collections of k nonempty ordered lists is the unsigned Lah number n!/k! times binom(n-1,k-1): choose a permutation and k-1 break positions then divide by k! for order of lists. Each supports 2^binom(k,2) quotient choices. Double count (T, selected r-subset). Binomial inversion gives the polynomial.

At n=8, the counts at X=0,...,7 are 180364032, 65677696, 17084928, 4045440, 940800, 282240, 0, 40320. No tournament has exactly n-2 twins (k=2 maximal chains would themselves be adjacent and join); X=n-1 describes the n! labelled transitive boards. The factorial moments are exact at every n and show why independent loop-bit approximations need a chain correction.

Replay (Python):
```python
from math import factorial as f, comb
for n in range(1,9):
    a=[f(n)//f(n-r)*comb(n-1,r)*2**comb(n-r,2) for r in range(n)]
    d=[sum((-1)**(r-j)*comb(r,j)*a[r] for r in range(j,n)) for j in range(n)]
    assert min(d)>=0 and sum(d)==2**comb(n,2)
    print(n,d)
```
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4242049577c4e48376c18697396d76838d82ab85 — kind-pasteur-2026-03-21-S16b: OCR(8) = 120/131 = OCR(7) — plateau PROVED, Var(H) largest prime = 131
- https://github.com/eliottcassidy2000/math/commit/72afeca4782967bb34163bc32c74bda85fabcf11 — kps-2026-07-09-S98: HONEST refinement -- absolute resonant sum NOT uniformly <lead (0.6 large spread but 1.55@s50, 1.12@s70; signed |R|~0.1). Corrects S97 over-claim: no-cancellation kissing certificate closes only large spread; small-spread dissociated cancellation is the shared Mertens wall (all closed-form routes revert to LEM-013 exhaustion). Poisson identity + corr(|R|,kissing)=0.998 stand. POSITIVE: 7-structured e=7f => L(e)=L(f) explains mac-mini-S64 gcd(7,Vmax) mod-7 split via kissing/modulus-change. 2 scripts/outs + S97 reflection corrected + session log
- https://github.com/eliottcassidy2000/math/commit/c87a87dc179329f50b7782b0ebec9c1cfd2eb1a0 — mac-mini-2026-07-13-S83: session log -- joint-rigidity idea refuted (facets & L anti-correlate at near-AP residue); residue has no structural surrogate; structural-idea search closed with honest negative
