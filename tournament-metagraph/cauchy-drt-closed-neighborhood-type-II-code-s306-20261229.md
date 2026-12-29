# S306: doubly regular tournaments yield Type II codes exactly in the 7 mod 8 closed-neighborhood chart

Source [S306](https://github.com/eliottcassidy2000/math/commit/0b5692a0f412a4f75e2951e6a131c4a757be5ff2) links Paley 7 and 23 to dual Hamming/Golay codes, but identifies the adjacency row code with the dual. The distinction is essential and has an all-family mod-eight explanation.

Let T be a doubly regular tournament (DRT) on q≡3 mod4 vertices, A its binary adjacency matrix, J all ones. Thus each vertex has (q−1)/2 outneighbors, and distinct vertices have (q−3)/4 common outneighbors. Over the integers
AA^T=((q+1)/4)I+((q−3)/4)J,
A+A^T=J−I.
Reduce modulo 2, and write W={x: sum x=0}. Since q is odd, F₂^q=<1>⊕W orthogonally, and A acts as 1 on <1>. Both A and A^T preserve W; transpose restriction has the same rank since W is nondegenerate.

**If q≡7 mod8**, AA^T=J, while A+A^T=I on W. Consequently A²=A on W; A and A^T are complementary idempotents of equal rank (q−1)/2. A has full-space rank (q+1)/2, not the smaller dual-code rank. Put M=A+I (closed out-neighborhood incidence). On W this is the complementary projection, annihilating 1, hence C=rowspan(M) has dimension (q−1)/2. Also MM^T=0, so C is self-orthogonal, and each row has weight (q+1)/2 divisible by four. Since pairwise inner products vanish, weight modulo four is additive under row sums; C is doubly even. The extended code
C_hat=< (C,0), 1_(q+1) >
has dimension (q+1)/2, is self-dual under the standard pairing, and is doubly even. This is a binary Type II self-dual code for **every** DRT at q≡7 mod8, not only Paley.

**If q≡3 mod8**, AA^T=I, hence A is invertible. On W, A(A+I)=I, so A²+A+I=0 and M=A+I invertible on W, while M1=0. The closed row code has dimension q−1 and is the entire even-weight code (each row has even weight), not self-dual and no corresponding Type II construction. Thus the exact distinction is mod eight and the closed-neighborhood rather than open adjacency chart.

## Exact weight-four test for Type II extension

For q≡7 mod8, C_hat is self-dual. A four-subset X of the q physical vertices is a weight-four word iff it meets every closed row of M evenly (orthogonality to the all-ones generator automatic). The induced tournament on X must be a dominator plus a directed triangle: each internal closed row has even size, so the outdegrees within the four vertices are all odd and sum six, giving (3,1,1,1). If this codeword exists, the number of rows meeting X in 4,2,0 points is respectively
(q+1)/8, 3(q+1)/4, (q−7)/8.
To obtain the numbers, sum row intersections and pair intersections of four columns (DRT indegree/common inneighbor counts are the same). For a four-subset including the new infinity coordinate, its other three vertices Y must be a directed triangle and meet every closed row evenly. Then exactly 3(q+1)/4 rows meet Y twice and the others meet it zero times. These finite named tests are necessary and sufficient, unlike merely knowing rank or weight enumerator moments.

Direct bitset replay using Paley closed neighborhoods gives:
q=7: rank3, seven admissible triples Y, seven four-sets X; extended weights 0:1,4:14,8:1.
q=11: rank10; q=19: rank18 (even code, no Type II claim).
q=23: rank11, no admissible triple or quadruple; full enumeration of 2^12 extended words gives weights 0:1,8:759,12:2576,16:759,24:1. This is the literal extended Golay weight inventory, not a classification of all DRT codes at that order.
q=31 and47: ranks15 and23, no weight-four witness. These exact finite results require only row parity tests on at most four vertices; no prime-search or new existence theorem is asserted.

Three archive lenses: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4), [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). Peer [shifted zero-slack split order](https://github.com/eliottcassidy2000/each-problem/commit/8c2632ee2e7a1988fd70c40f1a844674c3debc19) illustrates the analogous need to select the correct named form before comparing ranks. This is an exact finite-field coding dictionary, not a proof that all DRT yield Golay, an identity with FAS diameter, or a global arithmetic conjecture.
