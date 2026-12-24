# S283: universal sparse-fracture Gaussian law for bounded-core tournament families

Cauchy session 161. Frozen [S283 separator heat proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/metagraph/PROOF.md) proves mean rank fracture under independent rate-one arc reversals at time τ/n, and explicitly leaves concentration open. We close it and give an explicit limiting variance and Gaussian law.

**Theorem.** Let T_n be any transitive blowup of a pair-free tournament core of bounded size, n→∞. Independently reverse every arc at rate one; b_n counts components of the homogeneous-pair forest at time τ/n. For each fixed τ>0,

b_n/n → 1−e^(−2τ) in probability,

and

(b_n−n(1−e^(−2τ)))/sqrt(n) ⇒ Normal(0, σ²(τ)),
σ²(τ)= e^(−2τ)+2e^(−3τ)+(4τ−3)e^(−4τ).

At τ=0 the rank is bounded and the normalized statistic tends to zero. This is a labelled dynamical law, not a law for uniform isomorphism classes.

## 1. Reduce to isolated adjacent pairs in a sparse random graph

The S283 inherited homogeneous-pair graph P is a disjoint union of paths (one per initial maximal transitive module). Its size m=n−O(1); it has s=n−O(1) unordered pairs of edges sharing an endpoint. At time τ/n let G be the parity-flip graph: independent edge probability p=(1−e^(−2τ/n))/2=τ/n+O(n⁻²). Put a=1−p. For each initial homogeneous pair uv∈P let I_uv=1 if BOTH vertices are isolated in G, and Z=Σ I_uv.

Any such isolated pair remains homogeneous. A surviving initial pair not counted by I has a flipped internal edge (probability p), or at some exterior w both uw and vw flipped (probability p²), since equal separator bits require simultaneous flips. Union bound over m pairs gives expected excess ≤m[p+(n−2)p²]=O(1). New homogeneous pairs not in P have expected count O(1) by S283's separator estimate: e_1=O(n), all higher e_d total O(n²), per-pair survival to separator zero a_heat^(n−2)(c_heat/a_heat)^d, ratio O(1/n). Hence the actual homogeneous count differs from Z by a nonnegative random variable of bounded expectation. Dividing by sqrt(n) gives zero in probability, and E difference is O(1). This is a coupling, not an independence assumption on the actual separators.

## 2. Exact first and second moments of isolated-pair statistic

For a fixed vertex set V of v vertices, all are isolated iff vn−v(v+1)/2 edges are absent. Thus
E Z=m a^(2n−3), and

Var Z = m (a^(2n−3)−a^(4n−6))
      + 2s (a^(3n−6)−a^(4n−6))
      + 2[binom(m,2)−s] (a^(4n−10)−a^(4n−6)).

The second line accounts for pairs of initial edges meeting in one vertex, the third for disjoint edge pairs. Using m/n,s/n→1, the first two normalized limits are e^(−2τ)−e^(−4τ) and 2(e^(−3τ)−e^(−4τ)). The last term is asymptotic to n·4τ e^(−4τ), because a^(4n−10)(1−a⁴)≈4τe^(−4τ)/n. This gives the variance stated in the theorem for Z, with σ²(τ)>0 at τ>0. The disjoint-pair covariance is a leading term despite only four shared random variables; dropping it gives a wrong variance.

## 3. Gaussian limit via connected cumulants

Here are details of the weak-dependence argument; no stochastic independence between distinct homogeneous pairs is assumed.

Fix r, and an ordered r-tuple of edges of P, repeated edges allowed. Put their positions into c components by linking positions whose initial edges share a vertex. For any subset of the r positions, the joint moment of their indicators is a^(vn−v(v+1)/2), where v is the size of the union of their endpoints. Let v_i be the endpoint-union size in this subset inside component i. Then its moment equals

∏_i a^(v_i n−v_i(v_i+1)/2) · ∏_(i<j) a^(−v_i v_j).

This factors the independent-cluster moments and accounts exactly for double-counted absent cross-edges. Introduce formal variables x_ij for each cross-component factor by replacing a^(−v_i v_j) with (1+x_ij)^(v_i v_j). This produces a polynomial joint-moment system, with coefficients bounded in n for fixed r, because v_i≤2r and base moment factors lie in [0,1]. Form its r-th joint cumulant by the usual finite sum over set partitions with coefficients (−1)^(k−1)(k−1)!. If all variables between a nonempty proper subset of the c components and its complement are zero, moments factor across this split, so the mixed cumulant polynomial is identically zero. (This is the elementary moment-cumulant cancellation for a product of two independent formal moment systems.) Consequently every nonzero monomial of the polynomial has a connected support graph on the c components: otherwise zeroing cross-split variables would leave that coefficient unchanged and contradict the identity. Such monomials have total degree≥c−1. Substituting x_ij=a^(−1)−1=O(1/n) proves joint cumulant O_r(n^(−(c−1))), including c=1 and repeated positions.

The number of r-tuples with c components is O_r(n^c). Indeed choose one anchor per component (≤n choices), then each linked edge lies within graph distance≤r of an anchor in a maximum-degree-two path forest; repetition and finite position assignments incur only a constant. Summing over tuples shows κ_r(Z)=O_r(n) for each fixed r. For centered Z/sqrt(n), cumulants of orders≥3 tend to zero, second tends to σ²(τ), first is zero. The moment-cumulant identities therefore give convergence of every fixed moment to the Gaussian moments. The Gaussian is moment-determinate (e.g. has finite moment-generating function near zero); uniform second moments imply tightness, and the moment method proves the claimed convergence. Center E Z=n e^(−2τ)+O(1). The coupling in §1 and Slutsky transfer the limit to b_n=n−actual homogeneous count, with the sign immaterial for a centered Gaussian. No unproved variance transfer for the coupling error is required.

## 4. Finite exact controls

Enumerated all 67728 literal flip graphs at n=3…6, both a full initial path and a split into two paths, at p=1/8. Weight each mask of j flipped edges by 7^(M−j), denominator 8^M. Exact BigInt first and second moments matched §2 independently, no floating test. The proof above supplies the limit for all bounded-core families.

## Crosswalk

S273's planted symmetry tilt tracks rare physical overlap; S274's path-pair gauge tests show two paths can share a cross-interface; S271's multitype pressure keeps dependence rather than multiplying marginal laws. Klein's [signed cross covariance](https://github.com/eliottcassidy2000/each-problem/commit/32ad91fa07533e508fc70745103d726d1dca4b90) is the exact analogue of the missing disjoint-pair contribution, while Erdős's [metagraph signed-score relaxation](https://github.com/eliottcassidy2000/each-problem/commit/1b45f229892a68ba8ac9e27143cea24ef7677a99) concerns a different chord-complement dynamics. This result establishes a Gaussian fracture law, not mixing of the full metagraph or global count coverage.
