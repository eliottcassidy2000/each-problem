# Shared-phase higher moments: a bounded affine relation budget

The universal O(m^-1/2) largest-gap scale in the earlier elementary bound https://github.com/eliottcassidy2000/each-problem/commit/f9a4c418b3c99e5c3e88856c7277d674b6b16c91 is classical: Konyagin, Ruzsa and Schlag, *On Uniformly Distributed Dilates of Finite Integer Sequences*, J. Number Theory 82 (2000), 165–187, https://www.sciencedirect.com/science/article/pii/S0022314X99924204. This is Komlós's dilation question, distinct from vector balancing. The earlier archive's explicit elementary bound is not a claim to have discovered that asymptotic scale.

Let A have m distinct integer heights; define g(A) as the minimum largest cyclic gap of their shared dilate. Let ell∈(0,1), m ell≥1, H=ceil(2/ell), and for fixed d≥1 let R_(2d)(A,H) count ordered a_j∈A and nonzero integer u_j with |u_j|≤H satisfying Σu_j=Σa_j u_j=0, excluding tuples for which the frequencies cancel at each distinct height separately.

**Bound.**
g(A) ≤ ell + C_d[(m ell)^(-d)+R_(2d)(A,H)/m^(2d)].
In particular d=2, ell=m^(-2/3) gives g(A)=O(m^-2/3) when R_4=O(m^(10/3)). For general fixed d, ell=m^(-d/(d+1)) works when the corresponding relation term is O(ell). This is not an unconditional improvement on the classical scale.

Use the standard Selberg trigonometric interval minorant F of degree H, for interval length ell, with mean μ=ell−1/(H+1)≥ell/2. The majorant-minus-minorant is the sum of the endpoint Fejér kernels divided by H+1; hence -2≤F≤1 and ∫|F|≤ell+1/(H+1). All Fourier coefficients are O(ell). Center F to f=F−μ; its mean vanishes and ∫|f|^j=O_j(ell) for each j≥2.

With uniform independent shared phase t and common shift s, set Y=Σ_{a∈A}f(at+s). The integral of Y^(2d) expands into exactly the affine frequency relations above. Terms cancelling at each height separately coincide with the independent-phase comparison moment, which is O_d(Σ_{h=1}^d(m ell)^h)=O_d((m ell)^d): no singleton height survives and each repeated block integrates to O_d(ell). Remaining terms total at most O_d(ell^(2d)R_(2d)). On an empty shifted window, Y≤−mμ. Markov thus bounds the probability of emptiness by C_d[(m ell)^(-d)+R_(2d)/m^(2d)]. As before, for fixed phase t the empty-window shift measure is Σ(g_i−ell)_+, at least G(t)−ell. Integrate to prove the bound.

This gives a concrete affine-relation certificate, not merely ordinary Sidon. In particular if no relation on at most 2d distinct heights with nonzero combined coefficients bounded by 2dH exists, the correction is zero. For instance heights 1,B,...,B^(m−1) with B>4dH: the largest nonzero combined coefficient times its power exceeds the sum of all lower-power contributions, so no such relation exists. That family is only an elementary example of the criterion; it also has separate explicit base-B digit constructions.

For an exact R_4 observer, hash ordered pairs of (a,u) into (u+v,au+bv). Pair opposite keys, then subtract the tuples cancelling separately at every height. Keep signed frequencies and physical height identities; unmarked sum counts alone do not suffice.

The higher-moment refinement was derived in the course of the ongoing research exchange. No additional claim is made about the full GLn Rounds/nearSpan calculus or unrestricted Lonely Runner.
