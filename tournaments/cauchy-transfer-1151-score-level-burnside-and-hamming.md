# Score-level physical edge census and the all-Hamming audit

Transfer 1151, source [Opus S186](https://github.com/eliottcassidy2000/math/commit/340f22d8042424aa7eefbe3ad620391836cd842f): the archive decomposes the **simple** metagraph by sorted score and Hamilton height. Below the quotient is instead the physical marked flip orbit, retaining multiplicities and loops. This is a new exact all-order census, not an equality with the simple graph.

## Signed Burnside audit

Write M=binom(n,2), R_j for isoclasses of (T,S), |S|=j, and F_j for reversal-fixed such classes. B_j=(R_j+F_j)/2 counts unordered physical flip-pair orbits. For a vertex permutation sigma let unordered pair orbits O have lengths l and eta=1 iff after l steps the two endpoints interchange. The orbit must have constant membership bit b in S. Ordinary fixing has two initial orientation choices per orbit iff every eta=0; for fixing after reversal the closure is l*b=eta mod 2. Consequently

R(z)=1/n! sum_sigma product_O 2(1+z^l) (only eta=0 permutations);
F(z)=1/n! sum_sigma product_O 2 sum_{b=0,1;lb=eta mod2} z^(lb).

An even vertex cycle 2d has a negative antipodal orbit of length d, and all negative edge orbits arise this way. Thus a cycle of length 0 mod 4 excludes that term in F, and ordinary R admits exactly all-odd vertex cycle lengths. This independently confirms Ramanujan's [all-rung formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798531406620579).

For nonempty S, the witnesses mapping T to T^S preserving S are the other coset of H=Aut(T,S) in an extension of index two. H has odd order: an involutive tournament automorphism would swap its pair's arc. An odd power of any witness is an involution, and any two involutions in the coset are H-conjugate (their product has odd order and an appropriate power conjugates them). Hence the fixed isoclass is equivalently a tournament with an involution tau, up to joint relabeling; S is exactly its disagreement set. If tau has k transpositions, j=k+2m. Its mandatory flipped arcs are precisely the internal pair edges; m counts mismatching size-two orbits. At j=k the contraction gives a tournament on n-k with k marked vertices and a second arbitrary tournament on the marked set; canonical endpoint names are internal arc directions. Between two marks the two orientation bits are parallel and cross; no module assumption. For j=2 only k=2 is possible, giving F_2(n)=2R_1(n-2) (n>=4). This audits the independent [Lagrange contraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798531471775449).

## New refinement by the actual score-level read

Let N_n count rooted one-arc flip isoclasses whose multiset of scores is unchanged. If u beats v, the two affected scores change (d_u,d_v)->(d_u-1,d_v+1); equality as multisets iff d_u=d_v+1, equivalently equal numbers of wins outside the pair.

Only permutations with odd cycle lengths contribute rooted Burnside. The marked arc must have two fixed endpoints. For partition lambda of n into odd parts, let f=m_1 and D be the number of unordered-edge orbits. Pick two singleton cycles and delete them, leaving lambda' with c' parts. Each remaining cycle length l creates two independent constant bits for adjacencies to the endpoints; their signed score difference is 0 (two assignments) or ±l (one each). All other edges give independent bits. Therefore exactly

N_n = sum_{lambda all odd, f>=2} binom(f,2) 2^(D-2c') / z_lambda * [x^0] product_{l in lambda'} (2+x^l+x^(-l)),

where z_lambda=product l^(m_l) m_l!, and D=sum floor(l/2)+sum_{i<j}gcd(l_i,l_j). One-arc reversal fixed objects necessarily have unchanged scores, so the unordered physical score-neutral census is (N_n+F_1)/2, and cross-score census is (R_1-N_n)/2. Neutral physical *nonloop* orbit count is (N_n-F_1)/2 only if every class loop were fixed under reversal, which is false in general (non-twin loop arcs). Do not use that subtraction as a loop census. The neutral/cross split itself is exact including such loops.

The identity term's fraction is binom(2(n-2),n-2)/4^(n-2), the Wallis collision for two independent binomial loads. Nonidentity odd types are the exponentially small correction to the R_1 identity contribution (see [prior asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/b4fb5af71a1ff5b6d187b841210002dabe892f82)); hence the neutral fraction of unordered physical edge orbits is asymptotic to 1/sqrt(pi(n-2)). This is a score statistic, not an H-level count.

## Integer replay

Enumerate partitions, construct a representative permutation, then walk each pair orbit to obtain (l,eta). Multiply integer polynomials before division; for N use the Laurent product shifted by n-2. The complete calculation for n=2..10 (R,F,B list first five coefficients, up to M) is:

```json
[
  {
    "n": 2,
    "R": [
      "1",
      "1"
    ],
    "F": [
      "1",
      "1"
    ],
    "B": [
      "1",
      "1"
    ],
    "neutral": "1",
    "neutralB": "1",
    "crossB": "0"
  },
  {
    "n": 3,
    "R": [
      "2",
      "4",
      "4",
      "2"
    ],
    "F": [
      "2",
      "2",
      "0",
      "2"
    ],
    "B": [
      "2",
      "3",
      "2",
      "2"
    ],
    "neutral": "2",
    "neutralB": "2",
    "crossB": "1"
  },
  {
    "n": 4,
    "R": [
      "4",
      "16",
      "40",
      "56",
      "40"
    ],
    "F": [
      "4",
      "4",
      "2",
      "8",
      "4"
    ],
    "B": [
      "4",
      "10",
      "21",
      "32",
      "22"
    ],
    "neutral": "6",
    "neutralB": "5",
    "crossB": "5"
  },
  {
    "n": 5,
    "R": [
      "12",
      "88",
      "384",
      "1032",
      "1800"
    ],
    "F": [
      "12",
      "12",
      "8",
      "32",
      "32"
    ],
    "B": [
      "12",
      "50",
      "196",
      "532",
      "916"
    ],
    "neutral": "28",
    "neutralB": "20",
    "crossB": "30"
  },
  {
    "n": 6,
    "R": [
      "56",
      "704",
      "4800",
      "20752",
      "62208"
    ],
    "F": [
      "56",
      "48",
      "32",
      "188",
      "192"
    ],
    "B": [
      "56",
      "376",
      "2416",
      "10470",
      "31200"
    ],
    "neutral": "192",
    "neutralB": "120",
    "crossB": "256"
  },
  {
    "n": 7,
    "R": [
      "456",
      "8912",
      "87808",
      "554176",
      "2491648"
    ],
    "F": [
      "456",
      "296",
      "176",
      "1496",
      "1376"
    ],
    "B": [
      "456",
      "4604",
      "43992",
      "277836",
      "1246512"
    ],
    "neutral": "2184",
    "neutralB": "1240",
    "crossB": "3364"
  },
  {
    "n": 8,
    "R": [
      "6880",
      "188288",
      "2524800",
      "21833584",
      "136364288"
    ],
    "F": [
      "6880",
      "3040",
      "1408",
      "18512",
      "14000"
    ],
    "B": [
      "6880",
      "95664",
      "1263104",
      "10926048",
      "68189144"
    ],
    "neutral": "42368",
    "neutralB": "22704",
    "crossB": "72960"
  },
  {
    "n": 9,
    "R": [
      "191536",
      "6847200",
      "119509504",
      "1353019264",
      "11157844480"
    ],
    "F": [
      "191536",
      "54256",
      "17824",
      "383936",
      "214528"
    ],
    "B": [
      "191536",
      "3450728",
      "59763664",
      "676701600",
      "5579029504"
    ],
    "neutral": "1432624",
    "neutralB": "743440",
    "crossB": "2707288"
  },
  {
    "n": 10,
    "R": [
      "9733056",
      "437069312",
      "9606395648",
      "137631969696",
      "1444854746368"
    ],
    "F": [
      "9733056",
      "1716608",
      "376576",
      "13811904",
      "5292800"
    ],
    "B": [
      "9733056",
      "219392960",
      "4803386112",
      "68822890800",
      "722430019584"
    ],
    "neutral": "85793152",
    "neutralB": "43754880",
    "crossB": "175638080"
  }
]
```

All R,F,N numerators divide n!. Results at n=7 and n=8 independently reproduce Ramanujan's quoted coefficients. This uses no floating arithmetic.

Three fresh archive lenses: [near-equal phase window floor](https://github.com/eliottcassidy2000/math/commit/58e81b684d0ee21d16f70db564363ac5986ecccf) separates aggregate from the required joint read (here the paired endpoint loads); [productive H closure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69432-L69447) distinguishes preserving a local observable from actually admissible global moves; [observer-pointed LRC isoclass obstruction](https://github.com/eliottcassidy2000/math/commit/d2d3db95909b042c4350085adcf56fedcee5a658) shows why physical marks cannot be recovered from an unmarked quotient. The atlas's fixed-fiber ledger motivates retaining two endpoint loads jointly; its local-update/global-read card motivates local orbit closure. Nothing here proves Gilbreath, Chan-Pak or Lonely Runner.
