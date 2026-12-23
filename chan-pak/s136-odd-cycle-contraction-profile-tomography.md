# Odd-cycle contraction transform and sharper homogeneous-module tomography

Chronological sweep 26, [S136 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/gluing/PROOF.md). Uses the archive's exact context coefficients and the inherited odd-cycle collection formula of Grinberg–Stanley. The following gives a direct cycle-contraction description of the profile, a sharper known-order read budget, an exact arithmetic read determinant, and a sharper active-module saturation test. No new unrestricted spectrum claim.

## 1. Path-cover profile is a contraction polynomial

For a tournament T on n≥1 vertices let p_T(c) count unordered covers by c nonempty directed paths. Let Γ range over collections of pairwise vertex-disjoint odd directed cycles, identified by rotation, including the empty collection. Define

Q_T(x)=Σ_Γ 2^|Γ| x^{n−Σ_{D∈Γ}(|D|−1)}.

**Theorem.** Q_T(x)=Σ_{c=1}^n p_T(c) (x)_c, where (x)_c=x(x−1)…(x−c+1). Equivalently
p_T(c)=Σ_Γ 2^|Γ| S(n−Σ(|D|−1),c)
with S the Stirling number of the second kind.

Proof. An unordered path cover is a set partition into c vertex blocks, with H(T[B]) choices of directed path on each block B. Expand each factor by the inherited odd-cycle collection identity. The cycles chosen across blocks are disjoint, giving exactly a Γ. Each cycle must be wholly contained in one partition block; contract each of its supports to one distinguished atom. There are n−Σ(|D|−1) atoms left, and arbitrary partitions of those atoms into c blocks are in bijection with compatible original partitions. The weight is 2^|Γ|. This proves the Stirling transform, and the standard identity x^m=Σ_c S(m,c)(x)_c proves the displayed polynomial identity. Equivalently Q_T(k) counts k-colorings weighted by the product of Hamilton counts of the color fibres, with empty fibres contributing1.

The ordinary coefficients of Q are nonnegative integers; only powers of the same parity as n occur, and the leading coefficient is exactly1. Complete profiles and the contracted-support weighted odd-cycle histogram determine one another by the triangular Stirling transform. This is a distinct explicit OCF bridge complementing the archived equivalent endpoint-jet representation THM-3134. It does not assert that the full conflict graph, blue fibres, or the actual tournament can be reconstructed.

## 2. Known order cuts the required read bank in half

Put u=floor((n−1)/2), s=1 for odd n, 2 for even n. Apart from the known leading x^n, write
Q_T(x)−x^n=x^s Σ_{j=0}^{u−1} c_j (x²)^j.

For a known common tournament order n, only the first u path-cover coordinates p(1),…,p(u) suffice to determine the entire profile. For u=0 there is no unknown coefficient. For 1≤k≤u, Q_T(k) depends only on this prefix because (k)_c=0 for c>k. Divide Q_T(k)−k^n by k^s: these are u evaluations of a degree<u polynomial at the distinct nodes 1²,…,u², so interpolation is unique. This is an all-order exact decoder in rational arithmetic; the actual coefficients are integral.

Combine with S136's exact context tomography: for two tournaments of the same known order, exterior budgets at most 2u−2 (when u≥1) suffice to decide their equivalence under **all** homogeneous contexts. Thats n−3 at odd order and n−4 at even order. This is a universal sufficiency bound; no claim that every first-difference coordinate is actually realized by a pair of tournaments.

The integer map from the u unknown coefficients c_j to the u prefix coordinates p(c) has determinant in absolute value

det = Π_{k=1}^u k^s · Π_{1≤i<j≤u}(j²−i²) / Π_{k=1}^u k!
    = Π_{k=1}^u [ k^(s−1) (2k−1)! / k! ].

Reason: evaluation at1,…,u factors through diag(k^s) and the Vandermonde at k², while passing from path-cover prefix to evaluations is lower triangular with diagonals k!. These are exact arithmetic indices on the ambient coefficient lattice, not on the potentially sparse set of realizable tournaments. The determinant also shows why rational recovery may require integral residue constraints. At n=5 the index is3, at n=6 it is6.

## 3. Exact active saturation, with sharper bounds

The source one-hole expansion H(Q[T])=Σ a_c p_T(c) has nonnegative coefficients, with a₁≥3 and a₂≥2 whenever the exterior context is active. The C3[T,1,1] context attains exactly these coefficients. Therefore the minimum active response is

M(T)=3H(T)+2p_T(2)=H(T)+Q_T(2).

This gives a **necessary and sufficient** saturation trigger at any spectral cutoff B: every active context saturates iff M(T)>B. This generalizes the source's coarser 2^n+1 size-only test. In particular within a fixed H fibre, two T with M(T)>B are exactly equivalent under all capped one-module tests (inactive contexts multiply H; active ones saturate), even if their order lies below the size threshold.

For any triangle packing of size ν,
p_T(c)≥Σ_{j=0}^ν binom(ν,j) 2^j S(n−2j,c).
Indeed restrict the contraction sum to subsets of the given disjoint triangles. Equality for every c is attained by an ordinal join of ν directed triangles and n−3ν singleton SCCs (no other cycles). This gives a reusable stronger active bound H(T)+Σ binom(ν,j)2^j 2^(n−2j)≥H(T)+2^n (3/2)^ν.
For a nontransitive T, p_T(2)≥3·2^(n−2)−3, with equality iff T has exactly one directed triangle. A single triangle already contributes 2 S(n−2,2); if a second triangle exists and n≥4 its additional term is strictly positive. Conversely a unique triangle must be the only nontrivial SCC (every vertex in a strong SCC lies on a triangle), so there are no longer odd cycles and equality holds. For n=3 this is immediate. Thus the previously noted p₂ equality hostile C3 is the small boundary, while a unique-triangle class has an exact all-order stronger active threshold.

A further bound retaining H itself is M(T)≥2^n+1+(1+2^s)(H(T)−1), because the nonempty contraction terms have exponent≥s. This combines the same order, Hamiltonian count and parity without re-enumerating any profiles.

## 4. Verification and scope

An independent set-partition profile DP and literal odd-cycle collection contraction DP checked 6,941 coordinates for all labelled tournaments through order5 and 256 deterministic order6 cases. All 1,178 nontransitive controls in that bank passed the unique-triangle equality test. The all-order arguments are combinatorial contraction and interpolation, not finite fitting.

Three archived hooks: the active/inactive module boundary is sharpened to H+Q(2); the width-five seed/operator separation still needs actual quotient structure, not just this profile; forbidden-basis births/deaths preserve multiplicities that a scalar count loses. The peer exact coherent minimal read state, and our S130 signed packing quotient, give complementary ways to read the marked coefficient bank. The new Vandermonde determinant quantifies an integral comparison, not a solution of global absolute shtuka or Chan–Pak coverage.
