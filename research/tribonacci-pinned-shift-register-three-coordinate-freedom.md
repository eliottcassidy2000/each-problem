# The pinned Tribonacci shift bank has exactly three controllable coordinates

Extend the [pinned scalar recurrence result](https://github.com/eliottcassidy2000/each-problem/commit/e97fd54c53b871488c09ca186b9efef88b97a370). Let w_0,w_1,w_2=1,2,4 and w_(i+3)=w_(i+2)+w_(i+1)+w_i. A legal digit word has no 111. For s≥0 read V_s=Σ_i d_i w_(i+s) mod M from the same digit word, with any outside pins that admit a completion. Write P for the exact weight period mod M.

Reserve disjoint fully unpinned **three-site** blocks, with neighboring centers at least five sites apart. In family r=0,1,2, require every center i≡r mod P. Then:

1. With at least M−1 blocks in each family, any prescribed triple (V_0,V_1,V_2) mod M occurs, even after fixing any compatible exterior digits.
2. All other reads satisfy the same Tribonacci recurrence in s, so the image for any chosen shift bank is exactly the linear image of this three-coordinate module. In particular a fourth consecutive read has zero extra freedom even at composite modulus.
3. For random uniform legal completion, if B is the smallest of the three family sizes, the three-coordinate distribution has total variation at most
```
½ sqrt( [Σ_(h mod M) exp(−(4B/49) sin²(πh/M))]^3 − 1).
```
For B≥M² this is at most C exp(−c B/M²) with absolute constants (one can take c=8/49 and choose C sufficiently large). The bound has no growing prefactor in M. Every projection of this register satisfies the same bound to the uniform law on its linear image.

## Proof

After fixing everything outside the blocks, the block fillings are independent: no consecutive triple meets two of them. Both 000 and 010 are legal against every exterior, each of conditional probability at least 1/7, since at most seven three-site words lack 111. Their difference vector is v_i=(w_i,w_(i+1),w_(i+2)), which equals v_r mod M in family r. The matrix with columns v_0,v_1,v_2 has rows (1,2,4), (2,4,7), (4,7,13), and determinant −1. Thus it is invertible modulo every M. Toggles in the three families independently choose the coefficients 0,…,M−1 in this basis. This proves surjectivity, and the recurrence in s proves the exact image claim. If one uses only the two universal fillings, the number M−1 is also necessary in each family: B_r toggles can produce at most B_r+1 different coefficients there. This is not a lower bound for the other legal fillings.

For a character ξ of (Z/M)^3, the ordered pair of legal block fillings contributes ≥(4/49)sin²(π〈ξ,v_r〉/M) to 1−|characteristic mean|². Thus the squared modulus after all blocks is at most exp(−(4/49) Σ_r B_r sin²(π〈ξ,v_r〉/M)), also after averaging over exteriors by the triangle inequality. Invertibility maps ξ bijectively to its three dot products in the basis. Parseval and Cauchy–Schwarz give the displayed cube bound. Finally write k=min(h,M−h), so sin(πh/M)≥2k/M. If t=B/M²≥1, the sum of the nonzero terms is at most 2∑_(k≥1)exp(−16t k²/49)=O(exp(−16t/49)); taking a square root yields the claimed rate. This is a statement about shift-linear integer reads, not arbitrary independently programmable tournament seams.

## Archived bridges

- [Boolean bucket balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a): quotient fibers are genuine objects; Fourier summation here runs over the reachable character register instead of counting all labels.
- [Blue flank selector](https://github.com/eliottcassidy2000/math/commit/3c9e7ec3d90415ab877d1954b644cd8502611a3c): keeping a scalar Hamilton residue can drop the named crossing edge. The three shifts are a complete register only for their recurrence family, not for arbitrary flank labels.
- [Regular-seed substitution](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0): first separate the constituents in which a response is linear. Here the unimodular basis works simultaneously over every modulus.
- The [observation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) motivates the rank test before promoting a quotient observer to a structural claim.

The next actual seam test would be to exhibit three named flips whose response vectors have a unimodular minor and verify their geometry under arbitrary outside pins. No seam realization or Hamilton-spectrum theorem follows merely from the integer model.
