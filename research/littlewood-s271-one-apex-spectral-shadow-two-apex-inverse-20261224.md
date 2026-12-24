# Exact spectral one-apex shadow and two-apex inverse for tournaments (S271)

Source: [S271 spectral uniform-substitution and rooted-resolvent compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/SYNTHESIS.md). We extend the same resolvent determinant mechanism beyond uniform modules to ALL named one-apex attachments. The complete shadow has exactly two matrix invariants, admits exponentially many distinct ordinary classes, and two-apex arc-response recovers every named arc. Not an H-spectrum, graph-isomorphism complexity or global Chan–Pak claim.

## 1. Exact invariant of all one-apex characteristic spectra

Let A be the labelled adjacency matrix of a tournament on n vertices. Write J=11^t, S=A−A^t, so A=(J−I+S)/2. The named apex x∈{0,1}^n has row x^t to the old vertices, and old-to-new column 1−x. Its characteristic polynomial is

    F_x(z)=f(z)[z−x^t R(z)(1−x)],
    f=det(zI−A), R=(zI−A)^(-1).

This is the Schur complement over Q(z). Two same-labelled tournaments have F_x equal for EVERY x iff their skew matrices satisfy

    S² = S'²  and  S1 = S'1.

**Necessity.** x=0 gives F_0=z f, so recover f. Divide by f and expand R=I/z+A/z²+A²/z³+... . At singleton x=e_i the coefficient of z^(-2) gives the outdegree, hence S1=2A1−(n−1)1. At x=e_i+e_j, subtract from the two singleton responses: the coefficient z^(-3) gives (A²)_ij+(A²)_ji. Diagonal of A² is zero (no opposite arcs). Consequently recover its entire symmetric part, and

    4 sym(A²)=(J−I)²+S².

No higher polynomial coefficients or larger apex subsets are required in this inverse. There are at most 1+n+binom(n,2) literal queries.

**Sufficiency.** Set t=2z+1, W=(t²I−S²)^(-1), M=tI−S. Then M^(-1)=(tI+S)W. Write u=tW1, v=SW1=W S1. Skew symmetry gives 1^t M^(-1)=(u−v)^t and 1^t v=0. The resolvent of A is the rank-one update

    R=2[M^(-1)+(u+v)(u−v)^t/(1−1^t u)].

Its row-sum vector is R1=2(u+v)/(1−1^t u); its symmetric part is

    sym R = 2[tW+(uu^t−vv^t)/(1−1^t u)].

All of these are determined by S²,S1. Also det M is determined by S², since det(tI−S)=det(tI+S) and its square is det(t²I−S²), uniquely selecting the monic polynomial. Thus f=2^(-n) det M (1−1^t u) is determined, and x^t R(1−x)=x^t R1−x^t(sym R)x is determined. Every F_x agrees. QED.

The two invariants are a Gram-type matrix and the literal score register. One-apex spectral tomography sees neither the choice of skew square root nor unretained named circulation. For a regular tournament S1=0; converse always has the identical entire labelled one-apex shadow. For a doubly regular tournament S²=J−nI; hence every doubly regular board on a fixed labelled n-set shares the whole shadow, even for arbitrary nonuniform apex orientations.

## 2. Exponential ordinary-class collisions, even after converse quotient

Take any regular non-self-converse tournament X. Its converse has skew matrix −S_X, the same square and zero row sum. Form an ordinal sum of m copies of either X or its converse, in arbitrary indexed order; same named block partition each time. Its skew matrix is block diagonal in the inner parts, with off-block ±J rectangles. Every product between an internal skew block and the constant cross blocks vanishes because S_X1=0. The full square S² and score S1 are therefore independent of the choice of signs on all m blocks. Section1 proves the entire named one-apex spectral family is identical for all 2^m words.

A nontrivial regular tournament is strong: if there are several SCCs, every vertex of the first dominates all vertices of the last, and the average scores of the two SCCs cannot coincide (each internal average=(size−1)/2). Thus the m copies are exactly the intrinsic linearly ordered SCCs. Because X and its converse are nonisomorphic, the code words give 2^m ordinary classes, and at least 2^(m−1) even after identifying converse (which reverses word order and flips bits). Each has identical n=|X|m and identical entire named one-apex spectrum, not merely some static characteristic polynomial.

A small explicit base X of order11, rows encoded as bit masks (bit j means arc to j, 0≤j<11):

    X = [62,372,248,1138,992,1984,1921,779,1549,1039,151]
    converse X = [1984,1673,1795,901,1039,31,62,1140,242,496,872]

All rows have weight5; complement-transpose condition checked. Nonisomorphism certified by exhaustive incremental bijection: assign images of vertices0,...,10 in turn, try every unused image preserving all arcs to assigned vertices. It visits 273 recursive nodes, no full bijection. This is not a claim of smallest possible base. Exact Newton-trace characteristic calculations independently verified all 2048 named apex characteristic polynomials on X and converse, and 36 paired fixed-apex comparisons on all four two-block words. The algebraic statement is all-m and all-x.

## 3. Two apexes are already enough for labelled reconstruction

Attach two new vertices a,b with rows x^t,y^t to the old block. Compare the two orientations a→b and b→a while leaving everything else fixed. Call the characteristic polynomial difference Δ_xy=F_(a→b)−F_(b→a). The 2×2 Schur complement gives exactly

    Δ_xy/f = x^t R(1−y) − y^t R(1−x).

Indeed the two off-diagonal factors are (1+P)Q vs P(1+Q), where P=x^t R(1−y), Q=y^t R(1−x), and they enter determinant with negative sign. Choose x=e_i,y=e_j, i≠j. The z^(-1) term cancels, and the z^(-2) coefficient is

    L_ij = d_i−d_j−S_ij,

where d=A1. Equivalently L_ij is the coefficient of z^(n−2) of Δ_xy, since f monic of degree n. This is an entirely named physical experiment: no rational extraction beyond one coefficient is needed.

For n≥3 the entire named matrix L recovers scores and arcs directly, WITHOUT separate queries:

    Σ_j L_ij=(n−2)(d_i−(n−1)/2),
    d_i=(n−1)/2 + Σ_j L_ij/(n−2),
    S_ij=d_i−d_j−L_ij.

The row-sum calculation uses Σd=n(n−1)/2 and S1=2d−(n−1)1. At n=2 this particular paired menu has L=0; one singleton score from Section1 repairs it. The two-apex response family thus destroys the whole exponential blindness at once. Bound: 2 binom(n,2) physical two-apex characteristic queries, reading just one coefficient each; not a minimal query-count claim. 55 literal paired tests on X verified exact inverse by computing the fourth leading characteristic coefficient of both attached 13-vertex boards via Newton trace formulas; every score5 and every arc reconstructed.

This probes a different invariant than Parmenides's Hamilton flip read. Exact spectral effects neither imply Hamilton count equality nor determine unmarked topology without retaining labels.

## 4. Retrieval / proof direction

* [S271](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S271.md): child polynomials suffice for uniform substitution, but named seam response needs more. Our full single-apex shadow is now characterized, and the second apex extracts the missing antisymmetric channel with one coefficient.
* [S266 electrical species](https://github.com/eliottcassidy2000/each-problem/commit/39c66b288dc9d2ae04ace42230c210a12bda9831): normalized scalar tree counts decode species multiplicities but forget chirality/order; here a FULL named spectral query bank still forgets independent chiral signs.
* [S268 Rule90 chronicle](https://github.com/eliottcassidy2000/each-problem/commit/038b8f425311253956ea48443882d4cbce036620): exponential invisible cosets across all time; the spectral example is independently exponential across all named single-apex contexts.
* [S270 converse marked census](https://github.com/eliottcassidy2000/each-problem/commit/d8cb30adc1a32710cdb35c1b851b29d7bc28ebf9): anti-involution moment law and S1 score register distinguish ordinary, converse and actual labelled data.
* Erdős [S210 Pfaffian inverse](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731) requires a named score after triangle-curl decoding; the present two-apex coefficient matrix automatically carries that score through its row sum. Parmenides [adaptive flip reads](https://github.com/eliottcassidy2000/each-problem/commit/027f741026b59fe2a1cd5061f40653d1005193a0) motivates optimizing a sparse pair menu only after this all-order exact inverse.

Open: replace the quadratic two-apex bank with adaptive sparse observations for constrained tournament families; compare to the signed curl inverse; and understand whether an analogous endpoint-labelled H response admits a compact enough state for target-decreasing constructions. Spectral closure alone does not control integer H.
