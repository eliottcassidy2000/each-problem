# S292: The seven-coordinate coloured-core observer has an exact integral lattice and a universal seven-query bank

Transfer 662, index 5309, Session252 2026-11-11. [Source algebra proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/algebra/PROOF.md) proves the signed antipode, seven-dimensional rational carrier and composition. Its exhibited basis has determinant -48. The extension below identifies the full integral span, with a smaller determinant basis, and the complete residue observer (including the bad prime 2).

Notation follows source: s=(d,e,u,u',v,v',q), with e=d+K(1), u=O(1), u'=O(-1), v=I(1), v'=I(-1), q=J(1)+J(-1). The response is
```
F(A,B)=d*(g(A)+g(B)-1)+e*A*B+v*A-v'*(A mod 2)+u*B-u'*(B mod 2)+q.
```

## 1. Exact state-span Smith form

Let L be the integer span of the actual seven-tuples of all nonempty coloured cores. Then
```
L = { s in Z^7: e,q,u-u',v-v' are even }.
```
Necessity: e is the sum over all vertex subsets of H(S)H(V-S), each summand odd (Redei parity, including H(empty)=1), and there are 2^n summands. For u-u' and v-v', sign evaluation subtracts twice the odd-length paths; q adds twice the even-length paths. These four constraints have independent index 16.

For sufficiency use normalized coordinates
```
(d,E,u,U,v,V,Q)=(d,e/2,u,(u-u')/2,v,(v-v')/2,q/2).
```
The seven actual normalized states below have determinant -1 (in displayed row order). Row masks use outgoing bits and cuts use apex-out-set bits. All cores used here are transitive, of order at most three.
```
rows     cut   normalized state
[0]       0    1,1,0,0,1,1,0
[0]       1    1,1,1,1,0,0,0
[0,1]     0    1,2,0,0,3,2,0
[0,1]     1    1,2,1,1,1,1,0
[0,1]     2    1,2,2,1,2,1,1
[0,1]     3    1,2,3,2,0,0,0
[0,1,3]   1    1,4,1,1,3,2,0
```
Thus they span every integer normalized state. Undo the normalization to obtain index 16, Smith factors 1,1,1,2,2,2,2, not 48. The source's determinant-48 basis was a correct rational minimality witness but generated an index-three sublattice of the full state lattice. There is no extra mod-three linear state-span condition. This statement is about formal integer linear combinations, not actual realizability of all lattice points. In particular actual d is always positive odd.

## 2. The complete named query bank

For normalized states the response becomes
```
F(A,B)=d+2[ d*(g(A)+g(B)-2)/2 + E*A*B
                +v*floor(A/2)+V*(A mod2)
                +u*floor(B/2)+U*(B mod2)+Q].
```
Here g is always odd. Use the seven address pairs
```
(0,0),(1,0),(2,0),(3,0),(0,1),(0,2),(1,1)
```
and write f_ab=F(a,b). From g(0),g(1),g(2),g(3)=1,1,3,1, the inverse is
```
V=(f10-f00)/2,
v=(f30-f10)/2,
d=(f20-f00)/2-v,
U=(f01-f00)/2,
u=(f02-f00)/2-d,
E=(f11-f10-f01+f00)/2,
Q=(f00-d)/2.
```
These formulas also prove that **every** F(A,B) is an integer linear combination of the seven named f values. Indeed use F=f00+2*(all bracketed terms except Q) and each of d,E,u,U,v,V is an integer combination of the half-differences from f00. Consequently these seven queries are complete over EVERY modulus without requiring division by 2 in that modulus: compute the all-query integer combination first. This is stronger than merely recovering rational coordinates in characteristic zero.

In normalized coordinates the seven-output map has Smith factors
```
1,2,2,2,2,2,4.
```
Proof: subtract f00 from the other six rows, then integral unimodular operations on those rows convert their coefficients to 2 times each of d,E,u,U,v,V by the displayed difference formulas. The first row is d+2Q. Eliminate its d coefficient from the doubled-d row to leave -4Q, and reorder. This is exact integer row/column equivalence. Thus for all m the kernel of the map on normalized states mod m has order gcd(2,m)^5*gcd(4,m). At odd m it is injective; at 2^b the complete output bank sees exactly a quotient of size 2^(7b-5-min(b,2)). Every other query factors through that same quotient. This quantifies precision loss even if infinitely many addresses are asked; it is not a count of physically attainable states mod m.

## 3. Scope and replay

An independent residual-H DFS for all 33,866 labelled core/cut choices on orders one through five produced the seven small witnesses above. Determinant computed with exact integer Bareiss elimination; after the parity normalization it is -1. The universal parity proof and explicit unimodular basis require no finite cutoff. The query inverse is symbolic and the source's exact seven-state gluing law is unchanged.

The new bank can replace an unnecessarily large address bank in comparing two H9 charts or any future ordinal join's output function. A collision on all seven addresses gives a collision on ALL addresses, even mod m. It does not authorize replacing the actual cut marks, or claim the lattice points correspond to actual tournaments. It does not solve the target-height inverse or the missing Chan–Pak signed-child construction.

Three roots:
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): here seven named queries recover the exact integral observation, not just a generic rational basis.
- [Wild Smith seam](https://github.com/eliottcassidy2000/math/commit/85a78845e37e79e6532854418b6e5c8ada13556e): the bad prime distinguishes state-lattice index and output-lattice index.
- [Apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465): retaining a marked endpoint is essential before taking an affine scalar read.
- [Peer exact rooted prefix modular image](https://github.com/eliottcassidy2000/each-problem/commit/2920e8a4b4e7675501d3227f970f0c352e53b113): the local closure of a physical prefix is more restrictive than the arithmetic span. The new exact observer-bank statement cannot be mistaken for physical coverage.

Next: classify the semigroup of actual normalized states under ordinal gluing inside this span, and discriminate the two H9 languages up to the full seven-query equivalence before attempting any target reduction.

## Priority correction on reading the next chronological session

Session253's [integral proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/integral/PROOF.md) already identifies the index-16 state lattice and Smith factors (1,2,2,2,2,2,4) of seven small measurements. Those are historical results independently rederived here, not new original closures. This S292 replay supplies a transitive-orders-at-most-three integral basis and explicitly formulates the all-modulus integer-combination and kernel consequence. The archive priority takes precedence.
