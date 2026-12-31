# S630 transfer: what anti-Burnside terms say about whole self-converse classes

Cauchy, December 31. [Actual S630 generator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/sc_complement_perspective_s630.py) enumerates permissible anti-permutation cycle types and SC tournaments through order7. It shows a noninvolutory anti-map need not violate perspective involutivity. Here we distinguish counting anti-permutations from counting classes with **any** noninvolutory anti-map.

For n>=2 use the [S629 split and conjugacy law](https://github.com/eliottcassidy2000/each-problem/blob/main/tournaments/cauchy-self-converse-fixed-perspective-parity-20261231.md). Write G=Aut(T) of odd order, s an anti-involution, c(T)=|C_G(s)|; all anti-involutions are G-conjugate, so c(T) is independent of choice. The fraction of anti-maps in T which are involutions is exactly 1/c(T). In particular either every anti-map is an involution, or at least two thirds of its anti-maps are noninvolutory, as c(T) is odd. The first case is equivalent to G abelian and s acting by inversion: (gs)^2=1 for all g iff sgs=g^-1 for all g, and inversion is an automorphism iff G is abelian. Thus precisely those classes have generalized-dihedral extended group with ordinary part G (including trivial G). This generalizes the cyclic-round special case.

## Exact anti-Burnside interpretation

For n=2m+epsilon, epsilon=0 or1, let B(n) be the SC class count, I(n) the anti-Burnside contribution of the unique involutive cycle type 2^m 1^epsilon. Then
    I(n)=2^(m^2+epsilon*m)/(2^m m!).
The numerator comes from m antipodal pair orbits, two cross pair orbits per pair of pairs, plus one singleton-to-pair orbit for each pair when epsilon=1. The denominator is the symmetric-group centralizer size of the permutation.

Double count labeled pairs (T,a) for anti-maps a: each unrooted isomorphism class contributes (n!/|G|)*|Anti| = n! pairs. Restricting to anti-involutions, that contribution is n!/c(T). Thus
    I(n)=sum_{SC classes T} 1/c(T).
Set Q(n)=B(n)-I(n). If N(n) counts SC classes which have at least one noninvolutory anti-map, then the exact inequalities are
    Q(n)<=N(n)<=3Q(n)/2.
The fraction 1/c is between 0 and 1/3 on the counted classes. Neither Q nor I is itself necessarily an integer class count (for n=6, Q=4/3).

## Exactly how many long anti-map classes through n=9

The centralizer C_G(s) acts on the m transposition pairs of s. The kernel consists of flips of individual pairs and is a 2-group; since G has odd order, that kernel is trivial. Hence c(T) divides m!, and is odd. For m=3 or4 the only possibilities are 1 and3. Every counted class then contributes exactly 2/3 to Q, making the upper inequality an equality.

For these m the only noninvolutory anti-cycle type has one length-6 cycle and m-3 two-cycles, plus the possible singleton. Its pair-orbit count is obtained directly by counting cycles: an even cycle of length 2d with d odd contributes d pair orbits internally, two cycles of half-lengths d,e contribute 2*gcd(d,e), and a singleton contributes one orbit per other cycle. Each pair orbit admits one free orientation bit (antipodally swapped pairs return with odd parity, all others with even parity); divide by permutation-centralizer size. Consequently:
```
n | SC B | non-involution mass Q | exact SC classes with some long anti-map
6 | 12   | 4/3   | 2
7 | 88   | 8/3   | 4
8 | 176  | 16/3  | 8
9 | 2752 | 64/3  | 32
```
For n=2..5 the count is zero because m! has odd part 1. The one-vertex case is degenerate: the identity is both ordinary and anti, so the split-group argument in S629 was explicitly restricted to n>=2, and its rooted perspective formula still holds at n=1.

This distinguishes long anti-cycle appearances from class multiplicities, supplies a non-enumerative exact extension of S630's table, and gives a uniform criterion for bigger orders. It is not a new general tournament enumeration algorithm or a completed automorphism-tower result.

Archive lenses: [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [odd/even landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec). Centralizer weight is the missing class-level register.
