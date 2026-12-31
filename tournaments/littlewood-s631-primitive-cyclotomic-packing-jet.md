# S631: Primitive cyclotomic jet of rotation-fixed odd-cycle packs

Source: [HYP-2207, pinned S631](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2207-phi3-root-of-unity-carrier-guardrail.md). This source warns that Phi3(2)=7 and 3 Phi3(2)=21 do not identify Hamilton evaluations with geometry. Here is an exact, different cube-root read holding the automorphism and its quotient fixed. It is not a Chan–Pak exclusion.

Let g have odd prime order p, F its fixed vertices, k its free p-orbits, and P_T(z) the named disjoint odd directed-cycle packing polynomial. For orbit contacts let S_ij be the allowed offsets in F_p, a_ij=|S_ij| mod p. Thus a_ji=-a_ij. Set L=1+(p-1)z/2, modulo p. For every unoriented simple odd cyclic order γ of length ℓ≥3 on distinct orbit labels define Eγ=Σ_i ∏_{j≠i} a_j, where the a_j are the successive forward contact counts. Reversal does not change Eγ.

## Exact quotient and cyclotomic reduction

The existing [reversal erases voltage theorem](https://github.com/eliottcassidy2000/each-problem/commit/e42ed6eefa1dbdbd39e68cb207cfb150877419f8) already proves that opposite cyclic orders together have constant voltage counts (M_forward+M_reverse)/p. The new claim concerns its primitive cyclotomic jet, with no assertion of novelty for that exact reversal theorem.

For completeness, act by g on packs. Mod p only invariant packs count. Cycles meeting F lie entirely in F: an orbit of distinct cycles containing a fixed vertex would overlap, and a rotation of a single cycle fixing a vertex fixes the entire cycle. On free orbits the successor permutation commutes with g, so its occupied labels form disjoint quotient permutation cycles. A nonzero internal offset contributes one p-cycle, with (p−1)/2 choices; unused labels contribute 1. For a quotient cycle of odd length ℓ≥3, a zero voltage assignment lifts to p cycles, others to one. Even quotient cycles never produce odd lifts. Pair the two orientations. In F_p[C_p] let N=Σ_g g; N²=0 and fN=|S|N. Reverse membership is negated complement; expanding the product of complements, odd ℓ gives cancellation of the full product and leaves exactly N Σ_i∏_{j≠i}a_j. Hence the sum of zero-voltage counts is Eγ modulo p, while the sum of all assignments is 0 modulo p. The paired packing weight is (z^p−z)Eγ. Consequently

P_T(z) ≡ P_F(z) Σ_D L^(k−Σ_{γ∈D}|γ|) (z^p−z)^|D| ∏_{γ∈D}Eγ  (mod p),

where D ranges over all vertex-disjoint families of unoriented simple odd quotient cycles of length ≥3, including the empty family. This specializes to Fermat's [single orbit congruence](https://github.com/eliottcassidy2000/each-problem/commit/79f87b639077b9f1760e2c29c2b5006e78a36996).

Now work in R=F_p[z]/Phi_p(z), writing π=1−z. Exactly π^(p−1)=0, z^p=1, and L=(1+π)/2 is a unit. Thus
P_T(z)=P_F(z)L^k B,
B=Σ_D π^|D|∏_{γ∈D}(L^(−|γ|)Eγ).
No division by P_F is needed. ALL families with at least p−1 nonlocal quotient cycles disappear. The first jet is
B ≡ 1+π Σ_γ 2^|γ| Eγ (mod π²).
Deleting a distinguished edge from an unoriented odd cyclic order bijects with unoriented simple even-length paths (length ≥2), and reversal leaves their contact product invariant. Therefore the first-jet coefficient is exactly half the sum over oriented simple even-length quotient paths, weighted by 2^(length+1) times the product of their directed contact counts. This is a named-path read rather than a spectral moment.

For p=3 the first jet is the ENTIRE normalized factor in R:
B=1−π Σ_γ Eγ = 1+π Σ_{oriented even paths length≥2} product a_ij (mod 3, Phi3).
In particular k=1 or 2 gives B=1; an anti-permutation consisting of a single 6-cycle and otherwise 2-cycles/fixed vertices has g=anti² with exactly two free triples, so P_T(z)=z P_F(z) in the Eisenstein residue ring R (since L²=z). At k=3 the unnormalized moved factor is 1−E z+(1+E)z³ modulo 3 where E=a01 a12+a12 a20+a20 a01. At the primitive cube root this reads 2+(1−z)E. E can be 0,1,2. For instance choose each internal triangle cyclic and contact counts (a01,a12,a20)=(2,1,1), giving E=2; the polynomial is 1+z modulo 3, rather than (1+z)^3. This is not a complex-valued equality; precisely the residue modulo (3) in Z[ζ3].

Sharpness of the family-cardinality truncation: for p≥5 take p−2 ordered blocks of three free orbit labels, all interblock arcs pointing longitudinally, and choose forward triangle contact counts 1,1,1 in each block. Any cyclic order crossing blocks has at least two contact factors zero modulo p, so Eγ=0. Each local triangle has E=3 nonzero. The family of all p−2 triangles gives a nonzero π^(p−2) term after normalization since L is a unit. Removing only this largest family changes the ring element. For p=3 choose the single triple with counts (2,1,1). Thus no universally smaller cutoff in family cardinality gives this compiler.

Audit: independent literal directed-cycle enumeration and subset-packing DP checked all 512 contact voltage banks on three free triples (E counts 134,108,270 for 0,1,2); no mismatches. Separate randomized literal DP checked 300 invariant tournaments with 1–3 free triples and 0–3 fixed vertices within n≤10. Proof is all orders, not merely those checks.

Archive cross-connections: [W(i/2) vanishing breaks at order nine](https://github.com/eliottcassidy2000/math/commit/34404b0ebd644ea9ada40decd39066954fa54c3b) (different complex evaluation); [T093 anti orbit cycle-packing mechanism](https://github.com/eliottcassidy2000/math/commit/0481e8ca7bc8f44f3e8899a18d441435ab1ee21d); [five-address golden prime seams](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_prime_seams_20261203/README.md) (integer distinctions lost mod 5). The coarser evaluation z=2 has L=0 in F_p and H=P_T(2) is divisible by p directly by the free action on Hamilton words. None of these congruences excludes H=7 or 21 globally.
