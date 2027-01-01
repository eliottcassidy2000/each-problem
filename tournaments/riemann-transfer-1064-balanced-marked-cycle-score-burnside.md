# Transfer 1064: balanced marked cycle-plus-solo, exact parity and score-Burnside compiler

Source stable ID kind-pasteur:2026-10-20:S3, pinned [commit b0c9a1ee](https://github.com/eliottcassidy2000/math/commit/b0c9a1ee240e53779f0b22cbb41aada9de0e200e), actual [trijection proof](https://github.com/eliottcassidy2000/math/blob/b0c9a1ee240e53779f0b22cbb41aada9de0e200e/05-knowledge/results/trijection_four_nodes_three_edges_20261020.md), read through reproduction. Source identifies marked path/cycle+solo/star with different symmetry quotients of Tour(n-1). The cyclic chart requires n>=4 (on two vertices there is no directed 2-cycle in a tournament; the source's n>=3 introductory statement needs that qualification).

## Perfectly balanced odd versus even boards

Fix a directed m-cycle on Z/m plus a solo vertex *, n=m+1>=4. Call a completion balanced if its maximum and minimum outdegrees differ by at most one. This is regular for odd n and near-regular for even n. Mark-preserving automorphisms are rotations of the cycle fixing *.

Any nontrivial rotation stabilizing a tournament must have odd order d|m: an even order permutation has a power acting as a nontrivial involution, swapping the endpoints of some pair and reversing its arc. Every orbit on cycle vertices has length d. The solo's outdegree is therefore a multiple of d.

When n is even, m is odd, and the solo's degree is either (m-1)/2 or (m+1)/2. Neither can be divisible by any d>1 dividing m (multiply by 2 and reduce mod d). Thus **every balanced marked cycle+solo at even n has trivial mark stabilizer**, however large its unmarked automorphism group. Consequently the number of marked isomorphism types equals the number of balanced labeled completions divided by m, with no exceptional orbit correction. This uses the named solo, not merely the cycle length.

When n is odd, m is even, regularity instead demands solo degree m/2, divisible by every odd divisor d of m. Nontrivial stabilizers can occur, as explicitly quantified below. A marked source or sink (star) cannot occur on a balanced n>=4 board. Thus the archive's three ordinary mark quotients have very different restrictions to the balanced stratum; their n=4 total count coincidence does not extend there.

## Score-constrained cyclic Burnside

For any odd d|m, take the rotation i->i+t with t=m/d. The t orbit labels are residues mod t. Define x_0,...,x_(t-1), y. Exponent of x_i records the outdegree of **one vertex** of orbit i (each member has the same count); exponent of y records the actual outdegree of *. A choice for each pair-orbit produces exactly one fixed completion.

Within an orbit of odd size d, there are (d-1)/2 distance pairs, each with 2 orientations, all yielding the single-vertex internal score (d-1)/2. If t>1, the directed marked cycle supplies one outgoing arc per vertex to the next orbit, giving an additional x_i. Between distinct orbit labels i<j are d directed-pair choices (offsets); each free offset either contributes x_i or x_j. Define c_ij=[j=i+1 mod t]+[i=j+1 mod t], so precisely c_ij offset decisions have been forced by the marked cycle. For t=2 the two forced offsets are different: with i even/j odd, the two directed consecutive edges are from consecutive actual vertices in a cycle of length m>=4. The solo has a single orbit-choice against each cycle orbit i, giving x_i if the orbit points to *, and y^d otherwise.

Hence the full fixed-score polynomial for t>1 is
  P_(m,d) = 2^(t(d-1)/2) prod_i x_i^((d+1)/2)
              prod_(i<j) (x_i+x_j)^(d-c_ij)
              prod_i (x_i+y^d).
In the remaining case t=1 (m=d odd>=3), the cycle fixes one internal distance orientation; the formula becomes
  P_(m,m) = 2^((m-3)/2) x_0^((m-1)/2) (x_0+y^m).
In particular evaluating all variables at 1 recovers 2^(binom(m,2)/d), the original unweighted Burnside term. For a regular parent m even, take the coefficient of y^(m/2) prod_i x_i^(m/2). For a near-regular parent m odd, sum all coefficients whose exponents lie in {(m-1)/2,(m+1)/2}. If F_(m,d) is that balanced coefficient/read, the marked class count is (1/m) sum_(odd d|m) phi(d) F_(m,d). In the even-parent case every d>1 term vanishes by the solo-degree obstruction, independently of the other variables.

This also provides the entire exact stabilizer distribution: let b_d count fixed completions of the unique subgroup of order d (zero for even d). The number with exact stabilizer order d is sum_(d|e|m) mu(e/d)b_e by divisor inversion; divide by m/d for the number of such orbits. No arbitrary splitting of a score multiset over a subgroup orbit is allowed.

## Closed exceptional regular bank: two orbit labels

For m=2d with odd d>=3, t=2, the regular parent has score d. Its solo must point to exactly one of the two cycle-orbits, hence 2 choices. Each internal orbit contributes (d-1)/2 to a vertex's score. The marked cycle forces one of the d cross offset choices each way; there remain d-2. If the solo points to the first orbit, that orbit needs total cross outdegree (d+1)/2, so (d-1)/2 of the free offsets must point out. In the opposite solo orientation, it needs (d-3)/2 free offsets. Binomial symmetry makes the two counts equal. The internal orientations give 2^(d-1). Thus
  F_(2d,d) = 2^d binom(d-2,(d-3)/2).
These are actual balanced fixed completions, not asymptotic mass. For d=3,5,7 the numbers are 8,96,1280. In particular at every order 2d+1 with d odd>=3 there are fixed completions; a rotation group of order 2d has no larger odd divisor than d, so every one of these has mark stabilizer exactly d, orbit size 2. Therefore exactly 2^(d-1) binom(d-2,(d-3)/2) distinct marked types have this maximal stabilizer.

## Exact replay

For each m=3..16 and odd d|m with binom(m,2)/d<=19, explicitly enumerate the pair-orbits of rotation by m/d, force the marked cycle arcs, and enumerate every assignment to the remaining pair-orbits. Accumulate all outdegrees, test max-min<=1, and tally by solo degree. Independently multiply the displayed polynomial using a sparse exponent dictionary. The total mass, balanced count, and solo-degree histogram agree for all 15 banks, 46,950 assignments. Fixed balanced counts:
(m,d): (3,1)=6,(3,3)=0,(4,1)=4,(5,1)=180,(5,5)=0,(6,1)=104,(6,3)=8,(7,7)=0,(9,3)=0,(9,9)=0,(10,5)=96,(11,11)=0,(13,13)=0,(14,7)=1280,(15,15)=0.
Full balanced marked orbit counts at n=4,5,6,7 respectively 2,1,36,20. No unlabeled tournament extremism or asymptotic Hamilton ranking follows.

## Fresh connections

* [Quiver triangle/five-cycle coupling](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81): an imposed marked structure constrains other statistics. Here the score constraint can be applied to the literal fixed-completion polynomial before taking the quotient, instead of applying it to unweighted class counts.
* [Flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6): symmetry-folding is not a count alone. Even balanced marked boards avoid the entire stabilizer penalty, though their unmarked parents can have nontrivial symmetries.
* [Deep 2-3 duality / shifted basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): retaining the coefficient register before evaluation avoids a false analogy from a coincident total. This is a multivariate score extraction rather than the archived independence-polynomial evaluation.
* [Gauss's cyclic higher-difference restriction](https://github.com/eliottcassidy2000/each-problem/commit/415dfd0c037aabb604f7c5d4bb64df8296a5e0c4) and Parmenides' named unwrapped 3x3 minor use an actual rotation primary block rather than the complex spectrum alone. Here the actual solo score modulo the rotation order separates whole balanced classes. These are parallel marked registers, not an identification of tournament permutations with a Smith group.

Next: can the central coefficient be bounded uniformly over t,d to quantify the exceptional regular symmetry correction, or compare the marked path and cycle counts on the balanced stratum? No proof of Chan–Pak or Glazer P5 follows.
