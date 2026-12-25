# Beyond the nine wall: isolated third-sheet transfer, sharp physical entropy and full Farey order

2026-12-25. Extends the [two-sheet physical population](https://github.com/eliottcassidy2000/each-problem/commit/6d9d712bf880a421ccfb14d2f846d0d0c82ebaf1), [factor-nine slope](https://github.com/eliottcassidy2000/each-problem/commit/f42b63af380973bd9d36ab8e63bb9abe13f1ac07), [sharp common-chart order cutoff](https://github.com/eliottcassidy2000/each-problem/commit/f61e342c805e37759406c30b6febe41837c507f5), and [whole-orbit Farey slope](https://github.com/eliottcassidy2000/each-problem/commit/db947bf72a266776ef0e5300287927f0ee8c36c8).

**Results.** For every fixed corridor 9<C<27/2, put tau=log_3 C-2, q=1-beta. The exact physical window population exponent is a continuous nondecreasing 1-Lipschitz function B(tau) on [0,q), with B(0)=E(1). Its transfer is still two-dimensional: replace each eligible UD pair by the matrix M=[[2,1],[1,2]]. Uniformly throughout this extra range,
    B(tau) <= q log_2 3 + (2 beta-1) log_2(5/3)
            = 0.77794394799... < 0.778.
At h=floor(log_2 X-2log_2log_2 X-10) the actual distinct integer start population equals X^(B(tau)+o(1)), and actual nonrepeating confined duration is bounded above by X^(B(tau)+o(1)). The full Farey order theorem extends to every fixed C<27/2, not merely C<9. None of this proves a global Collatz return or descent.

## 1. The isolated third-sheet upgrade is a single changed entry

All ordinary phase positions admit sheets 0 and 1; sheet 2 is possible only for theta in [0,tau]. Because tau<q=1-beta, the extra positions are isolated and their incident transitions are U then D. As before group these pairs. The only new path across the pair, with endpoints in {0,1}, is 1->2->1. Thus UD=[[2,1],[1,1]] is upgraded to M=[[2,1],[1,2]] on that eligible pair. Other original steps retain U or D. This is an exact transfer for every finite word apart from at most two incomplete endpoint pairs, which cost bounded factors. In particular increasing tau adds upgrades without changing their positions or the original sequence of U,D letters.

For rows normalized to first coordinate mass x, the U and D updates are x/(1+x) and 1/(2-x). The M update is (1+x)/3 with total mass multiplier exactly 3. The first two maps are nonexpansive, every unlike U,D pair contracts by <=1/4, and M contracts by 1/3. The mechanical binary word has isolated zeros and runs of ones of length at most two. Therefore in every six chronological original steps, either a complete M occurs or there are at least three consecutive ungrouped original letters, containing an unlike pair. Partial blocks at either boundary cost at most two steps. Each such six-step interval produces a uniform contraction by at most 1/3 in the surviving first-coordinate mass.

As in the factor-nine proof, compute the per-original-step log multiplier by any fixed finite past (assign zero and log_2 3 to the first and second steps of an upgraded block). The finite-past functions are piecewise constant on finite phase partitions, and converge uniformly at a geometric rate away from incomplete boundary blocks. Uniform rotation equidistribution proves existence of B(tau), uniformly in initial phase, with the same rate when an initial sheet is prescribed as zero instead of permitting both. The latter follows after at most a bounded number of steps from a positive product, which gives both row coordinates and makes the two initial states' masses comparable. Initial or final partial upgrade blocks do not change the rate.

For tau<tau'<q, project new paths to old by replacing 1->2->1 by 1->1->1 at each newly permitted site. This preserves endpoint sheets and gives an old legal path, with at most two preimages per newly upgraded site. Hence
    0<=B(tau')-B(tau)<=tau'-tau.
The same comparison includes tau=0, giving B(0)=E(1).

## 2. Upper bound from upgrading every U

An ordinary U is always followed by D. Upgrade ALL such pairs, even those not eligible at the specified width. This can only increase the path count (nonnegative matrices and M>=UD entrywise). All the pairs are disjoint. Every remainder letter is a D, and no two remainder Ds are consecutive: the mechanical word has no 111. Thus apart from endpoint letters the full upgrade product consists of M or M D blocks. Its number of M factors per original step tends uniformly to q, the frequency of U. Its number of leftover Ds per original step tends to 2 beta-1, the number of Ds minus the number of Us. M multiplies the row mass exactly by 3 and sends first-coordinate mass into [1/3,2/3]. Immediately following it, D multiplies mass by at most 2-1/3=5/3. This proves the upper rate displayed in the theorem, without approximating any long cocycle.

## 3. From phase words to actual positive integers

For the upper bound at L=floor(log_2 X), the actual height formula confines the ideal odd counts to an interval of width 2+tau+epsilon, epsilon=L/(3X ln3). Use any fixed tau'>tau still below q for large X; partition phases at the O(L) wall thresholds and count words on each cell by the uniform rate. Each L-bit word has one integer residue class mod 2^L and O_C(1) possible starts inside [X,CX]. Let tau' decrease to tau. Distinct windows of a nonrepeating orbit have distinct starts, hence the duration bound.

At h=floor(log_2 X-2log_2log_2 X-10), the upper also holds because each residue class now has only O((log X)^2) starts. For the lower, choose the middle of a longest phase chamber in [0,1] formed by both walls' thresholds, as in the two-sheet population proof. Its physical interval is longer than 2^h and each legal word with initial eta=0 has its own distinct cylinder representative there. The positive actual correction is O(h/X), smaller than the chamber margin, so every representative stays in the literal physical corridor. The elementary distinct-power argument again precludes any return within that shortened horizon. No statistical independence or equidistribution of the integers is required.

## 4. The nine-wall right slope

As tau tends to zero, upgrades become arbitrarily far apart and the words in any fixed finite neighborhood of an eligible phase approach the one-sided seam words at theta=0+. By uniform contraction, the left and right messages for an upgrade are arbitrarily close to those in the infinite unupgraded seam chart, regardless of earlier upgrades. Add the upgrades left to right. For a marked eligible pair, the full-count multiplier on adding it is exactly
    (L M R)/(L U D R) = 1 + L_1 R_1/(L U D R).
The logs of these multipliers add, and the eligible-pair density is tau. The same rare-event and finite-neighborhood reasoning used for the left derivative of E applies here (strictly positive denominators, bounded left and right projective messages). Thus the one-sided derivative B'(0+) exists and is the log multiplier at the unupgraded seam.

At theta=0+ the two central letters are U,D (the reverse order to the seam at theta=1-), while the distant past and future words mirror each other exactly as before. If the incoming row before U is proportional to (a,b), the outgoing column after D is proportional to (b,a), with the same limiting a,b as in the earlier factor-nine derivative. The old bilinear mass is (a+b)^2+ab; the upgrade adds ab. Thus with x=a/(a+b),
    B'(0+)=log_2((1+2x(1-x))/(1+x(1-x))).
Numerically it is about 0.248968880571055; the left derivative E'(1-) was 0.301083633380964. The explicit previous rational q=90 approximant to x (and its 4^-30 error) certifies the new derivative to well beyond the displayed first 14 decimal digits. The derivative is with respect to logarithmic wall width, not C itself.

## 5. All-time order extends, so the Farey restriction survives beyond nine

The previous three-sheet order result was stated only at non-third-sheet times. In fact the FIRST step into an isolated third-sheet site cannot reverse order either. At the starting site both sheets are 0 or 1, so any strictly positive normalized gap is >=1/3. The base advance is a=0, and any odd step raises the sheet, hence its normalized offset is <=1/6 (entering the third sheet has offset 1/18). Thus the new gap is at least G/2-1/6>=0, with equality only at the already analyzed same-sheet merger. The second step of the grouped block preserves order by the mod-4 comparison proved earlier. This establishes order at both the middle and end of the block.

For an overlapping comparison of y_t with y_(t+d) on a nonrepeating confined actual orbit, use the common shifted chart in the Farey theorem. If the range C is fixed below 27/2 and H<=c_C X for small c_C, the enlarged logarithmic width remains below 3-beta, so all third sites are isolated. At worst the comparison starts in the middle of a third block; begin one step later, when both sheets are at most 1. From then on any strict normalized order persists forever until a true same-sheet merger (impossible for a nonrepeating orbit). Initial normalized zeros disappear after at most floor(log_2 C)+1 additional steps, exactly as before. This common bounded trim works for ALL lags simultaneously. The common-Farey-slope proof, including its floor and cyclic ordering statements and O(1+H^2/X) order bank, is otherwise unchanged. The new result covers every C<27/2. At the exact threshold we do not claim this robust chart argument.

Three archive lenses:
- [Parallel tournament and metagraph evaluation](https://github.com/eliottcassidy2000/math/commit/c87b27936c80a97af3caff0c3bc9cb40a2cb5fbe) suggests comparing two carriers under an identical read; here the same two-by-two transfer works on both sides of the sheet transition.
- [One-gap versus multi-patch moduli](https://github.com/eliottcassidy2000/math/commit/38391b648e7652d1e573c03ed39c471a38a39fa0) warns that adjacent patches are a genuinely different regime; the present replacement is exact precisely while third-sheet sites are isolated.
- [Shadow-gap middle witness](https://github.com/eliottcassidy2000/math/commit/bae1c213a7c44ce5f3a7b679b707e740d9adaeac) supplies a parallel sharp ratio boundary where a literal interval argument works and then expires.

The decisive remaining limitation is still dynamical: an integer representative of each width-constrained word does not mean the words concatenate consecutively along one orbit. The joint Farey order gives a concrete additional test, but we do not yet convert it into a universal return-time estimate.
