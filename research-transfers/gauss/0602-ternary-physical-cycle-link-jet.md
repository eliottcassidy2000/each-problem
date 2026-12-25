# Transfer 602 — 3-adic Hamilton congruence as a physical cycle-link jet

Source [KPS S65](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8). It correctly observes H=P(2)≡P(−1) mod3, but its claim of complete Hamilton-spectrum coverage merely from algebraic feasible coefficients is not a proof. The already established all-order gap results for 7,21 are distinct from proving every other odd count achievable. Here we upgrade the actual congruence without asserting coverage.

Let P_T(x) be the directed odd-cycle packing polynomial. For each j≥0 define a marked link sum
`L_j(T)=∑_(M: disjoint pack of j odd cycles) P_(T−V(M))(-1).`
For j=0 this is P_T(−1). The independence-complex convention is P(−1)=1−χ, equivalently minus reduced Euler characteristic when the empty face is included. The links are literal complements of the named selected cycles, not an arbitrary vertex-deletion deck.

## Theorem: exact physical jet

For all tournaments and r≥1,
`H(T)=∑_(j≥0)3^j L_j(T),   H(T)≡∑_(0≤j<r)3^j L_j(T) mod 3^r.`
The sum is finite (j≤floor(n/3)). Moreover L_j equals the j-th Hasse derivative of P at −1. Proof: for each complete disjoint pack F of k cycles, choose any j of them to serve as M. Its remaining k−j cycles contribute (−1)^(k−j) in the link. Consequently L_j=Σ_(k≥j) binom(k,j) α_k (−1)^(k−j), exactly the coefficient of y^j in P(y−1). Evaluating at y=3 proves both statements. The physical sign sum for each F is Σ_j binom(k,j)3^j (−1)^(k−j)=2^k, recovering the two-color OCF count. There is no assumption that individual L_j are positive.

The r truncated reads need only the respective precisions 3^(r−j); there is no need to know full integer link sums. At r=2 the next digit is [(H−L_0)/3] mod3 = L_1 mod3; at higher r the previous lower digits have carries, so reading only each L_j mod3 separately is insufficient.

## Sharp physical depth

For r≥2, take the transitive ordinal join of r−1 directed triangles, and independently that of r directed triangles. Pad the first with three transitive terminal singletons so both have order 3r. Their packing polynomials are (1+x)^(r−1) and (1+x)^r (no cycle crosses the transitive component order). Their L_j all vanish for 0≤j≤r−2, even as exact integers, yet H=3^(r−1) versus 3^r differ modulo 3^r. Thus uniform reconstruction from the strictly lower sequential jet cannot work, even at one fixed order. For every fixed tournament T the operation of adjoining t ordered cyclic triangles shifts the entire jet by t exactly, since P multiplies by (1+x)^t. This provides a real modular delay register, not an arbitrary assigned polynomial.

## Connections
* [Lift pigeonhole height budget](https://github.com/eliottcassidy2000/math/commit/691357ba3aa31dd2ce6d24d89906744eacab4f1d) suggests pricing the missing precision instead of assuming every algebraic candidate has a physical lift.
* [Cartan commutant blindness](https://github.com/eliottcassidy2000/math/commit/71ba4d8b34225be14690a907cf47c064658fb26b) distinguishes a single spectral read from a full jet.
* [Sylvester apex clock](https://github.com/eliottcassidy2000/math/commit/f37752205e21c1c6a7af16f9719aca1b7b7adc09) keeps arithmetic factor layers separate from unresolved prime cutoffs.
* [Tribonacci deletion stock](https://github.com/eliottcassidy2000/each-problem/commit/9efc033274c768c1a9b50fa9b56f45947397574a) is a different physical marked-complement register: here the deletion is exactly a whole cycle pack, so the link sum is an exact polynomial derivative, not a random-card moment.

The result does not prove Chan–Pak or a full integral absolute shtuka.