# The ten generic rank-two polar directions reconstruct a five-site trace form

**Theorem.** On a nonempty Zariski-open stratum of smooth cubic surfaces, the rank-two polar directions are ten reduced points whose marked collinearity graph is L(K5), with Petersen graph as its complement. Their intrinsic five stars reconstruct a degree-five étale algebra E and an exact Q-linear isomorphism of the cubic form to Tr_{E/Q}(c z³) on Tr_{E/Q}(z)=0. The entire reconstruction is bounded elimination in fixed format. Over a prime-to-three extension of degree at most 120 the étale algebra either splits completely or becomes K² × L with L/K cyclic cubic. This is a normalization of the generic arithmetic seed problem, not a solubility algorithm.

## 1. Dominant cubical pentahedron chart

Over algebraically closed characteristic zero, the map taking five linear forms to the sum of their cubes is dominant onto the twenty-dimensional vector space of cubic forms in four variables. At the forms x1,x2,x3,x4 and x1+x2+x3+x4 its derivative has image the span of their squares times arbitrary linear forms. The first four supply the sixteen monomials with a repeated variable. Modulo these the last square times x_j has coefficient 2 for each squarefree triple containing j, zero otherwise. With triples indexed by the missing variable the 4x4 matrix is 2(J−I), determinant −48. Thus the derivative is surjective and the generic cubic has such a presentation. The five forms are in general linear position on a nonempty open in parameter space; after normalizing their unique relation, this is Σ c_i z_i³ on Σ z_i=0, with every c_i nonzero. The image of that open contains a dense open in cubic coefficient space. This proves the needed generic pentahedral chart directly, without assuming a decomposition algorithm.

For a direction v, its polar is proportional to the restriction of the diagonal quadratic form with diagonal c_i v_i to Σ z_i=0. If v has a zero coordinate, projection onto its support is surjective and the rank is the support size; full support gives rank at least three (restriction of a nondegenerate five-dimensional form to a hyperplane loses at most two ranks). Therefore rank<=2 occurs exactly at ten points [e_i−e_j], since Σv_i=0 and rank one cannot occur. Each is rank two. The proper intersection has degree ten (the rank-two symmetric determinantal variety is the two-to-one image of P³×P³ by multiplying two linear forms, with pullback hyperplane H1+H2); ten geometric points therefore are reduced. This recovers the correct support even for nonuniform c.

## 2. Edge-incidence reconstruction

Two distinct support-two projective directions have a third one on their joining line iff their supports meet. If disjoint, every linear combination using both has support four; if adjacent, the common coordinate cancels for exactly one ratio, leaving the third edge in their three-site triangle. Thus the graph is the line graph of K5, complement Petersen. Its maximal cliques of size four are exactly the five stars (a pairwise-intersecting family of distinct two-subsets either shares a vertex or lies in a three-edge triangle). Permuting these five stars determines each edge because each edge lies in exactly two stars. Hence the intrinsic graph has automorphism group S5, and the Galois action on all ten directions is the action on unordered pairs of the five stars.

More is recoverable than the graph. Complement each four-edge star by the six directions not incident to its center. They span the plane z_i=0, since their root vectors span the three-dimensional trace-zero subspace on the other four labels. These five planes recover the five original linear forms up to individual scale. The literal Galois-stable degree-five plane scheme defines an étale algebra E; over any splitting field its idempotents are those plane labels.

Choose one Q-vector avoiding the five planes by a degree-five nonvanishing grid and normalize each defining linear form to take value one on that vector. This gives an E-valued linear map ℓ on the original four-dimensional coordinate vector space. The unique relation among the five planes can be computed over Q by finding the one-dimensional kernel of λ↦Tr(λℓ); λ∈E is a unit because every four forms are independent. Set z=λℓ. Then Tr(z)=0 and the map is an isomorphism to the trace-zero hyperplane. The coefficient c∈E is uniquely found by Q-linear coefficient matching F=Tr(c z³). Independence of the five cubes follows from the canonical chart: the fifth cube has squarefree cross terms, whereas the first four do not. These are fixed-format field factorization, finite scheme calculations and linear solves. Recognition uses literal incidence and verification of the trace form. No initial rational point on the surface is required.

## 3. Frobenius factor patterns and the prime-to-three normalization

The ten-point Galois group on this open embeds in S5. The possible factor degree partitions at good reduction primes (for the direction scheme, not ordered factors) are:
  
| permutation on 5 stars | permutation on 10 pairs |
| --- | --- |
| 1^5 | 1^10 |
| 2,1,1,1 | 2,2,2,1,1,1,1 |
| 2,2,1 | 2,2,2,2,1,1 |
| 3,1,1 | 3,3,3,1 |
| 3,2 | 6,3,1 |
| 4,1 | 4,4,2 |
| 5 | 5,5 |

Enumerating all 120 permutations independently verifies the table. In particular a single irreducible degree-ten reduction is impossible on the good pentahedral chart; the positive finite-field test sought for a connected ten-point direction field was misguided. Two good primes with factorizations (5,5) and (6,3,1) suffice: the only proper nontrivial orbit size allowed by the former is five, not a union of cycles of the latter. Equivalently, the recovered five-site group contains a 5-cycle and an element of type (3,2), hence a transposition and primitivity, hence S5. This explains why the explicit trace-zero degree-five counterexample can have one direction orbit without an irreducible reduction of its degree-ten direction algebra.

Let M split E, G=Gal(M/Q)≤S5, and P a Sylow 3-subgroup. Its order is either 1 or 3. K=M^P has degree [G:P] prime to three (≤120; for full S5, degree40). Over K, the five-site action of P is either trivial or exactly one 3-cycle plus two fixed sites. Thus E⊗K is either K^5 or K×K×L for a cyclic cubic field L/K. Under this explicit bounded base change, the generic cubic becomes
    a x³+b y³+Tr_{L/K}(c z³)=0,   x+y+Tr_{L/K}(z)=0.
All operations are computable from the five-site algebra. A point on this form yields a prime-to-three zero-cycle on the original X, to which the [supplied-cycle decoder](https://github.com/eliottcassidy2000/each-problem/commit/ef544608a1fc4f54f3fcb91f6b30f3b58eebf3e6) applies. Existence over K is equivalent to existence over Q using the stated classical CSD theorem. This reduces the generic smooth arithmetic seed producer to a special trace-constrained cyclic cubic form, not to a diagonal cubic surface or a plane CM curve.

For instance adjoining μ3 (quadratic at most) lets L=K(θ), θ³=d. Write z=u+vθ+wθ², c=c0+c1θ+c2θ². The exact coefficient formula is
    Tr(c z³)/3 =
       c0(u³+d v³+d² w³+6d u v w)
       +3d c1(u²w+u v²+d v w²)
       +3d c2(u²v+d u w²+d v² w).
And y=−x−3u. If c is scalar, the first parenthesis equals N(z)+9d u v w, not the norm alone. Thus the normal form retains mixed tensor terms; importing the diagonal paired-CM arithmetic without accounting for those terms would be an invalid transfer.

## 4. Scope and archive crosswalk

The graph and normalization are proved on the pentahedral open; no claim about nonreduced or positive-dimensional exceptional polar configurations. The cubic surface may still have Picard invariants ZH in this chart (the five-site Galois group describes polars, not the 27-line action). The seed height and IΣ₁ correctness remain unproved. The positive CM gate is [here](https://github.com/eliottcassidy2000/each-problem/commit/3722327bdd3ded3bb02b20431aa2dcbf4eb506b0), and the conditional paired-CM seed compiler is [here](https://github.com/eliottcassidy2000/each-problem/commit/4af9bc05e27720dd864e475f924bb129c909fd76). The archived [Kneser Petersen marked block](https://github.com/eliottcassidy2000/math/commit/ce0a1a40bd74e82bb0f547ebbbe0328f8c82e9f3), [Petersen repair graph reconstructing new K6 labels](https://github.com/eliottcassidy2000/math/commit/c178c8b2b45bdf0145d1156782e6cd0938cd4167), and [A4 flag tomography](https://github.com/eliottcassidy2000/math/commit/57bd7862597cf82004956782e9097b34f46d84d9) give concrete finite comparisons: the actual marked incidence, unlike the scalar rank count, reconstructs the smaller Galois register.
