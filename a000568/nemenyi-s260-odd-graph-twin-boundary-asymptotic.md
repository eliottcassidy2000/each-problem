# Three edit worlds: the typical Royle-odd graph has one marked true twin pair

Source [Opus S260](https://github.com/eliottcassidy2000/math/commit/135b569d346fde222a4ae0c1ed62f0627ffc19fb), [Royle et al.](https://link.springer.com/article/10.1007/s10801-022-01197-0), and [S259 giant](https://github.com/eliottcassidy2000/each-problem/commit/6ef0f4cb3395e70441a7c9ca5e9bdeb1e1c2e025). Let N=binom(n,2), m=n−2, E=A000568(n) and O be counts of sign-even and sign-odd ordinary graph classes. Let EE, EO, OO count *simple* quotient edge types (one edge per distinct pair of classes). Every toggle changes edge count by one, so the whole graph quotient is bipartite without loops.

## Correct complement law
For any graph G let χ be its orientation-sign character on Aut(G); ε be vertex permutation sign. Complement has the same automorphism group and χ_bar=χε, because the product over the complete pair bank is the permutation sign. Thus when G is even, its complement is odd iff ε is nontrivial; in particular every asymmetric graph is even together with its complement. When G is odd, complement is even iff χ=ε. This refutes the archived global even↔odd assertion.

## Theorem: first rare boundary layer
As n→∞ set A=2^N/n!, C=2^(N−n+1)/m!. Then
```
O ~ C ~ n(n−1)2^(−n+1) A,
OO ~ binom(m,2) C/2,
EO ~ (m+1) C,
EE ~ N A/2.
```
In fact with error O(n^K 2^(−n/8)) in relative terms for some absolute K, almost every odd class has exactly binom(m,2) distinct odd neighbors and m+1 distinct even neighbors, and precisely one true twin pair. Consequently EO/OO ~ 4/n. The asymptotic comparison is in ratio to a sparse rare sector, not a near-complete graph.

Proof. Use the near-permutation rank estimates in S259: the labeled probability some permutation of support ≥3 has distance ≤2 from X is O(n^7 2^(−9n/8)) plus exp(−Ω(n²)); for the second range s>n/2 use n! and rank Ω(n²). If two distinct transpositions have distance ≤2 each, then on every vertex outside their joint two/three/four-site support, their two incidence equalities both hold except at most two outside vertices. The two equalities are independent even if the pairs share an endpoint (two independent constraints on three bits). For each pair of transpositions the probability is O(n² 2^(−2(n−4))), since at most two outside vertices can be exceptional, each with at most four possibilities for the constrained bits. Union over at most n⁴ choices gives O(n⁶2^(−2n)). Let B denote the union of these bad events. Thus P(B)=O(n^7 2^(−9n/8)).

Convert exceptional graphs to *classes*: by Burnside, their class count ≤A[P(B)+binom(n,2)P(B)+Σ_(support≥3)Pr(g fixes X)] = O(A n⁹2^(−9n/8)). Here every fixed transposition term is bounded by P(B), not the full transposition fixed probability. This error is exponentially smaller than C even after multiplication by any fixed polynomial.

Outside B, every odd graph has an odd automorphism, necessarily its unique near-symmetry transposition τ. Its two endpoints have the same external neighbor set, and the internal edge exists since a fixed graph's sign under τ is precisely that edge bit. The full automorphism group is {1,τ}; all nonidentity other permutations have distance >2. Conversely any graph with such a true twin pair is odd. The sum over labeled marked true twin pairs is binom(n,2) 2^(N−n+1), because the pair imposes m incidence equalities and one present edge. Restricting outside B changes this by at most binom(n,2)2^N P(B). Each good class contributes n!/2 labeled marked boards, so the count is asymptotic to 2 binom(n,2) 2^(N−n+1)/n! = C, with exponentially small relative error. The complementary false-twin graph is even by the sign formula.

For any two toggle targets X^e and X^f, an isomorphism g between them has |gX△X|≤2; hence g=id or τ, so equality of target classes is precisely membership in the same τ-orbit of toggle coordinates. Each toggle outside the pair (binom(m,2) distinct) preserves τ and its odd sign. Toggling the internal edge keeps τ but changes its sign to +1; toggling either of the two edges from the pair to a specific outsider destroys τ, with the two targets identified by τ. No other automorphism is available since it would be a near-symmetry of X. Hence m+1 even neighbors and binom(m,2) odd ones exactly. Sum degrees over odd classes, divide by two for OO and not for EO. Exceptional odd classes contribute ≤N each, so the previous exponential bound proves all asserted rare-sector estimates. EE comes from the S259 degree estimate and rarity of O. A polynomial times 2^(−n/8) controls relative errors. QED.

## Exact corrected small census
Deduplicating every neighbor before increasing the simple edge counts yields:
```
n E O EE EO OO   #both-even complements, #mixed, #both-odd [count classes not pairs]
2 1 1 0 1 0 0 2 0
3 2 2 0 3 0 0 4 0
4 4 7 1 7 6 0 8 3
5 12 22 9 36 29 2 20 12
6 56 100 128 227 216 16 80 60
7 456 588 2363 2152 2043 196 520 328
```
The complement columns count classes G by the signs of (G, complement G); mixed includes both directions. At n=5 two classes are even together with their complements. The archived 9 even-even and 29 odd-odd counts at n=5 are correct, while n=3 has three mixed edges, not one. S259's earlier edge counter incremented before deduplication; [corrected table](https://github.com/eliottcassidy2000/each-problem/commit/a43452cef13884779a4bd2455ac9c8e7f11019cd). Its connected-component and isolate claims were unaffected. All 12751058 adjacent-transposition transitions through order seven replayed using the orientation-sign orbit BFS described in S259. For each representative use a SET of all neighbor orbit IDs, then count each unordered pair once.

## Cross-index
[Transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) distinguish a complement read from the original; [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) distinguishes physical slots from class sizes; [apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465) retains the actual marked pair. [Littlewood's strict descent SCC repair](https://github.com/eliottcassidy2000/proven-conjectures/commit/66497302e83e086934d05afaf006a4da1a0f6253) gives a different local carrier; here the two equal external contacts identify a pair of toggle targets rather than two independent moves. This is a result on graph-class adjacency, not Hamilton extrema.
