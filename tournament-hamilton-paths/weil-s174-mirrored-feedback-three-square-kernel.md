# S174 — arbitrary mirrored feedback has a three-square kernel and a universal mod-8 reduction

Source: [S174 spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/spectrum/PROOF.md) and [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/synthesis/NOTE.md). The source proves the singleton norm and positivity-based exclusion of 7,21 for arbitrary feedback. Here derive a closed all-feedback kernel rather than computing a skeleton matrix for each r.

Let A,Z be arbitrary nonempty tournaments with uniform cyclic orientation A→A*→Z→A. Let q_j be the count of A covers by j ordered NONEMPTY paths, z_j the corresponding count for Z. Set q_0=0 and q_j=0 for j>|A|; likewise for z_j. Reversal shows the counts for A* equal those for A. Then

    H = sum_{k>=1} z_k [ (q_{k-1}+q_k)² + (q_k+q_{k+1})² + q_k² ].    (1)

Proof: compress maximal same-module runs in a Hamilton path. A run word follows the directed triangle, so its starting module and length determine it. With k runs in Z, the possible (#A,#A*) pairs are (k-1,k-1),(k,k),(k+1,k+1),(k-1,k),(k,k-1),(k,k+1),(k+1,k). Only (k,k) has three skeletons: one for each starting module. Each other pair has one. Pairs involving zero runs contribute zero because A is nonempty. Each run word has q_i q_j z_k fillings by independent ordered path covers, hence expansion gives (1). This is an exact local three-square kernel, not a claim H itself is one three-square norm with unrestricted variables. Singleton Z gives (q_1+q_2)²+2q_1², exactly the archived norm.

**Corollary (universal mod8).** For every A,Z,

    H ≡ F_Z(2)+H(Z) (mod 8).

Since q_j=j!p_A(j), q_2,q_3 are even and q_j is divisible by8 for j>=4. Rédei's theorem gives q_1 odd. Write the bracket in (1) as g_k. For k=1, g_1=3q_1²+2q_1q_2+q_2²≡3 mod8, because q_2=2b and b(q_1+b) is even. For k=2, g_2≡1 mod4 (one odd square and two even squares); z_2 is even, so z_2 g_2≡z_2 mod8. For k=3, g_3≡0 mod4 and z_3 is even, so its entire term vanishes mod8. For k>=4, z_k is divisible by8. Therefore H≡3z_1+z_2≡H(Z)+F_Z(2). The exact full surrogate is the wrapper with A a singleton, but only the residue equality is asserted for larger A.

If Z is transitive on r vertices, H(Z)=1 and F_Z(2)=2^r, so the complete mirrored family has H≡3,5,1 mod8 according to r=1,2,>=3. In particular no transitive-feedback mirrored wrapper produces any H≡7 mod8, not merely the value7. Changing Z to a directed triangle allows ≡7 (F_Z(2)=12,H(Z)=3), so the restriction is about the physical feedback, not universal self-converseness. This mod8 conclusion sharpens the scope of the archive constructor obstruction, without claiming the global {7,21} exclusion.

Exact check: all 121 pairs A,Z on 1–3 labelled vertices, independent endpoint DP and finite-difference inversion recover (1) and the residue identity with zero failures. The check uses the literal arc masks: for n=|A|,m=|Z|, take A masks OR ((2^n−1)<<n), dual masks shifted n OR ((2^m−1)<<(2n)), then Z masks shifted 2n OR (2^n−1). Standard subset recurrence initializes each singleton path count one and extends by every allowed final arc. For q_j obtain j-th forward difference at zero of F_A, with F_A(r) obtained by r subset convolutions of Hamilton-path counts (empty set count one). The universal proof above does not depend on the finite run.

Historical connection: swapping reflected shores gives a three-square sum with nearest-neighbor indices; the individual q_j, not scalar H(A), are the required port register. The cyclic kernel is a path-index quadratic form with weighted local contributions z_k. Factorial valuations suppress all but two feedback indices modulo8, leaving exactly the singleton-shore observer.
