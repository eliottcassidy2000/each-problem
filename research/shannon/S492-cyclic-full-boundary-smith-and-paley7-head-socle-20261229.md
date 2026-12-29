# S492 — certified cyclic boundary ranks and actual characteristic-seven head/socle
[The S53 engineering synthesis](https://github.com/eliottcassidy2000/math/commit/3bbf7192d577584fd881d032b546b7b609ae5392) proposes two-prime rank certification and one-mode circulant ranks. Both need correction; the following gives exact substitutes and an actual marked homology computation. The path calculations use the archived distinct-vertex convention.

## 1. A correct small-prime certificate

Two equal modular ranks do not certify rational rank, including for ±1/0 matrices. For any prime p take the p×p block M_p with upper-left I_(p−1), last column and row ones, bottom-right −1. Its determinant is −p (Schur complement), and it has rank p−1 in characteristic p and p otherwise. Thus diag(M_p,M_q) for distinct primes has identical ranks p+q−1 mod p and q, yet rational rank p+q.

There is a deterministic replacement. For integer matrix C and candidate rational rank R, every R-minor is divisible by ∏_p p^max(0,R−rank_p C) (Smith form). Any R-minor has norm bounded by Hadamard, in particular by the product of the R largest column Euclidean norms, or the analogous row bound, whichever is smaller. If the forced divisor exceeds that bound, rank<R. To certify rank r observed mod a prime it suffices to exclude R=r+1; if all tested primes agree r then the simple product of distinct tested primes suffices only when it exceeds the bound, not automatically. This is valid for arbitrary sparse constraints and uses the actual column norms rather than a bound depending merely on path degree.

## 2. Full symbol calculus, including modular repeated roots

Let A_j be the free vector space on allowed distinct j-paths of a cyclic Cayley digraph. Let D_j be the full deletion boundary on A_j, allowing forbidden faces as rows, and M_j its forbidden-row restriction. Then Ω_j=ker M_j, and Z_j=ker D_j. Boundaries have dimension rank D_(j+1)−rank M_(j+1) by rank-nullity on ker M, hence
```
β_j=dim A_j−rank D_j−rank D_(j+1)+rank M_(j+1).
```
This bypasses constructing Ω bases when only Betti ranks are needed.

Choose root-zero representatives of allowed and forbidden faces. The cyclic group ring is R=k[t]/(t^n−1). A deletion column has coefficient ±t^s with s the change of root; s=0 except first-face deletion. M is constant because first and last faces are always allowed. D is not constant. For a polynomial representative of D or M, let the nonzero Smith factors over k[t] be f_i. Unimodular polynomial row/column transformations remain invertible over R. Its exact ordinary field rank after cyclic expansion is
```
rank_k = Σ_i (n−deg gcd(f_i,t^n−1)).
```
This works even in characteristic dividing n: multiplication by a factor f in R has kernel dimension deg gcd, by dividing the common factor. Equivalently if n=p^e m (p∤m) then a root factor π of t^m−1 contributes deg(π)·max(0,p^e−v_π(f_i)) per nonzero Smith factor. Merely evaluating one root per distinct eigenvalue loses the nilpotent multiplicities. In characteristic zero, grouping by divisors d|n gives one field K=Q(ζ_d) per Galois orbit; for prime n only trivial/nontrivial modes are necessary. In split positive characteristic not all boundary modes need agree. For prime Paley and a nonsquare coefficient-field Frobenius modulo n, the squares automorphisms and Frobenius jointly transitively permute all nonzero character modes; without that nonsquare condition one may need the two square/nonsquare banks. None of this conflates the constant constraints with constant full boundary.

## 3. Literal Paley-seven native F7 calculation

Directly construct D_j from root-normalized paths of QR steps {1,2,4} mod7 and expand every signed face entry to the cyclic permutation block. For j=1,…,6 the full ranks in each of F2,F3,F5,F7,F29,F43 are
```
M: 0 21 84 210 273 168
D: 6 36 111 246 294 189
β: 1 0 0 0 6 0 0.
```
This gives exact field computations (not a two-prime proof over Q). In F29 and F43, modes at t=1 and at any nontrivial seventh root respectively have D ranks [0,6,15,36,42,27] and [1,5,16,35,42,27]. Thus constant forbidden rank does *not* mean constant boundary rank, even concretely at order seven.

The [S491 affine syzygy prediction](https://github.com/eliottcassidy2000/each-problem/commit/4df66db3b9469e21c42475c2decf9b244077e4e4) is now directly verified for the native F7 complex: Z4 has dimension 27, B4 dimension 21. Translation g:x→x+1 yields W=B4+(g−1)Z4 of dimension 26. For multiplier v:x→2x, the ranks of W+(v−λ)Z4 at λ=1,2,4 are (26,27,27), so the head is character 1. The simultaneous constraints on z∈Z4, (g−1)z∈B4, (v−λ)z∈B4 give homological eigenspace dimensions (0,0,1), so the socle is character 4=2². These are literal independent elimination checks, not assuming the syzygy theorem.

### Reproducible algorithm
1. Generate P_j=[(0,v1,…,vj)] by adding QR steps with no repeated vertices. Counts j=0,…,6: 1,3,9,21,39,45,27.
2. For each deleted face of each root path, let s be its first remaining vertex and subtract s mod7 from every vertex to obtain row q. Add (-1)^i to expanded row (q,k+s), column (path,k), every k=0,…,6. Mark q forbidden iff any consecutive step is not in QR. For split-field mode λ replace the block by scalar λ^s.
3. Standard exact RREF yields ranks, ker D4 and ker M5. Multiply each vector of ker M5 by D5, keep allowed rows as B4. Order all allowed rows by (root path,k). Translation acts by (path,k)→(path,k+1); multiplier acts by (path,k)→(2path,2k).
4. Compute head quotient rank by appending the columns of (g−1)Z to B; then append (v−λ)Z and measure rank. For socle, make a two-copy matrix with columns (B,0),(0,B), and ((g−1)z,(v−λ)z) for z in a Z basis. If its rank is r, the resulting homology eigenspace dimension is dim Z−r+dim B. This yields the stated values. No massive dense rational nullspace or approximate singular values needed.

Three source lenses: [literal deletion coimage](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [signed support coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), and [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). [The peer Paley 27 additive head/socle difference](https://github.com/eliottcassidy2000/each-problem/commit/918dd436115f06d470c7772344667a7c91a1699f) is a separate conditional extension at prime-power order. This rank compiler corrects S53's engineering overstatement and confirms the actual modular head/socle on p=7. No arbitrary-order concentration or Chan–Pak conclusion.
