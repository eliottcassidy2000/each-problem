# Radix-four local gluing: exact visibility of the diagonal

**Theorem.** Let V={0,1,2,3}^k. A binary matrix A on V is known off the diagonal, with independent unknown diagonal bits. Work over the Boolean semiring. Permit arbitrary two-sided products by reflexive gates supported on at most d digit coordinates, with identity on all remaining coordinates. An unknown A_ii can affect an off-diagonal output if and only if there is some j≠i at Hamming distance ≤d with A_ij=0 or A_ji=0. Every such bit can be read individually, regardless of the other diagonal bits. Thus the exact observable quotient has 2^v states, where v is the number of such vertices. No depth of allowed products can recover the other bits.

## Inheritance

The [radix-four six-edge gluing source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/radix4_six_edge_gluing_20261209/README.md) proves exact visibility for unrestricted reflexive products. The [quarter-trace transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/quarter_traces_matrix_tiling_transport_20261209/README.md) warns that the slope does not retain the physical carry. The older [four-card atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/four_vertex_pentagon_quartet_atlas_20261206/SIXTEEN-LIFT.md) separates named directions. This theorem localizes the old diagonal reader over the fractal address space; the restriction is on gates, not on the underlying matrix.

## Proof

Write any continuation as L A R, where L and R are products of allowed gates (including the identity). Reflexivity permits waiting at any vertex during any gate. Consequently if L_ui=1 and u≠i, expand this witness into a path of local gate steps and take the last nontrivial step j→i. Then j≠i, the distance from j to i is ≤d, and L_uj=1 by waiting at j for the rest of the path. Similarly if R_iv=1 and i≠v, its first nontrivial step i→j gives R_jv=1 at distance ≤d.

Suppose all off-diagonal entries in row and column i on the radius-d neighborhood are 1. In an output (u,v), the only term depending on A_ii is L_ui A_ii R_iv. If u≠v, at least one endpoint differs from i. For u≠i the previous witness yields the constant-one bypass L_uj A_ji R_iv. For v≠i the forward witness yields L_ui A_ij R_jv. Thus every off-diagonal output is independent of the bit, at every depth and even in a two-sided product. This holds simultaneously for any set of invisible bits.

Conversely if A_ij=0 at distance ≤d, take the gate I+E_(a,b) on the coordinates where i and j differ, tensored with identity elsewhere, where a,b are their digit substrings. Its j-column has precisely i and j. Therefore (A R)_ij=A_ii. A left gate reads A_jj at this same zero (equivalently, a zero A_ji lets us read A_ii). These single probes read visible bits independently of all diagonal choices, proving exact quotient cardinality and minimum memory v bits. The result includes adaptive products since any two indistinguishable inputs produce the same transcript at each stage.

## Universal readout and an exponential ambiguity

At d=1, use three shifted permutations of the four digit values on each coordinate, adjoin identity, and apply independently from each side. These 6k one-step probes recover every possible visible bit of every board. This is an upper bound, not a lower bound for the number of gates. All named zeros in that coordinate are tested; a column of I+P has exactly two ones.

Now take the board whose only off-diagonal zeros are A_{i,i+2}=0, where +2 is coordinatewise modulo 4 in *every* digit. Every such pair has Hamming distance k. For d<k all 4^k hidden bits are invisible, no matter how many gates are used, while d=k reads them all. In particular the 64-address case k=3 has all 2^64 diagonal completions indistinguishable to single- and double-digit reflexive gates, yet a three-digit read recovers them. If a nonreflexive coordinate permutation is allowed, one single-digit derangement recovers all diagonal bits at once. This gives a sharp resource distinction: local range versus depth versus permission to erase the identity.

For an independent fair off-diagonal board the invisible count I has E I=4^k·2^{-2B_d}, B_d=Σ_{s=1}^d binom(k,s)3^s. More precisely, for every set S of digit words, Pr(all S invisible)=2^{-2(B_d|S|−e_d(S))}, where e_d(S) counts unordered distinct pairs in S at distance ≤d. Each undirected pair touching S requires both independent directed entries to be one. This keeps the joint dependence rather than treating visibility marks as independent.

## Exact finite check

At k=2,d=1 take every one of 240 off-diagonal sites as the only zero in an otherwise all-one off-diagonal matrix. Set all diagonal bits zero, then flip one bit at a time. Test all 24 elementary coordinate gates from both sides and compare the off-diagonal products. All 92,160 (board, bit, gate) controls agree with the stated visibility condition; zero failures. The infinite-depth statement is the path proof, not this enumeration.

## Scope

The source dictionary between tournament tilings and binary matrices is used as a marked relation model. The result does not identify arbitrary products with tournament adjacency matrices or assert a matrix multiplication exponent. It gives a concrete missing-information theorem for operations restricted by the radix-four architecture. The obstruction is analogous to the signed H3 checkerboard invisible to separate endpoint marginals, and to the local-vs-global distinction in the current moving-seam AP problem: retaining an address alone does not guarantee an admissible comparison.
