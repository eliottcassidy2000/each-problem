# Transfer 1505 — exact support-ranked fugacity compiler without a conflict-graph census

Source [Opus S25, 2026-04-05](https://github.com/eliottcassidy2000/math/commit/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0). The archived conflict-graph recursion is correct but the implementation conflates cycles with supports; its displayed six-site score (3,3,3,3,3,3) is impossible in a tournament (score sum must be 15), and its H=78 is even. The following is an exact replacement for the odd-cycle packing polynomial on *all induced subsets simultaneously*, with no need to construct the large conflict graph.

Let V be n named tournament sites; C(U) count distinct simple directed odd cycles having support exactly U (up to rotation), zero if |U|<3 or even. In R=Q[x_v:v∈V]/(x_v²:v∈V), set X_S=∏_{v∈S}x_v and D=diag(x_v). Then
P(z)=exp(z Σ_U C(U) X_U)
is the exact-support packing polynomial: [X_S z^k]P counts unordered packs of k disjoint odd cycles on support S. Indeed terms with intersecting supports vanish in R and the k! orderings of a disjoint pack cancel the exponential denominator. The ordinary OCF of T[W] is Σ_{S⊆W}[X_S]P. In particular at z=2 it is H(T[W]) for nonempty W.

There is equivalently an exact determinant identity in R[z]:
P(z) = (det(I+DA)/det(I−DA))^{z/2}.
Both determinants have constant term1 and nilpotent corrections, so formal rational powers via logarithm and exponential terminate. For a matrix M with nilpotent entries, log det(I−M)=−Σ_{k≥1}tr(M^k)/k (formal power series, then truncate). In the squarefree ring a nonzero term of tr((DA)^k) is precisely a closed directed walk with distinct sites. Each simple cycle is counted k times, with support monomial. Subtracting determinant logarithms cancels even k and gives twice the odd-cycle sum. At z=2 the ratio is literal, requiring no formal fractional power. This identity does not treat directed-cycle reversal as a valid path.

## Ranked zeta compiler

The coefficients C(U) can be computed by subset path DP: for each minimum site r, use only sites ≥r, count paths starting r with given exact support and end, and close back to r. This counts each directed cycle exactly once and costs at most O(n³2^n) arithmetic operations (indeed the minimum-site geometric bound improves this). For every W⊆V and j define
B_j(W)=Σ_{U⊆W, |U|=j} C(U).
These ranked zeta transforms cost O(n²2^n). Put B_W(t)=Σ_j B_j(W)t^j, and compute all Q_k(W,t)=B_W(t)^k modulo t^(n+1), k=0,...,⌊n/3⌋. Repeated univariate convolution costs O(n³) integer operations per W. Its coefficient of t^d counts ordered k-tuples of cycles in W with total support size, counting repetitions, d. Now for each k,d do an ordinary subset Möbius transform over W:
M_{k,d}(S)=Σ_{W⊆S}(−1)^{|S\W|}[t^d]Q_k(W,t).
By inclusion-exclusion this counts ordered k-tuples whose UNION of supports equals S; all tuples with smaller union cancel. Set d=|S|. Since the union and total cardinalities are equal, the tuple is disjoint. Therefore M_{k,|S|}(S)/k! is the exact desired coefficient. All divisions are exact in integers. A final zeta transform produces the ordinary fugacity polynomial on each induced W. The k,d collection has O(n²) arrays, hence Möbius stage O(n³2^n) arithmetic operations and O(n²2^n) integer storage (or stream batches). This is an arithmetic-operation count, not a bit-complexity bound; integer sizes grow with n.

At n=5 a given five-site set can contribute several distinct cycles; C(U) retains that multiplicity, unlike a set-only conflict graph. The final answer can also be checked via the elementary rooted recurrence
I_W(z)=I_{W\{v}}(z)+z Σ_{U⊆W,v∈U} C(U)I_{W\U}(z).
The recurrence partitions each pack according to whether it uses v, and if so its unique containing cycle. At z=2 it agrees with the independently computed Hamilton-path DP, as Rédei–Berge guarantees.

Three archive lenses: [S25 broken conflict-graph enumeration](https://github.com/eliottcassidy2000/math/commit/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). Peer [named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) uses the squarefree logarithm; the determinant ratio retains the entire disjoint odd-cycle pack polynomial rather than only individual cycle incidences. No polynomial-time exact counting or Chan–Pak claim.

Finite replay: 120 seeded tournaments (20 at every order 3–8; directed edge bits from 32-bit LCG), 9,960 nonempty induced subsets. Ranked-zeta, rooted recurrence and direct Hamilton/path subset DP agree in every coefficient and all evaluations at z=2. Independent proof review PASS: nilpotent determinant ratio, exact union extraction, arithmetic/storage bounds.
