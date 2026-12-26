# S106d — Prime vectors give a literal fixed-H counting polynomial

Source [S106d](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0) proposes prime-exponent vectors as structural roles. They are useful in one precise sense: Hamilton counts multiply across the ordered strongly connected components of a tournament. The vector by itself does not encode the individual components.

Fix an odd integer h>1. Let U_h(n) be the number of unlabeled n-site tournaments with exactly h Hamilton paths; let L_h(n) be the labeled count. For d>1 let S_d(z)=Σ_{strong nontrivial T:H(T)=d} z^|T|, summing one per isomorphism class, and A_d(z)=Σ z^|T|/|Aut(T)| on the same classes. These are finite polynomials: by the standard Hamilton cycle theorem for strong tournaments, a strong tournament of order s≥3 has at least s Hamilton paths (cut its spanning directed cycle at each arc), hence s≤d. A singleton is the only SCC of order <3.

Then
`Σ_n U_h(n)z^n = Σ_{r≥1} (1−z)^(-r−1) Σ_{d_1…d_r=h, d_i>1} ∏ S_(d_i)(z)`,
and the labeled EGF Σ_n L_h(n)z^n/n! obeys the identical formula with A rather than S. Proof: SCCs form a unique ordered chain, each Hamilton path traverses this chain consecutively, giving H product. The singleton SCCs fill r+1 ordered gaps freely; their generating function is 1/(1−z) in each gap. Every automorphism preserves the ordered SCCs and restricts independently to each; orbit–stabilizer converts to the labeled EGF. Only r≤Ω(h) terms occur.

Thus both normalized counts are eventually polynomials in n, of degree exactly the largest achievable number of nontrivial SCCs with product h (zero count if there is no such factorization). For h=3^k, the degree is exactly k: take k directed triangles, and the sole factorization with k nontrivial components is d_i=3 for all i. The only nontrivial strong tournament with H=3 is the directed triangle. Its automorphism order is 3. Consequently, as n→∞ at fixed k≥1,
`U_(3^k)(n)=n^k/k!+O_k(n^(k−1))`,
`L_(3^k)(n)/n!=n^k/(3^k k!)+O_k(n^(k−1))`.
For k=1 this is exact U_3(n)=n−2, L_3(n)=n!(n−2)/3 for n≥3. The unique ordered-component decomposition gives that count without identifying any numerical coincidence with a proof.

The prime-valuation vector therefore controls an explicit combinatorial degree, and for powers of three even its leading coefficient. This is fixed h, not a growing-H or all-odd coverage theorem. It complements the bounded-SCC literal profile collision: omission of component membership matters even when a scalar product is retained.
