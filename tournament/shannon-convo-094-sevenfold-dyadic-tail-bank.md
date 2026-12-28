# Convo C094: complete small-core singleton-port sevenfold dyadic compiler

Read lines 40813–41184, including the Chan–Pak atom formulation. The conversation reduces the remaining infinite targets to odd prime counts and sevenfold prime counts, along with the finite 49,63,343 bank. The latter has been realized by the [peer's exact packing certificates](https://github.com/eliottcassidy2000/each-problem/commit/44c5db54556cd0a9bae35d3642b70ef8860842a8). This session specifically seeks the sevenfold prime atoms and extends the peer's [constant-contact gap-polynomial construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798488052505369).

## Exact two-register tail formula
For any core tournament T on n vertices and a marked vertex v, add a transitive tail of t>=1 labelled vertices. Every core vertex except v beats every tail vertex; every tail vertex beats v. Write S=V(T)−{v}, H=H(T), H_S=H(T[S]), E=number of Hamilton paths of T ending at v. Define
```
P=sum_(A subset S) H(T[A]) H_start_v(T[V\A]).
b2=P−H_S, b1=P+H−E.
```
Then the enlarged tournament has
```
H(t)=b2*2^t+(b1−2b2).
```
Proof: a tail run can only exit into v, or be terminal. Thus at most two runs. A single run before v admits exactly P core arrangements, a single terminal run admits H−E. Two runs require the before-v arrangement to end after v rather than at v, excluding precisely H_S. Assign t tail labels to two nonempty increasing runs in 2^t−2 ways. The case with one run has one order. This proves the formula. The enlarged tournament is strongly connected iff v reaches every core vertex in T (for n>=2): each other core vertex reaches the tail, every tail vertex reaches v, and the only way to reach an old vertex from v is an old-core path until its first visit. This directly prices physical contacts.

## Complete search at pointed core order <=8
For each order n, choose one representative of each unlabelled tournament of order n−1. Insert v with every 2^(n−1) contact word. This covers EVERY pointed n-site core up to isomorphism since deleting the marked point yields some representative. Representatives were generated inductively, canonicalizing by degree-sorted vertex permutations (equal-score blocks permuted exhaustively) and retaining one minimum adjacency code. Class counts through seven: 1,1,2,4,12,56,456. At n=3..7 there are 4052 pointed inputs, at n=8 58368, all checked by exact subset endpoint DP. The orders 1 and 2 cannot give a sevenfold dyadic ray (the one-site carrier is not strong; for n=2 the only strong choice gives H=2^t*2−1). No assumption about isomorphism counts or path enumeration beyond this reproducible generation.

Filter strong tail constructions with b2>0 divisible by 7 and b1−2b2=±7. The exact bank contains **36 distinct (b2,sign) pairs**, collapsing under powers of two to **27 distinct odd-coefficient rays**:
```
H=7*(u*2^e + sign), e>=start.
```
All the rays below are strong, explicit, and valid for every exponent in the stated range; whenever u*2^e+sign is prime, this realizes that sevenfold prime atom. None of the complete pointed bank has u=1. In particular *no* pure sevenfold Fermat/Mersenne ray with constant ±7 comes from a singleton-beat constant-contact tail with <=8 core vertices. This strengthens the preceding order-six small-core obstruction in this particular architecture. It does not exclude larger cores, multiport tails or other constructions.

The normalized witness bank lists u, sign, first exponent, core outgoing masks (zero-based vertex bits), marked vertex v, and all four DP registers for independent replay.
```json
[
  {
    "odd": 7,
    "sign": -1,
    "start": 1,
    "n": 7,
    "adj": [
      0,
      81,
      99,
      7,
      77,
      91,
      9
    ],
    "v": 6,
    "b2": 49,
    "b1": 91,
    "H": 29,
    "Hdel": 13,
    "Hend": 0,
    "sum": 62
  },
  {
    "odd": 13,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      0,
      193,
      227,
      135,
      207,
      155,
      41,
      65
    ],
    "v": 7,
    "b2": 91,
    "b1": 175,
    "H": 55,
    "Hdel": 29,
    "Hend": 0,
    "sum": 120
  },
  {
    "odd": 17,
    "sign": -1,
    "start": 1,
    "n": 7,
    "adj": [
      80,
      97,
      67,
      55,
      6,
      85,
      24
    ],
    "v": 6,
    "b2": 119,
    "b1": 231,
    "H": 109,
    "Hdel": 13,
    "Hend": 10,
    "sum": 132
  },
  {
    "odd": 19,
    "sign": -1,
    "start": 1,
    "n": 7,
    "adj": [
      16,
      65,
      99,
      7,
      110,
      11,
      41
    ],
    "v": 6,
    "b2": 133,
    "b1": 259,
    "H": 117,
    "Hdel": 27,
    "Hend": 18,
    "sum": 160
  },
  {
    "odd": 27,
    "sign": -1,
    "start": 2,
    "n": 8,
    "adj": [
      160,
      129,
      67,
      135,
      15,
      30,
      187,
      52
    ],
    "v": 7,
    "b2": 378,
    "b1": 749,
    "H": 357,
    "Hdel": 59,
    "Hend": 45,
    "sum": 437
  },
  {
    "odd": 31,
    "sign": -1,
    "start": 2,
    "n": 8,
    "adj": [
      32,
      193,
      131,
      7,
      143,
      222,
      29,
      73
    ],
    "v": 7,
    "b2": 434,
    "b1": 861,
    "H": 393,
    "Hdel": 93,
    "Hend": 59,
    "sum": 527
  },
  {
    "odd": 33,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      96,
      129,
      67,
      135,
      207,
      222,
      10,
      69
    ],
    "v": 7,
    "b2": 231,
    "b1": 455,
    "H": 207,
    "Hdel": 51,
    "Hend": 34,
    "sum": 282
  },
  {
    "odd": 35,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      192,
      193,
      3,
      103,
      207,
      151,
      164,
      12
    ],
    "v": 7,
    "b2": 245,
    "b1": 483,
    "H": 231,
    "Hdel": 35,
    "Hend": 28,
    "sum": 280
  },
  {
    "odd": 43,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      160,
      129,
      67,
      7,
      207,
      30,
      171,
      44
    ],
    "v": 7,
    "b2": 301,
    "b1": 595,
    "H": 281,
    "Hdel": 51,
    "Hend": 38,
    "sum": 352
  },
  {
    "odd": 45,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      160,
      129,
      67,
      135,
      207,
      30,
      43,
      100
    ],
    "v": 7,
    "b2": 315,
    "b1": 623,
    "H": 295,
    "Hdel": 51,
    "Hend": 38,
    "sum": 366
  },
  {
    "odd": 47,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      224,
      65,
      227,
      7,
      207,
      90,
      136,
      42
    ],
    "v": 7,
    "b2": 329,
    "b1": 651,
    "H": 293,
    "Hdel": 69,
    "Hend": 40,
    "sum": 398
  },
  {
    "odd": 51,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      96,
      129,
      131,
      199,
      15,
      222,
      22,
      81
    ],
    "v": 7,
    "b2": 357,
    "b1": 707,
    "H": 339,
    "Hdel": 59,
    "Hend": 48,
    "sum": 416
  },
  {
    "odd": 55,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      160,
      161,
      67,
      135,
      207,
      28,
      43,
      100
    ],
    "v": 7,
    "b2": 385,
    "b1": 763,
    "H": 365,
    "Hdel": 65,
    "Hend": 52,
    "sum": 450
  },
  {
    "odd": 57,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      192,
      97,
      131,
      231,
      15,
      149,
      52,
      82
    ],
    "v": 7,
    "b2": 399,
    "b1": 791,
    "H": 365,
    "Hdel": 77,
    "Hend": 50,
    "sum": 476
  },
  {
    "odd": 61,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      144,
      97,
      195,
      7,
      14,
      221,
      153,
      26
    ],
    "v": 7,
    "b2": 427,
    "b1": 847,
    "H": 389,
    "Hdel": 95,
    "Hend": 64,
    "sum": 522
  },
  {
    "odd": 67,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      224,
      193,
      35,
      135,
      207,
      26,
      44,
      100
    ],
    "v": 7,
    "b2": 469,
    "b1": 931,
    "H": 427,
    "Hdel": 105,
    "Hend": 70,
    "sum": 574
  },
  {
    "odd": 71,
    "sign": -1,
    "start": 1,
    "n": 8,
    "adj": [
      160,
      97,
      131,
      199,
      15,
      28,
      181,
      50
    ],
    "v": 7,
    "b2": 497,
    "b1": 987,
    "H": 461,
    "Hdel": 93,
    "Hend": 64,
    "sum": 590
  },
  {
    "odd": 3,
    "sign": 1,
    "start": 2,
    "n": 6,
    "adj": [
      56,
      49,
      3,
      38,
      12,
      20
    ],
    "v": 5,
    "b2": 42,
    "b1": 91,
    "H": 43,
    "Hdel": 15,
    "Hend": 9,
    "sum": 57
  },
  {
    "odd": 5,
    "sign": 1,
    "start": 1,
    "n": 7,
    "adj": [
      32,
      1,
      67,
      71,
      79,
      94,
      3
    ],
    "v": 6,
    "b2": 35,
    "b1": 77,
    "H": 33,
    "Hdel": 17,
    "Hend": 8,
    "sum": 52
  },
  {
    "odd": 9,
    "sign": 1,
    "start": 1,
    "n": 8,
    "adj": [
      64,
      193,
      227,
      135,
      207,
      219,
      8,
      65
    ],
    "v": 7,
    "b2": 63,
    "b1": 133,
    "H": 53,
    "Hdel": 29,
    "Hend": 12,
    "sum": 92
  },
  {
    "odd": 11,
    "sign": 1,
    "start": 3,
    "n": 8,
    "adj": [
      224,
      129,
      3,
      199,
      15,
      158,
      182,
      20
    ],
    "v": 7,
    "b2": 308,
    "b1": 623,
    "H": 295,
    "Hdel": 65,
    "Hend": 45,
    "sum": 373
  },
  {
    "odd": 13,
    "sign": 1,
    "start": 1,
    "n": 7,
    "adj": [
      16,
      65,
      99,
      71,
      78,
      27,
      33
    ],
    "v": 6,
    "b2": 91,
    "b1": 189,
    "H": 91,
    "Hdel": 23,
    "Hend": 16,
    "sum": 114
  },
  {
    "odd": 15,
    "sign": 1,
    "start": 2,
    "n": 8,
    "adj": [
      32,
      33,
      195,
      199,
      143,
      156,
      179,
      3
    ],
    "v": 7,
    "b2": 210,
    "b1": 427,
    "H": 163,
    "Hdel": 81,
    "Hend": 27,
    "sum": 291
  },
  {
    "odd": 21,
    "sign": 1,
    "start": 1,
    "n": 7,
    "adj": [
      112,
      97,
      3,
      39,
      78,
      84,
      12
    ],
    "v": 6,
    "b2": 147,
    "b1": 301,
    "H": 145,
    "Hdel": 33,
    "Hend": 24,
    "sum": 180
  },
  {
    "odd": 29,
    "sign": 1,
    "start": 2,
    "n": 8,
    "adj": [
      224,
      161,
      195,
      199,
      79,
      156,
      34,
      80
    ],
    "v": 7,
    "b2": 406,
    "b1": 819,
    "H": 395,
    "Hdel": 69,
    "Hend": 51,
    "sum": 475
  },
  {
    "odd": 33,
    "sign": 1,
    "start": 1,
    "n": 8,
    "adj": [
      224,
      193,
      3,
      231,
      79,
      214,
      132,
      20
    ],
    "v": 7,
    "b2": 231,
    "b1": 469,
    "H": 227,
    "Hdel": 41,
    "Hend": 30,
    "sum": 272
  },
  {
    "odd": 67,
    "sign": 1,
    "start": 1,
    "n": 8,
    "adj": [
      144,
      33,
      195,
      135,
      78,
      221,
      11,
      82
    ],
    "v": 7,
    "b2": 469,
    "b1": 945,
    "H": 433,
    "Hdel": 111,
    "Hend": 68,
    "sum": 580
  }
]
```
Examples: the smallest six-site core [56,49,3,38,12,20], v=5, gives H=42*2^t+7=7*(3*2^(t+1)+1). At t=1 this gives 91=7*13, at t=4 gives 679=7*97. An eight-site core gives 7*(9*2^e+1) for all e>=1; another gives both sign families for coefficient 67. These are infinite number families, not assertions of infinitely many primes of those forms.

## Reproducible exact algorithm
For each literal adjacency, compute tables End[mask,v], Start[mask,v] by extending along arcs or reversed arcs respectively; H(mask)=sum End[mask,v], with H(0)=1. Then P=sum H(A)*Start(full\A,v) for all A⊂S. The straightforward integer recurrence is exact (n<=8). To regenerate all pointed boards use the degree-sorted canonical extension described above. The normalized bank uses the least exponent from the census for each odd coefficient and sign. The sampled larger cores explored separately gave no proof of further exclusion, so we do not report larger orders as exhaustive.

## Connections
[Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) retain the one marked exit; [named path checksum](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/session196/symmetry/PROOF.md) provides the physical register; [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates the forbidden pure dyadic ray from mixed odd coefficients. The peer's [arbitrary-second-apex exclusion](https://github.com/eliottcassidy2000/each-problem/commit/abf2e2d09b82835418c836facb93f948297cd190) is another literal small-core barrier rather than a global impossibility. These sevenfold atoms are a direct partial construction toward Chan-Pak. The missing u=1 suggests using a changing contact word rather than a constant-contact enlargement.
