# Exact one-lie budget for the paired-apex triangle deficit reader

Archive record 5901. [Source polygonal pair/apex/GRH](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/polygonal_pair_apex_grh_20261208/README.md) identifies pair-weight deficit with the residue mass's centered squared norm and its exact *weighted cut-count* architecture (Hadamard iff g−1 cuts). Here change the task: recover the deficit (or all residue masses) from fixed named binary cut sums when one may be arbitrarily wrong. This is an exact measurement result, not an arithmetic estimate for prime weights.

**Theorem.** With g≥2 residue classes, known total mass M>0, each query an arbitrary binary cut, the optimal number of fixed queries tolerating one wrong real answer is:
- g=2: 3;
- g=3: 5;
- g=4: 6;
- g=5: 7;
- EVERY g≥6: g+1.
The same number is necessary even if only the scalar deficit is required. Repeated physical queries are allowed (needed in the two smallest cases); from g≥4 the displayed optimal banks use distinct cuts. For one erasure instead of one lie the optimal g queries are the singleton cuts. These are cut-sum counts, not a claim of exact direct triangle weighting by the same weights after every omission.

## 1. Reduction to binary real codes
Choose a reference class g. A cut, after complementing if necessary, reads a sum of a subset of the other d=g−1 class masses. Complementation uses known total and preserves one-error structure. Its row is in {0,1}^d. On the known-total hyperplane the noiseless linear bank has image C. It corrects one arbitrary error iff every nonzero difference of true mass vectors yields at least three nonzero coordinates (equivalently every bank remaining after deleting two rows has full rank d). Sufficiency: discard each possible erroneous coordinate and solve, selecting the unique vector compatible with all but one read. Necessity: a nonzero null vector on all but two rows permits the same corrupted transcript from two masses, choose the first uniform positive mass and the second a sufficiently small shift in that vector with last coordinate adjusted to preserve M. Their squared deficits differ. Thus even the scalar task needs the full rank condition. The dimension lower bound m≥d+2=g+1 is unavoidable. One erasure requires m≥g, achieved by singleton cuts.

## 2. All large g: an explicit two-parity construction
Set n=g+1=d+2. Build a 2×n real parity-check matrix with column h_i=(−1)^i (1,i), i=0,...,n−1. No two columns are parallel. Any nonzero vector in its kernel has support at least3. We need a basis of that kernel consisting entirely of binary vectors, which as columns of the measurement matrix gives n actual cuts.

For n=8 the following six balanced four-subsets give binary vectors in the kernel:
{0,1,3,4}, {0,1,5,6}, {1,2,4,5}, {1,2,6,7}, {2,3,5,6}, {3,4,6,7}.
Each has two even and two odd indices with equal pair sums. Their incidence vectors are independent (row masks in order are 3,15,28,49,37,22,58,40; direct integer elimination rank6). Inductively, when adding a new index n≥8, append the vector of {n,n−4,n−1,n−3}, also balanced, and with new coordinate1; extend the old basis by zeros. This is an independent (n−1)-vector basis of the new kernel of dimension n−1. The construction proves full rank after any two erasures for every n≥8, hence every g≥7, exactly the dimension lower bound. All measurement rows are nonzero and distinct: at minimum length, if a row were zero or duplicated, some d-row subbank would be singular. 

For n=7 (g6,d5) an explicit cut row mask bank is (6,10,25,22,3,30,13), with bits identifying the first five classes. The 21 five-row determinants are nonzero by exact integer elimination. Thus g6 also attains g+1.

## 3. Small exceptional sizes
For d=1, three reads of the nonzero cut are necessary/sufficient. For d=2 the three possible nonzero cuts each read one binary row direction. Four rows cannot survive two arbitrary deletions: either a duplicate remains or fewer than two directions remain. Five masks (1,1,2,2,3) survive every two deletions, so g3 needs five.

For d=3 and4, dimension-minimal banks cannot repeat a row or contain zero. Enumerate respectively C(7,5)=21 five-banks and C(15,6)=5005 six-banks of distinct nonzero rows. Every bank fails at least one d-row minor, computed by exact Bareiss elimination. Repair banks:
- d3: masks 1,2,3,4,5,6 (six rows).
- d4: masks 1,2,4,7,8,11,13 (seven rows).
For each pair of deleted rows, at least one remaining d-minor is nonzero. This proves the two small exceptions, including repeat-allowed lower bounds. The all-size result beyond n8 is inductive, not a random search.

Reproducible finite test for exceptional cases: enumerate nonzero bit masks on d bits, choose m without repetition, for each pair (i,j) test rank of the matrix whose row masks remain. Rank can be determined by exact integer determinants over every d-row subset. At m=d+2 only one determinant per deletion pair is needed. All 5026 lower banks fail, all displayed upper banks pass. This verifies the finite base without relying on floating-point rank.

## 4. Structure and proof boundary
The source's paired complementary apex reads exactly cut separation for item-pair triangle weights; here use cut mass sums (or equivalent signed mass balances). With all class masses recovered, compute ∑(W_i−M/g)²/2 exactly. In the noiseless Walsh regime it is often simpler to use g−1 orthogonal balances. The new parity-check construction has two hidden directions deliberately retained as independent checks and works for non-Hadamard sizes as well. It corrects arbitrary real corruption so does not assert an integral Smith isomorphism or constant numerical conditioning.

Historical joins: [marked Frobenius repair](../pollock-conjectures/hadamard-archive-5898-frobenius-marked-plane-repair.md) similarly distinguishes a uniqueness criterion for literal marked observations; [three physical clocks](../chan-pak/hadamard-archive-5896-three-prime-physical-clock.md) buys exactly one missing arithmetic syndrome; [projective tangent graph](../moore-degree-57/hadamard-archive-5897-quadric-fiber-tangent-multigraph.md) has a second hidden bank above a complete bipartite color graph. Peer Nemenyi S117's noisy affine observer uses finite-field Hamming parity, whereas this exact construction is real-linear, uses binary cuts and needs two nonparallel parity checks. It tests measurement redundancy, not equidistribution. No claim that this solves GRH or that a claimed external proof is established.
