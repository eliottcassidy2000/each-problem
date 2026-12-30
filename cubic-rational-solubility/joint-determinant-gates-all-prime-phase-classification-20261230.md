# All-prime equality and equilateral extremizers for full-rank residue gates

30 December 2026. Exact local phase theorem; not a global rational point bound.

For p>3 and A in F_p*, define B_A={kappa: A t³-kappa t-1 has no F_p root}. The original gate c t³-kappa t-d (cd!=0) equals this gate with A=c d² via t=d u (then divide by d). Thus A determines the whole missing set, not just its size or cube class.

## Theorem 1: complete equality census

B_A=B_A' for distinct A,A' occurs only in the following cases:
* p=7, {A,A'}={2,5}, common set {0};
* p=19, {A,A'}={2,17}, common set {0,4,6,9,10,13,15};
* p=19, {A,A'}={3,16}, common set {0,1,7,8,11,12,18};
* p=19, {A,A'}={5,14}, common set {0,2,3,5,14,16,17}.

In particular no loss of the named determinant scale A in the complete rootlessness histogram at any other prime p>3. At p=7 and 19 the exceptional pairs are negatives.

### Uniform proof of cutoff

The cover P^1_t -> P^1_kappa, kappa=A t²-1/t, is separable connected degree three, with three simple finite branch values 4 kappa³=27 A and transposition inertia at infinity. Geometric Galois group S3. Distinct A give distinct, disjoint finite branch sets EVEN when p=1 mod3 and the three branches are defined only after an extension. For two distinct A the geometric composite is S3×S3: one factor's finite inertia lies in its component alone, and its conjugates generate S3 (projection is onto); repeat for the other. Arithmetic group is also S3×S3 since it embeds into the product and contains the geometric group. Infinity tame inertia has order2 in both factors, hence order2 in product. Seven simple branch values total. The smooth projective connected composite Galois curve of degree 36 therefore has
  2g-2=36(-2+7/2)=54, g=28.

Use the same finite-field cover and twist framework as [Gauss's disjoint-scale theorem](https://github.com/eliottcassidy2000/each-problem/commit/d7be09df74625b36b1833dfa39c2eaf829e836b3), now using the invariant A rather than a chosen cube root so it works at split primes. A parameter in B_A∩B_A' is unramified: a finite branch parameter with a double root has a distinct simple rational root (p>3); infinity is not affine. It has Frobenius conjugacy class (3-cycle,3-cycle). Twist by an element of this conjugacy class, with centralizer of order9 in S3×S3. Each such rational parameter contributes exactly 9 distinct rational points on the twist. All branch contributions are nonnegative. Hasse-Weil on the genus28 twist gives the upper bound
  |B_A∩B_A'| <= (p+1+56 sqrt(p))/9.

By the [single-gate elliptic count](https://github.com/eliottcassidy2000/each-problem/commit/dcff8e559384026f94af72b3cdc7582187d86989), |B_A|=#E(F_p)/3 >= (p+1-2 sqrt(p))/3. Thus for p+1>31 sqrt(p), in particular p>=961, intersection size is STRICTLY below every single-gate count. No equal bad sets when A differs. For p<=960 the complete integer replay below (160 primes, 70,076 nonzero A, 43,430,216 map evaluations) gives exactly the four collisions listed. This is an all-prime theorem, not a finite extrapolation.

## Theorem 2: complete equilateral-maximizer classification, including split primes

Take three nonzero coefficient vectors v_i in distinct projective directions in a binary register Q, with c_i=Q(v_i), d_i=B_Q(v_j,v_k) all nonzero and Q nondegenerate. For a given triple, vary projective Q subject to these conditions. Simultaneous full-rank local obstruction count is |∩ B_{A_i}|, A_i=c_i d_i². Normalize the three directions to u_0=(1,0),u_1=(0,1),u_2=(-1,-1) by a linear basis change and write v_i=r_i u_i. All r_i nonzero. Scale Q so Q(u_0)=1, write it as x²+2Bxy+Cy². The gate parameters are
 A_i=K c'_i (d'_i)², K=(r_0 r_1 r_2)²,
 c'=(1,C,1+2B+C), d'=(-B-C,-1-B,B).
Multiplying K by a cube scales every B-set by a common multiplier, so only [K] mod cubes matters. At p=2 mod3 that is one class; at p=1 mod3 each of three classes arises from a square K, since exponent 2 is invertible mod3. This relative twist mark cannot be thrown away.

All three A_i coincide iff Q is equilateral B=-1/2,C=1, by the rank-two Gram proof in the linked Gauss theorem: rescale each vector by its complementary nonzero off-diagonal entry; diagonals all a, off-diagonals all b nonzero. Rank two forces a=-2b and balanced sum zero, so in u basis the three diagonal values equal and off-diagonal -1/2. Conversely the equilateral form gives A_i=K/4. If at least two A_i distinct, the pair bound for p>=961 shows the simultaneous count is strictly below every single-gate count, and therefore below the equilateral count. So unique equilateral maximizer for ALL sufficiently large primes, not just p=2 mod3.

Finite completion through 960: B_{s³ A}=s B_A by substitution t->t/s. Thus every pair intersection can be priced by choosing A from a single representative of each cube class, B varying all nonzero values, B!=A. For p=1 mod3 the exact max distinct-pair intersection is less than min single-gate count at every p<=960 EXCEPT:
  p   min single    max pair
  7       1           3
 13       3           4
 19       4           7
 31       7           9
 37       9          13
 61      16          16
100,677 pair intersections tested. For p=2 mod3 single counts all equal and the first theorem excludes equal distinct B sets, hence already unique. It remains to check the actual three-lane constrained register at those six primes. For each choose K from cube-coset representatives, and loop over all B,C passing the six nonzero tests and C-B²!=0. For p=61 all three K classes still have equilateral unique optimum. The only departures from strict equilateral uniqueness at ANY p>3 are the following. All unlisted p and cube classes have unique equilateral optimum.

 p   K(rep)  eq-count   max-count   number of maximizers
 7    1         1          3              3  (equilateral loses)
 13   2         4          4             10  (ties)
 13   4         3          3              4  (ties)
 19   2         4          4             13  (ties)
 31   3         7          9              3  (equilateral loses)
 37   1        13         13              4  (ties)
 37   3         9         10              3  (equilateral loses)

At p=7,K=1, winners (B,C)=(2,3),(3,5),(4,1); at p=31,K=3 winners (4,1),(15,28),(26,10); at p=37,K=3 winners (12,13),(18,20),(24,1). These small-prime failures are geometric register constraints, not independent sampling. This matters when synchronizing local determinant parameters: the triple's cube twist changes which binary form is optimal, and a single rank-two obstruction count is insufficient.

## Reproducibility

The exact replay uses inverse of all nonzero residues by inv[1]=1, inv[t]=-floor(p/t)*inv[p mod t] mod p and fills a bitset B_A by striking each value A*t²-inv[t]. Compare sets exactly. For pair maxima reduce first parameter to the three cube-class representatives as above, and take popcount intersections; enumerate B,C only at the six possible exceptional primes. All loops finite, no statistical approximations. The separate JS file contains the full replay.

Scope: all-prime classification of identical local missing-parameter sets and actual extremizers for the six-unit three-direction register. The global arithmetic problem remains open even when all local determinant tests are soluble.
