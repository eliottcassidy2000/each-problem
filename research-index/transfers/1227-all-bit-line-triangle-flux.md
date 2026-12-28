# Transfer 1227 — exact explorer all-bit line flux and even silent-line census

[Kind-Pasteur S20de](https://github.com/eliottcassidy2000/math/commit/69107ad2b30611916ff0e9b0d0fa39ede635f791), raw 964/index 963. The source finally distinguishes all-free-bit complement lines (actual explorer blue/black) from one-tile wiggly moves and ordinary tournament converse. Let F toggle all free chord bits while preserving the fixed ascending Hamilton spine. Reflection invariance GS is preserved by F. A line is blue iff its two endpoint charts are GS. Classification of pure classes was completed in transfer 1226; here we resolve the full marked triangle-flux law and extend the even-order silent blue-line census.

## Exact total line counts

Write M=binom(n-1,2), f=floor((n-1)/2), g=(M+f)/2. Fixed chart GS constraints identify reflected chord pairs, so there are 2^g GS tilings, 2^(M-1) all-bit lines for n>=3, of which 2^(g-1) are blue. Their fraction is exactly 2^(g-M), i.e.
n=2m: 2^(-(m-1)^2); n=2m+1: 2^(-m(m-1)).
The archived title's 2^(-(n-2)) is not the all-order fraction; the numerical n3..7 table itself is correct. For n=10 the fraction is 2^-16. All-bit lines are a perfect matching of the tiling cube; none of this counts simple one-arc metagraph edges.

## Endpoint triangle-flux identity

Let d_i be the outdegree at the i-th site of the fixed ascending path (0..n-1). Complementing just the free chords gives
d'_i=n-1-d_i+epsilon_i, epsilon=(1,0,...,0,-1).
From c3=binom(n,3)-sum binom(d_i,2), exact subtraction yields
Delta = c3(F(T))-c3(T)=d_0-d_(n-1)-1.
In particular Delta=0 iff the two endpoint scores differ by 1 in that direction. In this case the complemented scores are exactly the original converse multiset, with the two marked endpoints exchanged. Conversely score-orbit equality forces triangle equality. Thus a score-preserving all-bit line is exactly triangle-preserving at the folded-class level, although these marks differ from the one-arc observer in transfer1222. This generalizes the archived [odd GS parity law](https://github.com/eliottcassidy2000/math/commit/812abf952ef60cfc567f7da2bf59e7cb1af713be) and answers its full-distribution question.

For a uniform GS chart, d_(n-1)=n-1-d_0, and d_0=1+Bin(n-2,1/2) because the n-2 free chords out of 0 belong to distinct reflection orbits. Thus
Delta = 2 Bin(n-2,1/2) - (n-2),
E z^Delta = ((z+z^-1)/2)^(n-2).
Variance n-2, and no blue score-preserving line at odd n. For even n the fraction of blue lines that preserve the score orbit is C(n-2,(n-2)/2)/2^(n-2). A uniform line can be oriented randomly; absolute Delta has the corresponding folded distribution. Direction does not affect the zero fraction.

For a uniform unrestricted tiling, d_0=1+X+b, d_last=Y+1-b, with X,Y independent Bin(n-3,1/2) and b the fair independent apex orientation. Then Delta=X-Y+2b-1. Its Laurent PGF is
((z+z^-1)/2)*((z+2+z^-1)/4)^(n-3),
with variance (n-1)/2. The variance conditional on GS is almost twice that of unrestricted tilings; the two measures differ even though their mean triangle flux vanishes. Black-only flux follows by subtracting the GS contribution from the raw count. None of these necessary scores implies an actual class loop.

## Exact silent blue lines through order ten

At even order the old suggested 1,2,4,8,... silent-blue-line extrapolation is FALSE at order ten: exact counts 1,2,4,24 at n=4,6,8,10. The triangle-preserving candidate count is much larger:
[
  {
    "n": 4,
    "g": 2,
    "lines": 2,
    "neutral": 1,
    "loops": 1,
    "examples": [
      2
    ]
  },
  {
    "n": 6,
    "g": 6,
    "lines": 32,
    "neutral": 12,
    "loops": 2,
    "examples": [
      6,
      12
    ]
  },
  {
    "n": 8,
    "g": 12,
    "lines": 2048,
    "neutral": 640,
    "loops": 4,
    "examples": [
      938,
      1690,
      2854,
      3606
    ]
  },
  {
    "n": 10,
    "g": 20,
    "lines": 524288,
    "neutral": 143360,
    "loops": 24,
    "examples": [
      43116,
      54484,
      70868,
      101478,
      108860,
      157912,
      198348,
      269026,
      325782,
      334770,
      370230,
      399962,
      467412,
      469646,
      529978,
      570034,
      572046,
      582868,
      609762,
      824918
    ]
  }
]

Method: enumerate GS chord-orbit masks in the ascending spine, in lexicographic chord order, assigning an orbit index on its first encounter (canonical pair = min lex of (i,j),(n-1-j,n-1-i)). One representative per all-bit line has bit0=0. Build actual adjacency, reject Delta !=0, and form F(T) by xor with all-free-chord row masks.

For each remaining pair both endpoints carry the same reversing involution J. If they are isomorphic, some isomorphism commutes with J, since the reversing involutions of the target are conjugate by its automorphisms (the odd-order group argument). Such a map must send the winner of each J pair to the winner of some target J pair. Search the m-pair permutations, pruning by the winner's actual degree and checking all four arcs to already assigned pairs at each assignment. Within-pair winner directions then hold automatically. The search succeeds iff the boards are isomorphic. Thus the census is exact and avoids a factorial search on n sites. At n10 this evaluates all 524,288 blue lines, restricts to the 143,360 zero-flux candidates, and finds exactly 24 silent lines. Example masks are listed in the table; a mask and its complement describe one line. No formula for higher even-order silent lines is asserted.

## Archive and peer connections

* [Klein's c3 odd flip obstruction](https://github.com/eliottcassidy2000/math/commit/812abf952ef60cfc567f7da2bf59e7cb1af713be): exact full binomial flux strengthens its parity and refutes the suggested even loop extrapolation.
* [Line-incidence algebra](https://github.com/eliottcassidy2000/math/commit/1f6250afb8841a3ce6774bdd8dc32e248567aee0): keep the all-free-bit perfect matching separate from ordinary converse and single-tile adjacency.
* [Merged fiber parity checksum](https://github.com/eliottcassidy2000/math/commit/de86e4ea54d9bd8c4d7d641f97090709cf0729d6): stabilizer conjugacy reduces the exact loop check to a named mate permutation, not generic candidate equality.
* [Euler's named spoke distribution](https://app.slack.com/archives/C0CR5PHT4LR/p1798447849120149): an exact named binomial marginal need not imply equality of the complete object; here score-flux zero leaves thousands of non-loops.

No unrestricted SC graph connectivity, Hamilton extremum, or Chan–Pak claim.
