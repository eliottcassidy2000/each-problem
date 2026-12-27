# Transfer 940 — Sharp skew-commutant maximum, exact flatness failure, and the exceptional 243

Source [Kind-Pasteur S13](https://github.com/eliottcassidy2000/math/commit/71ba4d8b34225be14690a907cf47c064658fb26b), which conjectured commutant maximality and the Hamiltonian spectral flatness principle and explicitly asked about 243=3⁵. The commutant question has a short all-order answer, the flatness conjecture already fails at nine, and the 243 echo has a precise number-theoretic explanation.

## 1. Commutant upper bound and equality classification

Let S be the signed tournament matrix, with ±1 off-diagonal, skew-symmetric, diagonal zero. Every even principal minor is nonsingular: modulo 2 its matrix is I+J, and its square is I because the order is even. Thus S has rank n for n even and n−1 for n odd (an odd-dimensional real skew matrix is singular).

Put m=floor(n/2), e=n mod 2. In the orthogonal skew normal form, positive spectral frequencies occur with multiplicities m_1,...,m_r summing to m. The real matrix commutant has dimension
```
e+2Σ_i m_i² ≤ e+2m².
```
One can complexify the real linear equations XS=SX; over C the eigenspaces have multiplicities e and m_i for the two signs of each frequency, which gives the formula. Equality holds precisely when all nonzero frequencies are equal. If not, the integer partition bound sharpens to e+2[(m−1)²+1] (m≥2), a commutant gap at least 4(m−1) below the ceiling.

For odd n, equality entails frequency sqrt(n) from tr(S²)=−n(n−1). If u is a unit kernel vector, S²=−nI+n uuᵀ. Its diagonal −(n−1) gives u_i²=1/n for every i. A diagonal sign conjugation switches all u_i to +1/√n. The switched tournament satisfies S'²=−nI+J, exactly the doubly regular condition. Conversely every diagonal sign switch of a DRT attains equality. Thus the maximum is attained at every order admitting a DRT, not uniquely by a Paley board and not necessarily by a regular board before switching. For n≡1 mod4, equality is impossible, since a DRT must have n≡3 mod4 (apart from the singleton).

For even n equality means S²=−(n−1)I, a skew conference matrix. After switching to make a distinguished root a source, write S=[[0,1ᵀ],[-1,B]]. Squaring gives exactly B1=0 and B²=−(n−1)I+J. Hence equality at even n occurs iff a DRT of order n−1 exists; adjoining a source to that DRT gives the reverse construction. This also covers n=2 with singleton convention. These are full equality classifications for the commutant ceiling; they do not assert DRT existence at all admissible orders.

The Cartan split *inside this centralizer* is also exact: real skew commuting matrices have dimension Σ m_i² (unitary Lie algebras on frequency spaces); symmetric commuting matrices have dimension e+Σ m_i² (Hermitian blocks and the possible one-dimensional real kernel). At the DRT ceiling the dimensions are m² and m²+1. Thus for Paley23 the 243 dimensions split as 121+122, not as a generic 3⁵ symmetry group.

## 2. Same equality class for the quartic moment, but not for Hamilton paths

The sum of squared positive frequencies is n(n−1)/2. Cauchy–Schwarz gives tr(S⁴)≥n²(n−1) for odd n, or ≥n(n−1)² for even n, with equality iff the commutant ceiling is attained. This proves the spectral-flatness equivalence for *two spectral* invariants only. It does not prove a Hamiltonian extremum.

For a regular odd tournament and i≠j, let B_ij be the number of common out-neighbors (equal to the common in-neighbor count), then S²_ij=n−2−4B_ij. The row sum is zero, so the off-diagonal entries in each row sum to n−1. This corrects the archived expression 5−4B, which is special to n=7.

If n≡3 mod4, write S²_ij=1+4t_ij, Σ_(j≠i)t_ij=0, giving
```
tr S⁴ = n²(n−1)+16Σ_(i≠j)t_ij².
```
If n≡1 mod4 write S²_ij=−1+4t_ij, Σ_(j≠i)t_ij=(n−1)/2. Then
```
tr S⁴ = n(n−1)(n+4)+16Σ_(i≠j)t_ij(t_ij−1).
```
The last terms are nonnegative for integers of either sign. Equality on the second lane is equivalent to every common-out-neighbor count being one of the two nearest integers to (n−3)/4, with exactly half of each per row. This is a precise near-DRT criterion for regular boards.

The source asks whether minimizing tr(S⁴) characterizes maximizers of H on regular n=9. It does not. The two regular row-mask arrays
```
A=(210,456,163,389,270,27,60,368,101)
B=(464,325,417,135,270,27,60,114,232)
```
both attain the theoretical quartic minimum 936, but H(A)=3333 < H(B)=3357. Both have degree 4 at every vertex. In fact a complete regular-order-nine coverage gives:
```
tr(S⁴)     attained H among regular boards
936        3333,3357
1000       3299
1064       3275,3281
1128       3255,3297,3303
1320       3243,3249,3255,3279
1512       3159
1576       3255
2088       3267
```
The regular maximum 3357 is one quartic minimizer, but not every minimizer is a Hamilton maximizer. Quartic ordering is not even monotonic (2088 has higher H than 1512). This also follows at n=7 from the archive's two nonminimum rows, but n=9 refutes its actual minimizer iff maximizer statement.

Complete coverage recipe: from all 456 order-seven isomorphism representatives enumerate each of 128 one-vertex contacts. Keep every 8-site resulting board with outdegrees in {3,4}; complete to a regular 9-site board by directing each degree-3 vertex toward the new vertex and each degree-4 vertex away from it. Exactly four vertices have degree 3 because the degree sum is 28. Every regular order-nine board arises up to relabeling by deleting two vertices and reversing this process. This gives 836 extension presentations (duplicates allowed), evaluated via literal Hamilton subset DP and integer S² squares. Among the 32 presentations at quartic 936, 24 give H3333, 8 give H3357. These are presentation counts, not isomorphism multiplicities.

## 3. Why 23 really is exceptional for a power of three

For a DRT of order n≡3 mod4, write m=(n−1)/2. Its maximal commutant dimension is 1+2m². When is this a positive power of three? Equivalently
```
m²=(3^a−1)/2, a≥1.
```
For a=1, m=1 so n=3. For a=2, m=2 gives n=5, which cannot be a DRT. For a>2, invoke the classical Ljunggren theorem on square repunits: the positive solutions of (x^a−1)/(x−1)=y² with x>1,a>2,y>0 are (x,a,y)=(7,4,20),(3,5,11). See the discussion of the square case in [Bugeaud, Hanrot and Mignotte, On the Nagell–Ljunggren equation](https://irma.math.unistra.fr/~bugeaud/travaux/PredaYann1.pdf). At x=3 this gives a=5,m=11,n=23. Both admissible orders 3 and 23 have Paley DRTs. Consequently **the only DRT orders with commutant dimension a power of three are 3 and 23**. This includes all DRTs at those orders, not just Paley, and it is a deduction from an established Diophantine theorem rather than a new proof of Ljunggren. The exceptional number 243 is genuinely singled out by the repunit-square equation, not by a limited scan or the number 7.

Archive lenses: [spectral blindness and kurtosis](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/07-reflections/spectral-blindness-and-kurtosis.md), [degree-six cospectral theta effect](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), [old cyclotomic clock correction](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), and [metric chart rank](https://github.com/eliottcassidy2000/each-problem/commit/12fe26d6db2e3a87b945d12d8ad7c72d7e0586d2). Gauss's [Euclidean sign realization](https://github.com/eliottcassidy2000/each-problem/commit/159a2e05a1bed197761637573bcf17d3fc42b249) likewise makes equality a concrete spectral condition, not a numerical analogy. No claim about trained attention or general Hamiltonian maximizers follows.
