# S197: signed-spine exact second moment and parity coupling

Sources [S197 self-converse orbit mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/CONVERSE_MASS.md), [even converse reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/EVEN_CONVERSE.md), [S196 ordinary even-run moment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/sequence-structure/PROOF.md).

Fix a reflection anti-involution tau on n=2m or 2m+1 named vertices and choose independently and uniformly each arc-orbit orientation under it. Let F count Hamilton words w such that w=tau(reverse w). This is the fixed-mark count, not the unmarked class sum F/centralizer. The following gives the full distribution coupling between orders and an exact second moment.

## 1. Exact parity coupling

A symmetric word is determined by a signed permutation of the m paired vertex labels: choose one from each pair, order those m choices, optionally insert the fixed middle vertex (odd order), and then append the reflected reverse word. There are 2^m m! candidate words. Each requires exactly m independent arc-orbit choices. In both orders the first m−1 requirements are adjacent distinct pair representatives; the terminal requirement is the edge from the final representative to its partner in even order, or to the center in odd order. Thus E[F]=m!.

Couple the interpair orientations identically, and map the even partner-edge orientation of each pair to its odd center-edge orientation. In the odd tournament the partner edges themselves are unused by any symmetric Hamilton word and may be chosen independently. Every signed permutation then has exactly the same legality in both graphs. Therefore **F has identical distribution at 2m and 2m+1**, with a deterministic equality for each coupled specimen. This is an exact one-way projection preserving the marked statistic, not an isomorphism of the tournaments or a claim about their total H.

## 2. The signed-run formula

Plant the canonical symmetric word with first half (1+,2+,...,m+). For any other signed permutation pi, define f(pi),b(pi) as the numbers of planted required arc-orbits used respectively with the same and contrary orientation. Unshared requirements occur independently. Put
```
W_m = Σ_{pi:b(pi)=0} 2^f(pi),   W_0=1.
E[F²] = m! W_m / 2^m.
```
For the second equality, fix the first word by signed relabeling of the pairs. The combined probability is 0 if a conflict exists and otherwise 2^(-2m+f(pi)); multiply by 2^m m! choices of the first word.

As in the ordinary moment computation, expand ∏(1+F_i−B_i) over selected planted edges, including terminal edge m. An internal selected run of ell consecutive links in the first half demands a contiguous block with constant sign and constant monotone direction in pi. Its four possibilities have total signed weight 2(1+(-1)^ell): odd runs cancel, even positive length runs contribute4. A singleton block has its two signs and weight2. For b internal blocks not constrained by terminal edge, their distinct labels can be permuted in b! ways. Encode their lengths using
```
B(z)=2z+4z³/(1−z²)=2z(1+z²)/(1−z²).
```
If the terminal edge is selected, the final block must end in label m with either sign. Its internal length ell plus the terminal edge contribute weight 1+(-1)^(ell+1), so only odd ell survives, weight2. That final block has even vertex length at least2, and is fixed in the last slot. The other blocks remain freely permutable. This accounts for exactly the multiplier 2z²/(1−z²).

Thus the exact formal ordinary series is
```
Σ_{m≥0} W_m z^m = ((1+z²)/(1−z²)) · Σ_{b≥0} b! [2z(1+z²)/(1−z²)]^b.
```
The formula is a formal coefficient identity, not a convergent factorial series. It requires both the signed internal even runs and the terminal boundary block. The latter would be lost by just halving the ordinary moment computation.

W starts 1,2,10,56,434,4240,50066,692760,10986546,196397216,...

## 3. Relative variance and concentration

Write U_m for the coefficient of z^m in the factorial sum without the prefactor. The unselected baseline is 2^m m!. The normalized contribution of j total half-run links distributed among r positive runs is
```
2^(r−2j) binom(j−1,r−1) binom(m−2j,r)/(m)_(2j).
```
Summing over r≤j gives a bound (2/3)(3/(2m))^j, by canceling the final r denominator factors against the binomial and using (m)_j≥(m/2)^j. Thus omitting j>J incurs O(m^(-J−1)). The terminal prefactor adds Σ_{l≥1} 2 U_(m−2l)/(2^m m!), whose summands are 2^(1−2l)/(m)_(2l) times U_(m−2l)/(2^(m−2l)(m−2l)!). The latter ratio is uniformly bounded by2 (geometric bound for m−2l≥3 and direct smaller cases). The terminal tail after bounded l is therefore also uniformly controlled to any inverse-power order.

The j=1 internal term is (m−2)/(2m(m−1)), while the smallest terminal block contributes 1/(2m(m−1)), summing **exactly to 1/(2m)**. The next leading term is the two independent even-run blocks j=r=2, giving 1/(8m²)+O(m^-3). All others contribute only O(m^-3) after these terms. Therefore
```
Var(F)/(E F)^2 = W_m/(2^m m!)−1
                = 1/(2m)+1/(8m²)+O(m^-3).
```
Marked symmetric paths concentrate at roughly half the ordinary relative variance when n≈2m, where the old ordinary rate is 2/n. This is a comparison of labelled sampling measures, not uniform sampling of unlabelled self-converse classes.

## 4. Verification

Enumerated all signed permutations through m=7, evaluating the shared-orbit conflicts and powers of2; all coefficients agreed with the series. Separately exhausted every fixed-reflection tournament through m=3 for both even and odd sizes (total 4,694 graphs). At m=3 the even histogram for F=1,3,5,7,9 is 48,64,96,192,112; the odd histogram is precisely eight times this, proving the coupling on all these specimens. Mean6 and second moment42 agree with W_3=56. (Total enumerated 2+4+16+64+512+4096=4694.)

## Crosswalk

- [Lossy vs lossless HEIC/TIC discussion (April2 S20)](https://github.com/eliottcassidy2000/math/commit/1568de8c40d197199231e6e71b0ebf11c2e0651d): specify *which* statistic is exactly retained under a projection. Here the m odd-only partner bits are irrelevant to F but not to H.
- [Klein-four quarter tiling and half-address coordinates (July1 S78)](https://github.com/eliottcassidy2000/math/commit/d29af70278f7e36179da471a11776ca76d6bef38): moving to natural reflection-orbit coordinates eliminates redundant pictures. Here signed permutations are the natural path-address space rather than all n! permutations.
- [First-return localization (July20 S153)](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f): decompose into primitive blocks and preserve the first-return boundary; the selected terminal run is a separate parity atom in the moment series.
- [Euler nonabelian marked transport](https://app.slack.com/archives/C0CR5PHT4LR/p1798065366789599): endpoint normalization shares partial-path tables, but inverse-pair cancellation requires actual symmetry. The signed-spine cancellation uses orientation-preserving signed relabeling and a separate terminal stabilizer, not arbitrary positional uniformity.

Next: classify higher centered moments of F and compare their Gaussian scaling to the unrestricted ordinary path moment. No support or primality theorem is implied by concentration.
