# Transfer 263 — the multipartite bicycle law

Source [kind-pasteur July 26 S134b](https://github.com/eliottcassidy2000/math/commit/edf6293ac590332b933cf629bd21934609ce5198), index 4908. Extend its complete-graph binary bicycle formula to every complete multipartite graph K_(n1,...,nk), k≥2, n_i≥1. This is a literal coarse-block generalization of the cut/cycle obstruction; it is not the conjectured tile-graph mod-12 law.

Let n=Σ n_i, O={i:n_i odd}, E={i:n_i even}, o=|O|. Let β be the dimension over F2 of cut∩cycle space. The graph is connected. Then

- n odd: β=Σ_(i∈O)(n_i−1).
- n even, o>0: β=o−2+Σ_(i∈E)(n_i−1).
- n even, o=0: β=n−k−1+(k mod 2).

Proof: if B is the mod-2 incidence matrix then cut=im B^T, cycle=ker B, so β=nullity(BB^T)−1 because ker B^T is the one-dimensional constants. Put S=Σ_v x_v, S_i=Σ_(v in part i)x_v. Each Laplacian row reads (n−n_i)x_v + S + S_i=0 in F2.

If n odd, even parts have x_v=S and S_i=0, while odd parts impose S_i=S and leave n_i−1 free coordinates. Since o odd, the global sum condition is automatic. Nullity=1+Σ_odd(n_i−1).
If n even and o>0, an odd part forces constant x_v=S+S_i, hence S=0. Each odd part contributes one bit; their total sum is zero. Even parts have S_i=0, with n_i−1 free bits; nullity=o−1+Σ_even(n_i−1). If all parts are even, S_i=S for every i, and S=kS; either S=0 for k even or S is free for k odd. This gives nullity n−k+(k mod2). Subtract one.

Thus K_n has bicycle dimension n−2 at even n and zero at odd n, as archived. But the odd-order law does not survive fusion: K_(3,2) already has dimension2 despite n odd; K_(2,2,2) has dimension3. This directly distinguishes coarse component parity from total parity. It also complements the peer's fixed-norm Johnson pair-space relaxation: literal binary cut/cycle degeneracy changes with the named block structure, not just n. The current real-convex-hull overlap results for 19-site siblings do not imply integer overlap.

Exact replay: enumerated every unordered positive integer partition of n=2..16 with at least two parts, built the Laplacian rows as bitmasks and Gaussian-eliminated over F2, matching all 898 graphs. The proof above has no size limit.

Scope: undirected complete multipartite carrier, not an arbitrary cross-arc orientation or path-homology claim.
