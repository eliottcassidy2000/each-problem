# Arc-flip port gradient tomography: exact grade-three inverse, Smith law, and order-eight full-register census

Pass 287/5413, actual index 23, [Opus S4d](https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f). The archive investigates linear coefficients in the s-register of the unsigned arc-flip increment. This is the next step after the exact [order-eight omitted residual](https://github.com/eliottcassidy2000/each-problem/commit/8bcf9f405b1143df507607ece9c048fd71522ac2) and the peer's [all-grade port kernel](https://github.com/eliottcassidy2000/each-problem/commit/c5b7d5a4adbb1c688451062caec1c2234bb3dd84).

## All-order physical reconstruction from one grade

Let A be the ordinary adjacency of an m-site tournament, S=A-A^T and s=S1. Form the named port matrix W^{(3,0)}_{ab} = number of directed three-site paths a→v→b, with the residual packing grade zero (weight 1). This is A², not an unweighted long-cycle approximation. Read its skew part K=W^T-W. The tournament complementary relation implies

    K_ij = S_ij -(s_i-s_j)/2,
    K1 = -(m-2)s/2.

In fact A=(J-I+S)/2, so A²-(A^T)²=[(J-I)S+S(J-I)]/2, and JS=-1s^T, SJ=s1^T. Therefore for m>=3,

    S_ij = K_ij - ((K1)_i-(K1)_j)/(m-2).

Every named arc is recovered from this one root-cycle-length-three grade with empty residual collection; not even the symmetric load vector d is needed. This is exact over the reals for any weighted complementary adjacency. In particular m choose 2 reads of the skew bank are sufficient and necessary in the real linear model. If scores are independently known, remaining arcs in an unqueried spanning forest recover by leaf elimination, because the scores give its net flow at each vertex. This does not claim that the same number is optimal on a discrete tournament library.

It is critical to keep the grade: the full ungraded W (odd path of any length, each weighted by H of the complement) is a different polynomial. The exact inverse above is NOT asserted for that full aggregate.

## The precise integer Smith defect

Choose one orientation on each unordered edge. Let B be the vertex-edge incidence matrix with +1 at source and -1 at target. Write a for the vector of upper-triangle arc weights, and K as a vector in the same edge order. Since S=2a-1 on that orientation and s=B S, the affine map a→K has integer linear part

    M=2I-B^TB.

Set E=binom(m,2), z=E-m+1. The local Smith laws for m>=3 are:

* Odd prime l: if l∤m-2 all E exponents zero; if l|m-2 exactly m-1 exponents equal v_l(m-2), all other exponents zero.
* At 2, m odd: exponent 0 repeated m-1, exponent 1 repeated z.
* At 2, m even: write e=v2(m-2), t=m-2. The exponent multiset is
  0^t, 1^(z-t), e^1, (e+1)^t.
  If e=1 the two exponent-one bands merge.

Here the exponents refer to the integral map on a, not the half-integral map on arbitrary S. Its determinant absolute value is 2^z (m-2)^(m-1). In particular the entire nontrivial odd-prime obstruction occurs at m≡2 mod l, where the gradient information is lost and the circulation portion remains. Real full rank and modular full rank cannot be interchanged.

Proof: B maps the integer edge lattice onto the zero-sum site lattice U (choose a spanning tree), and its kernel is the primitive cycle lattice of rank z. Split the exact sequence with any integral right inverse on U. Since BB^T=mI-J, M acts by 2 on the kernel and by (2-m) on U, so in these bases M=[[2I_z,C],[0,(2-m)I_(m-1)]]. At odd primes eliminate C by the unit top block. At 2 for m odd eliminate by the unit bottom block. At 2 for m even, C mod2 has rank t=m-2: M mod2=B^TB, B is onto U mod2, B^T has kernel spanned by the all-ones vector; this vector belongs to U iff m even. Reduce the cross block modulo2 by compatible invertible rows/columns (and inverse changes on the scalar diagonal blocks), giving t isolated unit pivots. Over the 2-adic integers clear every even remaining cross entry by the 2I block. Each unit cross pivot pairs a 2 and a (2-m) coordinate into a 2×2 block with Smith exponents 0,e+1. The remaining z-t top and one bottom factor give 1 and e respectively. This proves the complete local laws.

E.g. m=4 has full integer Smith (1,1,2,2,4,4); m=8 has six unit factors at 2, fifteen exponent-one factors, one exponent-one bottom factor, and six exponent-two factors, totaling 28. At 3 for m=8 exactly seven exponents equal1. The 50 independent modular rank checks for m=3..12 and l=2,3,5,7,11 all agree with the formula.

## Full ungraded residual register: exact labelled uniqueness through eight sites

For a fixed physical core on m sites let

    W_ab=sum_{R odd, a,b∈R} h_{a→b}(R) H(V\R),

with singleton R={a=b} allowed and H(empty)=1. This is the true all-residual port matrix for an arc-flip, weighting each odd root cycle by its available complement. The observable register from the signed endpoint words is d=(W+W^T)1 and K=W^T-W. The previous [peer result](https://github.com/eliottcassidy2000/each-problem/commit/c5b7d5a4adbb1c688451062caec1c2234bb3dd84) reconstructs precisely this register from unequal-score assignments, not necessarily the core.

The present exact census finds:
* m=2: both opposite labelled boards collide, d=(2,2), K=0.
* m=3,4,5,6: full labelled enumeration gives 8,64,1024,32768 distinct registers respectively, no collisions.
* m=7: 456 isomorphism classes, 2,097,152 labelled boards. All 456 registers have distinct canonical classes; each register automorphism group has the **same order** as its core's.
* m=8: 6880 isomorphism classes, 268,435,456 labelled boards. All 6880 registers have distinct canonical classes; each register automorphism group again has the same order as its core's.

Thus every labelled tournament on 3..8 sites is determined by the full ungraded (d,K), not just by the length-three grade. Proof of the last inference: the core automorphism group is a subgroup of its register automorphism group; equal finite cardinalities imply equality. Different core classes cannot map to isomorphic registers by the census. Within a class two labelled cores with equal register differ by a register automorphism, which is a core automorphism, so they are equal.

### Exact census replay method

1. For m≤6 iterate every labelled orientation. Endpoint DP P[R,a,b] begins with singletons and appends fresh sites along directed arcs. Then H[R]=sum_{a,b}P[R,a,b], H[empty]=1. Sum the odd R contributions to W using the residual masks; hash the integer list (d,K_upper).
2. At m=7 enumerate every orientation by orbit marking: for each first unvisited mask, apply all 7! permutations and mark the orbit. Compute its register; canonicalize by sorting d then testing every permutation within equal-d blocks, taking the lexicographically least upper K list. Count ties to get |Aut(register)|. Core automorphism order is 7!/orbit_size.
3. At m=8 use canonical augmentation: add one new vertex to every m=7 class in all 2^7 ways (58,368 proposals). Every eight-site board has some seven-site deletion, so this covers all isomorphism classes. Canonicalize by equitable refinement starting with degrees: each refinement signature is (old color, sorted multiset of (neighbor color, directed adjacency entry)); deterministically compress signatures to colors. Repeat until the partition stabilizes, then take the least adjacency bitmask over permutations within ordered invariant color blocks. The number of ties equals core automorphism order. Deduplicate 6880 representatives and check sum 8!/|Aut|=2^28. Compute register for each using the same endpoint DP. Canonicalize its weighted complete directed graph with initial colors d and refinement signatures (old color, sorted multiset of (neighbor color, K_ij)), then least register string among within-block permutations. All 6880 keys distinct; all tie counts match core automorphisms.

Actual JavaScript replay used exact bounded-integer DP and strings for keys; no graph hashing collision assumption or float rounding. The canonicalization is invariant because colors are ordered by their deterministic signatures, and testing every unresolved permutation gives an exact canonical orbit representative. This is a finite result only; m>=9 ungraded injectivity is open here. The grade-three inversion is independent of that computation and holds at every m>=3.

## Archive connections

* [Opus S4d alpha coefficient](https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f) supplies the exact s-linear response; keeping its grades supplies enough information for the inverse above.
* [First 3–5 residual](https://github.com/eliottcassidy2000/each-problem/commit/8bcf9f405b1143df507607ece9c048fd71522ac2) distinguishes symmetric load and skew coupling. At the empty residual grade, the skew coupling is already an invertible signed incidence operator.
* [Claim B Pfaffian rank](https://github.com/eliottcassidy2000/each-problem/commit/12d29fe7fddd9bc8c762db6df7d774876467d334) has all dyadic unit factors in the even-support cofactor matrix; this *different* port-affine map instead has the explicit dyadic defects above.
* The peer's [unequal-score read bank](https://github.com/eliottcassidy2000/math/commit/408d47a3cf24837c54c0915bf09e096cb002981b) recovers the register via legal swap probes. The present result shows that a grade-resolved skew register is sufficient all-order and the ungraded register also suffices at small orders. It does not assert the minimum discrete query cost.

Next test: whether the ungraded register remains injective beyond eight, and which odd-prime defects can be repaired by a second physical grade without revealing the entire matrix. No new universal tournament reconstruction theorem from a smaller vertex deck, no Chan–Pak or Collatz proof.
