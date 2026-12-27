# Exact total 2-primary torsion of the physical flip Laplacian

Use the integral coinvariant lattice of labeled tournaments, with one basis vector per isomorphism class. L = sum_e(1-F_e), retaining every literal edge flip and its multiplicity. Let M=binom(n,2), N=A000568(n), and m_k be its rational eigenvalue multiplicity of 2k. The all-order binary rank theorem (see [equivariant contraction](https://github.com/eliottcassidy2000/each-problem/commit/e2c74b90d60763cf35124d2376c24948e7ee82b2)) gives rank mod 2=N/2 for n>=3. Here is an independent exact size formula for the remaining 2-primary torsion, not individual Smith factors.

## Signed Burnside spectrum

For g in S_n, let O run through its orbits on unordered pairs. Put epsilon_O=+1 if the return g^|O| fixes both endpoints of a representative pair and -1 if it interchanges them. Then
sum_k m_k t^k = (1/n!) sum_g product_O (1+epsilon_O t^|O|).
Indeed the integral Walsh monomials indexed by edge subsets diagonalize L with eigenvalue 2k, and g acts on them as the induced signed permutation. The trace counts invariant subsets, including their return signs. Over Q, coinvariants and invariants are isomorphic by averaging. This independently gives the exact multiplicities using integer partitions of n alone.

## Index of the primitive kernel

Write s_T=n!/|Aut(T)| and g0=gcd_T s_T. The left nullvector of L is the all-ones row, the primitive right nullvector is (s_T/g0). These are the unique null spaces because the cube is connected and rational quotient has the single k=0 eigenvector. The adjugate is plus or minus tau times their outer product, where tau is the gcd of all maximal minors, i.e. the order of the torsion part of the cokernel. Tracing the adjugate gives
tau * 2^M/g0 = product_{k>=1}(2k)^m_k.
Every tournament automorphism group has odd order (an involution would reverse a pair of vertices). Hence v2(g0)=v2(n!) and
**v2(tau) = sum_{k>=1} m_k(1+v2(k)) - M + v2(n!).**
Among the N-1 finite Smith entries, exactly N/2-1 are even. The total valuation and that count are computed without ever building the metagraph:

| n | N | total v2(tau) | even factors |
|---:|---:|---:|---:|
| 3 | 2 | 0 | 0 |
| 4 | 4 | 3 | 1 |
| 5 | 12 | 19 | 5 |
| 6 | 56 | 107 | 27 |
| 7 | 456 | 908 | 227 |
| 8 | 6880 | 13778 | 3439 |
| 9 | 191536 | 382533 | 95767 |
| 10 | 9733056 | 18507870 | 4866527 |
| 11 | 903753248 | 1785339822 | 451876623 |
| 12 | 154108311168 | 318419585014 | 77054155583 |

At n=4 the only even factor is 8; at n=5 five even factors have total valuation 19. Neither the simple adjacency graph nor a rational eigenbasis can determine the individual higher Smith layers.

## Asymptotic mean

As n grows, the signed Burnside contribution of nonidentity permutations has total coefficient absolute mass o(2^M/(n! log M)). Indeed a permutation moving s vertices fixes at most binom(n-s,2)+s/2 unordered pairs (the latter from transpositions); all other pair orbits have length >=2. Its edge-orbit deficit is at least s(2n-s-2)/4 >= s(n-2)/4. There are at most n^s permutations moving s, and summing the geometric bound over s>=2 is exponentially small. Signed coefficients absolute-sum at most 2^(#pair orbits). Thus m_k/N is asymptotically the Binomial(M,1/2) distribution with total variation exponentially small, including observables bounded by O(log M).

For binomial K, E[v2(K) 1_{K>0}] -> 1: each fixed modulus 2^r becomes uniform by the root-of-unity filter. Uniform tail control follows from unimodality: probability on any arithmetic progression of modulus d is <=1/d+2 max_k P(K=k), and the latter maximum is O(M^-1/2). Sum for r up to log_2 M and then let the lower cutoff grow. Consequently v2(tau)/N -> 2 and the mean valuation conditional on an even finite Smith factor tends to 4. This is not a description of the limiting distribution; it determines only its first moment.

## Next layer, separate map

Write D=bar L. The established kernel=image gives the Bockstein B: ker D -> coker D, x -> [L lift(x)/2]. Its rank counts exact valuation-one finite Smith entries. Choose a lift of a paired basis with columns (e_i,L e_i); in this basis L has blocks [[0,A],[I,B0]], both A,B0 even. Integral row/column operations reduce L over Z_2 to I plus A, so the higher Smith layers are those of A/2 shifted by one. This is a marked transfer, not a claim that eigenvalues of A determine its Smith form. Equivalently rank(B)=rank(D_1 D_2) where D_j is the j-th elementary symmetric polynomial in the commuting binary (1-F_e): L^2/2 = L+sum_{e<f}(1-F_e)(1-F_f) integrally, so L^3/2 reduces to D_1 D_2. On coker D_1 the induced D_2 squares to zero; hence exact valuation-one count <=N/4.

Archive lenses: [metagraph Smith diagram and weighted tree complexity](https://github.com/eliottcassidy2000/math/commit/35900f5184070c671727ac058aaa8a5d20d82f02), [integral flip Smith jets](https://github.com/eliottcassidy2000/math/commit/08451b3b896b2643dbd314cd86162c73554cad95), [Walsh spectral comparison](https://github.com/eliottcassidy2000/each-problem/commit/084f23123f9f75d562bb496aab134b6de3e45a8e). The invariant is total 2-primary index, with stationary orbit-size marks retained. Individual higher layers remain an open calculation.
