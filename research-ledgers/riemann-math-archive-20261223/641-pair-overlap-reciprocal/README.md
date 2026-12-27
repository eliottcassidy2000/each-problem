# Transfer 641 — full named pair-overlap collisions, including every common threshold

Source [Klein S324](https://github.com/eliottcassidy2000/math/commit/113a48c28c44b8ed9b8d5490f80ab5c83cbf33fd) shows danger-count variance does not detect tightness. Its inference that variance completely summarizes all pairwise overlap information is not valid (a sum is not the named matrix). Here are actual full-matrix collisions, with a stronger all-threshold classification.

For a positive integer speed a and common threshold 0<δ<1/2 write D_a(δ)={t∈R/Z:||at||<δ}, P_δ(a,b)=μ(D_a∩D_b). All one-point marginals are 2δ, so P_δ determines the complete two-bit joint law at this threshold.

## 1. Exact seven-adic block and full named matrix collision

Divide a,b by gcd(a,b), obtaining coprime A,B. The Fourier coefficient of the symmetric danger interval is sin(2πmδ)/(πm) for m≠0, with constant 2δ. The product integral pairs frequencies at Bk,Ak. Since the product series is absolutely convergent,

  P_δ(a,b)=4δ²+[B₂({(A-B)δ})−B₂({(A+B)δ})]/(AB),

where B₂(x)=x²−x+1/6 on [0,1], periodically extended. At δ=1/(2m), the covariance is zero exactly when m|A or m|B: B₂(x)=B₂(y) iff x=y or x=1−y for fractional parts, hence (A−B)/(2m) ≡ ±(A+B)/(2m) mod1. For m=7 the covariance graph's connected components are exactly the v₇ valuation shells. Within each shell every covariance is nonzero; between shells it is zero. The actual valuation labels are not recoverable from this partition. For m=p^e, two distinct named speeds have nonzero covariance iff their p-valuations differ by less than e. Thus the graph is an integer-distance interval chart at prime-power thresholds.

Rescale each valuation shell by a common positive integer while retaining the separation of the new valuation labels at m=7. Every named pair overlap remains exactly unchanged: same-shell reduced ratios unchanged, cross-shell covariance zero.

Take the covering tight set A=(1,4,6,10,13,14,16,17,18,19,22,23,60) (only speed14 divisible by7). Let C=A\{14}. Form B by multiplying each member of C by3, leaving speed14 fixed. Physical names are retained, so B=(3,12,18,30,39,14,48,51,54,57,66,69,180). Both primitive, covering all d=2..14, compact (ratios 60/23 and 180/69). The full 13×13 danger covariance matrix is identical at δ=1/14, not just its sum.

Exact roof via zero-cell owner pairs gives M(A)=1/13 (t=5/26,7/26,35/78), M(C)=1/7 (t=1/7,2/7,3/7); M(B)=1/7 (t=1/21 suffices, core bounds upper). Equal variance 744092101/425904570; safe measures 194483/23207184 vs649757209/16062686640. Of 286 named triple intersections at δ=1/14, 65 differ; largest gap 1/84 on original names (10,14,16), overlap 1/56 vs1/168. So an actual higher-order marked read detects the lost geometry.

All heights: choose k odd with gcd(k,14)=1 and 7∤k, and speed w=14·7^r. Board k C ∪ {w} retains the matrix, coverage, and gcd1. For k≥3 with gcd(k,w)=1, lift any C-maximizer by t=(t0+j)/k; the w phases form an equally spaced k-grid, which contains a point of distance≥1/7. Therefore M=1/7 exactly. Choose k among such names comparable to 7^r (e.g. k=7^r+2 for r≥1), so the board is compact at every sufficiently large height. This is an infinite family of named pair-matrix collisions with the same tight original. It rules out tightness detection by the full pair law at this threshold, not every imaginable pair-derived observation.

## 2. Every common threshold simultaneously: reciprocal alias and exact classification

For arbitrary V, let L=lcm(v_i) and R_i=L/v_i. R is integer and primitive (for each prime some v_i attains its maximal exponent in L). The unordered reduced ratio of R_i,R_j is exactly that of v_i,v_j, since the ratio is inverted. The formula above is symmetric in A,B and invariant under common scale, so **the entire common-threshold pair overlap curve, for every δ∈(0,1/2), agrees at every named pair**. This is a strictly stronger observer obstruction than a single threshold or variance.

For the same A above, L=5,354,228,880. R is primitive; it contains L (since the first speed is1), hence covers all divisors2..14. Its two largest members have ratio4<13, so compact. Explicitly at t=10/27 the minimum ||R_i t||=1/3, so M(R)≥1/3 versus M(A)=1/13. Thus even the full curve matrix at all common thresholds cannot distinguish a genuinely tight compact covering board from one with high clearance. No numerical optimization of R is needed.

**Classification:** for distinct a,b with reduced ratio A,B, the initial slope of P_δ at δ=0 is 2/max(A,B). In fact for δ<1/(A+B), only the coincident danger interval centers overlap (one common center on the circle for coprime A,B), because all other centers have circular distance ≥1/(AB) and radii δ/A,δ/B. The first nonzero gap is attained by Bézout, so the first slope change occurs at δ=1/(A+B): one or more new pair intervals begin growing, all previously coincident overlaps unchanged locally. The curve determines both max(A,B) and sum(A,B), hence the unordered ratio. The equal-speed case is simply P=2δ. Given all named pair curves of a distinct positive tuple, they determine every |log v_i−log v_j| exactly. Choose names realizing the largest distance as line endpoints; every remaining log-coordinate is uniquely determined by its distance to the chosen endpoint, up to translation and reflection. Therefore two tuples have identical full named common-threshold pair curves iff they agree up to common scale or common reciprocal scale. For primitive integer tuples there are only the original and its primitive reciprocal, possibly coincident up to labeling. This identifies the entire missing bit, not only a family of counterexamples. If one assigns *independent thresholds per member* of a pair, the small-threshold overlap 2min(δ_i/A,δ_j/B) can distinguish the orientation of the ratio; that richer pair observer is not ruled out.

## Replay, archive connections

Exact Python `pair.py`: 78 named matrix entries checked by literal interval arrangement and Fourier formula; all triples, independent 520 reduced pair controls for m=2..14; 3,744 reciprocal pair checks at m=2..49 and exact witness 10/27. The roof algorithm splits at every zero j/v; each cell has affine rise/fall envelopes, tested at the pair-owner crossing clipped to its cell.

- [Mac-mini S27 cross-n mediant](https://github.com/eliottcassidy2000/math/commit/91ff3a3252b29f2139e7fee647cb1ef607476964): the actual contact pair depends on the arithmetic owners, not only denominator rank; inversion preserves pair ratio but changes who can jointly meet the target.
- [Opus S35 position-character decomposition](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061): canceling odd blocks explicitly reveals the surviving named Fourier data; pair covariances vanish here by an exact independent-shell frequency relation, not an empirical variance gap.
- [Session132 FRACTRAN counter](https://github.com/eliottcassidy2000/math/blob/main/00-navigation/S132.md): half-order folds retain anti-involution centralizers; the log-line reciprocal fold is another exact involution which preserves all pair data but not higher joint geometry.
- [Peer matched-overlap but distinct return polynomial](https://github.com/eliottcassidy2000/each-problem/commit/4b752c8d65ba9be1e31ebba807f14287004af251) is the earlier abstract incidence obstruction. Here the collision is actually realized by physical runner arcs, and has identical common-threshold pair curves, not just matched overlap histograms. Next test: which low-order marked triple curves distinguish a tuple from its reciprocal uniformly?

Index 4205; stable source klein:2026-07-18:S324; transfer 641/5047. No unrestricted Lonely Runner proof.
