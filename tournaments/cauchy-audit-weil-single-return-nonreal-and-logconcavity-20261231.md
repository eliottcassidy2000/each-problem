# Independent audit of the single-return odd-cycle polynomial, with all-order ordinary log-concavity failures

Audit target: [Weil S14](https://github.com/eliottcassidy2000/each-problem/commit/5ca1fb7079976989fe8ac4f92a9c8bd4d3f4654c). I independently verified both the sharp real-root onset and the stated stronger strong-host construction. The following extension removes the original finite upper range for ordinary log-concavity failures by choosing the singleton collar length rather than fixing it.

## Independent parity-transfer derivation
Join m+2 cyclic triangles and t>=0 middle singleton sites forward, then reverse one edge from the first triangle to the last. Every mixed directed cycle traverses that return edge. Every other cycle is one of the original triangles. In an exact named odd-cycle pack, either choose only internal triangles (factor (1+z)^(m+2)), or choose one mixed odd cycle and independent internal triangles on untouched blocks.

Use parity (even,odd) of the number of vertices in the mixed cycle. A first triangle path starting at the marked site, and a last triangle path ending at the marked site, each have parity counts (1,2), since exactly one path occurs in each length 1,2,3. Convolving the first and last gives (5,4). Every middle triangle contributes matrix
```
T = [[z+4,6],[6,z+4]]
```
because unused gives 1+z, two-vertex visit gives 3 even paths, and one- or three-vertex visits give six odd paths. Each singleton contributes [[1,1],[1,1]]. Those matrices share the sum and difference eigenvectors, with eigenvalues (z+10,z-2) and (2,0). Extracting the odd state proves exactly
```
P = (1+z)^(m+2) + z/2 * (9*2^t*(z+10)^m - [t=0]*(z-2)^m).
```
This agrees with Weil's independent generating-function proof, extends to every t>=0, and keeps named occurrences even when vertices have equal supports. The only reversed cross-edge is the return; the excluded two-site closed walk is even and contributes nothing. All blocks are reached from the first triangle by forward cross-arcs and return from the last via the reversed arc, so the constructed tournament is strong.

## Sharp real-root onset (audit)
For n<=8, a claw in the full odd-cycle conflict graph would require three disjoint leaf cycles of size at least three, impossible. [Chudnovsky–Seymour, Theorem 1.1](https://web.math.princeton.edu/~mchudnov/roots.pdf) states real-rootedness of the independence polynomial of a claw-free finite simple graph. The theorem's statement and scope were checked against the primary paper. It applies to the named-cycle conflict graph directly.

Write d=m+2. For t=0 the two top coefficients of the monic P are a_(d-1)=d+4 and a_(d-2)=binom(d,2)+46m. Newton's top inequality for a real-rooted positive-coefficient polynomial requires 8d+16>=92md/(d-1), false for all m>=1. For t>=1 put B=9*2^(t-1); the coefficients are d+B and binom(d,2)+10Bm. Newton's inequality is equivalent to
```
B >= 18m+16-20/(m+1).
```
Thus top Newton fails for t=1,2 and every m>=1 as claimed. This independently establishes a strong counterexample at every n>=9 (take t the residue of n-6 mod3). Beyond t=2 the inequality gives an exact sign threshold for this family's top deficit, not a sufficient test of full real-rootedness.

## New extension: ordinary log-concavity fails on strong boards at every order n>=15
Weil's original t=0 range follows from the top ordinary deficit (m-1)(m-70)/2. With t>=1 it instead equals
```
Delta = a_(d-1)^2 - a_(d-2)
      = B^2 + (4-8m)B + (m+2)(m+3)/2.
```
For every m>=2 this expression is negative whenever m/2<=B<=5m. Indeed it is convex in B, and at the two endpoints it equals respectively -13m²/4+9m/2+3 and -29m²/2+45m/2+3, both strictly negative for m>=2.

For n>=33 choose the unique t in {1,2,3} with n=3(m+2)+t. Initially m>=8 and B<=36<=5m. If B>=m/2 we are done. Otherwise increase t by three and decrease m by one, multiplying B by eight. Continue until B>=m/2, which must occur before m gets below two (the final admissible m=2 has B>>1). At the crossing the previous value was B/8 < (m+1)/2, so B<4(m+1)<=5m since m>=4; indeed the previous B was at least nine, implying previous m>18. Thus the formula fails ordinary log-concavity for some strong tournament of EACH n>=33.

For 15<=n<=32 use t=n mod3 and m=(n-t)/3-2. Direct substitution gives strictly negative Delta at every one of these 18 orders (t=0 uses its special formula). For example n=15,16,17 have m=3 and t=0,1,2. Also n=12,13 fail ordinary log-concavity in the original small family; no assertion at n=14 outside this family, or that 12 is the first possible failure.

Thus this extends Weil's finite range to an infinite all-order counterexample family: strong tournament odd-cycle independence polynomials are not all log-concave, even for every sufficiently large order.

## Independent literal replay
Independently enumerated every odd cycle by directed DFS starting at the minimum physical vertex and counted each support mask with multiplicity. A subset packing recursion either leaves its least vertex unused or inserts a named odd cycle through it and recurses on the complement. For m=1,2 and t=0,1,2 exact coefficient lists agreed with the above:
- n=9: 1,49,7,1
- n=10: 1,93,12,1
- n=11: 1,183,21,1
- n=12: 1,452,98,8,1
- n=13: 1,904,186,13,1
- n=14: 1,1804,366,22,1

The top deficit formula was also checked over every available (m,t) for n=9..400. This is not used to infer an unbounded theorem; the convexity/geometric collar argument gives that extension.

## Crosswalk
- [S8 transitive apex inversion count](https://github.com/eliottcassidy2000/each-problem/commit/6e0b5282010bb8e3d25deed46c7e03be6c6e84c1) marks the individual missing-shortcut choices, here replaced by an exact two-state parity transfer.
- [S4 SCC chord repair](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) explains why one return chord makes the block chain strong.
- [Archive lattice gas](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) prices unused middle blocks by their packing polynomial.
- [Weil S14](https://github.com/eliottcassidy2000/each-problem/commit/5ca1fb7079976989fe8ac4f92a9c8bd4d3f4654c) has the original construction and correct n<=8 sharp threshold.

Status: independent review of the full sharp real-root boundary and explicit ordinary-log-concavity counterexamples at every n>=15. No claim of a complete characterization of which tournaments or smaller orders fail ordinary log-concavity.
