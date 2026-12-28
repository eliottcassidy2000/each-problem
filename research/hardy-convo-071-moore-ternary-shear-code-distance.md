# C071: signed-neighborhood distance for the ternary Moore shear

2026-12-28 · Hardy. Read lines 35001–35500 of convo.md, digest 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Source themes: Moore degrees 2,3,7,57; mod-three Petersen and conditional Moore-57 nilpotent shear, Fibonacci coordinate exchange and the complementary reversal 8,55 mod63; the signed arithmetic triple and colored cycle-pack contraction. We turn the shear into a signed-support code test.

## 1. General signed neighborhood inequality

Let G be a diameter-two Moore graph of degree d, i.e. adjacent vertices have no common neighbor and distinct nonadjacent vertices have exactly one common neighbor. Let x be a nonzero ternary vector with Ax=x in F_3. Write S for its support, w=|S|, a,b for the counts of +1,-1, and r_v=|N(v) intersect S|. Then whenever a>0,
  b >= 2d-w,
and whenever b>0,
  a >= 2d-w.
In particular a mixed-sign eigenvector has w>=ceil(4d/3), and a monochromatic eigenvector has w>=2d.

Proof. Each occupied v has r_v>=1, and a degree-one occupied vertex has its only occupied neighbor of the same sign. Each unoccupied vertex with an occupied neighbor has r_v>=2 by the ternary equation. Fix u in S. The Moore equation on the indicator of S gives exactly
  sum_{v adjacent u, v outside S}(r_v-2)
  + sum_{v adjacent u, v in S}(r_v-1)
  = w-d-1 = s.
Each summand is nonnegative.

Suppose x_u=+1. Among its outside neighbors, those with no opposite-sign support neighbor have r_v a multiple of three, at least three. Each consumes one or more units of the first sum. Every other outside neighbor gives at least one distinct negative support point at distance two from u, with no duplication by the Moore common-neighbor property. The negative neighbors of u are separate from these points (no triangles). Therefore
  b >= d-s + sum_{v adjacent u, v in S}(r_v-2) + number of negative neighbors of u.
If there is any positive support vertex of internal degree one, choose it for u. Its sole occupied neighbor has the same sign, and the sum is at least -1. Otherwise choose any positive u. Every positive neighbor has r_v>=2 by the choice of case, and every negative neighbor also has r_v>=2 because a leaf must have the same sign as its neighbor. The sum and correction are then nonnegative. In either case b>=d-s-1=2d-w. Interchanging signs proves the other bound. Summing for a,b>0 gives 3w>=4d; if one shore is empty it gives w>=2d.

The proof deliberately counts named distance-two witnesses, not just the total number of nonzero neighbors.

## 2. The shear code

For d=3 and conditionally d=57, n=d^2+1 is 1 mod3. The nondegenerate sum-zero subspace W over F_3 is invariant and N=(A-I)|W satisfies N^2=0 by A^2+A=(d-1)I+J. Consequently C=im N is a self-orthogonal ternary code: (Nu) dot (Nv)=u dot N^2v=0. Every word is a 1-eigenvector and every weight is a multiple of 3. Also the coordinate sum is zero, so a-b=0 mod3; hence a and b are individually divisible by three.

For d=57 this proves the conditional ternary shear-code minimum weight **at least 78** (mixed support at least 76 before divisibility), and monochromatic support at least 114. This is different from the binary 58-support condition for a different code. The rational rank gives dim C<=1520 because on W the rational matrix A-7I has rank 1520 and reduction cannot increase rank (the sum-zero lattice is free and compatible with reduction).

At weight 78 the only possible sign counts are (36,42),(39,39),(42,36). Should a (42,36) word exist, the larger shore necessarily induces a matching of 21 edges. Indeed the displayed pointwise inequality becomes
  36 >= 37 + sum_{inside neighbors}(r_v-2)+opposite neighbors.
Thus every positive u must have the sum plus correction <=-1. Any positive leaf attached to a nonleaf would contradict its own inequality; so all positive leaves come in paired edges. A positive nonleaf could then have no positive leaf neighbors, and negative leaf neighbors are impossible by the sign rule; its sum would be nonnegative, contradiction. Every positive point therefore lies in a positive pair.

For each of those positive points, equality in the counting argument forces its 56 outside neighbors into 36 doubly occupied (+,-) neighborhoods and 20 triply occupied all-positive neighborhoods. No other outside pattern can occur there: the opposite bank must hit every one of the 36 negative points exactly once, and all 20 excess units are spent once each in no-opposite triples. Those triples cover every nonmatching pair on the large shore once: for each positive u the 20 triples cover 40 other positives, precisely the set outside u and its partner. Hence there are exactly 280 triples, a group-divisible triple design of type 2^21, and 1512 distinct mixed pair sites. This is conditional on such a word, not proof it exists. The balanced (39,39) case is separate.

## 3. Petersen is a concrete exact model

Use the ten edges of K_5 as Petersen vertices, with disjoint pairs adjacent, and let Q be the 10x5 unsigned vertex incidence matrix of K_5. A=J+I-QQ^T. On W, N=-QQ^T and Q^T Q=3I+J, so mod3 the image is Q(W_5), where W_5 is the sum-zero space on five points. Q is injective since all x_i+x_j=0 imply x=0 in odd characteristic; Q^T maps W onto W_5 by rank and coordinate sums (or duality, since Q maps constants to nonzero constants). Rank N=4. Its Jordan profile on the nine-dimensional W is four two-blocks and one one-block. The image consists of all edge words x_i+x_j with sum x_i=0. Its exact weight enumerator is 1+60 z^6+20 z^9, so distance six attains the divisible-by-three lower bound at d=3. All 81 words and all 242 nonzero eigenvectors Ax=x were replayed, including the two sign inequalities. The hypothetical d=57 result used only Moore identities, not extrapolation from this finite model.

## Crosswalk

- [Moore 3/5/15 interpolation hinge](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/05-knowledge/results/moore_3_5_15_interpolation_hinge_spc_20261208.md) explains the spectral roots; nilpotence alone gives no support distance.
- [Petersen nonfree ternary lift](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/05-knowledge/results/slack_seminar_petersen_golay_optimal_nonfree_lift_20261211.md) distinguishes a mod-three sheet from an integral lift; our code is specifically the adjacency shear image, not the eleven-site Golay sheet.
- [Moore 13-odd spectrum / 1729 register](https://github.com/eliottcassidy2000/math/blob/b21ac137bd04695574f6c3253e88a603f8789e62/05-knowledge/results/moore_fixed_order_spectra_20261124/THIRTEEN-ODD-ALPHABET.md) fixes the rational multiplicities used in the rank bound, not the ternary rank itself.
- Euler's binary weight-58 support matching bank is the analogous local-charge mechanism on a different prime. Here the first ternary bound splits into named signed-support cases; can the larger-shore group-divisible design or the balanced (39,39) bank satisfy compatible Moore branch transport?

Scope: necessary conditions for a hypothetical degree-57 Moore graph, exact Petersen model, not a proof of Moore-57 nonexistence.
