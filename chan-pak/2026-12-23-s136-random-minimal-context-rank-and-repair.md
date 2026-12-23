# S136 archive transfer: exact random minimal context detectors and repair distance

Cycle 1/396, chronological index 175, Session136 (2026-11-02). Source: [pinned S136 gluing proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/gluing/PROOF.md), [spectrum synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/SYNTHESIS.md). New research home: each-problem. Target: the Chan–Pak exact spectrum conjecture remains OPEN; the following is an exact detector and robustness statement about homogeneous substitution, not a target constructor.

## Inheritance and new result

S136 proves that the first different path-cover coordinate c requires exactly 2c-2 exterior vertices for exact detection, and gives the complete capped substitution algebra. [S197 modular contexts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/modular-contexts/PROOF.md) subsequently improves the scalar register to w_c=(c-1)!c! p_T(c), with an exact unit-triangular matching-context decoder. The balanced permanent coordinate also appears in [Euler gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_matching_folds_branching_20261122/EULER-GLUING.md). We do not reclaim these. We ask how often a *random* minimum-size context detects a surviving binary digit, and the exact distance to repairing a failed physical context.

Let two actual nonempty tournaments have weighted profile differences Delta_i= w_i(T)-w_i(U). Fix a positive binary modulus 2^k and suppose Delta_i=0 mod 2^k for all i<c, while v_2(Delta_c)<k. Put s=c-1; assume s>=1. At the first differing surviving coordinate, use the modulus 2^(v_2(Delta_c)+1). A fair random labelled minimal context Q, with marked x and 2s exterior vertices, detects the pair at this modulus with probability exactly

    P_s = binom(2s,s) 2^(-2s) product_(j=1)^s (1-2^(-j)).

Under a prebalanced mark (choose exactly s out-neighbors and s in-neighbors) the binomial factor disappears. The probability in that case is bounded below by the positive product limit 0.288788... independently of depth. Without prebalancing, P_s ~ 0.288788... / sqrt(pi s). Thus independent random contexts require expected 1/P_s ~ sqrt(pi s)/0.288788... trials; failure <=eta is attained by ceil(log(eta)/log(1-P_s)) trials. This is an exact random construction, not a deterministic query lower bound (the named matching context detects with one query).

## Proof

With exactly 2s exterior vertices and c input runs, each of the s gaps between runs uses exactly two exterior vertices, an out-neighbor followed by an in-neighbor, with an actual directed cross arc. Hence the mark must be balanced; otherwise the top coordinate is zero. When balanced, choose the s by s binary matrix M, M_ij=1 iff the i-th out-neighbor points to the j-th in-neighbor. Every perfect matching of M gives exactly s! possible orders of the gaps, and the c! assignment of path-cover components has already been absorbed by w_c. Consequently the coefficient multiplying Delta_c is precisely per(M). Lower weighted differences vanish at the selected modulus and higher coordinates cannot enter. At the first surviving binary digit, per(M) odd iff det M mod 2 is nonzero. Uniform orientations make the entries of M independent fair bits, independently of the balance event. Counting independent ordered columns gives exactly 2^(s^2) product_(j=1)^s (1-2^(-j)) invertible matrices. This proves the claimed probability. All balancing and detection conditions refer to this first visible binary digit, not to ordinary parity of H (which is always odd).

## Sharp physical repair of a failed balanced context

If the marked shore is already balanced and M has GF(2) rank r, the minimum number of *cross-arc reversals* needed to turn the context into a detector is exactly s-r. Each single entry flip adds a rank-one elementary matrix, so can raise rank by at most one. Conversely permute rows and columns to place an invertible r-square corner; its Schur complement over GF(2) in the remaining square is zero because rank(M)=r. Flipping exactly the s-r entries on the diagonal of that complementary square replaces the zero Schur complement by I. All changes are physical tournament arcs and preserve the apex mark and internal shore orientations. Thus the shortest repair equals linear nullity, not H itself.

Its exact distribution in the balanced random ensemble follows from the standard rank count:

    Pr(repair=s-r)=2^(-s^2) product_(i=0)^(r-1) [(2^s-2^i)^2/(2^r-2^i)].

Count a full-column-rank s-by-r and full-row-rank r-by-s factorization, quotient by GL(r,2). For s=3, the 512 cross boards split by ranks 0,1,2,3 as 1,49,294,168. Each of the 168 successful boards is a named basis of F_2^3 (a Fano frame); the full physical context has 6 exterior vertices and 7 quotient vertices. This identifies the exact 168 rather than a coincidental recurrence. A generic unbalanced mark must first be altered; the sharp nullity repair only claims fixed balanced shores.

## Cross-topic reading

* [S136 minimum context geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/gluing/PROOF.md): the spatial resource 2c-2 becomes a random success law; lower layers still have zero difference.
* [Session76 Paley11 frame and named guards](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session76_quantum_named_guards_20261027/frame_and_design.md): labelled basis versus frame matters. Here the full-rank test is standardized by an independent ordered basis, not a general Paley frame.
* [Petersen adaptive seam fault budgets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/petersen-adaptive-target-seam-fault-budgets.md): named physical changes, not only projections, determine repair; this repair is a nullity law rather than the Petersen fault model.
* [Fano torus query symmetry gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/riemann-fano-pooling-torus-symmetry-gap.md): GL(3,2) acts on seven nonzero characters; the same 168 is now the exact successful balanced cross-board count.
* The current peer priced-cut principle distinguishes physical edit cost from aggregate output. Here every edit has unit cross-arc cost, the minimum is rank deficiency, and changing to nonuniform prices or requiring several binary digits is a genuinely different problem.

Next test: odd prime digit detectors (permanent mod p not determinant), or simultaneous detection of several surviving weighted coordinates under one coherent physical context. The rank repair proof need not transfer to those models.
