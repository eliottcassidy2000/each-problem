# Pfaffian mod-eight law: the archived mod-four score conjecture lifts to marked triangle parity

Source: [mac-mini S2 determinant lens](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f), specifically [actual HYP-2398 verification script](https://github.com/eliottcassidy2000/math/blob/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f/04-computation/verify_hyp2312_and_mod4law_subagent_2026-06-11_v2.py). The conjectured odd/even adjugate score-parity laws follow from a stronger all-order congruence.

Let S be the skew sign matrix (S_ij=+1 for i→j), label indices 0,...,n−1, P=product_(i<j) S_ij, and c3(T) be the number of directed triangles. For even n,
**Pf(S) ≡ P(1+4 c3(T)) mod 8**.
In particular det S ≡1+8 c3(T) mod16.

## Proof via physical flipped wedges

Write S_ij=1−2 b_ij for i<j, relative to the forward transitive tournament. The all-forward even Pfaffian is 1 by expansion along its first vertex. In the full Pfaffian expansion modulo 8, terms using three or more b-variables vanish. A single flipped edge e=(i,j) has coefficient −2(-1)^(i+j+1) b_e (the remaining all-forward Pfaffian is 1). A pair of disjoint flipped edges contributes ±4 b_e b_f, which has sign irrelevant mod8; adjacent edges cannot both appear in a matching. Therefore
Pf(S)−P ≡4[Σ_(i<j,i+j even) b_ij + Σ_(adjacent edge pairs e,f)b_e b_f] mod8,
by comparing with the ordinary product expansion P.

Let L_i and R_i be counts of flipped edges from earlier and later labels at i, respectively; d_i=L_i+R_i is its degree in the flipped undirected graph, and Δ_i=L_i−R_i=s_i−(n−1−i) is the change in its outdegree. The bracket modulo2 is
Σ_(same parity endpoints) b_e + Σ_i binom(d_i,2).
Because d_i=Δ_i+2R_i, binom(d_i,2)≡binom(Δ_i,2)+R_i mod2, using the polynomial binomial even for negative Δ_i. Adding Σ_i R_i=#flips to the same-parity count leaves the opposite-parity count, congruent to Σ_i iΔ_i mod2. Thus the bracket is Σ_i[binom(Δ_i,2)+iΔ_i] mod2. By Δ_i=s_i−(n−1−i), this is congruent to Σ_i binom(s_i,2) minus its value in the transitive score vector (the terms linear in s_i sum to constants). The latter sum is binom(n,3). Hence the bracket equals c3(T) mod2, by the elementary cyclic-triangle identity. Since P is odd, Pf(S)−P≡4c3(T)≡4P c3(T) mod8. Squaring gives the determinant result.

## Odd and even bordered registers

For odd n let w_i=(-1)^i Pf(S with i removed), so S w=0. Every principal even skew sign matrix has odd Pfaffian; thus S has rank n−1 and the standard Pfaffian cofactor identity gives adj(S)=w w^T. Applying the proven even congruence to each deletion and noting that the removed incident upper sign product is (-1)^i(-1)^(n−1−s_i) gives
w_i ≡ P (-1)^{s_i} [1+4 c3(T−i)] mod8.
Consequently
adj(S)_ij ≡ (-1)^{s_i+s_j} [1+4(c3(T−i)+c3(T−j))] mod8.
In particular the archive's odd mod-four law is exact, and the next bit is the parity of the difference in cyclic-triangle counts of the two named deletion cards.

For even n append a universal sink to make the odd bordered skew matrix [[S,1],[-1^T,0]]. Its Pfaffian kernel vector has last coordinate Pf(S), and on the old vertices the outdegrees become s_i+1. Its kernel equation gives u=adj(S)1=−Pf(S)w_old. Substituting the two mod-eight Pfaffian laws yields
**u_i ≡ (-1)^{s_i}[1+4(c3(T)+c3(T−i))] mod8**, equivalently replace the triangle sum by the number of cyclic triangles through i. Reduction mod4 gives the exact even score law as conjectured, with the source's S=A−A^T orientation convention.

Thus both archived mod-four conjectures hold and lift one entire bit, but the lifted odd/even observer must retain named triangle incidence, not just the global score parity. Direct signed-Pfaffian recursion on every tournament of even order 2,4,6 and odd order 3,5 checked 37,978 Pfaffian or kernel-vector entries, zero discrepancies. The proof is unconditional for every order; no maximal-determinant or Hamilton-extremum conjecture follows.

Archive lenses: [actual HYP-2398 census](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f), [skew doubling Pell transfer](https://github.com/eliottcassidy2000/each-problem/commit/2d99b59fcfba3d975720dd2625a4750d5c239668), [named theta and triangle incidence](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The key cancellation occurs in the flipped wedge register, preserving actual score changes before reducing modulo two.
