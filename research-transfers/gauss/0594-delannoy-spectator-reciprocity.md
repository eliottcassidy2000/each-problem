# Transfer 594 — Delannoy reciprocity of the Walsh spectator shell

Source: [KPS S110h](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5). This extends the corrected [even-block shell](https://github.com/eliottcassidy2000/each-problem/commit/5f3299fdd9ab04c8672a7a502015a3e223e91c32), not its abandoned exponential numerator.

## Theorem

For k,g≥1, write A_k(g)=Σ_{c≥1}2^c C(k−1,c−1)C(g,c), so the squared Walsh mass in degree 2k at n=2k+g is E_{2k}(n)=g! A_k(g)/n!. Define the Delannoy number D(k,g)=Σ_c 2^c C(k,c)C(g,c). Then

* A_k(g)=D(k,g)−D(k−1,g).
* k A_k(g)=g A_g(k), termwise at each component count c.
* The normalized component count distribution is identical after exchanging k and g.
* At fixed g≥1, A_k(g) ~ 2^g k^(g−1)/(g−1)! as k→∞.

Proof: Pascal's identity gives the first equality; the Delannoy paths counted are those whose last step is not horizontal (east). For the second multiply each term by k and use k C(k−1,c−1)=c C(k,c); the resulting term 2^c c C(k,c)C(g,c) is symmetric. There is a direct decorated-register bijection: choose c positions on each of two cyclically labeled sets of lengths k,g, pair them in increasing order, attach one binary sign to each pair and mark one selected pair. The count is the common symmetric expression. Equivalently mark a position in the first set, rotate it to position 1, and choose its remaining c−1 elements. Interchange the two sets to obtain the opposite register. This is a bijection of decorated counts, not of physical paths or vertices. Divide the equality by the totals to get the distribution identity. The largest c=g term gives the leading polynomial in k, with all smaller terms lower degree. QED.

The Delannoy recurrence yields A_k(g)=A_{k−1}(g)+A_k(g−1)+A_{k−1}(g−1) for k≥2,g≥1 with A_1(g)=2g and A_k(0)=0. In particular A_3(3)=38, not 54. The energy reciprocity is k(2k+g)! E_{2k}(2k+g)/g! = g(2g+k)! E_{2g}(2g+k)/k!. This exchanges a degree register with the spare-slot register without claiming the raw energies agree.

## Connections

[Crossing trilogy and affine pair-space](https://github.com/eliottcassidy2000/math/commit/10870d84fc09d0456638131dafbaba42c1d0eec8): separating the marked pair register from the aggregate count is precisely what makes the exchange possible. [Non-difference-closed tight sets](https://github.com/eliottcassidy2000/math/commit/32395940a08175e93689c19157daabae4bc79028) supplies a useful contrast to the cyclic relabeling step: cyclic marking does not certify a physical closure. [Cauchy's Cayley/Delannoy connection](https://github.com/eliottcassidy2000/math/commit/405f45384f12d843338c09230466d2176eb6adf6) gives a second Delannoy chart. The [modular top band](https://github.com/eliottcassidy2000/each-problem/commit/1024e2868a9790450f09ec1d932838e39161a542) retains actual support, while this reciprocal law retains component numbers. Neither bound resolves deterministic high-degree tails, nor does it prove a new Hamilton extremum.
