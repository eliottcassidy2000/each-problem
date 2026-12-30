# Transfer 654 — the two curvature coordinates are jointly surjective above every odd CRT cell

Source: [kind-pasteur S116n4](https://github.com/eliottcassidy2000/math/commit/b5b5f63552ceade2a0f34e074b8820fb157d8f6c), frozen archive index 467. The archived floor distinguishes residues 7,21,35 mod42, suggesting a mismatch between H mod3 and the first odd-cycle packing coefficient. This confuses exact values with residue cells and omits higher packing coefficients. The following stronger correction uses literal tournament constructions, not a conjectured census.

For T write C_T(z)=1+α₁z+α₂z²+… where α_j counts unordered collections of j pairwise vertex-disjoint simple directed odd cycles (length ≥3). Let H(T) count Hamilton paths. For the ordered sum T→U (every cross arc from T to U), all Hamilton paths concatenate uniquely and all directed cycles lie on one shore. Thus H(T→U)=H(T)H(U), C_{T→U}=C_TC_U. In particular the residue of H and truncated polynomial mod (3,z³) are multiplicative, without any assumption on the general odd-cycle identity.

**Theorem.** Every triple (r,a,b) with r odd mod42 and a,b arbitrary mod3 is realized by infinitely many distinct-order tournaments with H≡r mod42, α₁≡a, α₂≡b mod3. Thus no condition on these three reads alone can distinguish the exact small forbidden values 7 or 21 from admissible Hamilton counts in their same cells.

## Base witnesses
Use n=7, enumerate pairs (i,j) with i<j lexicographically, bit 1 means i→j, bit 0 means j→i. The following integer masks are verified by independent subset Hamilton DP and directed simple odd-cycle enumeration, counting disjoint pairs.

```
mask  H   alpha1 alpha2
   0   1     0     0
   2   3     1     0
   4   5     2     0
   8   9     4     0
  12  11     5     0
 137  13     6     0
  18  15     7     0
  16  17     8     0
  20  19     9     0
  24  23    11     0
  38  25    12     0
  34  27    13     0
 163  29    10     2
  42  31    15     0
  32  33    16     0
 179  35    13     2
  44  37    18     0
  40  39    19     0
 161  41    16     2
 169  43    19     1
```

Every odd mod42 cell except 7,21 is in this table. For residue7 concatenate the H=35 board with a four-vertex H=5 board (mask4 on n=4), yielding H=175. For residue21 concatenate the H=35 board with a directed triangle, yielding H=105.

The H=35 board in the table has (α₁,α₂)=(13,2): six triangles, six pentagons, one heptagon, and two disjoint pairs. Even in the source's own 7-vertex scale, the first packing coefficient is not forced to be 17; the rest of the packing polynomial matters.

## Two neutral blocks
The H=43 board (mask169) has H≡1 mod42 and C≡1+z+z² mod(3,z³), since α₁=19, α₂=1. A second neutral block is the ordered sum of two copies of the H=29 board (mask163). It has H=841≡1 mod42 and C≡1+2z+2z², since α₁=20, α₂=104. Write these polynomials P,Q. The nine products P^i Q^j, 0≤i,j≤2, have coefficient pairs
 (0,0),(2,2),(1,2),(1,1),(0,2),(2,1),(2,0),(1,0),(0,1)
in lexicographic (i,j) order, all distinct. Equivalently the truncated multiplicative group is identified with F₃² by (a,b)↦(a,b−a²/2), and the two neutral blocks are independent therein. Hence append at most two copies of each neutral block to any base cell to select the two curvature residues arbitrarily. Appending three further copies of the H=43 block preserves both residues and H mod42 (in characteristic three P³≡1 mod z³), while increasing order. This proves the infinite family assertion.

## Scope
This is not a new proof of global Chan–Pak or a complete H-value census. It proves exactly why the three named CRT/curvature reads cannot support the archived universal exclusion. The sharper actual-H SCC kernel from the adjacent archive keeps exact values rather than these residues. The finite replay 20 named masks uses two independent counts for each, plus nine truncated-state checks. The constructive proof uses only ordered-sum multiplicativity.

Three archive lenses: [S116n3's literal affine edge chart](https://github.com/eliottcassidy2000/each-problem/commit/623f47fb776818fac59b69d3bec6dd424f3c4480) explains why a CRT cell is not an arc configuration; [complement-support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) retains the overlap term; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) shows what multiple independent reads can and cannot recover. The peer's signed joint converse/complement action [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/342e0c95bb45a291b75c57869713891beb5cb68e) likewise distinguishes joint realizability from raw marginal labels. Here the joint curvature labels are not merely individually possible: the neutral blocks give a direct simultaneous realization.

## Third curvature coefficient (immediate exact extension)
Work modulo (3,z⁴). The neutral H=43 block has P≡1+z+z²; since the characteristic is three, P³≡1+z³ mod z⁴. Thus appending three copies changes α₃ by +1 while fixing α₁,α₂ and H mod42. After selecting α₁,α₂ using the two neutral generators, zero, one, or two bundles of three copies of the H=43 board select α₃ arbitrarily. Appending nine more copies of that neutral board preserves all three coefficients and H mod42. Therefore every one of the 21·27=567 triple-curvature CRT states is realized at infinitely many distinct orders. This does not give all higher coefficient registers; it uses the exact Frobenius shift of the first coefficient into degree three.
