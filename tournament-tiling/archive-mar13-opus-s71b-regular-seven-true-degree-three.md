# The third regular seven-vertex type has genuine H₃

[Opus March 13 S71b](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) calls the seven-vertex regular H=171 type contractible while assigning higher homology to Paley. In ordinary regular GLMY homology the latter attribution is false, but the archive missed a real higher class in the *other* board. Here is the exact certificate over Q, with no no-revisit restriction or truncation ambiguity at degree three.

Take the tournament with outmasks (100,97,82,7,11,28,56). Every row has score three. Root-independent subset/end counting gives H=171. Let A_d count all allowed regular d-paths, J_d denote the forbidden boundary-row block, and D_d the full boundary. Exact integer reduction yields:

| d | A_d | rank J_d | rank D_d |
|---:|---:|---:|---:|
| 1 | 21 | 0 | 6 |
| 2 | 63 | 21 | 36 |
| 3 | 189 | 116 | 143 |
| 4 | 567 | 444 | 489 |
| 5 | 1701 | 1488 | 1566 |
| 6 | 5103 | 4737 | 4872 |

Therefore β_d=|A_d|−rank D_d−rank D_(d+1)+rank J_(d+1) gives (0,0,1,0,0) in degrees 1–5. The class in degree three is already certified by degree-four input, and no assertion is made about degree six or later. In contrast the [carousel winding explanation](archive-mar12-opus-s65-carousel-path-homology-seam.md) gives β₁=1 and all higher groups zero for the H=175 type, and the [integral Paley proof](archive-mar09-opus-s56-integral-doubling-norm.md) gives reduced vanishing for the H=189 type. Thus the three boards *are* distinguished by the first three regular groups, just not by the archived profiles.

## Reproducible rank recipe

Enumerate a column for every d-edge walk, retaining revisits separated by at least one vertex. For each column, delete one vertex at a time with alternating signs. Drop consecutive-repeat words; retain forbidden words as named rows rather than dropping them. Compute full and forbidden ranks by sparse integer elimination: for two columns whose leading coefficients are c,b at the same row, cancel using multipliers b/gcd(b,c) and c/gcd(b,c), then divide the surviving column by its integer content. This is exact over Q. The rank formula follows by taking ker of the forbidden projection and then rank of its allowed boundary image.

At degree three the raw path counts for all three regular boards are 189, but Ω₃ is not constant: it is 70 for Paley, 84 for the carousel, and 73 for the H=171 board. This already separates reading the same set of raw labelled path counts from gluing their forbidden equations. Three archive roots: S44's forbidden-face matrix, S52's stacked rank test, and S65's marked-lift winding distinction.