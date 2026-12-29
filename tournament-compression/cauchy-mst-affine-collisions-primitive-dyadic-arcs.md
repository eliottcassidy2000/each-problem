# A literal 16,256 bijection: affine collision parameters, ordered edges, and primitive dyadic vectors

The [S8 deterministic Prim-BFS stream collision](https://github.com/eliottcassidy2000/each-problem/commit/65975c84ab08acde744538c814a9f9f869a6a8dc) yields 16,256 disjoint byte-image pairs from positive scale t and common shift a with 1<=t and 0<=a<=255-2t. The existing [numerology entry for 16256](https://github.com/eliottcassidy2000/numerology/blob/main/16256/primitive-dyadic-inputs-and-homotopy-sphere-classes.md) independently records 16,256 primitive vectors in (Z/4)^7 from the historical [28-read E8 lift](https://github.com/eliottcassidy2000/math/blob/11fbf67da6ade54489af577efb5d4da37ccca4d9/research/gilbreath-e8-marked-readout-all-two-adic-depths.md), and the homotopy-15-sphere group order. This note gives an exact set bijection and involution for the first two quantities, not an inferred topological equivalence.

## All powers-of-two alphabets

For q=2^{k+1}, set N=2^k. The parameter region
```
P_k = {(t,a):1<=t<N, 0<=a<2N-2t}
```
has N(N-1) elements. (The positive-affine invariance of the S8 collision and same modulo-q residual rule realize one pair at each parameter even for a different q; the literal source is q=256.) Write a=2u+e with e=0 or 1. Then 0<=u<N-t. The unique map to ordered pairs of distinct k-bit vertices is
```
(i,j)=(u,u+t) if e=0; (u+t,u) if e=1.
```
It is invertible: t=|i-j|, u=min(i,j), e=1[i>j]. Hence the hidden affine pair-count is exactly the number of oriented edges of K_N. The parity switch a xor 1 (within its adjacent pair) reverses the edge.

Now express i,j as binary digit vectors of length k, take x=i xor j (nonzero), y=i, and form v=x+2y digitwise in (Z/4)^k. Its reduction mod2 is nonzero, i.e. v is primitive. Conversely recover x=v mod2 and y=floor(v/2) digitwise, then i=y,j=y xor x. This gives an exact bijection P_k -> primitive vectors, with no arbitrary ranking. **Edge reversal corresponds literally to negation of v in (Z/4)^k:** x stays fixed and y is replaced by y xor x, exactly the upper-bit flip induced by multiplying each mod-4 digit by -1. In particular the fixed-point-free involutions agree. The quotient set is the unordered edges of K_N and has N(N-1)/2 elements.

For k=7:
```
16256 = 128*127 = |primitive (Z/4)^7| = |oriented edges of K_128|,
8128 = binom(128,2) = 64*127.
```
The second number is the even perfect number because 127 is prime (Euclid's construction). Thus the abstract 16256->8128 transition is an actual signed-coordinate quotient for the MST family and the primitive-vector bank. In the historical sphere computation 16256 comes from a different group extension, with another factor-two relationship. Its same order does not identify the group extension with this involutive quotient, and no natural map from images or these vectors to exotic spheres is established.

Verified all byte-scale parameters and both signed directions in exact integer arithmetic (16,256 distinct vectors and oriented edges, zero exceptions). The earlier archive [plumbing/topology correction](https://github.com/eliottcassidy2000/math/commit/2f06a48fdae4014a1747baec57701ab152032a44) explicitly warns against turning order coincidences into identifications; the bijection here respects that limit.

This is a finite typed correspondence between an actual codec ambiguity family, complete-graph edges and the dyadic primitive register. It is not a map to homotopy sphere classes, a proof that a particular comparison code is optimal, or a proof of Gilbreath.
