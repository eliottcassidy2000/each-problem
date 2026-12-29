# An actual creation-annihilation algebra on the tournament tower

Transfer 1118, opus 2026-03-22 S1, [source](https://github.com/eliottcassidy2000/math/commit/e5eab78333d1b6768ed673af1a5c1c47b5a67dc1). The archived analogy with the modular group is not a literal group action: adding vertices is noninvertible and degree-changing; there is no given relation (ST)^3=1. Score conditioning is an orthogonal projection, not an established Hecke action. A different exact operator algebra exists, and it carries A000568, complement parity, and Hamilton statistics simultaneously.

## Exact creation and annihilation

Let V_n be invariant real functions on the labeled tournaments of order n (constant on isomorphism classes), with the uniform labeled measure inner product. Write a_n=dim V_n=A000568(n), including a_0=1. Define L_n: V_n→V_(n+1) by

    (L_n f)(T) = 1/(n+1) sum_(v∈T) f(T−v).

Its adjoint D_(n+1)=L_n^*: V_(n+1)→V_n is expectation after adjoining one vertex with n independent fair port orientations. This follows by jointly sampling a uniform labeled (n+1)-tournament and a uniform deletion vertex. Relabeling invariance makes the location of the new vertex irrelevant. Set U_n=(n+1)L_n and D_0=0. Then

    D_(n+1) U_n − U_(n−1) D_n = I_(V_n).       (1)

Indeed first adjoin the random vertex and then sum over all possible deletions. Deleting the new vertex gives f(T). Deleting any old vertex gives exactly the conditional extension expectation on that old deletion card, summed over the n old vertices. Equation (1) even holds on the empty tournament by direct evaluation.

This is the Weyl creation-annihilation relation on the graded invariant function space, a real replacement for the archived PSL(2,Z) claim. U and D commute with global arc reversal, and the usual two score projections are not needed to form this algebra. With inner product weighted by 1/n! on V_n across different grades, U and D are adjoints (or retain the normalized action with the displayed scaling).

## Harmonic decomposition and the actual recursive dimensions

Let W_k=ker(D_k). From (1), U_n injective: with the graded inner product, ||U_n f||²=||D_n f||²+||f||²>0 for f≠0. Therefore

    dim W_k = a_k−a_(k−1)                 (a_(−1)=0),
    V_n = direct orthogonal sum_(0≤k≤n) U^(n−k) W_k.

Indeed ker D_n is the orthogonal complement of im U_(n−1), and repeated decomposition descends. Orthogonality of the raised different summands can also be checked by repeated adjunction and (1). D U^r h=r U^(r−1)h for h∈W_k follows by induction.

The *actual one-vertex heat-bath operator* B_n is choose one uniform vertex, delete all its incident arcs, and replace them by independent fair orientations. As an operator on invariant functions B_n=L_(n−1)D_n=U_(n−1)D_n/n. Thus

    spec(B_n|V_n): 1−k/n, multiplicity a_k−a_(k−1).

This is exact, including zero multiplicities; the first nonconstant harmonic level is k=3, because a_0=a_1=a_2=1 and a_3=2. For every n≥3 the invariant spectral gap is 3/n. Unlike the full labeled cube with single arc characters, a single oriented sign is not an isomorphism-invariant observable. The complement-even and complement-odd subspaces have the analogous formula using their respective dimensions, since U,D commute with reversal. This gives genuine recursively visible eigenvalue multiplicity differences, rather than a modular-genus numerology.

## A combinatorial reading of the harmonic increment
Choose independent signs on unordered arc coordinates. Each Walsh monomial has an underlying undirected edge support G, possibly with isolated vertices. Relabeling sends it to another support monomial times an orientation sign. The invariant orbit average is nonzero iff every automorphism of G reverses an even number of its chosen edge orientations. This criterion is independent of the initial chosen edge orientations (their product changes the orbit by a global sign). Proof: the stabilizer acts by ±1; averaging cancels for a negative stabilizer element, and otherwise gives a nonzero signed orbit sum. Distinct support orbits yield orthogonal lines when they survive.

The one-vertex heat bath annihilates a Walsh monomial if the resampled vertex is incident with any of its edges, preserving it otherwise. Thus its eigenvalue is 1−k/n when its nonisolated support has k vertices. Comparing with the exact multiplicities above gives:

    a_k−a_(k−1) = number of isomorphism classes of k-vertex graphs
                  with no isolated vertices and orientation-even automorphism group.

Here orientation-even means the edge-reversal character just defined, not merely the sign of the vertex permutation. The unique empty graph accounts for k=0. The complement character is (−1)^number_of_edges. The harmonic line at k=3 is the undirected two-edge path; its reversal swaps both orientations. Triangle supports themselves have an odd edge-reversal under a transposition and do not survive. Verified small increments at k=0..6: 1,0,0,1,2,8,44, with a_n=1,1,1,2,4,12,56 from the [direct orbit replay](https://github.com/eliottcassidy2000/each-problem/commit/8c08f854f472b2c2126d88b655fafe5703e43b1a). This does not eliminate enumerative work for all k.

## Hamilton path mode energy
On H, the invariant Walsh forest register has only disjoint even-length paths. For j=2r and c components its nonisolated vertex support size is k=j+c. The [exact energy](https://github.com/eliottcassidy2000/each-problem/commit/92e454affb8dbb66ab9dbd4d7c29117e6e68b9c4) for this sector is

    E_(j,c)=2^c binom(r−1,c−1)(n−j)!² / [n!(n−j−c)!c!].

For P=H/EH, the stationary vertex heat-bath covariance at t steps is exactly sum_(r,c) (1−(2r+c)/n)^t E_(2r,c). Its normalized correlation at t=floor(τn) converges to e^(−3τ), rather than e^(−4τ) on the M-time single-arc clock. The leading term is from a single length-two wedge on three named sites; next dominant correction comes from two wedges on six sites. This is also a rigorous use of the abstract 3→5 transition: the length-four single chain has support five and the two-chain mode has support six, with respective energies O(n^-3) and 2/n²+O(n^-3). Neither is the same eigenvalue under vertex updates though they share one arc-Walsh degree. No proof of Chan–Pak, Artin, modularity or Hardy is claimed.

Archive lenses: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The peer's [forbidden constraints split by first root](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) gives a separate integral grading of path constraints, illustrating why the literal root-marked operator is stronger than a scalar analogy. Our argument is over real invariant function spaces and does not claim that same integral homology structure.
