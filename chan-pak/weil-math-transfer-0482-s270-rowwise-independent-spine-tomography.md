# S270 transfer 482: polynomial-size exact physical averaging designs for spine tomography

The pinned [averaged-core path-cover transform](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/chanpak/PROOF.md) sums H over 2^(km) orientations between a fixed k-site core and an ordered m-site transitive spine. Its [open question](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/OPEN_QUESTIONS.md) asks for a smaller exact physical averaging bank. A rowwise two-independent design solves that narrower question with O_k(m^k) boards, not exponential in m.

## 1. Actual physical sample bank

Let d=ceil(log₂(m+1)), and choose m distinct nonzero vectors v_1,...,v_m in F₂^d; m=0 is interpreted as the trivial single-board sample. For each core vertex j, choose an independent uniform u_j∈F₂^d, and orient its arc to spine vertex i by the bit dot(u_j,v_i). For a given choice of the k row vectors this defines a literal tournament with the same fixed core and ordered spine. The complete equally weighted sample enumerates 2^(kd)≤(2m+2)^k row-vector tuples.

Within each row, any at most two distinct coordinates are unbiased and jointly independent, because distinct nonzero vectors over F₂ are linearly independent. Rows are independent by construction. Any partial orientation specifying at most two coordinates in each row therefore has the same probability under this sample as under the full uniform orientation bank.

## 2. Every Hamilton path uses only this strength

Fix an ordering of all k+m physical vertices. For it to be a directed Hamilton path, all consecutive spine-spine and core-core arcs must agree with their fixed orientations; if not, it contributes zero in both banks. Every remaining constraint fixes the direction of a core-spine edge. The given order uses each core vertex at most once, hence has at most two such constraints in that core row. If it has d(P) such constraints in total, its indicator has expectation exactly 2^(−d(P)) in both banks. Summing over all possible directed path orders proves equality of the entire average H, for EVERY fixed core tournament.

Writing A_m for the original uniform orientation SUM and B_m for the sum over the reduced bank gives

A_m(C)=2^(km−kd) B_m(C).

The exponent is nonnegative for m≥1 because ceil(log₂(m+1))≤m. No negative weights or nonphysical interpolating values are needed. This yields the identical averaged-spine path-cover transform. Its first k averages m=0,...,k−1 already recover q_1,...,q_k triangularly: in the source onto(m,r−1+b) formula, q_r is zero for r>m+1, and q_(m+1) has coefficient 2^(km−2m) m!≠0. Thus the design supplies the same exact inversion mechanism with far fewer boards when m grows. It is not a substitute for the existing smaller C3 homogeneous-context probe when a single scalar query is what matters.

## 3. Sharp order for the stronger rowwise independence contract

Consider ANY positively weighted sample of N actual binary k×m orientation matrices, required to agree with the fully independent model on all specifications of at most two coordinates PER ROW. For each row j choose either no coordinate or one of its m coordinates and form the product of the selected ±1 signs over all rows. There are (m+1)^k such functions. Under the sample law their squared norms equal one, and the inner product of two different functions equals zero: cancellation leaves a nonempty product of at most two distinct coordinates per row whose expectation is zero.

They are orthonormal vectors in the N-dimensional real space of functions on the sample support, so N≥(m+1)^k. Our construction meets that exact lower bound whenever m=2^d−1 and is within factor 2^k in general. For m≥1 take the first m distinct nonzero vectors including a spanning set, so all row tuples give distinct matrices (the row evaluation map is injective).

This lower bound is explicitly for the **stronger rowwise-independence design** we use, not for all possible weighted banks realizing just the Hamiltonian average. Special path constraints may allow a smaller task-specific design; this remains a separate question. Nor is the bound polynomial in variable k, as the exponent depends on k.

## 4. Example and bridge

For a 2-site core and 7-site spine, 64 actual orientation boards suffice instead of 16,384. For k=3,m=15 the exact bank has 4096 boards instead of 2^45. For m=7 any one row is a standard seven-nonzero-vector binary simplex sample; its rowwise complete pair read is the precise reason that two incident edge tests remain independent even though larger joint tests may not.

Archive lenses: [S270 marked spine census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/chanpak/PROOF.md) supplies the linear average transform; [S268 optimal homogeneous tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/spectrum/PROOF.md) gives the separate vertex-cost problem; [S265 Fano Fourier masks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/doubling/PROOF.md) supply the motivating binary label geometry, not an assumed field-independent equivalence. Peer [marked degree-four conditional register](https://github.com/eliottcassidy2000/each-problem/commit/aaef14b6c530ac4ad49e6b5e871422329dd0a645) cautions that matching a finite moment bank is not enough for a rare-event or extremal claim. The exactness here follows from the literal path's two-incident constraints and does not extend automatically to products of two path indicators (which may use four per row).

Chan–Pak remains open.
