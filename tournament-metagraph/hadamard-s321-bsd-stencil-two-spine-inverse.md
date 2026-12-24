# S321 extension: exact BSD stencil inverse, hidden-bit law and two-spine reconstruction

The archived [binary path-complement descent stencil](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/BSD_WIRING_STENCIL.md) is
```
Delta_P = Phi(B)+Phi(A) = A L + L A + L²+L
```
over F2 for row-zero tournament matrix A and the undirected Hamilton path Laplacian L of the named spine P. Here is its exact affine inverse and a minimal two-spine repair. Everything concerns the binary first-descent matrix identity, **not** elliptic curve ranks.

## One named path: exactly n−1 hidden bits

A difference X between two possible A matrices is symmetric and row-zero; each off-diagonal bit is arbitrary and fixes its diagonal by row sum. This vector space has dimension M=binom(n,2). Equality of stencil reads is precisely XL=LX. In path order, L is tridiagonal (off-diagonals 1, endpoints diagonal 1, interiors diagonal 0). The standard vector e0 is cyclic: the vectors e0,L e0,...,L^(n−1)e0 have successively one new last coordinate equal to 1. Therefore every commuting X equals f(L) for a unique polynomial of degree<n: choose it by the value of X e0, then commute along the cyclic basis. Every such polynomial is symmetric. As L1=0, row zero holds iff f(0)=0.

Hence the complete kernel is span{L,L²,...,L^(n−1)}, dimension n−1. The image consists of alternating matrices with all-ones radical: symmetry and zero diagonal follow from XL+LX, rowzero from the hypotheses. That target space has dimension binom(n−1,2)=M−n+1, equal to the rank, so the map is onto. Thus every algebraically allowed stencil has exactly 2^(n−1) possible tournament matrices without enforcing actual directed-spine readiness.

## Keeping the directed spine: exactly floor((n−1)/2) hidden bits

When P is prescribed as a directed path, all n−1 spine arc bits are fixed. For X=f(L), their entries are the adjacent off-diagonals. Reflection commutes with L and gives mirror equality, so this read has rank at most floor(n/2). It attains that rank: for L^(2j), the entry on edge i,i+1 (0-based) counts mod2 walks of length 2j in the path with a loop at each endpoint. An even-length walk between opposite parity vertices requires an odd number of loops. To touch the left endpoint and use a loop has minimum length 2(i+1), and to use the right endpoint a minimum 2(n−1−i). For j<n/2 the edge i=j−1 has exactly one such walk (go to left endpoint, loop, return), and all later edges in the first half are zero. Thus L²,L⁴,...,L^(2floor((n−1)/2)) give the triangular first-half basis, of full rank for odd n. For even n=2m these span m−1 positions with middle edge zero; L has middle entry 1 and supplies the last rank. The n=2 boundary is immediate.

It follows that every realizable one-stencil read WITH a directed spine has exactly 2^floor((n−1)/2) compatible labelled orientations. They all still have the same directed path, so the ambiguity is physical. This is not the same as an arbitrary alignment count of the merged graph.

## Two actual spines can remove every remaining bit

Use P=(0,1,2,3,...,n−1) and Q=(1,2,0,3,...,n−1). They can both be directed Hamilton paths on a tournament: the first three form a directed triangle 0→1→2→0, and 0→3 and 2→3, followed by the common suffix. (For n=3 just use the triangle.) Let L'=L_Q. If two orientations share both stencil reads, X commutes with L and L'.

For n>=4 set v=L e0=e0+e1, w=L v=e1+e2, z=L²v=e0+e1+e2+e3. The difference M=L+L' consists of the four edge Laplacians for 01,23,02,03, hence
```
M = vv^T + (z+v)(z+v)^T + (v+w)(v+w)^T + (w+z)(w+z)^T.
```
In the basis v,w,z its coefficient matrix [[1,1,1],[1,0,1],[1,1,0]] is invertible. Thus im M=span(v,Lv,L²v). X commutes with M, hence preserves this three-dimensional subspace. Since v, Lv,...,L^(n−2)v form a basis of im L by cyclicity and rank L=n−1, for n>=5 write Xv=a v+b Lv+c L²v. Preservation of X Lv forces c=0 (because L³v not in the span); preservation of X L²v then forces b=0. Therefore X acts by a scalar on all im L=1^perp. By symmetry X=a I+b J; rowzero forces a=b(n mod2). Thus the common hidden subspace is exactly span{J+(n mod2)I}, the converse bit.

For n=3, the commutator of L with L' is nonzero and L² commutes, so the dimension is one. For n=4, the commutators [L,L'],[L²,L'] are independent (row bitmasks respectively (12,0,9,5),(10,5,10,5)) and L³ commutes. Again dimension one. These match direct F2 rank checks through n=40.

Thus two such named stencil differences determine the entire tournament up to global converse, and the shared specified direction of even one spine arc removes that last bit. This is a two-line reconstruction theorem if both displayed spines are directed in the board. It does NOT say every tournament admits such a first-triple rotation, that the associated neighbor classes can be identified without labels, or that the binary descent nullity alone is a sufficient observer.

## Fresh roots

- [S20aj metagraph sequence testing](https://github.com/eliottcassidy2000/math/commit/e8d60926dd755fe8e607970074676896f64002d6): the theorem gives a labeled wiring constraint before quotienting, and does not infer scalar width or density.
- [S3 single-core signature gap](https://github.com/eliottcassidy2000/math/commit/c692d1b6397cc2f3fd8c48c7e3f858d30a4defa7): an exact path orientation eliminates part of the stencil kernel, but not all hidden arc signs.
- [S88 difference-closed AP core](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2430-from-boxeph-2026-07-18-boxeph-2026-07-18-s88-thm-101.md): the first endpoint is cyclic for L and generates the complete linear core, while a named second spine breaks the remaining symmetry.
- Peer [Gauss dyadic/odd register mixing](https://github.com/eliottcassidy2000/each-problem/commit/c07654b0bab9488d1ff1059c0cf629bf785c0d0b) and [Euclid extra-port cancellation](https://github.com/eliottcassidy2000/each-problem/commit/88018a1a334439cda3af3c43e56144cb195df691) each keep the exact missing channel. Here a second physical path gives an exact disappearance of all but one bit.
