# Transfer 612: physical two-frequency fence and completed six-exterior cascade

Source [S128c62/THM-1081](https://github.com/eliottcassidy2000/math/commit/6d6e3f95329b4a80b203340bdc3844918067d59e): the finite r=4 bank was completed but the global largest-component scaling estimate remained sampled. The source's distinction between a measured ladder and all-scale proof is essential. The following results are independent of that empirical R-ladder.

## A. All-height r=6, complete
The exact recursive algorithm of [transfer 608](https://github.com/eliottcassidy2000/each-problem/commit/4d5d1c3aad63c835a5f8391e9e239517756ee6b4) is now finished on **all 792 seven-element subsets of [1,12]**, with six further distinct speeds >=13. For a strict component of length L, k remaining killers whose speeds are at least v each cost <=L/7+6/(49v). Therefore v>6k/[7(7-k)L] discharges the entire tail without enumeration. Clip exactly only until that cutoff, with the remaining k reduced by one at each node.

The [published C++ replay](https://github.com/eliottcassidy2000/each-problem/commit/c16845aff48d5aaa2273930c8ba22530b4d3a9b2) ran index ranges [0,500) and [500,792) disjointly; the former checkpoint is complete through index 500. The [raw joined ledger](https://github.com/eliottcassidy2000/each-problem/commit/289f9b423a16d28ed6d6371e85b54d6a52032f23) gives per-depth counts 86959, 9720732, 544499861, 78532606, 6031050, 30835; maximum cutoffs 240,600,800,648,308,117; zero dead prefixes, zero bad leaves. Thus every 13 distinct positive speeds containing >=7 actual members of [1,12] and exactly six outsiders in this stratum has M>1/14. Together with earlier r=3,4,5 this closes those four strata with arbitrary exterior heights (the two-exterior exceptional tie remains separate).

## B. Seven-exterior separation reduced to 4*10^13

**Theorem.** Six distinct core speeds in [1,12], maximum H, and seven further speeds all exceeding 40000000000000 H imply M>1/14. This improves [transfer 611](https://github.com/eliottcassidy2000/each-problem/commit/106896a99c718419e643d881c5be35d1fe4daa2b) (37 digits) by avoiding both high-dimensional determinant escalation and the final rank step. It is still not a practical full search bound, and does not address a small first outsider with six arbitrarily large others.

### B1. A physical pair must have tiny mass if no witness exists
Write the core p_i=g q_i with gcd g. The core-good set G0 in the normalized X-circle has measure >=1/7 and at most 57 components. On the actual time circle, G={t:g t in G0} has at most 57g components. Put Rmin=min(v_j/g). For each outside bad indicator B_j, integrating on one interval of length L gives <=L/7+6/(49v_j): split off complete periods and bound the residual by min(length,1/(7v_j)). If the seven bad sets cover G up to null endpoints, then each pair satisfies
```
Leb(G intersect B_i intersect B_j) <= sum_j Leb(G intersect B_j)-Leb(G) <49/Rmin.
```
The pointwise inequality is simply excess multiplicity >=1 whenever a named pair is present.

### B2. Compare only eight events at a time
For each pair, form its own eight-coordinate connected comparison torus (six core and two exterior) at even K=65536. The Jackson comparison of [590](https://github.com/eliottcassidy2000/each-problem/commit/851a654aff40407904209791a37b403d6b879b00) applies equally to a product of good and bad indicators: their positive-kernel smoothed polynomials have the same integrals whenever their band relations agree, and the error of each factor on either torus is its Haar L1 error because each coordinate is nonzero. Replacing an indicator with its complement leaves this error unchanged. Total comparison error is <=3*8/(K+2).

Compress the six core coordinates to X as in 611. The relation rows on (X,F_i,F_j) have first entry <=57K, other two <=K. Rank two of relations would imply actual exterior/core ratio <=114 K²=489626271744 by Cramer minors, contrary to Rmin>4*10^13. A relation missing one exterior would imply ratio <=57K, also impossible. Relation rank zero gives independent pair overlap >=1/343 in the core-good region. Relation rank one has primitive relation AX+B F_i+C F_j=0 and B,C nonzero. As in 611, the Bernoulli conditional kernel and the fixed-set Weyl estimate give overlap >=1/686 whenever |BC|>=25 or |ABC|>=4096. But 24/(K+2)+49/(4*10^13)<1/686. Thus **all 21 actual pairs have primitive exact integer relations** with 1<=|BC|<=24, |ABC|<=4095.

Set F_1 free along with X, and express F_j using its small relation to F_1. Every other pair relation necessarily holds on this same rational two-dimensional chart: after substituting the two expressions and multiplying their denominators, an equation becomes alpha X+beta F_1=0 with integer coefficients |alpha|<=3*4095*24². If beta were nonzero, the actual v_1/g would be at most that bound. If beta=0 then actual g>0 implies alpha=0. Hence both vanish. Clear rational denominators to obtain a connected two-dimensional torus; each named pair projection is exactly its primitive relation subtorus, including disconnected conditional branches. Every exterior is off the core line. By the endpoint non-tiling lemma of 590/609, some pair has positive overlap on the core-good part of this chart.

### B3. Positive overlap has a much stronger 1D floor
For that pair, reflect coordinates to take B,C>0. The conditional overlap P(t) is the circle convolution of the pushed-forward bad arcs. Its nonnegative real-line convolution summand at the nearest representative of At gives
```
P(t) >= min(1/(7 max(B,C)), ((B+C)/14 - ||A t||)/(BC))
```
whenever ||At||<(B+C)/14. In fact P is positive precisely when some integer j satisfies |At-j|<(B+C)/14, since the real unwrapped bad intervals have that sum range. This follows by convolving the two uniform densities 1/B and 1/C on [-B/14,B/14],[-C/14,C/14] and periodizing, or Fourier inversion of the absolutely convergent pair series from 611.

For A=0 the overlap throughout G0 is >=1/(7 max(B,C)), giving mass >=1/1176. Otherwise choose a positive-length interval J in G0 intersected with one open support band |At-j|<(B+C)/14. Endpoints have denominators 14 q_i or 14|A| (unit endpoints allowed); therefore length L>=1/(168 max(12,|A|)) by pairwise rational differences with their common factor 14. On the middle half of J the unwrapped support margin is >=|A| L/4. Use that same convolution summand even if the nearest representative changes. The integrated mass is at least
```
min(L/(14 max(B,C)), |A| L²/(8 BC)).
```
If |A|>=12, the two denominators bounding these terms are <=14*168*4095=9631440 and 8*168²*4095=924618240, since |ABC|<=4095. If 1<=|A|<12, they are <=14*2016*24=677376 and 8*2016²*24=780337152. All are <10^9. Thus the pair's core-conditioned overlap on its full rank-two chart is >10^(-9).

### B4. Pull that exact pair back to the physical orbit without more determinants
The primitive pair subtorus has integral parametrization (X,F_i,F_j)=(C x,C y,-A x-B y). On the actual orbit use x=g t/C, y=(signed v_i)t/C, slope R=abs(v_i/g). Average over x in [0,g], equivalent to t in [0,C], an integer number of periods of the actual original speeds. On each unit x-interval, partition into full y revolutions of x-width 1/R plus a remainder. At most 2*57*C full intervals cross a core boundary; simply charge their length. For all other intervals freeze x at the left endpoint. F_i=C y is unchanged, while the variation of -A x-B y is <=|A|/R. Frozen and unfrozen bad indicators can differ only in arcs within |A|/R of either bad endpoint. A full y revolution has uniform phase, so discrepancy <=4|A|/R between the frozen and actual averages, and <=4|A|/R between the frozen and two-dimensional Haar slice averages. Remainder costs <=1/R. Consequently the difference between physical overlap and chart overlap is bounded by
```
(2*57*C+8|A|+1)/R <=35497/R <35500/R.
```
For Rmin>4*10^13, physical pair overlap exceeds 10^(-9)-35500/Rmin>49/Rmin. This contradicts B1. No final rank comparison is needed.

The proof uses the primitive relation, the full conditional circle fiber, and actual physical time; it does not treat a phase assignment as an orbit point. The 14-digit bound remains far above the practical finite cascade; the next step is the small relation bank's simultaneous physical consistency, perhaps a uniform two-interval obstruction.

## Archive lenses
- [Opus S699l coefficient/root duality](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55542-L55544): the depth PGF constant coefficient is the safe mass; the actual pair excess is a positive refund, not a claim about its entire discriminant.
- [Codex S634 perspective-carrier compression](https://github.com/eliottcassidy2000/math/commit/5d8f0950260b986e8f54c4e22d8cca2086e7a1ea): reduce the carrier before taking a census; here pair-local eight-coordinate charts replace the thirteen-coordinate determinant.
- [Death-star S78 spectral forbidden value](https://github.com/eliottcassidy2000/math/commit/0658045d4de9241aab797848a1dc5dbc342a9d65): a two-moment exclusion works because the allowed spectrum is constrained; our pair floor is likewise a restricted chart exclusion, not a general invariant completion.
- [Peer's two-gap phase test](https://github.com/eliottcassidy2000/each-problem/commit/529f6be682c5f1a28c0314214725b9a224c2273b) discharges 875/877 last-cut tests independently of phase. The new 1D support interval certificate also uses physical endpoints before taking aggregate mass. The peer's subsequent 2-SAT formulation for two cuts suggests a stronger finite bank for the still unresolved seven-exterior intermediate region.
