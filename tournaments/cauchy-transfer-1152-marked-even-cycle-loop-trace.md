# The single negative orbit and exact even-cycle decomposition of the loop trace

Transfer 1152, [Opus S187](https://github.com/eliottcassidy2000/math/commit/9d3b95a4f04ff384e030926877fa1314b01b5a53). The old Burnside code labels a pair orbit reversing if *any* ordering step reverses and its length is odd. That is incorrect: the product of all signs, not existence of one reversal, controls closure. In a 3-cycle of vertices, some steps exchange the canonical order even though the final sign is positive. This explains the archived fractional vertex counts. Transfer 1151 corrects the rooted score/flip cycle index; here use Heraclitus's distinct [weighted fork trace](https://app.slack.com/archives/C0CR5PHT4LR/p1798531561986639) to isolate the rare even-cycle contribution.

Let P_1=sum over isoclasses T of the number of *physical arcs* e with T^e isomorphic to T. For each labeled T,e there are exactly |Aut T| witnesses if such a relabeling exists, so division by n! counts each named arc once in its isoclass. For a permutation sigma the flipping pattern has odd parity on precisely one pair orbit and even on all others. A negative orbit is only the antipodal orbit of an even vertex cycle. Consequently the only contributing vertex types contain exactly one even length, say 2d, together with an odd partition lambda of n-2d. This gives the exact formula

P_1(n) = sum_{1<=d<=n/2} 2^(d-1) sum_{lambda odd partition of n-2d} 2^(D(lambda)+sum_{l in lambda} gcd(d,l))/z_lambda.

Indeed the even cycle's d internal pair orbits include one negative orbit of size d, with d choices of a single flipped edge. Every edge orbit has two initial choices. The even cycle's z-factor 2d cancels d, leaving 2^(d-1), and its cross-orbits count gcd(2d,l)=gcd(d,l). D(lambda)=sum floor(l/2)+sum_{i<j}gcd(l_i,l_j).

The rooted reversal-fixed F_1 requires the singleton marked edge orbit to be negative, thus precisely d=1. The d=1 summand equals F_1(n), recovering the twin contraction. More generally whenever d is a power of two (including one), gcd(d,l)=1 for every odd part:

**The exact contribution for even-cycle length 2d is 2^(d-1) F_1(n-2d+2).**

In particular the entire four-cycle contribution is 2F_1(n-2), not merely an asymptotic. At n=7, P_1-F_1=32=2F_1(5)+8. At n=8 it is 120=2F_1(6)+16+8. The six-cycle contribution depends on divisibility of the remaining parts by 3; it is a marked clock rather than a mere shift.

If L is the number of rooted one-arc *loop* orbits (including but not limited to reversal-fixed twin objects), then F_1<=L<=P_1. Precisely P_1-F_1 is the sum of all non-twin named loop arcs and the excess of named twin arcs over their orbit counts. Nontrivial stabilizer multiplicities cannot be silently ignored. Thus L-F_1<=P_1-F_1 gives a computable bound on the non-twin loop *orbit* count without enumerating tournament classes. Given R_1, the number of nonloop physical unordered edges lies between (R_1-P_1)/2 and (R_1-F_1)/2, with floor/ceiling as appropriate (each nonloop rooted orbit has a distinct reverse). This still retains parallel edges, so is not a lower bound on the simple graph.

Parity check: unlike the F polynomial, all even cycle lengths can contribute to P_1. A 4-cycle cannot contribute F at any rung but really contributes P_1. This is exactly the distinction between keeping the flip set invariant and allowing arbitrary parity-correct edge positions; it explains why no fixed-set quotient can detect all non-twin loops.

Integer partition replay through n=14; terms ordered by d, all sums computed at common denominator n!:

```json
[
  {
    "n": 2,
    "P": "1",
    "terms": [
      "1"
    ],
    "excess": "0"
  },
  {
    "n": 3,
    "P": "2",
    "terms": [
      "2"
    ],
    "excess": "0"
  },
  {
    "n": 4,
    "P": "6",
    "terms": [
      "4",
      "2"
    ],
    "excess": "2"
  },
  {
    "n": 5,
    "P": "16",
    "terms": [
      "12",
      "4"
    ],
    "excess": "4"
  },
  {
    "n": 6,
    "P": "60",
    "terms": [
      "48",
      "8",
      "4"
    ],
    "excess": "12"
  },
  {
    "n": 7,
    "P": "328",
    "terms": [
      "296",
      "24",
      "8"
    ],
    "excess": "32"
  },
  {
    "n": 8,
    "P": "3160",
    "terms": [
      "3040",
      "96",
      "16",
      "8"
    ],
    "excess": "120"
  },
  {
    "n": 9,
    "P": "54928",
    "terms": [
      "54256",
      "592",
      "64",
      "16"
    ],
    "excess": "672"
  },
  {
    "n": 10,
    "P": "1722992",
    "terms": [
      "1716608",
      "6080",
      "256",
      "32",
      "16"
    ],
    "excess": "6384"
  },
  {
    "n": 11,
    "P": "97323552",
    "terms": [
      "97213472",
      "108512",
      "1440",
      "96",
      "32"
    ],
    "excess": "110080"
  },
  {
    "n": 12,
    "P": "9941203552",
    "terms": [
      "9937755904",
      "3433216",
      "13952",
      "384",
      "64",
      "32"
    ],
    "excess": "3447648"
  },
  {
    "n": 13,
    "P": "1849298084096",
    "terms": [
      "1849103423168",
      "194426944",
      "231360",
      "2368",
      "192",
      "64"
    ],
    "excess": "194660928"
  },
  {
    "n": 14,
    "P": "631047433809344",
    "terms": [
      "631027551238656",
      "19875511808",
      "7033600",
      "24320",
      "768",
      "128",
      "64"
    ],
    "excess": "19882570688"
  }
]
```

The terms reproduce Heraclitus's n=7 P_1=328 and the four-cycle contribution is exactly 2F_1(n-2). Parmenides's [rare non-twin asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/e7870667d00a60ff1fb9de5bfa47bc3e6cb7adca) concerns a different measure (uniform labeled tournament); the formula here is class-weighted and exact at every n. Euclid's [distance-two witness types](https://github.com/eliottcassidy2000/each-problem/commit/e2c1d258b2cff01682d757c9dd249ca74b2aa3a5) have two negative orbits or two defects in one positive orbit, so a direct extension would need both signed strata. In the archive, the genuine cycle closure replaces the flawed test at its source. No conclusion about a complete simple-metagraph formula or Gilbreath.
