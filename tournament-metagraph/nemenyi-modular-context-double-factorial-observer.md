# Exact modular homogeneous-context tomography: the double factorial gate

Archive S136 [module-context tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/gluing/PROOF.md) proves exact path-cover sufficiency and a sharp exterior-size detector for integer H. The usual C3[L_s,L_s] decoder has diagonal (s+1)!(s!)², but that is unnecessarily large for modular readout. Here is the **exact universal modular observer**.

For any nonempty factor T write p_T(c) for unordered covers by c nonempty directed paths. Define

    w_c=c!(c−1)!.

For every modulus M≥2 and exterior size cap m≥0, two factors T,U give equal H modulo M in EVERY homogeneous one-hole context with at most m exterior vertices iff

    w_c [p_T(c)−p_U(c)] = 0 mod M
       for 1≤c≤floor(m/2)+1.

In particular when the first nonzero weighted difference occurs at c, the minimum detecting context still has exactly 2c−2 exterior vertices. No arbitrary precision at higher coordinates can restore a weighted difference killed by M.

## Universal divisibility of context rows

The inherited formula is H(Q[T])=Σ_c c! W_c(Q,x) p_T(c), where W_c counts directed quotient words using the marked vertex x c times and all other vertices once. Split such a word into an initial exterior path, c−1 internal exterior paths between successive x's, and a final exterior path. The first and last are allowed empty, but every internal segment has length at least2 (a single vertex cannot be both x-outneighbor and x-inneighbor).

The c−1 internal segments are nonempty and use pairwise disjoint actual exterior vertices. They may be permuted arbitrarily: every segment begins at an outneighbor of x and ends at an inneighbor, so all joins remain valid and all other arcs inside each segment are unchanged. Since the named segments are distinct, the action of S_(c−1) is free. Therefore W_c is always divisible by (c−1)!, and every context coefficient is a multiple of w_c. This gives sufficiency, including the inherited exterior-budget vanishing for 2(c−1)>m.

## Exact minimal detector with unique matching

For c≥2 put s=c−1. Create exterior sets A={a_1,...,a_s} and B={b_1,...,b_s}, with x→A and B→x. Across A and B orient a_i→b_i for precisely the matching pairs, and b_j→a_i for all i≠j. Choose any orientations within A and B (transitive suffices). This is an actual tournament.

In a quotient word with c copies of x and all 2s exterior vertices, every one of the s internal segments must have exactly two letters and there are no exterior endpoint segments. Each segment must be a_i,b_j with a_i→b_j, so j=i. Thus the only freedom is the ordering of the s matched segments. Exactly W_c=s! words result, and the leading coefficient is c!s!=w_c, the smallest possible nonzero coefficient by the prior divisibility. All coefficients for higher coordinates vanish.

If equality of all permitted context observations is given, first recover p(1) modulo M from the zero-exterior identity context. Induct: the preceding weighted differences vanish, so evaluating the matching detector makes the difference reduce to precisely w_c Δp(c). This proves necessity without ever dividing a nonunit modulo M. The minimal size condition follows from the same gap lower bound, and works on actual tournament pairs without claiming every formal difference vector can be physically realized.

## All-depth precision formula

At unrestricted exterior size, the observable coordinate c retains exactly precision M/gcd(M,w_c), independently in the formal profile lattice. Once M|c!(c−1)!, all coordinates at c and beyond are completely invisible to every modular context: later factorials are multiples. Define c_* as that first cutoff; at most c_*−1 weighted probes with exterior at most2c_*−4 suffice. This is a smaller sharp universal modular threshold than a decoder charging the extra (c−1)! from the all-crossing C3 outer context.

Examples:

* M=16: weights c=1,2,3 are 1,2,12; c=4 weight144 vanishes mod16. All contexts reduce to precisions 16,8,4 on the first three coordinates.
* M=125: c=5 has 5-adic weight valuation1; c=6,7,8,9 have valuation2; c=10 has valuation3. All context observations use only coordinates c≤9, rather than c≤14 for the single c! divisibility cutoff.

Three archive splices: S77 factorial-filtered walks exposed the mandatory upward seams; S130 multisheet cycle Smith detects named modular precision; S131 symmetric exchange coordinates keep the correct ordered pairing. Here the return segments form an actual free permutation action, and a unique matching physically hits the sharp divisibility coefficient. It is a theorem for homogeneous one-hole contexts, not a claim of full tournament reconstruction or universal H attainment.

## Successor credit

The immediately following [S137 context theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/width/PROOF.md) already establishes the same exact modular signature and physical detectors. Credit S137; this S136 pass is an independent recovery via free permutation of actual return segments, not a new open-problem closure.
