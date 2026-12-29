# S7057 — Golay complementary-code sextet law and exact joint fault register

Source: [Paley–Golay–Moore–Apéry–K3 package](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley_golay_moore_apery_k3_20261207), both README and replay.cjs fully read. Source establishes transverse ordered extended binary QR Golay pair, reconstruction of Paley orientation with marked point, PSL/PGL stabilizers, Moore symplectic **orthogonal** split rather than isotropic sheets, two distinct eta handoffs and the four-plane limitation in K3. This transfer studies complements of ONE fixed extended binary Golay code G. It is not a new Moore-57 existence obstruction, an identification of arbitrary complements with Paley tournaments, or a verification of physical K3 symmetry. The [low-weight Walsh stabilization](https://github.com/eliottcassidy2000/each-problem/commit/d475d1967e67f675b2be99822a45f5c996f05fe0) keeps small support before projection; here the literal singular-vector lifts control exactly which fault events can coexist.

## 1. All admissible complements

Let V be the even words in F2^24 modulo the all-one word, with quadratic form q(x)=wt(x)/2 mod 2. It descends (24/2 is even), has polar dot product, and is nondegenerate of dimension 22. The image U=G/<1> is totally singular of dimension 11. The source's opposite Paley Golay code provides one totally singular complement W to U. Hence every totally singular complement is uniquely the graph of a linear map M:W→U. In a dual pair of bases the matrix M is alternating (symmetric with zero diagonal in characteristic 2), exactly because q(w+Mw)=<w,Mw> is identically zero.

Thus there are 2^55 equally possible doubly-even self-dual codes transverse to G modulo <1>. We choose M uniformly from this affine alternating-matrix bank. Such a code need not have minimum weight 8. It does so precisely when it contains no tetrad (weight-four word). This tests actual codewords, not merely the size of the complementary vector-space projection.

For any specified nonzero projections w_1,...,w_s in W, demanding tetrads x_i=w_i+u_i in the complement is consistent precisely when every projected linear relation also holds among the x_i in V, and all pairs of x_i are orthogonal (the tetrads themselves are singular). If consistent, let t=rank(w_i). Choose independent w_i as the first t vectors of a basis of W, so the alternating matrix's first t columns are prescribed. They impose t(11−t)+binom(t,2) independent off-diagonal entries, leaving binom(11−t,2) free. The exact probability is

    2^(-11t+t(t+1)/2).

Otherwise it is zero. In particular the one-vector probability is 1/1024, and the probability for two independent compatible projections is 1/524288. This is an all-arity formula and a finite exact reduction of the zero-tetrad event to consistency of literal singular lifts.

## 2. The 1,771 sextets

The 276 weight-two words have distinct nonzero cosets mod G and no such coset contains a tetrad, by minimum distance 8. The zero coset also has none. There are 2048 even cosets, so at most 1771 cosets remain. Two distinct tetrads in one coset differ by a nonzero Golay word of weight <=8: their supports must be disjoint. Each coset contains at most six tetrads. Since binom(24,4)=10626=6*1771, all remaining cosets contain exactly six disjoint tetrads, partitioning all 24 sites. This uses only the parameters and not the M24 transitivity assertion.

Call one such six-part partition a sextet. Write X_S for the indicator that a random complementary code contains a tetrad from S. It can contain at most one per nonzero coset, since two would differ by an element of G. Thus E X_S=6/1024=3/512. In fact each coset negatively couples its six literal candidates to exact exclusivity.

## 3. Exactly three pair types, all forced from parity

For two distinct sextets S,T let N_j count their 36 ordered cross-tetrad intersections of size j. Identical tetrads cannot occur in different cosets, so j<=3. Their 6-by-6 intersection matrix has row and column sums 4. For any two rows and columns, the parity rectangle sum is zero: both pair differences of tetrads lie in G, and G is self-orthogonal. Consequently each parity row equals a fixed row pattern or its complement, and similarly for columns.

If the parity matrix is zero then every row has exactly two entries 2 (none can be 4), giving (N0,N1,N2,N3)=(24,0,12,0).

Otherwise there must be both parity row types and both column types: if all rows were identical, some column would have six odd entries, impossible under its sum 4, and the same argument applies in the transpose. Thus every row and column has either two or four odd entries. The number R of four-odd rows equals the number of four-odd columns (the total number of odds is 12+2R). A column sees either R or 6−R odd entries, so R is 2 or 4.

For R=2 the two high rows spend all four units on odd entries, and the two high columns do likewise. The four low rows each have two odd entries in high columns and two further units to spend; all extra units are in the even low-row/low-column block. The extra 2 per row/column gives a permutation of four 2s. Thus the histogram is (16,16,4,0).

For R=4 the four high rows and four high columns spend all their mass on ones, and the residual low-low 2-by-2 odd block must have row and column sums 4, hence two 3s and two 1s. The histogram is (16,18,0,2). This is exactly the type with a size-three tetrad intersection, equivalently the sum of the two projected cosets is a weight-two coset: one direction follows by xor. Conversely, if u is a weight-two word with those cosets as its difference, its endpoints must fall in distinct tetrads of S, otherwise the translated coset would be weight-two. Xor with either of those two tetrads gives a member of T that meets the other original tetrad in three points (equivalently use the tetrad containing one endpoint, and its xor shares the other three sites with that same tetrad).

For each S, there are 15*16=240 weight-two words crossing distinct tetrads, giving 240 distinct T of the 3-intersection type. There are 1770 other sextets in total. Fixing S, the literal count of 2-intersections is 6*binom(4,2)*binom(20,2)=6840, as no other tetrad in S intersects a member in two. If b,c count respectively the middle and all-even types, b+c=1530 and 4b+12c=6840. Therefore b=1440, c=90. The exact three-class association counts per named sextet are (240,1440,90), without a computer census or any transitivity hypothesis.

## 4. Joint probability, variance and hidden dependence

Two distinct sextet projections are independent over F2. Exactly their even-sized cross-intersections give compatible simultaneous lifts. Since at most one member of each sextet can be selected, the joint occupancy mass is (N0+N2)/2^19. Consequently the normalized ratios E[X_S X_T]/(E X_S E X_T) are respectively

    8/9 (3-intersection type),
    10/9 (middle type),
    2 (all-even type).

They are not a single independent Brownian/Poisson defect channel. The distinction survives even forgetting all tetrad names *within* a sextet; one must keep the relation between sextets.

For N=sum_S X_S, the random number of tetrads in the complement, the preceding per-sextet counts give

E N=10626/1024=10.376953125,
E[N(N−1)]=1771*(240*16+1440*20+90*36)/2^19=63543480/524288,
Var N=25056108/1048576=23.895366668701172.

Thus even this simple named read has overdispersion; the ratio is above 2.3, unlike an independent Poisson approximation. Cantelli's one-sided inequality gives P(N=0)<=Var/(Var+(EN)^2)<0.182. This bound does not compute the actual number of Golay complements or their M24 orbits. The ordered Paley pair is one witness at zero faults, not a classification. The exact all-arity consistency formula in §1 supplies a finite route to the full distribution, not an assumption that all pair constraints suffice. Structural analogy to Chan–Pak and ordinary Collatz: a complete modular complement chart is a large candidate population, while imposing physical zero-defect legality is a separate correlated read.

## 5. Independent exact replay

Build G by extending the 23 binary rows of the Paley tournament on F23 by a one at infinity, reduce each of the 10,626 tetrads and 276 weight-two words to a coset normal form by binary elimination. All 1771 tetrad cosets have six words. Enumerate all 1,567,335 unordered pairs of distinct sextets, and their 36 cross intersections (56,424,060 weights). The histogram of pair counts is exactly 212520, 1275120, 79695 for the three types in the order above. The weight-two coset test agrees on all 1,567,335 pairs. The proof derived the types and counts without this finite confirmation.
