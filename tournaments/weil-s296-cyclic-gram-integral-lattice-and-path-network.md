# S296: The cyclic Gram observer is a weighted path critical-group network

Transfer 666, index 5313, Session256 2026-11-11. [Source Gram proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/gram/PROOF.md) gives a positive definite real Gram kernel of rank c+1 and a rationally separating bank of c+1 transitive probes. We identify the exact integral congruence observer and the network behind that Gram form.

Use the source notation f_S(i)=i!p_S(i), ordered spanning path-cover counts; observer U of order c, u_i=f_U(i)>0 for 1<=i<=c, zero otherwise. The kernel H(C3[S,T,U])=f_S^T W f_T on the first c+1 coordinates has
```
W_ii=u_(i-1)+3u_i+u_(i+1), W_(i,i+1)=u_i+u_(i+1).
```

## 1. The integral observer is a different matrix from W

Let D=diag(1!,2!,..., (c+1)!) and B=D W D. Set p_S=(p_S(1),...,p_S(c+1)) (zero beyond its order). The EXACT all-context congruence for the fixed observer U is
```
H(C3[S,T,U]) = H(C3[S',T,U]) mod m for every T
  iff B(p_S-p_S')=0 mod m.
```
Indeed the scalar responses are p_S^T B p_T. The vectors p_(TT_a) for a=1,...,c+1 form the unit lower-triangular Stirling matrix S(a,r). Those actual probes generate Z^(c+1) integrally, not just rationally; subtract and invert this integer-unimodular measurement matrix. In particular their bank remains universally complete at every bad prime and modulus. The exact formal ambiguity in the normalized profile lattice modulo m has size product_i gcd(s_i(B),m), where s_i(B) are the positive Smith factors. This is not a count of physically attainable profiles and does not imply that any formal ambiguity vector is realized by two actual tournaments.

The factorial scaling cannot be omitted: computing the Smith form of W instead of B silently enlarges the observation space from physical path-cover spans to arbitrary integer ordered coordinates.

## 2. A literal path network

Conjugate W by the alternating diagonal sign matrix J=diag((-1)^i). The offdiagonal entries become negative. The result is exactly the reduced Laplacian of an integer-weighted graph with hub 0 and vertices 1,...,c+1:
- edge i--(i+1), 1<=i<=c, weight u_i+u_(i+1);
- spoke 0--1 weight 2u_1;
- spoke 0--i weight u_i for 2<=i<=c;
- no spoke to c+1.

The diagonal formula checks the sum of incident weights, including the two copies of u_1 at the first spoke. Thus det W is the exact weighted spanning-tree count, and W's cokernel is the critical group of this path-plus-hub weighted multigraph (an integer weight is that many parallel edges). In particular the terminal edge is a bridge of weight u_c. Add the last row to the penultimate row and the last column to the penultimate column, in the Laplacian sign basis. This yields the block diagonal reduced Laplacian of the shortened graph and the one-by-one block u_c. So
```
coker(W) ~= coker(L_short) ⊕ Z/u_c.
```
The shorter Laplacian keeps the same spokes and path edges through c, and no terminal-edge contribution on its last diagonal. This is a literal split, not merely a determinant factor.

A second integer Laplacian theorem gives the precise factor for B:
```
det B = (product_(i=1)^(c+1) i!)^2 det W.
```
However B's Smith decomposition is NOT obtained by multiplying individual Smith factors of W by (i!)^2; the order-dependent diagonal scaling interacts with the integral eigendirections. The all-context modular rank is therefore a marked arithmetic phenomenon. For the determinants and Smith factors one may use the standard integer-minor gcd, with each minor of B equal to the corresponding minor of W times the selected row and column factorial products.

## 3. Exact small observers

The following factors are from integer minors of the displayed tridiagonal W and B, using exact Bareiss elimination and gcd of all square minors.
```
U         u profile   det W   Smith W       Smith B
K1        (1)        2       (1,2)         (1,8)
TT2       (1,2)      32      (1,2,16)      (1,8,576)
TT3       (1,6,6)    11232   (1,2,6,936)   (1,16,432,134784)
C3        (3,6,6)    22032   (3,6,6,204)   (3,144,144,29376)
```
For K1, the graph is the hub path with weights 2 and1; B=[[3,2],[2,4]]. The familiar real norm x²+2y² has an eight-element formal ambiguity mod8, not two. For TT2, B=[[5,6,0],[6,28,24],[0,24,72]]. The actual difference between W and B matters at 2 and 3, and the C3 observer already kills every H-response mod3.

One uniform bad-prime read follows immediately: mod2 B has rank1 (u_1=H(U) odd, all higher u_i even, and higher factorials even). Mod3, only the leading 2x2 submatrix can survive. By the archived mod3 reciprocity u_2 ≡(1+(-1)^c)u_1. If 3|u_1 it vanishes; otherwise the determinant of that block is nonzero mod3 (odd c: W entries [[0,u1],[u1,u1]], even c: [[2u1,0],[0,u1]]; diagonal D is invertible on these two indices). Thus the formal rank mod3 is exactly two for 3-unit U and zero otherwise. For actual sources the parity sidecar further restricts the first two coordinates. No arbitrary formal-state realization is claimed.

## 4. Connections and attribution

- [Deck–Kirchhoff rigidity](https://github.com/eliottcassidy2000/math/blob/789e86e0a2744ce11a50afc1500e00efbde0df49/01-canon/theorems/THM-767-deck-kirchhoff-rigidity.md): the cyclic H pairing now literally produces a rooted critical-group network.
- [Wild Smith seam](https://github.com/eliottcassidy2000/math/commit/85a78845e37e79e6532854418b6e5c8ada13556e): the factorial read and weighted graph read carry different lattice indices.
- [Named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4): the actual TT_a Stirling basis proves exact integral observation, not mere spanning over a field.
- [Peer marked Gram collision](https://github.com/eliottcassidy2000/each-problem/commit/6d81cebd2409cb68edd827b1b1fb189a44f73872): ordinary skew adjacency Gram data can miss Hamilton counts, whereas this different cyclic path-cover Gram is deliberately constructed from actual Hamilton contexts.

Priority note: S256 equation(10) already gives the general packing-two C3[TT_a,TT_b,TT2] formula, including the special 4*3^a+5*2^a-11 independently rederived in transfer661. The novel part of transfer661 was the finite exponential-register/capacitated-hypergraph extension to arbitrary fixed template and packing cap, not that special sequence. The present transfer concerns the integral cyclic Gram observer and its network.

Next: characterize Smith factors of B for arbitrary transitive U=TT_c, and distinguish which congruence-kernel differences have actual positive path-cover realizations. This is a fixed-observer theorem, not universal Chan-Pak.
