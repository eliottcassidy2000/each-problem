# Exact score-pass law for fixed-path flipping

Chronological transfer 1506, Oracle May17 S1 [source commit](https://github.com/eliottcassidy2000/math/commit/3a06468e9fff6366a2cc367dd68bc6d95d57b805), whose scripts first restrict to near-regular scores. That filter is a separate conjectural condition. The exact score observer does not require it.

Let T contain the fixed directed Hamilton path 0→1→…→n−1. The tile flip R keeps its n−1 arcs and reverses every other arc. Let d_v be outdegrees, a=d_0, b=d_(n−1), and S(z)=Σz^{d_v}. Then R changes middle degrees to n−1−d_v, source to n−a, sink to n−2−b. The multiset of all reflected scores has the same second power sum as the original (Σd_v=n(n−1)/2). The difference in second power sums between R(T) and T is therefore exactly
```
2(1−a+b).
```
Hence score equality requires a=b+1. Under precisely this endpoint condition the two exceptional corrections to the reflected histogram cancel: source and sink exchange their reflected positions. Thus the exact **necessary and sufficient condition for score-pass** is
```
a=b+1  AND  S(z)=z^(n−1) S(1/z).
```
In particular every self-flip tournament has a converse-symmetric score multiset whether or not it is self-converse. For a regular tournament of odd order >1, no Hamilton chart can be self-flip (a=b). This is score-pass only, not sufficient for actual isomorphism. The historical score filter can be rewritten without recomputing the flipped board, and no bound on score spread follows merely from this observer.

## Exact square-score-neutral probability on the tiling cube

Let n≥3 and m=n−3. Nonpath arcs on the chart are independent fair bits. Let B be the shared source→sink arc bit; let U,V be independent Bin(m,1/2) variables for the source and sink's other variable wins. Then a=1+U+B, b=1−B+V, and a−b=U−V+2B. Thus
```
P(a=b+1)=binom(2m,m−1)/4^m
```
(with zero binomial for m=0), by Vandermonde. The asymptotic is 1/sqrt(πm)·(1+O(1/m)). More precisely, conditioned on this square-score-neutral event, the sink score has law
```
P(b=j | a=b+1)=binom(m,j) binom(m,j−1) / binom(2m,m−1),  1≤j≤m.
```
Indeed with B=0 the pair (U,V)=(j,j−1); with B=1 it is (j−1,j). This is a symmetric hypergeometric law of mean (m+1)/2 and variance (m²−1)/(4(2m−1)); independently B remains fair conditional on each allowed j. The two-endpoint count is therefore much sharper than filtering all scores to a narrow band. Reflection symmetry of the full histogram is an additional restriction, not independent by this calculation.

## Replay without near-regularity assumption

Enumerated every fixed-path tiling at n=4,…,8 by Gray stepping all nonpath arcs. Test source/sink difference, then mirrored histogram. Exact score-pass counts: 2,16,180,4540,195004. Of those, wider than the archived near-regular band (score spread >1 when n even, >2 when n odd): 0,0,120,1296,176852. On every wide score-pass tiling test actual self-flip isomorphism by score-preserving backtracking with literal edge checks, then self-converse. The wide SF tiling counts at n=6,7,8 were 8,8,260; none were also SC. This supports but does NOT prove the archived near-regular SC∩SF conjecture at all orders. A 1.5 million sample at n=9 returned 75,808 wide score-passing tilings, 11 wide self-flip, and no SC∩SF witness; this is not an exhaustive n=9 result.

The replay is simple: enumerate masks in Gray order over the lex nonconsecutive pairs; one bit reverses an arc and updates precisely two degrees. Compare the histogram with its reversal, retain only source score minus sink score equal to 1. For literal isomorphism, assign vertices in increasing size of their score class; a partial permutation is rejected immediately if any assigned edge differs. At n=8 there are 2^21 tilings, as the source requires. No restricted score census is extrapolated to larger boards.

Three historical lenses: [same-address endpoint isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) motivates separating endpoint correction from the reflected bulk; [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8); [cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) caution against mistaking a score quotient for the physical graph. The [peer prime-square two-clock law](https://github.com/eliottcassidy2000/each-problem/commit/27a0c7b9953f052ea0f5adc35608b08475ec456d) likewise separates an intrinsic quotient from its named action. No general SC∩SF classification or Chan–Pak coverage claim.
