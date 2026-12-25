# Transfer 828 — exact parent-deletion spectral ladder

Historical source: opus S90dz (b3040f074d57aad3e83177b90d2b7c34033f7357); this checkpoint changes only metadata, but its message asks for universal laws across levels and a parent map. Here is an exact operator theorem that keeps both grades and physical support sizes, rather than comparing differently sized transition matrices numerically.

For n≥m≥3, use the labeled-induced stationary measure pi_n on tournament classes. Let D_{n,m} lift a function on m-site classes to its average over uniformly chosen m-subsets of the n-site board. Its adjoint U_{m,n} maps a function on n-site classes to its conditional expectation after extending a fixed m-site tournament by uniformly random remaining arcs. This adjointness follows from the joint uniform labeled-board/random-subset distribution. The uplift does not choose a uniform unlabeled class.

## Two commuting indices

For each finite graph H without isolates and with v vertices and k edges whose signed Walsh orbit is admissible, write O_n(H) for the signed sum of the distinct copies of its edge character in the n-site cube. Fix a consistent orientation of H; admissibility means that its edge product has no sign-reversing automorphism. Include the empty graph as v=k=0. The sums O_n(H) are orthogonal and span the invariant class functions (transfer 811): their individual Walsh supports are disjoint and each coefficient is ±1. Their squared norms are the number of copies (n)_v/|Aut H|. The physical flip eigenvalue is 1−2k/binom(n,2). The other observable, physical support size v, yields exact deletion/extension maps:

D_{n,m} O_m(H) = [(m)_v/(n)_v] O_n(H) for v≤m,
U_{m,n} O_n(H) = O_m(H) for v≤m, and zero otherwise.

Indeed a specific v-set is contained in the uniform m-subset with probability (m)_v/(n)_v. For extension, every Walsh monomial using a new arc has mean zero; all other monomials are retained with their original signs, and an isolate-free support uses an arc at every active vertex. This gives both identities exactly.

After normalizing the orbit sums, the singular values of D_{n,m} are
sqrt((m)_v/(n)_v)
with multiplicity the number of admissible isolate-free H on v vertices (summed over grades). The singular vectors are also physical flip eigenvectors on their respective levels; thus the normalized Laplacians binom(n,2)(I−P_n) intertwine exactly:
binom(n,2)(I−P_n) D_{n,m} = D_{n,m} binom(m,2)(I−P_m).
The rank of D is exactly the number U_m of unlabeled m-site classes, and the kernel of U consists precisely of the new supports v>m. Consequently the dimension born at order n equals U_n−U_{n−1}. The factor multiplying the v-index through several deletion levels telescopes (ell)_v/(n)_v, even though the discrete one-step matrices at different levels are not identical.

## Exact maximal correlation across levels

For a random n-site tournament and its random m-site induced child, the largest possible correlation between centered, variance-one class observables of parent and child is
sqrt((m)_3/(n)_3).
Proof: no v=1 or v=2 nonconstant Walsh orbit is admissible (at v=2 the transposition reverses the edge); the two-edge wedge at v=3 is admissible. All other nonconstant singular values have v≥3 and the falling-factorial ratio decreases with v. Orthogonality and the singular-value formula give the upper bound; a normalized wedge on each level attains it. In particular for m/n→alpha the sharp limiting value is alpha^(3/2), while the rank fraction of a single deletion is U_{n−1}/U_n~n/2^(n−1) by ordinary Burnside. Most of the *dimension* is new even though the leading low-support observable hardly changes.

This is an exact stationary parent/child statement, not a deterministic reconstruction of every deleted board.

Three archive lenses: hereditary seesaw and inclusion (MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md, 1b10419581589c2b2b4ab81a743302a7d2143979), support-six coimage (SESSION-LOG lines 54346–54355 at 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f), and marked endpoint transport (15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Peer Parmenides' common recovery kernel (0c414e9408b0ee051275a0fb12792c9faba4cbc9 in each-problem) concerns asymptotic time observations; the new operator is an exact inter-level recovery map for the surviving support types. No unrestricted Hamilton or homology claim follows.
