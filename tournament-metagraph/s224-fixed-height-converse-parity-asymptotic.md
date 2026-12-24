# S224 extension: exact parity debt and asymptotic converse-orbit bias of fixed Hamilton fibers

Source [S224 birth fiber and SCC palindrome grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/proof/PROOF.md). The earlier grammar counts all orders. This is its explicit high-order coefficient and parity specialization, including the next correction from the minimal H=9 obstruction. No literature priority claim.

Fix attained h>1, and strip all singleton SCCs. Call the remaining ordered sequence of named strong isomorphism classes a skeleton. There are finitely many skeletons at fixed h: each nontrivial component has H≥3, hence the number w of components is ≤log_3 h, and Busch's increasing strong-order lower bound bounds each component's order in terms of its H≤h. Let w be the maximum length of a skeleton and A the number of skeletons of that length. For a length l skeleton with total core order s, the ordinary class count after inserting singleton SCCs at total order n is binom(n−s+l,l) (for n≥s). Thus
```
N_h(n) = A n^w/w! + O_h(n^(w−1)).
```
The same statement holds for the number of labelled boards divided by n!, with each skeleton weighted by the inverse product of its component automorphism orders. Singleton gaps have no automorphisms and SCCs cannot permute, even if isomorphic.

## Exact self-converse padding and parity cutoff

A self-converse skeleton is a palindrome under reversal-converse. If it has 2r nontrivial components, its middle gap is free and the other r gap pairs have equal sizes. Its contribution is
```
binom(floor((n−s)/2)+r,r).
```
If it has 2r+1 components, it has a self-converse center and all r+1 gap pairs are equal; contribution is zero when n−s is odd, and binom((n−s)/2+r,r) otherwise. Hence on each parity the count is eventually an exact polynomial, with leading exponent r_max and coefficient A_sc/(2^r_max r_max!), counting maximum-r skeletons allowed on that parity. In particular self-converse class fraction in the full fixed-H fiber is O_h(n^(-ceil(w/2))). When no allowed skeleton exists it is identically zero. This concerns fixed h and n→∞, not a claim about h varying with n, and complements the peer's fixed-H retention histogram.

The parity boundary is sharper than the generic palindrome formula: every even-order self-converse tournament has H≡1 mod4. To see it, the automorphism group of a tournament has odd order (an involution would swap some oriented pair, impossible). A converse isomorphism has even order with odd half-order because its square lies in the ordinary automorphism group. Raising it to that odd half-order produces an anti-involution. It cannot fix two vertices, so at even order it has no fixed vertices. Hence it acts freely on odd vertex subsets, and on directed odd cycles (reverse their cyclic traversal). Odd cycle counts are therefore even. The inherited odd-cycle collection identity H=Σ_F 2^|F| gives H≡1 mod4. This is the old blue/odd-cycle parity mechanism specialized to the class count, not a general claim that all H≡1 mod4 have a self-converse witness. Thus h≡3 mod4 gives exactly zero self-converse classes at every even order, even when ordinary classes abound.

## Explicit two-term census at powers of three

For h=3^a with fixed a≥1, w=a and the unique maximal skeleton is a copies of the directed triangle C3 (order3 each). The next skeleton length a−1 can only consist of one component H=9 and a−2 triangles. The S224 birth proof gives exactly two strong H9 classes at order5, and its inherited Busch bound excludes any larger strong H9 (order6 already requires ≥15). Thus there are exactly 2(a−1) such words, all of core order3a−1. Every other skeleton has ≤a−2 components. Consequently for a≥2:
```
N_(3^a)(n) =
binom(n−2a,a) + 2(a−1) binom(n−2a,a−1) + O_a(n^(a−2)).
```
For a=1 the first term n−2 is exact for n≥3. In particular the apparently innocuous second H9 birth class doubles the entire next-order correction in this fixed-height asymptotic.

For a even (a=2r), self-converse leading skeleton is again the unique all-triangle word; its palette of symmetric singleton gaps gives S_(3^a)(n)~ n^r/(2^r r!) on BOTH parities. For a odd (a=2r+1), the same leading word is available only on odd n and gives S~n^r/(2^r r!) there; at even n S=0 exactly by the mod4 cutoff, not merely a smaller leading order. Thus on the allowed parity the exact asymptotic fraction is
```
S/N ~ (a!/(2^floor(a/2) floor(a/2)!)) n^(-ceil(a/2)).
```
For a=1 this also follows from the exact singleton palindrome count. At a=2, N=binom(n−4,2)+2(n−4), and S= floor((n−6)/2)+1 plus 2 if n odd (for n≥6). These are literal class counts, not a count of labelled boards.

Historical links: S219's optimal 3/7 component resource bound identifies the leading ordinary exponent; S209's cubic tilt separates self-converse ratios from ordinary mass; S193's nested wreath valuation shows why an odd-order symmetry budget is not the same as raw cardinality. The peer KPS S224 retention law reconstructs core lengths from induced samples, while the present palindrome count exposes the fixed-H *parity* loss even when the maximum core length is known. No unrestricted Chan–Pak or A000568 asymptotic claim.
