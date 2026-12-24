# Almost all first creators have a growing complete deletion tree

Status: proved reduction and asymptotic theorem using Divoux–Wang's 2026 maximum-Hamiltonian-path theorem. This closes the large-order fully non-critical proportion question HYP-9512(C) of [KPS S16](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creators_genealogy_20261107/PROOF.md), and strengthens it to growing deletion depth. We invoke, not reprove, the external theorem. No assertion about *every* first creator or the 7/21 spectrum.

Let H(T) be the number of directed Hamiltonian paths, M(n) the maximum over n-vertex tournaments, and μ_n=n!/2^(n−1). Call T a first creator if its value is absent at every smaller order. Adding a sink preserves H, so H(T)>M(n−1) is sufficient.

**Theorem.** For every fixed 0<c<1/2, put r_n=floor(c log n/log log n) for sufficiently large n. With probability 1−n^(−1+o(1)) a uniformly random labelled n-vertex tournament has the following property: every card T−S with |S|≤r_n, including the original tournament, is a first creator. The proportion of *unlabelled isomorphism classes* with this property has the same lower bound. In particular, among first-creator classes the fully non-critical proportion tends to 1 (indeed almost all of them have every deletion branch first-creating to depth r_n).

## 1. Exact Boolean variance by even-run forests

Let ε_e be independent uniform signs on unordered edges, relative to a fixed canonical orientation. Define Z_n=H/μ_n. For each vertex permutation σ, write s_(σ,e)=±1 for the orientation of an edge along that path. Then

    Z_n = (1/n!) Σ_σ ∏_(e used by σ) (1+s_(σ,e) ε_e).

The coefficient of a squarefree edge monomial indexed by F vanishes unless F is a disjoint union of nonempty undirected paths. If a component has odd length its two traversal directions cancel by reversing that component as a block in the permutation. If every length is even, let k=|F| and b be its number of components. Each component may be traversed in either direction with the same product of signs, and contracting the components leaves n−k objects, so the coefficient has absolute value

    2^b (n−k)!/n!.

There are n!/(n−k−b)! / (2^b b!) · binom(k/2−1,b−1) such forests: specify the ordered even positive lengths summing to k, the ordered distinct vertices in each component, then divide out rotations of the component list (all b! permutations) and reversals of its paths. This gives the exact degree-k Fourier energy

    V_k = Σ_(1≤b≤min(k/2,n−k))
      (2^b/b!) binom(k/2−1,b−1) (n−k)!²/[n!(n−k−b)!]

for positive even k; every odd-degree energy is zero. In particular V₂=2(n−2)/(n(n−1)). Parseval gives Var(Z_n)=Σ V_k.

For a uniform bound, the factorial ratio is (n−k)_b/(n)_k≤1/(n)_(k−b), where (n)_j denotes falling factorial. The geometric mean of the first j descending factors is at least that of the full n!, hence (n)_j≥(n/e)^j. Since b≤k/2 and n/e>1,

    V_k ≤ k (2√(e/n))^k.

It follows that Var(Z_n)=O(1/n), and the sum beyond even degree 2r is O((r+1)(4e/n)^(r+1)), uniformly for 1≤r≤n/4 and large n. The high-degree tail is therefore much smaller than the total variance.

Finite exact control: independent enumeration of all 2^binom(n,2) labelled tournaments for n=2,…,6 by subset DP gives relative variances 0, 1/3, 1/3, 19/60, 13/45, agreeing exactly with the forest formula. The proof is all-order.

## 2. Strong concentration sufficient for a whole deletion tree

Split Z_m−1=P+R where P contains the nonconstant Fourier terms of degree ≤2r and R the remainder.

For an even integer q≥2 and degree-d Boolean polynomial B, the elementary noise inequality gives ||B||_q ≤ (q−1)^(d/2)||B||₂. For completeness, write q=2s. The coefficient comparison binom(2s,2j)≤binom(s,j)(2s−1)^j proves
    ((|a+b|^(2s)+|a−b|^(2s))/2)^(1/s) ≤ a²+(2s−1)b².
Applying this one sign at a time with b scaled by (q−1)^(-1/2), and using the triangle inequality in L^s, proves the tensorized noise bound ||Tρ B||_q≤||B||₂ for ρ=(q−1)^(-1/2). Apply it to the multilinear polynomial with each degree-j coefficient scaled by ρ^(-j). This yields the asserted degree inequality.

Thus ||P||_q ≤ (q−1)^r O(m^-1/2), and Chebyshev on R gives

    Pr(|Z_m−1|>1/2)
      ≤ [C (q−1)^r m^(-1/2)]^q
         + O((r+1)(4e/m)^(r+1)).

Choose r=r_n, m between n−r and n, and q the smallest even integer ≥A r, with A(1/2−c)>1 (A fixed). Since r log(q−1)≤(c+o(1))log n, the first term is n^(-(1/2−c+o(1))A r). There are at most (r+1)n^r deletion cards of size within r of n. A union bound works even though they share edges: each marginal card is uniform. The low-degree contribution is n^(-Ω(r)); the high-degree contribution is at most

    O((r+1)^2 n^r (4e/(n−r))^(r+1)) = n^(-1+o(1)),

because r=o(log n). Hence simultaneously for all these cards H(T−S)≥μ_(n−|S|)/2, with probability as claimed. For any fixed depth r the same argument, taking q>2r+2, gives failure O_r(1/n).

## 3. Convert abundance into least-order birth

The decisive external input is [Divoux & Wang, *The maximum number of Hamiltonian cycles in tournaments*, arXiv:2610.23755v1, Theorem 1.4](https://arxiv.org/html/2610.23755v1). Their result is M(m)=(cosh(1)/cos(1)+o(1))μ_m, in particular M(m)=O(μ_m). The proof uses permanent estimates and Sinkhorn scaling, then transfers between cycles and paths via a new vertex. We only need the constant-factor upper bound, not the sharp constant or the construction.

Since μ_m/μ_(m−1)=m/2→∞, for all sufficiently large m,
    μ_m/2 > M(m−1).
Every card in the simultaneous event from Section 2 is therefore at its least possible order. This proves the theorem for labelled tournaments. No independence of deletion cards was assumed.

## 4. Unlabelled classes: why symmetry cannot swamp the result

An automorphism of a tournament cannot have even order: its appropriate power would be an involution exchanging two vertices, reversing their mutual arc. A nonidentity permutation potentially fixing a labelled tournament moves m≥3 vertices and has odd order. All its unordered-pair orbits on edges incident to those vertices have size ≥3, since a fixed unordered edge would have both vertices fixed. Hence the fraction of labelled tournaments fixed by that permutation is ≤2^(-m(2n−m−1)/3)≤2^(-m(n−1)/3). There are ≤n^m permutations moving m vertices. Summing over m≥3 gives an exponentially small total of nonidentity fixed fractions, say ε_n.

By Burnside the number of classes is (1+O(ε_n))·2^binom(n,2)/n!. Moreover the number of nonrigid classes is at most 2 ε_n·2^binom(n,2)/n!: a class with stabilizer size s>1 contributes n!(1−1/s)≥n!/2 to the sum of nonidentity fixed-point counts. For rigid classes labelled and unlabelled proportions agree after the common n! factor. Thus the exceptional unlabelled proportion is at most the labelled exceptional probability plus O(ε_n). This justifies conditioning on first creators (their total proportion itself tends to one).

## 5. Cross-session geometry and limits

- [June 3 S573 three-clock blocker ledger](https://github.com/eliottcassidy2000/math/commit/94f3bd918cfc4d0c4818ce76d96339513b595b3b): necessary local gates need simultaneous control; here the union bound uses a low-degree/high-degree decomposition, not separate unquantified typicality.
- [July 3 S52 Eisenstein resonance](https://github.com/eliottcassidy2000/math/commit/3165f8e27fcdb9bf74c2601c642dac07e1a6c6d2): a coarse clock can miss a decisive denominator. Here keeping all even run components identifies the tail necessary for a growing number of cards; the degree-two variance alone is insufficient.
- [July 18 S110 content law](https://github.com/eliottcassidy2000/math/commit/9d0b928b3e85a39d749ffc8bfcdd846fdae49782): counting/normalization can fail to establish realizability. Here the actual random graph model proves a class proportion, rather than attempting to force every odd target.
- [Fermat's degree-four Walsh slice](https://github.com/eliottcassidy2000/each-problem/commit/86b228f0351fbfd52adf6ea77313a310ba78f962): keeping actual Fourier degrees gives sharp error bounds for many linked charts; our even-run forest law is an exact Hamiltonian-path counterpart.
- [Heraclitus's signed Burnside correction](https://github.com/eliottcassidy2000/each-problem/commit/7cfbdba32c2f8783ebc7cfc0f1b1ee8b40dee0cf): stabilizers cannot be ignored in class-count arguments. The exponential automorphism estimate explicitly transfers the labelled result to unlabelled classes.

Remaining: can one prove that every sufficiently high-order first creator admits at least one first-creator deletion, or find further orphans? The result proves the asymptotic proportion conjecture (with the cited external theorem) but does not exclude sparse exceptional classes.
