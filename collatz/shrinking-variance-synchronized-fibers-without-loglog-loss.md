# A local-variance block clock removes the iterated logarithm from synchronized fiber transfer

Use the [synchronized fiber argument](https://github.com/eliottcassidy2000/each-problem/commit/44727e1f84b04b15a1099568a9d2191eaff9a05c). The logarithmic clock scale itself is classical; see also [Inselmann](https://arxiv.org/pdf/2402.03276). The refinement here is to use each shrinking block's own variance scale to track the simultaneous fiber sizes, rather than use the initial bit length throughout. No independence of successive blocks is assumed.

Let T be the shortcut map, ρ=(log₂3)/2, λ=1−ρ, α=log₂(1/ρ), L=b/(log b)^α. Fix any 0<γ<1. For any B⊆{1,…,2^b} of size at least 2^(b−b^γ), sample x uniformly in B. Set

    M_j^B(x) = #{z∈B : T^j z=T^j x}.

**Theorem.** Except on a fraction O_γ(exp(−c_γ b^γ)) of B,

    |log₂ M_j^B(x) − min(λj,b)| ≤ C_γ L      simultaneously for every j≥0.

By time ceil(b/λ) there is a common bank of ≤2^(C_γ L) possible endpoints for the good starts. That is a cardinality claim, not a bound on the largest endpoint at all later clocks. Moreover for fixed 0≤h<1 and D≥1, any prescribed family of sets F_j with |F_j∩[1,Y]|≤D Y^h is avoided up to b/λ−C_(γ,h,D) L with the same exceptional-fraction order. This includes a fixed injective forward ray by the counting argument in the linked note.

## Uniform single block

For an input box of 2^m integers beginning at 1, all j≤m simultaneously, and sufficiently large absolute C with C log(m+2)≤u≤m/10, outside a proportion at most

    C(m+1)² 2^(−c u²/m),

we have height ≤2^(m−λj+u) and each endpoint has at most 2^(λj+u) such good preimages. Indeed the first m parity letters are uniform. Bound the odd counts q by |q−j/2| log₂3≤u/10 using Hoeffding. The affine intercept in T^j x=3^q x/2^j+R_j has mean j/4, so cut it at 2^(u/10). For fixed endpoint and q the remaining possible starts lie in an interval of length at most 2^(λj+u/5). The choice of u absorbs the number of q's, floors and ceilings.

## The shrinking variance schedule

Use temporarily γ'=(1+γ)/2, so a failure of order 2^(−Ω(b^γ')) survives conditioning on B. Put

    E=(1−γ') log b / 2,           T_i=b ρ^i,
    d=floor(log₂(E/A)),          u_i=(K²/ρ) T_i exp(−E/2^i),    0≤i<d,

for large absolute constants K then A. Here log without a subscript is natural. For large b this gives T_d=Θ_γ(L). The identities paying for the induction are

    u₀²/T₀=(K²/ρ)² b^γ',
    u_i²/T_i=K²u_(i−1),           u_i/u_(i−1)=ρ exp(E/2^i)≥4   (i≥1).

Choose A so u_i≤T_i/100 and Σ_{h<i} u_h≤T_i/20 for all i≤d (only define u_i for i<d). Indeed E/2^(d−1)≥2A, and the preceding slacks sum to at most 4u_(i−1)/3. The crucial feature is that the final smallness is **relative to T_i**, not relative to b. A fixed A works; no log log b in its place is needed.

Take lengths floor(T_i), starting at clocks J_i=Σ_{h<i} floor(T_h), and write S_i=Σ_{h<i}(u_h+1). At J_i the input box has bit length

    m_i=ceil(b−λJ_i+S_i).

It lies between T_i and 2T_i for large b, since b−λJ_i=T_i+O(i) and d=O(log log b). By induction the good starting set so far has at most 2^(λJ_i+S_i) preimages per current site. Apply the single-block bound in this whole box (not a resampled distribution). The new bad fraction of the original box is at most

    C(b+1)² · 2^(2S_i+1−c u_i²/(2T_i)).

For i≥1 we have S_i≤2u_(i−1) for large b. Taking K sufficiently large absorbs the entire transfer charge by the displayed recurrence. Summed over blocks this costs 2^(−Ω_γ(b^γ')). For every j in block i the new height and preimage estimates hold with global exponents b−λj+S_(i+1) and λj+S_(i+1): compose the two cardinality bounds and allow one bit for the ceiling. This proves the induction through J_d. In particular S_d=O_γ(L), and b−λJ_d=O_γ(L).

## Conditioning, actual fibers and all later clocks

Conditioning costs at most 2^(b^γ). For j≤J_d the good starts in B hitting full B-fibers of size below 2^(λj−S_d−2L) number at most 2^(b−2L), by the height bound. There are at most 2^(b−λj−S_d−2L) endpoints whose full B-fiber exceeds 2^(λj+S_d+2L); by the preimage bound these contain at most 2^(b−2L) good starts. Union-bound over O(b) clocks. Since b^γ=o(L), both losses fit the claimed probability. At J_d the lower bound is already 2^(b−O_γ(L)). Fibers only grow under further common iterates; the image of a fixed set can only lose cardinality. This proves both all-clock conclusions.

Finally, the fraction of B good and hitting F_j by the designated read at j≤J_d is at most

    D · 2^(b^γ−(1−h)(b−λj)+(1+h)S_d).

Choose the clock gap to be a sufficiently large multiple of L so that all requested clocks are covered and this is exponentially small in L. Sum over them.

**Limit.** This is an upper bound on loss, not its sharpness. Neither the support-count estimate nor the near-full coalescence exponent implies that all starts merge or even that one specified exceptional start descends.
