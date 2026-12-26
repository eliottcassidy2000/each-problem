# Every finite shared-label offset bank has a literal runner-lift realization

The [three-fiber realization](https://github.com/eliottcassidy2000/each-problem/commit/f0f32b7bfffdccd6d5467cc032dd9290a5c93930) is not an accident of its small phases. Any finite labeled offset array over Z/ell is realizable by actual unit speeds and phases at one ell-fold refinement, for all sufficiently large primes p. This includes the [four-window obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798273341130269) with all triples feasible but no joint lift. The statement concerns a finite bank of marked fibers, not coverage of a whole runner grid.

## Construction

Let ell≥3 be odd, with a labeled speed rows and r additional phase columns of target offsets d_(i,j) modulo ell. Put Q=2 ell p, let the next grid be ell Q, and use tolerance 1/(2 ell). The reference phase is b_0=1; set b_j=(4 ell+1)^j for 1≤j≤r. Use any prime p>(a+2)b_r. Then all phases are units modulo Q, and all are 1 modulo 2 ell.

For each row i independently start with I=(0,1/2) for s=v_i/Q. For j=1,...,r, choose an integer c congruent to −d_(i,j) modulo ell with the full open interval ((c−1/2)/b_j,(c+1/2)/b_j) lying strictly inside I, then replace I by that interval. The first dilated interval b_1 I has length (4 ell+1)/2; every later one has length 4 ell+1. After allowing the half-unit margins, each still contains a center of every residue class modulo ell. The final interval has length 1/b_r and forces the rounded carry c_j(v_i)=floor(b_j v_i/Q+1/2) to realize the selected class for every j, while c_0=0.

Choose distinct v_i≡1 mod 2 ell in the resulting open scaled intervals QI. There are more than a+1 choices in each interval (width 2 ell p/b_r), and at most one multiple of p (width <p). Avoid the previously used speeds and multiples of p. Then all speeds are units, and the centered old product b_j v_i−Q c_j is strictly between −Q/2 and Q/2, including the reference phase. On lifting speed by v_i+Q t_i and phase by b_j+Q x, that fiber cell lies in the open danger band iff

    v_i x+b_j t_i ≡ −c_j(v_i) (mod ell).

Indeed the centered product is its unique representative in the strict danger band, and Q²t_i x vanishes modulo ell Q. As v_i and b_j are 1 modulo ell, the actual reference label is X_i=−t_i and the actual jth label is X_i+d_(i,j), simultaneously for all rows and phases. Thus every abstract lift-assignment question about this labeled bank is literally realized. Nothing asserts anything about how typical such finely placed speeds are in an independent or constrained sample.

## A smaller four-window physical certificate

At ell=7 and p=173 there is a smaller explicit realization of the offset rows 0000000, 0123456, 0124365, 0132546. Take Q=2422, old phases (1,3,25,41), and speeds

    (2395,541,1805,745,739,1415,509).

Normalize the phase-b labels by b⁻¹ mod7, as in the three-fiber note. Direct centered rounding gives the four offset rows above. The following speed-lift vectors t cover the indicated sizes of the four fibers (entries tested with literal products on the next grid):

| t | covered labels |
|---|---|
| (6,0,6,0,0,6,0) | (1,7,7,7) |
| (6,5,1,2,2,0,3) | (7,3,7,7) |
| (6,3,2,3,5,5,3) | (7,7,3,7) |
| (6,3,3,4,1,3,5) | (7,7,7,3) |

No assignment covers all four: the zero-offset row requires X to be a permutation, so normalize its first coordinate to zero by translating every label. Of the 720 possibilities, 19 also cover the second row. The third accepts only 0241536 and 0245163 of those 19; the fourth accepts only 0236415 and 0263145. The lists are disjoint. This proves failure of a three-local feasibility test in an actual four-fiber runner instance, not just in an abstract offset model.

Three archive lenses: [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) motivates one sufficiently fine scale per column, rather than assuming a fixed bandwidth; [quarter-fold at 61](https://github.com/eliottcassidy2000/math/commit/6cdf5d39e624856085c6185372f74a9196ff3825) keeps the centered residue and its actual folded representative separate; [CRT channel registers](https://github.com/eliottcassidy2000/math/commit/0f0d856e1272960fe83eb1fdc6cb478d060806e5) motivate enforcing unit channels explicitly. The construction is instead nested intervals, not independent CRT choices of the row speeds.
