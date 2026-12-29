# Converse plus marked flips: the triangular-sector entry and the two-rung correction

Source [Opus S189](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738) counts anti-automorphisms and attempts a simple-graph merging formula. This extends the distinct physical Hamming orbit quotient of [1153](https://github.com/eliottcassidy2000/each-problem/commit/2bcf677a4519394886ea660c6287ed64fe9310c1) to all rungs, and audits the [two-rung discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798531842179319).

Let c reverse all tournament arcs and r reverse the specified invariant subset S. For permutation sigma each unordered pair orbit has length l and closure swap eta. Mark bit b is constant on every orbit. The c-fixed rooted X(z) requires l=eta mod2, with either b. The cr-fixed rooted Y(z) requires l(1-b)=eta mod2. Thus an even orbit with eta=1 cannot be repaired by *any* invariant subset, even selecting the entire orbit. An odd positive orbit must be marked, an odd negative orbit must be unmarked, and a positive even orbit has either choice.

Let s be the total number of vertices in odd vertex cycles. The admissible permutations for Y are precisely those with no vertex cycle divisible by four. Every pair within those s odd-cycle vertices lies in a positive odd-length pair orbit. Every remaining pair orbit is positive even, except the negative odd antipodal orbit of each even vertex cycle. If D is total pair orbit count and z_lambda is the centralizer denominator, the full polynomials are

X(z) = sum_{lambda admissible, s<=1} (2^D/z_lambda) product_{all pair orbits} (1+z^l).
Y(z) = sum_{lambda admissible} (2^D/z_lambda) z^{binom(s,2)} product_{positive even pair orbits} (1+z^l).

This is a literal triangular-number entry cost: the entire complete subgraph among the odd-cycle vertices must be flipped. The parity of all subsequent rungs in this sector is fixed. The even vertex cycle restriction is independent of the mark budget.

If s<=1 the common X,Y sectors differ only by the odd antipodal marking factors allowed in X. At j=2 there is NO compensating 4-cycle sector in Y: on its antipodal orbit l=2, eta=1, and 2(1-b) is always even. Also s=2 has entry 1 and all later contributions even, so cannot contribute j=2; s>=3 has entry at least 3. Therefore exactly

X_2-Y_2 = sum_{lambda admissible, s<=1} binom(m_2(lambda),2) 2^D/z_lambda.

Mark two vertex transpositions and remove them. The equivalent residual sum is over admissible partitions of n-4, s=f<=1, e even vertex cycles, with weight 2^{1+4e+2f} 2^{D(residual)}/z_residual. Indeed the removed pairs contribute four internal/mutual pair orbits and 4e+2f cross orbits, while their marked cycle denominator is 8. There is no subtraction term. The first difference is 2 at n=4; at 7 it is 256, at 8 it is 1024.

## Structural support of every Y rung

For an actual cr-fixed object, the relabeling witnesses have a canonical involution representative up to odd-order stabilizer conjugacy (unless cr is identity on the board, then choose identity). If it fixes f vertices and swaps k=(n-f)/2 pairs, all binom(f,2) fixed-point arcs are mandatory, the k internal transposition arcs forbidden and every remaining 2-edge orbit optional. Conversely any such marked orbit pattern admits a tournament, by choosing one orientation per orbit. Consequently the precise rungs supplied by f are

j = binom(f,2)+2m, 0<=m<=(binom(n,2)-binom(f,2)-k)/2, f congruent n mod2.

In particular at even n every j in 0..M is realized; at odd n>=3 every j except 1 is realized. To see this, start f=0,2 at even n (both parity lanes), or f=1,3 at odd n (even and odd>=3). Increase f by four within each lane: the minimum entry of the next interval is binom(f,2), while the maximum of the preceding interval is M-(n-f+4)/2, at least binom(f,2)-2. So there is no internal hole; the last f=n or n-2 reaches M or M-1. At n=2 the first lane contains 0,1 and at n=3 the claimed odd result holds directly. This is a triangular obstruction for the converse family, not the triangular-factorial classification.

## Integer replay

Walk each unordered pair orbit to record l and the final endpoint-swap eta. Multiply X factors 2(1+z^l) where l parity=eta, and Y factors 2 sum_{b=0,1;l(1-b)=eta mod2} z^{lb}. Sum with integer permutation-type multiplicities; divide by n!. First seven coefficients (or fewer if M<6):

```json
[
  {
    "n": 2,
    "X": [
      "1",
      "1"
    ],
    "Y": [
      "1",
      "1"
    ],
    "D2": "0"
  },
  {
    "n": 3,
    "X": [
      "2",
      "2",
      "2",
      "2"
    ],
    "Y": [
      "2",
      "0",
      "2",
      "2"
    ],
    "D2": "0"
  },
  {
    "n": 4,
    "X": [
      "2",
      "4",
      "6",
      "8",
      "6",
      "4",
      "2"
    ],
    "Y": [
      "2",
      "4",
      "4",
      "8",
      "2",
      "4",
      "4"
    ],
    "D2": "2"
  },
  {
    "n": 5,
    "X": [
      "8",
      "16",
      "40",
      "64",
      "80",
      "96",
      "80"
    ],
    "Y": [
      "8",
      "0",
      "32",
      "12",
      "48",
      "32",
      "32"
    ],
    "D2": "8"
  },
  {
    "n": 6,
    "X": [
      "12",
      "32",
      "96",
      "204",
      "352",
      "544",
      "696"
    ],
    "Y": [
      "12",
      "32",
      "64",
      "192",
      "160",
      "480",
      "264"
    ],
    "D2": "32"
  },
  {
    "n": 7,
    "X": [
      "88",
      "256",
      "1024",
      "2392",
      "5376",
      "9984",
      "16392"
    ],
    "Y": [
      "88",
      "0",
      "768",
      "176",
      "3072",
      "1376",
      "7176"
    ],
    "D2": "256"
  },
  {
    "n": 8,
    "X": [
      "176",
      "688",
      "3072",
      "8880",
      "23728",
      "53248",
      "107200"
    ],
    "Y": [
      "176",
      "688",
      "2048",
      "8192",
      "11264",
      "45056",
      "38976"
    ],
    "D2": "1024"
  },
  {
    "n": 9,
    "X": [
      "2752",
      "10944",
      "60096",
      "185728",
      "592576",
      "1485504",
      "3539072"
    ],
    "Y": [
      "2752",
      "0",
      "43712",
      "7360",
      "327680",
      "109568",
      "1529280"
    ],
    "D2": "16384"
  },
  {
    "n": 10,
    "X": [
      "8784",
      "43776",
      "262272",
      "961408",
      "3451776",
      "10057808",
      "27438208"
    ],
    "Y": [
      "8784",
      "43776",
      "174848",
      "873984",
      "1660288",
      "8301312",
      "10079232"
    ],
    "D2": "87424"
  },
  {
    "n": 11,
    "X": [
      "279968",
      "1398784",
      "9788416",
      "37751808",
      "155193344",
      "489620896",
      "1516948480"
    ],
    "Y": [
      "279968",
      "0",
      "6991872",
      "934400",
      "83888128",
      "22392832",
      "643130368"
    ],
    "D2": "2796544"
  },
  {
    "n": 12,
    "X": [
      "1492288",
      "8950592",
      "67117056",
      "298279936",
      "1342210048",
      "4796101440",
      "16458160448"
    ],
    "Y": [
      "1492288",
      "8950592",
      "44744704",
      "268451840",
      "648732672",
      "3892355072",
      "6084625408"
    ],
    "D2": "22372352"
  }
]
```

All coefficients are integer. X1=Y1 for even n, Y1=0 for odd n, matching 1153. The orbit-surgery correction follows before counting actual class adjacency, which still loses parallel copies. The atlas's joint-switch legality card motivates retaining the full marked orbit before parity closure. No claim about unrestricted Chan-Pak, Gilbreath or simple metagraph edge count.
