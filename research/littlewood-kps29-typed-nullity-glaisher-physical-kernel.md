# KPS S29: Glaisher nullity count and full typed physical kernel

Pass 354, manifest index 90/raw ordinal 91. [Archived S29](https://github.com/eliottcassidy2000/math/commit/3e2ad694449a516c0e1eb47528d4f58414b4ed64) asks for the closed counting sequence behind the typed odd-cycle null space. The answer is the distinct-part partition number. Keeping fugacity changes the rank from linear to quadratic; importantly, all these formal kernel directions belong to the signed span of actual tournament reports.

## Exact count of types

For fixed n, a pack type is a multiset μ of odd cycle lengths ≥3 with total |μ|≤n, including the empty type. Adjoin exactly n−|μ| copies of 1 for unmatched singleton sites. This is a bijection with partitions of n into odd parts (no extra choices). Glaisher's binary carrying map merges 2 equal copies of an odd part into one doubled part, and continues; the binary expansion of each multiplicity gives a unique partition of n into distinct parts, reversible by factoring powers of two.

Thus the number of types is exactly q(n), the distinct-part partition number with generating series ∏_{j≥1}(1+z^j)=∏_{odd j≥1}(1−z^j)^−1. No independent partition of omitted size is required: the number of singleton sites is forced.

For nonempty types define c=number of cycles, d=Σ(l−1)/2. The scalar forward polynomial at x=2 sees only weighted total at each d, by [S28](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994). The eligible d are 1,...,floor((n−1)/2), each realized by a single long cycle type of length 2d+1. Including the empty type the rank is ceil(n/2) for n≥1 (at n=0 rank1). Hence the archived scalar nullity is exactly

q(n)−ceil(n/2).

At odd n=3,5,...,21 this gives 0,0,1,3,6,11,19,29,44,65, matching S29.

With the fugacity variable x retained, the observer instead keeps c as well as d. The eligible pairs satisfy c≥1, d≥c, 2d+c≤n. For each c their number is floor((n−3c)/2)+1. Including the empty type gives exact rank

R(n)=1+Σ_{c=1}^{floor(n/3)} (floor((n−3c)/2)+1)
    =1+nearest_integer(n²/12).

There are no half-integer ties. Equivalently put c'=c−1, d'=d−c, and h=n−2d−c; count solutions 3c'+2d'+h=n−3, so the generating function for R is 1/(1−z)·[1+z³/((1−z³)(1−z²))]. For n=6k+s, 0≤s<6, direct summing gives R=1+3k²+ks+δ_s with δ=(0,0,0,1,1,2), proving the nearest-integer expression (also at n=0,1,2). The bivariate nullity is q(n)−R(n).

| n | q(n) | scalar rank | bivariate rank | scalar null | bivariate null |
|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 2 | 2 | 0 | 0 |
| 5 | 3 | 3 | 3 | 0 | 0 |
| 7 | 5 | 4 | 5 | 1 | 0 |
| 9 | 8 | 5 | 8 | 3 | 0 |
| 11 | 12 | 6 | 11 | 6 | 1 |
| 13 | 18 | 7 | 15 | 11 | 3 |
| 15 | 27 | 8 | 20 | 19 | 7 |
| 17 | 38 | 9 | 25 | 29 | 13 |
| 19 | 54 | 10 | 31 | 44 | 23 |
| 21 | 76 | 11 | 38 | 65 | 38 |

For even order the first bivariate collision is n10, types (3,7) and (5,5); at odd n the first is n11. The scalar collision starts at n6: one 5-cycle versus two 3-cycles, with their different fugacity weights. Both null fractions tend to one. Elementary proof without partition asymptotics: for k with k(k+1)/2+k<n, every subset of {1,...,k} gives a distinct partition of n by adjoining the remaining part (>k), so q(n)≥2^k for k=Θ(sqrt n), whereas the two ranks are linear and quadratic.

## Full physical typed lattice, stronger than the grouped result

Let variables z_l separately mark every odd cycle length l≥3, i.e. the typed report is Σ_μ a_μ z^μ with a_μ counting actual disjoint cycle packs of that type. Fix a target nonempty μ=(l1,...,lc), |μ|≤n.

For each l_i choose a transitive block of size l_i with its long edge reversed. Every directed cycle uses that edge, and every possible directed odd cycle consists of it and an odd internal subset. Thus the block typed report is 1+f_i, where

f_i=Σ_{odd 3≤s≤l_i} binom(l_i−2,s−2) z_s.

The coefficient on z_(l_i) is exactly one. Ordinally join all c blocks and append transitive singleton padding. For each subset of blocks replace its complement by equally sized transitive blocks; all 2^c boards are actual n-site tournaments. Take their alternating signed combination. Since ordinal joins multiply the typed reports, inclusion-exclusion leaves ∏ f_i, homogeneous of total cycle count c. Its unique term of largest total support is z^μ with coefficient one; every other term has smaller support. Consequently all such signed combinations form an integral unit-triangular matrix, ordered by support within a fixed c. Inverting by integer subtraction generates every nonempty typed unit vector. This proves:

**The signed difference lattice of actual typed tournament reports is exactly Z^{q(n)−1}.**

The empty coordinate is common and does not vary. This upgrades [the immediately preceding grouped lattice result](https://github.com/eliottcassidy2000/each-problem/commit/472a051a9e9fb8ce20d2e82ff343bf786765340d) to the full length-type lattice. Distinct cycles on the same vertex set are counted with multiplicity as usual. This is not a positive realization theorem for single tournaments.

## Primitive kernel generators and physical meaning

For bivariate (c,d) grouping the map sums all coordinates with that pair; it is onto and has Smith factors all one. Within each group choose canonical half-defect partition (d−c+1,1,...,1), i.e. odd cycle lengths (2(d−c+1)+1,3,...,3). Every other type minus that pivot generates a primitive kernel basis. Alternatively local unit transfers between positive half-defects a,b -> a+1,b−1 (b≥2) connect every partition of d into c positive parts to its pivot. These transfer two vertices' worth of length between abstract cycle atoms; they are a kernel generator on reports, not necessarily an arc move on one tournament.

For scalar x=2 grouping a type with c cycles contributes 2^c to its defect d. Choose the single-cycle type of length 2d+1 as pivot. Then the primitive kernel generators are

e_μ − 2^(c−1) e_(2d+1).

Each target row has gcd2 and these generators span the entire kernel integrally; scalar defect-difference lattice has Smith factors 2 in each row. At any fixed nonzero integer fugacity x, replace 2^(c−1) by x^(c−1) and the corresponding factor by |x|. This makes explicit why the scalar defect nullity ignores c while the bivariate rank does not. The exact physical signed lattice theorem shows every such formal kernel generator is an integer signed combination of actual reports; it does not infer actual positive pairs of boards with identical P.

## Replay and archive connections

202 exact checks n=0..100: compare cumulative odd-part count excluding 1 against the distinct-part recurrence, and the literal sum of ranks against 1+round(n²/12). The combinatorial bijections and integral triangular construction prove all n. The source's type nullity now has a closed generating function; no reliance on a sequence lookup necessary.

- [Glaisher/Witt even-graph bridge](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/07-reflections/lrc14-glaisher-witt-even-graph-bridge-codex-s37.md): the same exact binary carrying bijection gives the unreduced type alphabet; this application is strictly an odd-part partition identity, not a runner theorem.
- [The Euler parity carrier](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/07-reflections/lrc14-is-eulers-parity-duality-at-the-apex-prime-kps.md): distinguish a literal parity-preserving correspondence from a scalar analogy.
- [MRB parity and packing defect transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md): the inherited weighted grade is the projection; the typed lattice identifies exactly what that projection loses.
- [Peer's fixed-H converse density](https://github.com/eliottcassidy2000/each-problem/commit/99509513972e5c2cd256065b6027d5a066b8ee24) also distinguishes a partition-like indexing alphabet from actual isomorphism classes. Here q(n) counts pack types, not tournaments or their number of realizable reports.

Next: construct actual distinct strong boards that share the entire bivariate (c,d) grade polynomial yet differ in length types, rather than merely signed combinations. No unrestricted Chan–Pak theorem.
