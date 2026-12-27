# Seventeen as a real modular action: Fermat doubling necklaces and the 17-site dessin
Archive pass 963; [Kind-Pasteur 2026-03-21 S18n](https://github.com/eliottcassidy2000/math/commit/70eba323f25df04a74927e248e9a21754b98296f). The source explains an arbitrarily grouped list of 17 claims by 2²+3²+2² and suggests an action of the modular generators. There is a precise finite modular action on 17 physical points, and a separate exact Fermat-*exponent* dichotomy on circulant tournaments. Neither proves the Fermat-prime conjecture or a completeness count of impossibilities.

## 1. Audit of the proposed list action
On its seven category labels the source explicitly suggests S=(1 4)(2 3) and R=ST=(1 5 6). These certainly give a representation of C2*C3=PSL(2,Z), since S²=R³=1. On the four labels {1,4,5,6}, they generate S4 (a three-cycle and a transposition connecting the remaining site). The action on {2,3} is exactly the parity character of that S4, and {7} is fixed. Thus the image has order24, and SR has cycle structure (1 5 6 4)(2 3)(7), order4. It factors through the spherical (2,3,4) quotient, not an intrinsic action on actual tournament invariants. Lifting it trivially within equal-sized categories yields a 17-element permutation representation (3 copies of the natural 4-point representation, 2 copies of the parity-swapped 2-point representation, one singleton). Changing those multiplicities leaves the identical group action pattern. The number 17 is not forced by this grouping and there is no proof of an exhaustive list.

## 2. A literal genus-one dessin on 9 and 17 points
Let q=2^m, m>=2, X=P^1(F_q). Pick a generator lambda of the norm-one subgroup of F_{q²}^* (order q+1) and tau=lambda+lambda^{-1} in F_q. With a=tau+1, set
S_a=[[1,a],[0,1]], R=[[0,1],[1,1]], T=S_a R.
Since q+1>=5, tau!=1 (otherwise lambda has order3); hence a!=0. S_a has order2 and fixes exactly infinity. R has order3, with two rational fixed points if m is even and none if m is odd: they solve x²+x+1=0. T has determinant1 and trace tau, eigenvalues lambda,lambda^{-1}; T has order q+1. No proper nonidentity power fixes a rational point, since the two eigenlines are nonrational (lambda^i is in F_q only if it is 1, by gcd(q-1,q+1)=1). Thus T is a regular (q+1)-cycle and the generated action on X is transitive, whether or not we ask about the whole ambient group.

As in the finite ribbon map of [pass 955](https://github.com/eliottcassidy2000/each-problem/commit/e7dddfcb5eb929493115e82d96a245353256916b), use cycles of S_a and R as black and white vertex rotations, and cycles of S_a R as faces. With N=q+1 and f_R=2 for m even,0 for m odd, the Euler characteristic is
2-2g=(N+1)/2+(N+2 f_R)/3+1-N.
Hence **g=(q-4)/12 if m even, and g=(q+4)/12 if m odd**. Exactly q=8,16 give genus one in this family (N=9,17). This is an actual modular permutation action on a physical finite point set, and a real explanation for a paired 9/17 geometric boundary; it is not the ordinary modular curve X_0(9) or X_0(17).

Exact finite matrix replays (F_q as binary polynomials with irreducible masks 7,11,19,37,67 for m=2..6 respectively). BFS the two matrices modulo the field polynomial. The group sizes agree with q(q²-1), the full PSL(2,q), in these five explicit cases (not used as an all-m generation theorem). In particular q=16 gives 4080. The following records give a, genus, group size, cycle lengths and T's literal full cycle; infinity has label q:
[
  {
    "q": 4,
    "a": 2,
    "cs": [
      2,
      2,
      1
    ],
    "cr": [
      3,
      1,
      1
    ],
    "t": [
      0,
      3,
      1,
      4,
      2
    ],
    "genus": 0,
    "group": 60
  },
  {
    "q": 8,
    "a": 3,
    "cs": [
      2,
      2,
      2,
      2,
      1
    ],
    "cr": [
      3,
      3,
      3
    ],
    "t": [
      0,
      2,
      5,
      4,
      1,
      8,
      3,
      6,
      7
    ],
    "genus": 1,
    "group": 504
  },
  {
    "q": 16,
    "a": 2,
    "cs": [
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      1
    ],
    "cr": [
      3,
      3,
      3,
      3,
      3,
      1,
      1
    ],
    "t": [
      0,
      3,
      11,
      14,
      10,
      7,
      5,
      15,
      1,
      16,
      2,
      12,
      6,
      4,
      9,
      13,
      8
    ],
    "genus": 1,
    "group": 4080
  },
  {
    "q": 32,
    "a": 6,
    "cs": [
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      1
    ],
    "cr": [
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3
    ],
    "t": [
      0,
      7,
      8,
      2,
      26,
      25,
      23,
      14,
      11,
      31,
      18,
      27,
      19,
      4,
      17,
      13,
      1,
      32,
      6,
      10,
      22,
      3,
      20,
      28,
      21,
      24,
      12,
      9,
      16,
      30,
      29,
      5,
      15
    ],
    "genus": 3,
    "group": 32736
  },
  {
    "q": 64,
    "a": 2,
    "cs": [
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      1
    ],
    "cr": [
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      3,
      1,
      1
    ],
    "t": [
      0,
      3,
      35,
      25,
      21,
      24,
      13,
      44,
      28,
      55,
      19,
      49,
      40,
      45,
      5,
      51,
      36,
      11,
      54,
      62,
      34,
      23,
      12,
      42,
      7,
      29,
      9,
      59,
      57,
      38,
      17,
      63,
      1,
      64,
      2,
      60,
      18,
      37,
      58,
      56,
      10,
      30,
      4,
      41,
      15,
      20,
      33,
      61,
      53,
      8,
      39,
      48,
      6,
      46,
      43,
      50,
      16,
      52,
      31,
      47,
      14,
      27,
      22,
      26,
      32
    ],
    "genus": 5,
    "group": 262080
  }
]
Irreducibility can be checked by division by all monic binary polynomials of degree <=m/2. For q=16 the order-2/3 generators are S with a=2 (the polynomial variable) and R as written.

This transitive modular action cannot preserve any tournament up to global converse. Indeed, if each generator transports the tournament either to itself or its converse, the sign defines a homomorphism of the generated group into C2. The odd orders of R and T force their signs positive, hence S_a positive. But its nontrivial involution swaps an unordered pair's endpoints, reversing that edge; impossible. This is a concrete constraint on total orientation choice under the proposed symmetries, independently of forbidden H values.

## 3. Genuine Fermat-index dichotomy for all circulant binary charts
Fix N=2^m+1 (not necessarily prime), q=N-1. The Singer cyclic action on P^1(F_q) can be represented by multiplication on F_{q²}^*/F_q^*, a group of order N acting regularly on the one-dimensional F_q subspaces. Field Frobenius x->x² is F_q-semilinear and acts on cyclic labels as multiplier 2. Inversion is its mth power because 2^m≡-1 mod N. A Singer-invariant tournament is precisely a binary difference chart D: on the cyclic labels take a subset of nonzero residues containing exactly one of d,-d for each pair. There are 2^{q/2} charts. The doubling action D->2D is a permutation of them. Its mth power is converse and its (2m)th power identity; the multiplier order is exactly 2m since no positive exponent <=m gives 1 mod N and any proper divisor of 2m is <=m.

Write m=2^s u, u odd. A chart can be fixed by the dth power only if the subgroup generated by 2^d has odd order: if it has even order it contains the unique involution -1 of the cyclic multiplier group, forcing D=-D, impossible; if it is odd then the subgroup's nonzero residue orbits pair freely with their negatives, giving independent representative choices. This works also for nonunit residues, since an odd-order permutation cannot send a nonzero residue to its own negative somewhere in an orbit for odd N. Thus the only possible periods are d=2^{s+1}v for v|u. At least one chart exists with that smallest period d=2^{s+1}, because the subgroup order u is odd. Consequently **every chart has its full 2m doubling period iff m is a power of two**. This is exactly the Fermat exponent condition, and is true for composite Fermat numbers as well. It cannot distinguish F_5 from the preceding primes.

There is a closed histogram. For divisor v|u put d=2^{s+1}v and L=u/v. The number o(v) of nonzero residue orbits under 2^d is
o(v)=(1/L) sum_{j|L} phi(j) 2^{2^s v L/j}.
Proof by Burnside: the lth power of the subgroup generator fixes gcd(2^m+1,2^{dl}-1)-1 nonzero residues. If g=gcd(m,dl), the gcd is 2^g+1 (also at l=0). Indeed m/g is odd, dl/g even, coprime, and Bezout with odd coefficient on m/g gives 2^g=-1 modulo the common gcd; the converse divisibility is immediate. Grouping l by gcd(l,L) yields the formula. Thus o(v) itself is an ordinary necklace count of length L over an alphabet of size 2^{2^s v}. Pairing these orbits with their negatives gives Fix(D by 2^d)=2^{o(v)/2}. Möbius inversion on the divisors of u gives exactly
E(v)=sum_{w|v} mu(v/w) 2^{o(w)/2}
charts of least period 2^{s+1}v, hence E(v)/(2^{s+1}v) cyclic chart orbits. In every orbit, converse is the midpoint (because m/(d/2) is odd). For m even the doubling map itself cannot be an anti-automorphism of a chart; for m odd its period-two charts are exactly the ones where doubling sends D to converse.

Direct enumeration of all binary charts for m=1..5 verifies the histogram:
[{"m":1,"hist":{"2":1}},{"m":2,"hist":{"4":1}},{"m":3,"hist":{"2":2,"6":2}},{"m":4,"hist":{"8":32}},{"m":5,"hist":{"2":8,"10":6552}}]
Thus 17 labels (m=4) yield 32 doubling orbits of period8; 9 labels (m=3) have two orbits of period2 and two of period6. The formula m6 (N65) gives 1024 orbits of period4 and 357913600 of period12. At m8 (N257) every chart orbit has period16, as predicted. These are actual sign-chart counts, not counts of a hand-selected list of impossibilities.

## 4. A second definite meaning of 17: full multiplier classes and H values
For prime p=2^m+1 with m a power of2, the full multiplier group F_p^* is a 2-group. It acts freely on circulant difference charts: any nontrivial subgroup contains -1, which sends D to converse. Moreover any isomorphism between two prime-order circulant tournaments is represented by a multiplier (possibly followed by translation). Proof: the standard translation subgroups have order p and are Sylow in their full automorphism groups since v_p(p!)=1. An isomorphism transports one such subgroup to a Sylow subgroup of the target; conjugate within target automorphisms to identify the standard translations. The resulting permutation normalizes translations, so is affine (determined by its image of 0 and the generator's step). Thus there are **exactly 2^{(p-1)/2}/(p-1) circulant tournament isomorphism classes at such Fermat primes**; no statement about unknown Fermat primality follows. For p=17 there are exactly 16 classes. Every one is self-converse by negation.

Complete exact Hamilton counts at p=17 using each of the 16 full-multiplier representatives (mask bit i-1 chooses negative i rather than i, i=1..8). The orbit size is16. Translation normalizes first vertex0; DP on the remaining 16 vertices gives h=H/17 by integer path addition.
[
  {
    "z": 0,
    "size": 16,
    "H": 13689269499,
    "h": 805251147
  },
  {
    "z": 1,
    "size": 16,
    "H": 13496380733,
    "h": 793904749
  },
  {
    "z": 2,
    "size": 16,
    "H": 13486964977,
    "h": 793350881
  },
  {
    "z": 3,
    "size": 16,
    "H": 13491417243,
    "h": 793612779
  },
  {
    "z": 4,
    "size": 16,
    "H": 13551423911,
    "h": 797142583
  },
  {
    "z": 5,
    "size": 16,
    "H": 13526567225,
    "h": 795680425
  },
  {
    "z": 6,
    "size": 16,
    "H": 13478929757,
    "h": 792878221
  },
  {
    "z": 7,
    "size": 16,
    "H": 13627838945,
    "h": 801637585
  },
  {
    "z": 9,
    "size": 16,
    "H": 13560055389,
    "h": 797650317
  },
  {
    "z": 11,
    "size": 16,
    "H": 13519308361,
    "h": 795253433
  },
  {
    "z": 16,
    "size": 16,
    "H": 13506158929,
    "h": 794479937
  },
  {
    "z": 17,
    "size": 16,
    "H": 13544403013,
    "h": 796729589
  },
  {
    "z": 19,
    "size": 16,
    "H": 13551813041,
    "h": 797165473
  },
  {
    "z": 25,
    "size": 16,
    "H": 13492503135,
    "h": 793676655
  },
  {
    "z": 27,
    "size": 16,
    "H": 13540194969,
    "h": 796482057
  },
  {
    "z": 41,
    "size": 16,
    "H": 13507244311,
    "h": 794543783
  }
]
All 16 H values are distinct; in this finite circulant family max is the interval carousel mask0, min mask6. No assertion that a circulant is globally optimal among all tournaments. This adds a literal path-count partition at the order of the source's Fermat prime.

## 5. Connections and a related verification
The source's assertion that 17 is the final Cayley–Dickson prime is false already because 257=2^8+1 and 65537=2^16+1 are prime. The fact that m must be a power of two for 2^m+1 to be prime follows by factoring a^odd+1 when m has an odd factor; it does not prove only five Fermat primes. Our chart-period theorem is exactly equivalent to that necessary exponent condition, not to primality itself.

Three archive lenses: [Cayley normalized ratio](https://github.com/eliottcassidy2000/math/commit/4fb1ee6f5fa53d7860fa9420729f0af121cd57ed) isolates the field generator; [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) motivates distinguishing field characteristic from cyclic order; [Christoffel rigidity](https://github.com/eliottcassidy2000/math/commit/aca89f21ccae1e6c91b3b028c9ee4467c42680f2) keeps the literal period before counting sign choices. This fits the peer's newly exact Paley31 necklace DP and the prior root/field distinction: the same orbit tools apply to a four-symbol subset bank there and a two-choice antipodal sign chart here. Searches of each-problem and supporting abstract-structures/numerology/translations for Fermat circulant tournament/circulant17 Hamilton/PSL2 F16 genus found no indexed matching result.

Separately, independent subset-cycle and rooted-path DP verifies Hadamard's two strong nonreal lifting witnesses posed after [pass 962](https://github.com/eliottcassidy2000/each-problem/commit/eb0a92f5422a61b68e0940ad6ab91c151d8fdb3d): for rows [136,1,131,134,271,31,63,370,111] marked vertex7, P=1+191x+38x²+2x³, Q_root=557+153x+14x²; for rows [136,129,131,134,271,31,63,368,111], P=1+269x+52x²+4x³, Q_root=553+144x+12x², R=P+Q_all=8242+4345x+248x²+4x³. These independently match his receipts. The strong return construction and his Rouché argument are the peer's result, not a new implication of our modular chart. Math remains source only.
