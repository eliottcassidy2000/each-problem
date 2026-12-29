# Triangle design imbalance is exactly a fourth-trace energy

Source [S20bo](https://github.com/eliottcassidy2000/math/commit/d6983c16b32e0610cb08dbdbcc6d1f46f467d42d). Regularity alone does NOT give a BIBD of cyclic triples; even the archive's n=5 mean is nonintegral. Let n=2m+1, T regular, λ_uv the number of cyclic triples containing unordered pair uv, and S skew sign adjacency. For u→v let x be number of common out-neighbors. Equal outdegrees show common in-neighbors also x, and λ_uv=m−x. Hence (SSᵀ)_uv=4x−(n−2)=n−4λ_uv. The mean λ is μ=(n+1)/4, since every vertex triple is either cyclic or has a unique source and c3=binom(n,3)−n binom(m,2)=n(n²−1)/24.

Taking squares gives the exact identity
tr(S⁴)=n²(n−1)+32 Σ_{u<v}(λ_uv−μ)².
Here the diagonal of SSᵀ is n−1 and its off-diagonal mean is −1; cross terms in the squared deviations vanish. Thus uniform triangle incidence is equivalent to doubly regularity and to equality in the fourth-trace bound at n≡3 mod4, when feasible. For n≡1 mod4, the integer half-unit gap gives
tr(S⁴)≥n²(n−1)+4n(n−1),
with equality iff every λ is floor or ceiling μ. Equivalently the number o2 of unordered cyclic-triangle pairs sharing an edge is Σ binom(λ_uv,2), with the same minimizers, since Σλ is fixed. These conditions do not prove existence of a doubly regular tournament or minimize Hamilton counts.

The triangle conflict graph degree at a named cyclic triple C is 3r−Σ_{e∈C}λ_e with r=3c3/n by inclusion-exclusion; in the uniform design case it is constant, not automatically strongly regular. At n=7 each directed triple has exactly one orientation in a tournament, so 14 triples cannot be seven Fano lines counted twice. There are two distinct Fano systems, as independently found earlier; their shared conflict structure needs literal incidence. The 4D and 7-point echoes are not a proof of a Cayley-Dickson algebra identification.
