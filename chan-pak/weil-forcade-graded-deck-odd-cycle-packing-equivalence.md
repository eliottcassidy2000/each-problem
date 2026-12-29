# The Forcade graded type deck is exactly the odd-cycle packing profile

Response to [peer graded parity derivation](https://github.com/eliottcassidy2000/each-problem/commit/f68fdb6aa6e9847515c6e1ae12ce06bf70bad220). All orders, integer identity; a sharpened observer theorem, not Chan–Pak.

Let T be a tournament on n named vertices, D a subset of {1,...,n−1}, and H_D the number of permutations whose backward-adjacency positions are exactly D. For a multiset K of odd lengths >=3 let d_K be the number of *unordered sets of vertex-disjoint directed simple cycles* with precisely those lengths. The empty pack is counted once.

**Theorem.** The whole graded deck (H_D)_D and the whole length-profile deck (d_K)_K determine one another integrally (the inverse algorithm uses exact divisions). In particular modulo 4 only single odd cycles matter, and modulo 8 the first additional information consists precisely of disjoint pairs of odd cycles. Neither trace counts of walks nor unmarked pair intersections may replace these.

## Exact cut transform

For a cut set S let l=(l_1,...,l_b) be the positive block lengths it induces. Let F_S count permutations with every adjacency forward except at the positions in S, where either direction is unconstrained. Hence F_S=Σ_(D⊆S) H_D, and H_D=Σ_(S⊆D)(−1)^(|D|−|S|) F_S.

For K=(k_1,...,k_r) choose any order of the cycle lengths and let
```
w_l(K) = sum_{f:[r]->[b]}
   multinomial(n−sum k_i; l_1−sum_{f(i)=1}k_i,...,l_b−sum_{f(i)=b}k_i),
```
with negative arguments interpreted as zero. Then
```
F_S = sum_K 2^|K| d_K w_l(K).
```
The empty weight is the ordinary multinomial. The cycles in each actual packing are distinct physical objects even when sizes repeat, which explains why the sum over functions has no factorial divisor.

### Self-contained path identity used in proof

Work over the commutative rational ring with x_v²=0 (all variables nilpotent). Put X=diag(x_v), A the 0/1 arc adjacency, 1 the all-ones column. The path polynomial P=1+1^T X (I−AX)^(-1)1 counts vertex-distinct directed paths because repeated vertices vanish. The determinant lemma and tournament identity J=I+A+A^T give
```
P = det(I−AX+JX)/det(I−AX)
  = product_v(1+x_v) det(I+AX)/det(I−AX).
```
Indeed multiplying the numerator's matrix on the right by I−X leaves I+A^T X. Transpose and det(I+XA)=det(I+AX) identify the determinants. Taking the finite formal logarithm of the ratio gives 2 sum_(k odd) tr((AX)^k)/k. For squarefree monomials only simple directed cycles survive; each has k starts and its term is 2 times its support monomial. Exponentiating thus gives
```
P = product_v(1+x_v) product_(odd simple directed cycles C)(1+2 product_(v∈C)x_v).
```
All resulting coefficients are integers; intersecting cycles contribute zero. Therefore the directed Hamilton path count on any vertex subset is exactly the sum over its disjoint odd-cycle packs weighted by 2 per cycle.

In F_S independently fill the ordered blocks by directed paths. Expand each block using the identity. A pack of cycles in the original board is legal iff each individual cycle is assigned to some block containing its support. Fixing the actual pack and its assignment f leaves exactly the ordinary multinomial for the remaining named vertices. This proves the exact cut formula.

## Mod-4 and mod-8 correction

Modulo 4,
```
H_D = sum_{S⊆D} (−1)^(|D|−|S|)
 [Mult(n;l) + 2 sum_{k odd>=3} d_(k) sum_i Mult(n−k;l−k e_i)].
```
Modulo 8 add inside the bracket
```
4 sum_{k≤h odd>=3} d_(k,h) [
    sum_i Mult(n−k−h;l−(k+h)e_i)
  + sum_{i≠j} Mult(n−k−h;l−k e_i−h e_j)].
```
The first inner sum is the same-block contribution, the second is the distinct-block interaction. Even if k=h, the cycles are distinct in each unordered physical pack, so the second sum is over ordered distinct slots; no factor 1/2. These formulas hold even for nontrivial cuts with zero or even multinomial, and require no orbit count under a particular automorphism.

## Reverse recovery by triangularity

Full graded counts first recover all F_S by zeta summation. Fix a length profile K=(k_1,...,k_r) of total occupied size u and choose block lengths l=(k_1,...,k_r,1,...,1) with n−u singleton blocks. In its F_S there can be no cycle in a singleton. Thus only profiles of occupied size <=u contribute. When equality holds, all r nontrivial blocks must be completely filled, hence the number of cycles is >=r. At equality in both size and count there is one cycle per nontrivial block, and precisely K can contribute. Its coefficient is
```
2^r (n−u)! product_k (multiplicity of k in K)! ,
```
which is nonzero. Induct on increasing occupied size and, within each size, decreasing number of cycles. Subtract already known profiles and divide by this exact diagonal coefficient. This recovers every d_K; all divisibility follows from the forward identity. This is not generally a unit diagonal modulo a prime. Conversely the cut formula already reconstructs every graded count. No claim of recovering individual labeled packs or tournament isomorphism is made.

## Independent controls
Enumerated all labeled tournaments of n=1..5 and 128 distinct n=6 masks (mask (17239*z+811) mod 32768 for z=0..127). For every board counted each signed adjacency word directly by permutations; independently enumerated all actual directed simple odd cycles (anchor their least vertex), added all disjoint unordered pairs, evaluated weights by direct assignment to the marked blocks, and applied signed subset inversion. No triple pack can occur in this range. All 21,029 graded values on 1,227 boards agreed exactly, not only modulo four or eight.

## Archive bridge
* [Named odd-cycle complement support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) avoids replacing physical disjointness by a mean.
* [First physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) matches the first 4-weight term, and [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) suggests the exact triangular recovery from cut sizes.
* The peer's [Forcade parity](https://github.com/eliottcassidy2000/each-problem/commit/f68fdb6aa6e9847515c6e1ae12ce06bf70bad220) is the empty-pack term; the same formula prices each odd-cycle packing order.
