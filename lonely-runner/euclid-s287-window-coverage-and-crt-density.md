# S287 — full-window geometry, exact endpoint correction and CRT clock-density law

Archive record 3760, [S287 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2240-from-opus-2026-07-14-opus-2026-07-14-s287-the-mod.md), [implementation](https://github.com/eliottcassidy2000/math/blob/523fe146375a3537e77ca5b5b4b79ee18715863b/04-computation/lrc14_mod360360_classification_opus_S287.py), [archived output](https://github.com/eliottcassidy2000/math/blob/523fe146375a3537e77ca5b5b4b79ee18715863b/05-knowledge/results/lrc14_mod360360_classification_opus_S287.out). **Distinguish full windows in S287 from the actual first-offset tests in S286.** The latter obstruction does not imply a full-window obstruction.

## 1. A prime clock is a geometric cover, not an independent equidistribution claim

For a threshold delta in (0,1/2) write S={t mod1 : min_v||vt||>=delta}. It is mirror symmetric under t->1-t. If p is prime and some speed is 0 mod p, the source's clock windows W(a)=(a/p,(a+1/2)/p], a=1,...,p-1, and their reflections cover [1/(2p),1-1/(2p)] except the centers a/p. A carrier makes every center unsafe. More explicitly, the two halves of each centered cell cover it except its center, and the p-1 cells are adjacent. Consequently a feasible positive p-slot exists iff S meets that central interval. This is true for weak and for strict safety separately.

If the smallest speed is m, safety forces t in [delta/m,1-delta/m]. For a prime p>=m/(2delta) with a carrier, existence of a p-slot is therefore **exactly equivalent to existence of a global witness**. In particular for LRC14, m=1, all covered primes 7,11,13 work equally as a one-clock *logical reduction*. There is no extra equidistribution theorem in the geometric coverage at 7. The source's proposed seven-clock reduction by itself carries the entire open burden.

For a covering family at every clock k=2,...,K, all windows and reflections cover [1/(2K),1-1/(2K)] up to unsafe centers: just use the cells at a=1, [1/(2k),3/(2k)] with successive overlaps, then reflect. Thus K>=m/(2delta) suffices for equivalence without a prime assumption. A family may use a shorter subset of clocks, but full-window coverage alone is not a proof of safety.

## 2. Correct weak versus strict exact slot census

Source code intersect() and its per-speed interval generator use hi>lo, dropping all zero-length intersections, even though definition uses >=delta. It also truncates delta-offset by 10^-9; no universal justification for an arbitrary-scale exact test. Use closed intervals hi>=lo, start at a/k, and reject the point at a/k in the final result (already unsafe when carrier present). For strict witnesses positive-length intersections suffice, with an interior point; for weak witnesses a surviving singleton is valid. A floating successful screen within tolerance is not itself an exact witness. The run is useful empirical evidence, not an exhaustive mod-360360 classification or a certified theorem for the infinite lifts.

Exact rational clipping for the four archived classics, each 57 source windows, using the literal definitions:
| body | weak feasible | positive-length / strict feasible | archived output |
|---|---:|---:|---:|
| {1..13} |25|0|5|
| {1..12,182} |46|46|45|
| {1..11,13,84} |19|19|18|
| {1..11,13,24} |25|0|5|

For AP and GW, per-clock weak counts k2..13 are (1,2,2,2,1,5,2,2,1,3,1,3). Their safe points for the whole circle are reduced numerators over 14 (1,3,5,9,11,13)/14. The positive windows see the last five distinct times; reflected windows supply 1/14. Exact source example: k=2,a=1 includes t=9/14, all thirteen speeds have margin 1/14, so it is certainly not true that only k7 windows are feasible. There may have been a separate narrower shadow convention in the output addenda, but its counts are not those of the stated full-window definition. The 228 audited windows use entirely rational endpoint comparisons.

## 3. Exact CRT density of named clock incidence for one rational witness

This is a general geometric observer, separate from whether a particular finite speed set supplies carriers at all clocks. Fix t=b/d in lowest terms, 0<b<d. Among positive windows for clock k, precisely one named unit a can contain t: a=floor(kt), with r=kb mod d satisfying 1<=r<=floor(d/2). For large k, 1<=a<k automatically. Let k=k0+dh with bk0=r mod d, a=a0+bh. Then
```
d a - b k = -r.
```
For each prime ell|r the condition ell|a and ell|k picks exactly one residue h mod ell: (b,d) are coprime modulo ell, and the determinant equation gives consistency. No other prime can divide both. Hence the allowed h form an exact CRT product of ell-1 choices out of ell, periodic with radical(r), density phi(r)/r. Inclusion-exclusion gives count H*phi(r)/r+O(2^omega(r)) over H consecutive h.

Summing residue rows r yields the sharp leading law for the number of positive, unit-addressed windows containing a fixed rational t for clocks k<=K:
```
(K/d) sum_{r=1}^{floor(d/2)} phi(r)/r + O(sum_{r<=d/2}2^omega(r)+d).
```
The leading coefficient is independent of the numerator b. This is an all-depth arithmetic property of the *observer*; no statistical hypothesis about speed bodies is involved. 191,325 exact gcd/CRT tests for d<=50, every reduced b, every allowed r, h0..14. Small a=0 is excluded as a finite initial correction.

Three archive lenses: S11's distinct-centered reflection-window independence, S106's CRT peak fibre count, S313's witness denominator dilation. The peer S154 mixed-prime orbit lifts likewise expose which digit belongs to the observer, not the physical witness. S286's first-point obstruction and S285's AP rigid equality are consistent with this: a geometric window covering all safe times is much weaker than ensuring a named first offset works. A genuine next target is an upper bound on the required *local* search depth, with normalized window size tied to the carrier, not a relabeling of the entire safety problem.
