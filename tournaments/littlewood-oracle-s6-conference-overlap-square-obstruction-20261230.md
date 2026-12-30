# Oracle S6: the conference-overlap obstruction and the two nine-clock classes

Source: [Oracle S6 regular base-path theorem](https://github.com/eliottcassidy2000/math/commit/e26244474a308c54cf913ae18a78fc6e1d855fae). Its proved claim n≥3 is correct; the broadcast's suggested equivalence with n≡3 mod4 cannot follow from regularity and the base path alone. The cyclic interval tournament supplies an example at every odd order, with the consecutive directed path. The sharp mod-four condition belongs to *double* regularity, not ordinary regularity, as in [Reid–Brown](https://doi.org/10.1016/0097-3165(72)90098-2). We give an arithmetic obstruction in the opposite, quasi-doubly-regular parity and a complete nine-vertex census.

## Theorem

Let T be regular of order n=4k+1≥5 and let c_{ij} count common outneighbors. Assume c_{ij}∈{k−1,k}; this is the standard quasi-doubly-regular condition (see [Rényi ordering of tournaments](https://combinatorialpress.com/article/jcmcc/Volume%20114/Renyi%20ordering%20of%20tournaments.PDF)). Define an undirected graph A by joining i,j exactly when c_{ij}=k−1. If A is a conference graph (strongly regular with parameters (n,2k,k−1,k)), then:
- for even k, n must be a square;
- for odd k, n−4 must be a square.

At n=9 there are exactly two quasi-doubly-regular tournament classes. One has conference overlap graph equal to the 3×3 rook graph and H=3333. The other has nonconference overlap graph and H=3357. Their Hamilton counts differ by 24, although the common-outneighbor histogram and degree sequence agree.

## Proof of the arithmetic obstruction

Let S be the skew adjacency matrix with entries +1 for arcs, −1 for reversed arcs, 0 on the diagonal. Regularity implies S1=0. For any two vertices the count of common inneighbors equals c_{ij}, so (SSᵀ)_{ij}=4c_{ij}−(n−2). The diagonal is n−1. Consequently
SSᵀ=(n−2)I+J−4A.
Row sums show that A has degree 2k. The conference intersection condition gives A²=kI−A+kJ. On the zero-sum space the two eigenvalues are (−1±√n)/2, each of multiplicity 2k (by trace and total dimension). Thus SSᵀ has nonzero eigenvalues n±2√n, each repeated 2k. The nullspace of S is exactly the constant line, as n>4. Since real skew matrices have conjugate imaginary eigenpairs, the nonzero eigenvalue product of S equals [n(n−4)]^k.

Every principal (n−1)×(n−1) skew minor of S has determinant equal to an integer square (the Pfaffian squared). Moreover adj(S) is a scalar multiple of J, because its columns and rows lie in the respective nullspaces; the common diagonal cofactor equals the nonzero eigenvalue product divided by n. Hence
`Pf(S_deleted)^2 = n^{k−1}(n−4)^k.`
When k is even, the right side can be a square only if n is a square; when k is odd, only if n−4 is a square. No coprimality assumption is required, since one exponent is even. This explains the arithmetic split between 1 and 5 modulo 8 under the *conference overlap* condition. It does not assert that every order passing this arithmetic test has a tournament witness.

## Exact nine-clock census

An outgoing row mask uses bit j to indicate i→j. The following two representatives have identical scores, c histogram (18 low, 18 high), but different overlap types.

| Type | Row masks | Automorphisms | Labeled realizations | Hamilton paths |
|---|---|---:|---:|---:|
| conference | 480,401,323,39,141,86,154,300,120 | 3 | 120960 | 3333 |
| nonconference | 480,401,323,135,45,270,58,116,216 | 9 | 40320 | 3357 |

The conference graph has rows of triangles {0,3,6},{1,5,7},{2,4,8} and columns {0,4,5},{1,3,8},{2,6,7}. Every row meets every column in one vertex, and their clique-edge sets partition all graph edges. Thus it is exactly the rook graph. The nonconference graph has just the three first triangles, so the degree and pair histogram do not recover the underlying 3×3 incidence.

Replay: build the tournament in increasing vertex order, choosing its outgoing subset among the remaining vertices to complete score 4, with earlier incoming/outgoing directions fixed. For each completed pair, test popcount(row_i & row_j)∈{1,2}; reject impossible remaining scores. This visits 2,053,091 partial states at n=9, retaining 161,280 labeled quasi-doubly-regular boards, of which 120,960 have the conference intersection condition. Direct backtracking of adjacency-preserving permutations gives the automorphism orders 3 and 9 for the displayed witnesses. Their orbit sizes 9!/3 and 9!/9 exhaust those two totals. Hamilton DP h({v},v)=1 and h(U,v)=sum_{u∈U\{v},u→v}h(U\{v},u) gives the stated H values. At n=5 the same check visits 97 states and gives 24 labeled boards, all conference-overlap.

A separate circulant census over all antipodal choices in Z_n at n=5,9,13,17,21,25,29,33 finds respectively 4,6,4,0,0,0,4,0 quasi-doubly-regular connection sets. All four at n=5,13,29 have conference overlap; none of the six at n=9 do. In particular the nine-clock conference example is genuinely noncirculant on Z9, even though the arithmetic obstruction allows 9.

The 5,13,29 pattern is therefore a rigorous square-plus-four echo, rather than numerology alone. The 9-site distinction connects the archive's [pairwise Gram versus scalar cycle counts](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), [degree-two/three signed overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), and [marked Smith splitting](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9). It does not prove the existence of five Fermat primes only, nor the general Chan–Pak conjecture.
