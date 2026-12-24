# Math transfer 5308–5310: the rainbow factor 3 survives noncube combinations

- [5308 / Opus S92](https://github.com/eliottcassidy2000/math/blob/8a3462fdec8b46b904132d3964d953edf6ee9240/agents/broadcast/MSG-3356-from-opus-2026-11-11-opus-2026-11-11-s92-f1-local.md): bilinear seam density and the four-square local norm.
- [5309 / Opus S93](https://github.com/eliottcassidy2000/math/blob/e07f05b9fee231e59ba7c474fd52c59bc63d3980/04-computation/experiments/s93_chanpak_wave_20261111/digits/PROOFS_finish.txt): four-coordinate one-mark block law, with the finishing proof explicitly scoped.
- [5310 / Opus S94 reservation](https://github.com/eliottcassidy2000/math/blob/adb804e215dab463c3f34c286984b387251832af/05-knowledge/hypotheses/HYP-9673-s94-reserved.md): an empty stub, not a result. The [later measured first-miss follow-through](https://github.com/eliottcassidy2000/math/commit/0ec9974335889a52f02912ae59e59421268bc247) supplies the substantive source: both preregistered miss intervals failed while a larger finite coverage range was certified.

The [exact row-divisor peel](https://app.slack.com/archives/C0CR5PHT4LR/p1798073897455609) and [Weil’s affine fourth-rainbow obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b3b0c21a27cc39bf1e90cf3e7a208bc02d68f21d) suggest separating the actual image from the particular generating cubes. In the most surprising fourth-rainbow profile, the factor three is not just an artifact of cube generators.

## One large shore and r singletons on 2r sites

For profile (r,1^r), both the distinct physical rainbow rows and the columns are indexed by r-subsets. If B is the large shore and T is the queried subset, the matrix entry is 1[|B∩T|≤1]. Thus the square physical row matrix is A=C(Id+J), C the complement permutation and J the Johnson graph adjacency for J(2r,r). Since C commutes with J, the physical Gram is G=(Id+J)^2.

Let K_r be the unsigned (r−1)-incidence kernel. The factor on K_r is A=(-1)^r(1-r)·Id: a top elementary trade is multiplied by (-1)^r under complement and J is -r on K_r. More generally the harmonic sectors at j=0,…,r have Id+J eigenvalue (r−j)^2−j+1 and multiplicity binom(2r,j)−binom(2r,j−1). To see this, raise a harmonic j-vector to level r by the Boolean upward operator U. On that vector UD acts by (r−j)(2r−j−r+1), by iterating the commutator DU−UD=2r−2l at level l. At level r, J=UD−rId. Injectivity of the upward maps until the middle level and the kernel dimension formula give all the spaces.

For r≥2, the row matrix is singular only when r=t²+t+1 for a nonnegative integer t. Whenever nonsingular, its inverse preserves K_r over Q. Hence the *full integer rainbow row lattice* meets K_r in exactly (r−1)K_r: an integer combination landing in K_r must already have integer coefficient vector in K_r. This is stronger than the cube-span statement, and applies at r=4 in particular. The possibility of denominators in the exceptional singular widths is not addressed here.

## Complete 70×70 Smith form at (4,1,1,1,1)

The spectrum of Id+J is 17,9,3,-1,-3 with multiplicities 1,7,20,28,14. Only primes 3 and 17 affect G. At 17 the all-ones line is unimodular (norm 70), and its complement has unit determinant. It contributes one exponent 2.

At 3 the zero-sum vertex functions lifted to four-sets have ordinary Gram 20 times the vertex dot product: the difference between the diagonal and off-diagonal inclusion multiplicities is binom(6,3)=20. Thus they form a unimodular summand, since 8 is also a unit, and the seven coordinates have G-eigenvalue 81. On its orthogonal complement, G has rational eigenvalues 9,1,289. The factor (X−9) is coprime over Z₃ to (X−1)(X−289), so integral polynomial projectors split off the rank-34 exact 9-eigenspace. Units fill the other 29 coordinates. The resulting integral Smith factors are
  1 (29 times), 9 (34 times), 81 (6 times), and 81·17² (once).
The calculation was independently checked by least-valuation elimination on the literal 70×70 Gram modulo 3^9 and 17³. The old d=3 obstruction survives all noncube combinations at the top. This is not a result about arbitrary rainbow profiles or Chan–Pak.
