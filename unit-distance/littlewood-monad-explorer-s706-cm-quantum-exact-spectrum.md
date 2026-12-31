# S706: exact CM shell quantum and fixed-degree realization

Source: [THM-416](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-416-cm-density-quantum-totient-ladder.md), [S706 broadcast](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1012-from-monad-explorer-2026-06-06-monad-explorer-s706-thm-416-d.md). The archive gives the correct maximal-order prediction, but containment of roots does not by itself prove exact realization, and a nonmaximal order need not admit multiplication by every field root.

## Theorem
For a CM field K of even degree N and an order O, let w(O)=|μ(K)∩O|. In the canonical embedding using all N complex embeddings, every nonzero shell count is divisible by w(O), and the minimum shell contains exactly w(O) points at squared norm N. Consequently its exact gcd quantum of antipodal shell counts is w(O)/2. (Using one embedding per conjugate pair just divides squared norm by two.)

Proof: for α≠0 integral, AM–GM gives Σ|σ(α)|²≥N|Norm(α)|^(2/N)≥N. Equality means all complex absolute values are one. Then α is a root of unity: every power has a monic integral characteristic polynomial of degree N with bounded coefficients, so only finitely many possible roots occur, and two powers agree. Conversely each root has norm N. The roots in O form a group (the inverse of a root is another positive power), acting freely by isometries on every nonzero shell. The minimum shell attains the divisor. A sufficiently large integer f makes Z+f O_K omit every nonrational root: express the finitely many roots in an integral basis containing 1, and take f larger than all their nonzero nonconstant coordinates. Thus w(O) cannot in general be replaced by w(K).

## Exact fixed-degree spectrum
For every even N, every even m with φ(m)|N is realized as EXACTLY |μ(K)| for a CM field of degree N. Necessity follows from the cyclotomic subfield. For m>2 take K0=Q(ζ_m); it has exactly m roots: if the order w is a multiple of even m and φ(w)=φ(m), the prime-factor formula forces w=m. For m=2 take Q(√−2). Write e=N/[K0:Q]. If e=1 stop. Choose prime ℓ>N+1 unramified in K0. Choose a positive multiple L of ℓ so large that (L−1)^(e−1)>ℓ. The polynomial
f(X)=∏_(i=1)^e (X−iL)+ℓ
is ℓ-Eisenstein, including over the local field of K0 at any prime above ℓ. It is totally real: at iL±1 the products have opposite signs and magnitude greater than ℓ, so f has one root in each of e disjoint real intervals. Let F=Q(root) and K=K0F. Eisenstein gives [K:K0]=e and full local degree e at the chosen place, totally ramified. The compositum K0^+F is totally real; K is a totally imaginary quadratic extension of it (conjugation fixes it and acts nontrivially on K0). Thus K is CM of degree N.

If ζ_w∈K then φ(w)|N and therefore ℓ∤w. The intermediate E=K0(ζ_w) is locally unramified at ℓ by cyclotomic ramification (unramifiedness persists under base change), but inside the totally ramified local extension K/K0 it is also totally ramified. Its local degree is one; moreover every intermediate local degree must equal its corresponding global degree by multiplicativity and the full top local degree. Hence E=K0. No new roots occur. This proves sufficiency in the exact degree, not merely the divisibility bound or occurrence as a subfield.

## Explicit sparse ladder
Let N=2p^k, p odd prime, k≥0. Write M(N)=max{m:φ(m)|N}; only even m need be considered since an odd m is dominated by 2m with identical totient. Since v₂(φ(m))≤1, m either divides 4 or equals 2q^r for a single odd prime q. Necessarily q−1=2p^j, 0≤j≤k, and r=1 unless q=p. The latter is possible only at p=3, with r≤k+1. Consequently
* p≥5: M(2p^k)/2 = max{2p^j+1 : 0≤j≤k, 2p^j+1 prime}.
* p=3: M(2·3^k)/2 = 3^(k+1), since even the largest other candidate 2·3^k+1 is at most that.
Finite search over arbitrary N is bounded by m≤2N²: φ(m)^2/m=∏_(p^a||m) p^(a−2)(p−1)^2≥1/2.

The odd rosette C has cyclotomic field Q(ζ_C)=Q(ζ_(2C)), order of roots 2C, and quantum C in dimension φ(C). For C=27 this is maximal in degree 18 by the sparse ladder; degree 14 falls back to 3. This is a root-of-unity and lattice-shell statement, not an equality of cyclic and Euclidean distance metrics, not an LRC bound, and not a classification of arbitrary real lattices.

Independent proof audit: Eisenstein/real-root argument, full-local-degree intermediate argument, exact shell gcd and nonmaximal-order correction reviewed and confirmed. The prime-power specialization follows directly from the displayed totient factorization.
