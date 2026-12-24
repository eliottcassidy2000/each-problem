# S6069 — sharp periodic drift and the cost of cyclic run density

Source: [exponent-31 seams, drift lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_exponent31_seams_20261122/README.md). The source rules out fixed repeated nonconstant word templates along any unbounded exponent progression, via their positive linear drift beta. We sharpen its quantitative estimate l N1/(2^l−1) to an *exact* minimum at fixed period length, and give a density-sensitive tariff.

Let V be a nonconstant cyclic binary word of length l≥2, r=N1 its number of clockwise 1→0 transitions. Let N_j count ordered 1→0 pairs at cyclic displacement j, as in the source. It proves
beta(V)=r−Σ_{j=1}^{l−1}N_j 2^(j−1)/(2^l−1).
The elementary constraints are N_j=N_(l−j), N_j≤jr, and N_j≤min(popcount(V),l−popcount(V)). Write m=floor(l/2).

## Sharp minimum over all words

Define D(l,a)=(2^a+2^(l−a)−2)/(2^l−1), 1≤a≤m. The single cyclic run word 1^a0^(l−a) has N_j=min(j,l−j,a). Its drift is exactly D(l,a): with K=2^l, d=(2^a−1)2^(l−a), z=(2^(l−a)−1)2^a, the source's f(d)=(2^a−1)(2^(l−a)−1)+1 and no cyclic correction, giving beta=1−(2^a−1)(2^(l−a)−1)/(K−1). This also evaluates the weighted sum of min(j,l−j,a).

For every V, the first two constraints give N_j≤r min(j,l−j,m), hence
**beta(V)≥r D(l,m).**
The universal minimum is therefore D(l,m), achieved exactly by cyclic rotations of the two-run balanced word with run lengths floor(l/2),ceil(l/2). Indeed r>1 is strictly more expensive than D(l,m). With r=1 there are only two homogeneous runs on the cycle, and D decreases strictly with the smaller run length up to m. The equality word count is l for even l and 2l for odd l. The tariff is asymptotically of order 2^(−l/2), much stronger than the old l·2^(−l) lower bound.

## Run-density strengthening

Using the third constraint too gives N_j≤min(r min(j,l−j),m). Put a=floor(m/r), rem=m−ra. For integer j, the right side is exactly
(r−rem) min(j,l−j,a)+rem min(j,l−j,a+1).
(The rem term is absent if zero, so the expression always uses admissible lengths.) Thus
**beta(V)≥(r−rem)D(l,a)+rem D(l,a+1).**
This estimate is independent of the internal arrangement of the runs; it retains both the circumference and the number of transition marks. For lengths l=2ra, it lies between r·2^(−a) and a constant times that size. The explicitly periodic word (1^a0^a)^r has beta=rD(2a,a)=2r/(2^a+1), by repeated affine updates of the same word (the adjusted slope z/(K−1) is unchanged under powers). Therefore the best possible drift at such l,r lies between r2^(−a) and 2r2^(−a). At a fixed positive run density r/l the drift is at least linear in l, rather than exponentially small. The exact minimum for arbitrary l,r>1 is not asserted.

## Finite independent replay and implications

Directly evaluate beta by the source's integer expression (2^l−1)(f(d)+e epsilon)−dz for all 131,038 nonconstant words of lengths 2..16, with the binary recurrence for f. Every run-density inequality holds, and every absolute minimizer count equals l or 2l as stated. For l=4 the minimum numerator is 6, for l=8 it is 30, for l=16 it is 510; this is an exact sharp drift, not an empirical fit.

If a fixed growing nonconstant template has period length ≤L, each positive repetition contributes at least D(L,floor(L/2)) (or use the exact per-period constants). Hence the positive linear error surviving after the exponential parts cancel has an explicit stronger coefficient. This does not prohibit arbitrary words whose period changes with p or nonperiodic templates. The archive's no-template theorem is not a uniform perfect-seam nonexistence result.

Three roots: the bare-spine exact center gap, the 2+30x physical exponent31 seam, and the equal-rate two-homogeneous-run obstruction. Neményi's current unequal-rate exponential clock uniqueness is complementary: even if the exponential terms align, this drift survives the physical periodic word. The circle pairing count here is also analogous to Klein's residual occupancy arc placement: knowing transition count alone omits the actual run widths, while the two sharp extremes price their effect. No unrestricted Chan–Pak or Collatz proof follows.
