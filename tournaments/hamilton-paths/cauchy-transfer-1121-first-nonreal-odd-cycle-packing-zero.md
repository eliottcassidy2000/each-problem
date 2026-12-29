# The first genuinely nonreal odd-cycle packing zero is at nine vertices

Transfer 1121, opus 2026-03-22 S156, [archive](https://github.com/eliottcassidy2000/math/commit/486932e800b1cb1d3aefcab481c9e735c00ad0ab). It studies the independence polynomial of the physical odd-cycle conflict graph Ω(T). The archived loop accidentally breaks after its first cycle on each support; this loses named cycles and invalidates its evaluation/collision census. Here every directed simple odd cycle is counted modulo cyclic rotation, retaining its actual support, with distinct orientations counted separately.

Let I_T(z)=sum_k d_k z^k, where d_k counts packs of k vertex-disjoint directed simple odd cycles. The odd-cycle packing identity gives H(T)=I_T(2).

## Sharp first complex-zero threshold

Every I_T has only negative real roots for |T|≤8 (constant polys have no roots). At nine vertices there is a strong tournament with

    I_T(z)=1+49z+7z²+z³,     H(T)=135,

and its cubic discriminant is −348172, so it has one real root and a nonreal conjugate pair.

For ≤8 sites the degree is at most two. Let a=d_1,b=d_2. The disjointness graph of odd cycles on a nodes is triangle-free because a triple of disjoint cycles needs at least nine sites. Mantel's bound gives b≤a²/4, so the quadratic discriminant a²−4b≥0. With nonnegative coefficients, constant term 1, and b>0, both roots are negative; the linear case is immediate. No claw-free assumption or root approximation is needed.

For n=9 take three directed triangles A,B,C with all block arcs A→B→C and A→C. Choose u∈A,v∈C, reverse just u→v. All nine vertices lie in one SCC since the return edge links the three old SCCs, each internally strong. Every new odd cycle uses v→u. Its complementary path from u to v travels the old blocks in order. The path segment in A starts at u, segment in C ends at v, and B may be absent. In a directed triangle there is exactly one path of each length in vertices 1,2,3 starting at a specified vertex, and exactly three unconstrained paths of each of those lengths. Thus the new-cycle length polynomial is the odd part of

    (z+z²+z³)²(1+3z+3z²+3z³),

which has odd coefficient sum (90−(−2))/2=46. The direct old arc u→v is gone from the path bank but contributed length 2, even, so does not affect it. Together with the three original internal triangles this gives d_1=49. Two new cycles can never be disjoint since both use the return edge; a new cycle cannot be disjoint from A or C, and is disjoint from B precisely when it skips B. Skipping B gives odd coefficient sum (9−1)/2=4. Hence d_2=3+4=7. Only the three original triangles can make a disjoint triple since every new cycle meets A and C, so d_3=1. The integer discriminant is b²c²−4ac³−4b³−27a²+18abc for cubic az³+bz²+cz+1, giving the stated negative value. All nine choices of endpoints give the same result (triangle rotations).

This gives nonreal roots at every n≥9 by adding transitive outer singleton blocks, which change no odd cycles or packings. The nine-site witness itself is strongly connected; no assertion is made for strong examples at every greater order. In the example Ω contains an induced claw consisting of a return cycle through all three old triangles plus the three mutually disjoint triangles. It is the named conflict structure, not a scalar H, that permits the first complex pair.

## Corrected order-six census and susceptibility counterexample
For n≤6 one can directly count each odd-cycle support multiplicity c[S] by DFS rooted at the least vertex of each subset (no duplicate rotation); then d_1=sum c[S] and d_2=sum_(S<T, disjoint) c[S]c[T]. Exhaustive replay over 32768 boards gives 27 polynomials, not the archive's 24. Every physical polynomial evaluates to its Hamilton count by the identity, so there cannot be two different H for the same polynomial. The reverse map is not one-to-one.

At H=9, the two shapes are 1+4z and 1+2z+z². Their logarithmic derivatives I'(2)/I(2) are 4/9 and 2/3. This also gives a strict monotonicity counterexample to the archived general susceptibility claim: H=11, I=1+5z has derivative ratio 5/11<2/3. A local derivative is not a ranking of Hamilton heights. With positive z the actual Gibbs packing-size mean is z I'(z)/I(z) and the log-fugacity derivative of that mean is the packing-size variance; it is not simply I'/I.

Exact census with masks (arc bit 1 means i→j for i<j in lexicographic pair order):
[
  {
    "a": 0,
    "b": 0,
    "H": 1,
    "chi": 0,
    "count": 720,
    "mask": 0
  },
  {
    "a": 1,
    "b": 0,
    "H": 3,
    "chi": 0.3333333333333333,
    "count": 960,
    "mask": 2
  },
  {
    "a": 2,
    "b": 0,
    "H": 5,
    "chi": 0.4,
    "count": 2160,
    "mask": 4
  },
  {
    "a": 4,
    "b": 0,
    "H": 9,
    "chi": 0.4444444444444444,
    "count": 2880,
    "mask": 8
  },
  {
    "a": 2,
    "b": 1,
    "H": 9,
    "chi": 0.6666666666666666,
    "count": 80,
    "mask": 87
  },
  {
    "a": 5,
    "b": 0,
    "H": 11,
    "chi": 0.45454545454545453,
    "count": 1440,
    "mask": 12
  },
  {
    "a": 6,
    "b": 0,
    "H": 13,
    "chi": 0.46153846153846156,
    "count": 1440,
    "mask": 73
  },
  {
    "a": 7,
    "b": 0,
    "H": 15,
    "chi": 0.4666666666666667,
    "count": 2208,
    "mask": 18
  },
  {
    "a": 8,
    "b": 0,
    "H": 17,
    "chi": 0.47058823529411764,
    "count": 720,
    "mask": 16
  },
  {
    "a": 6,
    "b": 1,
    "H": 17,
    "chi": 0.5882352941176471,
    "count": 720,
    "mask": 83
  },
  {
    "a": 9,
    "b": 0,
    "H": 19,
    "chi": 0.47368421052631576,
    "count": 1440,
    "mask": 20
  },
  {
    "a": 11,
    "b": 0,
    "H": 23,
    "chi": 0.4782608695652174,
    "count": 1440,
    "mask": 24
  },
  {
    "a": 9,
    "b": 1,
    "H": 23,
    "chi": 0.5652173913043478,
    "count": 1440,
    "mask": 81
  },
  {
    "a": 12,
    "b": 0,
    "H": 25,
    "chi": 0.48,
    "count": 1440,
    "mask": 89
  },
  {
    "a": 11,
    "b": 1,
    "H": 27,
    "chi": 0.5555555555555556,
    "count": 480,
    "mask": 80
  },
  {
    "a": 12,
    "b": 1,
    "H": 29,
    "chi": 0.5517241379310345,
    "count": 2160,
    "mask": 154
  },
  {
    "a": 10,
    "b": 2,
    "H": 29,
    "chi": 0.6206896551724138,
    "count": 720,
    "mask": 153
  },
  {
    "a": 13,
    "b": 1,
    "H": 31,
    "chi": 0.5483870967741935,
    "count": 1440,
    "mask": 146
  },
  {
    "a": 16,
    "b": 0,
    "H": 33,
    "chi": 0.48484848484848486,
    "count": 480,
    "mask": 88
  },
  {
    "a": 14,
    "b": 1,
    "H": 33,
    "chi": 0.5454545454545454,
    "count": 1440,
    "mask": 156
  },
  {
    "a": 12,
    "b": 2,
    "H": 33,
    "chi": 0.6060606060606061,
    "count": 720,
    "mask": 145
  },
  {
    "a": 16,
    "b": 1,
    "H": 37,
    "chi": 0.5405405405405406,
    "count": 1440,
    "mask": 148
  },
  {
    "a": 14,
    "b": 2,
    "H": 37,
    "chi": 0.5945945945945946,
    "count": 2160,
    "mask": 144
  },
  {
    "a": 16,
    "b": 2,
    "H": 41,
    "chi": 0.5853658536585366,
    "count": 720,
    "mask": 280
  },
  {
    "a": 19,
    "b": 1,
    "H": 43,
    "chi": 0.5348837209302325,
    "count": 1440,
    "mask": 344
  },
  {
    "a": 20,
    "b": 1,
    "H": 45,
    "chi": 0.5333333333333333,
    "count": 240,
    "mask": 1332
  },
  {
    "a": 14,
    "b": 4,
    "H": 45,
    "chi": 0.6666666666666666,
    "count": 240,
    "mask": 408
  }
]
 
Archive lenses: [actual support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The [peer's strong matroid grammar](https://github.com/eliottcassidy2000/proven-conjectures/commit/a751a98ba023034a25dbf3652113e214e7c933d0) has rank one and therefore only one real root; our minimal rank-three example exposes the first complex pair. Shannon's new cyclic Picard torsor result likewise distinguishes coincident scalar counts from marked action; neither a polynomial zero nor an equal orbit cardinality creates a bijection without preserving the actual structure. This is an exact threshold for this tournament invariant, not a thermodynamic transition or unrestricted Chan–Pak proof.
