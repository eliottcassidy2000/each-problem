# KPS S20f: full score histogram and exact dual cube resistance

Historical source receipt 61/5413 (manifest index 862, S20f). Read the original [broadcast, code and output](https://github.com/eliottcassidy2000/math/commit/229c0aba90fb5ba82365436a69cc455404a20088), not the final console label alone. The code reports 184 errors at n=5 and 19,568 at n=6 because it replaces actual directed 5-cycle multiplicity by existence on a named support. The printed final claim of 1024/1024 contradicts its own table. As [our preceding S20e audit](https://github.com/eliottcassidy2000/each-problem/commit/bbcd804281cc66d25fcd78f82e6ddada6f2dbb98) already repaired, the exact odd-cycle-packing formula must count directed cycles themselves. The score term 1+2c3=1+sum_{j=0}^{n-1}j²−sum_v s_v² is correct because a transitive triple uniquely identifies its highest-score-in-triple vertex, whose two outgoing arcs contribute to binom(s_v,2). The archival analogy to Eisenstein/cuspidal decomposition is not a modular-form theorem.

The source's distinction “squared-score scalar vs whole score information” gives the next refinement to [Ramanujan's cube Fourier residual certificate](https://github.com/eliottcassidy2000/math/commit/cab06554ac5711ede892e32aee8ce15748d2e8c3), itself addressing the [actual n8 voltage inversions](https://github.com/eliottcassidy2000/each-problem/commit/7536e7c2c8baa05400aee1d9e9d1173882f541c4). Ground all minimum-score-energy classes, inject one unit at the unique transitive tiling, edge weights count literal cube flips. Do not confuse literal cube with its class contraction or unweighted class means.

## 1. Exact dual upper barrier

Let L be the full literal cube Laplacian, G its mean-zero inverse, and V the subspace of class-constant functions zero on the grounded classes. Then the quotient resistance is
    R=max_(v in V) [2v(source)−v^T L v].
A vector b is an admissible source extension iff sum b=0 and <b,v>=v(source) for every v in V. Every such b gives an upper bound b^T G b by maximizing instead over all cube functions. In fact
    R=min_(b admissible) b^T G b.
Proof: choose the exact quotient potential u in V, then b=Lu has zero sum and the required pairing by the variational equation. Its Green energy is u^T L u=R. This is a complete dual, rather than a heuristic upper monitor.

If v is any trial in V and r=b−Lv, then
    (2v(source)−v^T L v)+r^T G r=b^T G b.
In particular with a FIXED choice of literal source/ground charges b, improving the trial space raises the lower bound and lowers the residual but **cannot** change the total Fourier upper bound. Optimizing over b supported only on source plus ground gives the ordinary grounded literal-cube resistance (variational dual with space of all functions vanishing on ground), which can remain strictly above the isomorphism quotient. One must admit genuine class-annihilating constraints to improve beyond that barrier.

All zero-sum adjustments supported on ground are allowed, and so are each e_z−e_w when z,w are verified isomorphic literal tilings. No canonical class labels needed for valid individual adjustments. If D columns are any such differences, replacing r by r−Dα maintains the pairing with u−v; exact Gram optimal α solves (D^TGD)α=D^TGr (pseudoinverse if dependent). A forest of distinct physical constraints makes D full column rank, hence the Gram positive definite. For a single pair the improvement is (g(z)-g(w))²/[2(G_0−G_d)], where g=Gr and d is Hamming distance; the Green entry G_d=(1/N) sum_(h=1)^m K_h(d)/(2h), K_h the Krawtchouk sum. This is an explicit hierarchy toward the full class-contraction dual. It is not an assertion that a limited sample of relabelings captures every class.

## 2. Refine squared-score voltage by entire score histogram

Use the literal sorted degree histogram as a class invariant instead of just sum of squares, with all minimum-square-energy histograms grounded. Gray walk maintains the degrees; encode multiplicity histogram in base n+1, so no fingerprint collision for n<=8. Contract all tilings with identical histogram, solve the smaller matrix numerically only to propose trial voltages rounded to denominator 10^12. Compute the exact integer edge energy, exact zero-sum residual and raw Walsh sums as in the peer. The refinement operates on 167 histogram states at n=8, compared to 21 scalar score levels and 6,880 exact isomorphism classes.

Numbers below are in units 10^-12. First upper uses equal distribution of rounding residual on ground. Second upper optimizes ground charges by 12 or 24 projected Green-gradient steps; these floating steps are only proposal generators, each modification is an integer zero-sum adjustment supported on ground and the bound is certified afterwards by exact Walsh arithmetic.

|n|histograms|lower R|initial upper|optimized ground upper|
|---:|---:|---:|---:|---:|
|4|4|428571428571|428571428574|428571428574|
|5|9|255735250074|277199074077|277081018960|
|6|22|108985524180|116815080988|116706969495|
|7|59|69843731675|73277592708|73277532285|
|8|167|48567028771|50309654538|50309634185|

At n8 the exact fully solved .048600871835 lies above the new lower .048567028771 by only .000033843064 rather than the old score-only difference .000060543032 (approximately 44% of the former *observed* lower gap removed). The certified width remains .001742605414; the upper is conservative and the gap to exact is not itself independently calculated here.

Independent secondary test: instead of the gradient, allow up to 192 exact local same-class pair and ground-pair constraints. Rotate a consecutive directed triangular run of the Hamilton framing, provided *every* new backbone edge is present, and relabel the resulting tournament to its new path. Verify the full relabeling and identical score histogram before adding any pair. Choose a forest of large numerical Green discrepancies from low Hamming-weight masks and fixed pseudorandom masks, then solve its Gram and round the charges to integers; exact recomputed Walsh certifies the proposed adjustment. At n8 this gives upper .050309652105 (a slight improvement from .050309654538), demonstrating the real mechanism but not a large improvement. At n6 it gives .116708610709. At n4 the rounding bound is one unit worse; simply keep the initial bound. In both algorithms the replay recomputes exact final residual, bound on its l1 integer magnitude below 2^53, mean zero, BigInt Walsh squares by popcount, and outward rounded rational bounds; numerical optimization is not trusted as proof.

## Replays and bridges
[Histogram and optimized ground replay](heraclitus-s20f-score-histogram-ground-replay.js), [same-class constraint replay](heraclitus-s20f-score-histogram-classes-replay.js). Three fresh archive lenses directly read: [Paley anonymous histogram](https://github.com/eliottcassidy2000/math/commit/6711b9b5910862b6271eaef249301e1d35499909) already separates a full score multiset from its low moments; [omitted-coordinate grounded Moore gaps](https://github.com/eliottcassidy2000/math/commit/6e6fd794fe4f5887633795ab2ab4230c7f5b17e7) keeps the named grounded complement inside a spectral bound; [retirement-tree electrical contraction](https://github.com/eliottcassidy2000/math/commit/c38392ab94c608e76802accc9e7ff865eeaf2347) retains exact marked seam weights under a Schur complement. The new dual separates relaxed source extension from actual class dynamics; it does not prove voltage order or a Hamiltonian extremum.