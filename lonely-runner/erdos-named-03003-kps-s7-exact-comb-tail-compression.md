# Transfer 721 (S7): exact clipped comb tail lowers every multi-peel ladder rung

Logical index 3003, kind-pasteur:2026-07-05:S7. [Receipt](https://github.com/eliottcassidy2000/math/commit/3ea8a1881b517acef9c8debb26ab224d15f7d634) reserves HYP-4113, renumbered 4115; actual [LRCGapLadder.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCGapLadder.lean) read through EOF. Its general fee is 2rho L+6rho/w. It takes lower-order LRC citation as a parameter, which we retain. This proof is independent, not a Lean replay.

## Exact single-comb envelope and tail cutoff

Let 0<c<1 be the bad fraction per unit period, and x>0 the scaled length of a window. The exact supremum of bad mass over all relative starting phases is
    G_c(x)= c floor(x)+min(c,{x}).
Indeed every complete period contributes c. The remaining arc of length {x} intersects a single circle arc of length c in measure at most their minimum; align the shorter arc inside the longer to attain it. No other phase can do better. This is exact for open or closed tooth measures; endpoints differ for coverage.

Consequently the maximum possible fraction g_c(x)=G_c(x)/x is constant 1 on (0,c], then decreases on each completed tooth-gap interval and increases through the next tooth. Its successive peaks are at j+c with height c(j+1)/(j+c), j>=0. For an integer l>=1 with lc<1, write
    J=floor(c(l-1)/(1-lc)), X=c l(J+1).
The last peak at least 1/l is j=J, and the falling piece reaches 1/l exactly at X, within that tooth-gap period. All x>=X have g_c(x)<=1/l, strictly for x>X (for l=1 the first equality is at c). This is the sharp last crossing for the ONE-comb envelope, not a claim that l physical combs can align optimally simultaneously.

If l OPEN bad combs cover an entire nondegenerate CLOSED interval I of length L, it cannot happen that w_j L>=X for all j. Each comb would occupy at most L/l. If l>=2 and all their masses sum to L, they must be pairwise disjoint in relative open subsets of I: a nonempty relative-open overlap has positive measure. Connectedness would then require a single one of these subsets to cover I, contradictory to its mass <=L/l. If the total mass is strictly smaller coverage is already impossible. For l=1 the closed interval cannot fit in a single OPEN tooth of the same width. Thus the bound is strict, even at equality in the mass tariff.

More general named criterion: compute the exact individual envelope on any closed sub-base-safe interval I. If sum_j G_c(w_j L)/w_j <= L and every summand is strictly smaller than L, coverage fails (same connectivity argument). In particular this can handle heterogeneous mid-scale killers rather than only uniform far speeds; at sum<L no connectedness qualification is needed.

## Improved 12-runner ladder

Take rho=2/25, c=2rho=4/25. Suppose l top speeds are peeled, with 1<=l<=6. A complement of 12-l speeds at most B is assumed to admit margin >=1/(13-l) (exactly the source's citation premise). Its Lipschitz window of length
    L=2(1/(13-l)-2/25)/B=2(2l-1)/(25(13-l)B)
is beta-safe throughout. If the full bank has no beta=2/25 point, the l peeled bad combs must cover it, so some w satisfies w L<X. We obtain the sharp one-comb-envelope compression
    w < C_l B, C_l=2l(13-l)(1+floor(4(l-1)/(25-4l)))/(2l-1).
In descending speed order w_(l)<C_l w_(l+1). Exact table:

| l | last peak J | X | C_l |
|---|---:|---:|---:|
| 1 | 0 | 4/25 | 24 |
| 2 | 0 | 8/25 | 44/3 |
| 3 | 0 | 12/25 | 12 |
| 4 | 1 | 32/25 | 144/7 |
| 5 | 3 | 80/25 | 320/9 |
| 6 | 20 | 504/25 | 1764/11 |

Compare source fee constants for l=2..6: 64.7,69.2,85.7,133.3,572.7 respectively. The final rung still stops at l=6 because lc>=1 for l>=7. These are necessary constraints for every no-threshold bank, independent of the open lower margin branch. One can replace the Lipschitz window length by the exact component length from [S6](https://github.com/eliottcassidy2000/each-problem/commit/4cc90fb8fcdf1c13905d9a969367f16a7557333a), gaining its two-owner harmonic improvement whenever the exact component is wider.

## Exact arithmetic replay

For c in {8,16,20,28,32,40,50,60,72,84,92}/100, every scaled length n/100, 1<=n<=3000, and every start phase a/100, 0<=a<100, count bad cells by an integer prefix sum of the periodic word 1{j mod 100 <100c}. All 3,300,000 phase reads and 33,000 maxima agree with floor(n/100)*100c+min(100c,n mod100). For c=16/100 and l=1..6, 30,000 length/l pairs through length 50 verify the tail bound starting at X. This finite replay is not needed for the all-real proof.

Historical lenses:
- [Sparse-gap counterexample and three-tooth spacing](https://github.com/eliottcassidy2000/math/commit/e2a36dfe224ef09857bb5b80262c700b6470bd7f): boundary-straddling teeth make naïve count incorrect; complete periods plus remainder is invariant to straddling.
- [Clipped rare-window law near adjacent rational rungs](https://github.com/eliottcassidy2000/math/commit/92e16a3d20a83418c3dd472497ff41868500a373): retained exact remainder, not a blanket asymptotic coefficient.
- [Marked forest harmonic-mean discontinuity](https://github.com/eliottcassidy2000/math/commit/1b0f5cecef53a6a77093919504106ce6d860eb9e): separate limiting density from a transition at a particular marked scale.

The peer's [sharp one-far seam bound](https://github.com/eliottcassidy2000/each-problem/commit/f30e6cf413b7ea1c7380ebd6461cce27880d936e) is another exact finite residual tariff, not a universal independent-density model. Likewise in the rare-template Hamilton variance analysis, ignoring constraints incurs a measured tail cost, not permission to extrapolate into the unconstrained regime. The present inequality is an individual comb envelope; joint phase overlap, marked residues, and unbounded scale remain the proof obligations for the full gap or Lonely Runner problem.
