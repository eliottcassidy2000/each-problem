# Transfer 573 — the Tribonacci trace is a literal circular word register

Source [S107h](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f) observes L₃=7, L₅=21, L₈=131 for the Newton power sums of X³−X²−X−1. There is a concrete cyclic binary language with exactly those counts. We derive its necklace and bracelet quotients and separate the numerical variance coincidence.

Let w_l count binary words of length l avoiding 000 without wrapping, w₀=1,w₁=2,w₂=4, w_l=w_{l−1}+w_{l−2}+w_{l−3}. Let L_l count cyclically legal binary words of length l on *named positions*: no cyclic consecutive triple is 000, even for short l by periodic extension.

The automaton remembers the trailing zero-run length 0,1,2. A digit 1 resets to 0 from any state; a digit 0 advances 0→1 or 1→2 and is forbidden from state 2. Its adjacency matrix, in one row convention, is [[1,1,0],[1,0,1],[1,0,0]], with characteristic polynomial X³−X²−X−1. Every cyclically legal word has at least one 1; hence its state at each boundary is uniquely determined. Conversely every closed walk in the automaton spells one named cyclically legal word uniquely. Thus L_l=tr(M^l), the Newton power sum exactly. This proves L₁=1,L₂=3 (initial length-zero trace is 3 but there is one empty word), L₃=7,L₅=21,L₈=131. The 7 and 21 are distinct Hamilton exclusions, not consequences of this word count.

## Exact symmetry quotients
Let R_l be the number of necklaces under rotations of the cyclically legal words. By Burnside, for l≥1,
R_l=(1/l) Σ_{d|l} φ(l/d) L_d.
A rotation by j fixes exactly a repetition of a cyclically legal word of length gcd(l,j). The number of words of exact period l is Σ_{d|l} μ(l/d)L_d, so the number of primitive necklaces is that divided by l.

For reflections define B_s, s≥2, as the number of linear binary words of length s with no 000 and whose first and last two positions are not both zero. For s≥6,
B_s=w_s−2w_{s−3}+w_{s−6},
by inclusion-exclusion: a leading 00 forces the next digit to 1, a trailing 00 forces its preceding digit to 1, and when both occur the free middle is bordered by ones. At s=2,3,4,5 the values are 3,5,9,17 by direct exclusion (only s=5 has the joint word 00100). The number of bracelets under the full dihedral action is, for l≥3,
- l=2m+1: [Σ_{d|l} φ(l/d)L_d + l B_(m+1)]/(2l);
- l=2m: [Σ_{d|l} φ(l/d)L_d + m(B_m+B_(m+1))]/(2l).
In the odd case a reflected word has one fixed position and opposite repeated boundary digit; both boundary constraints on the independent half-word are exactly the first/last-pair restrictions. In the even case an axis through two opposite vertices has m+1 independent digits and the same pair restrictions; an axis through opposite edges has m independent digits, with both edge seam digits repeated, imposing the same restrictions. The interior constraints are identical in either case. Burnside proves the formulas.

At l=8 this gives R₈=19 and 16 bracelets: the rotation sum is 131+11+2·3+4·1=152, and the reflection sum is 4(17+9)=104. The actual cyclic length-eight register therefore has 131 named words, 19 rotation classes, 16 dihedral classes. This is a geometric 131→19→16 reduction rather than a shared decimal.

## What the 131/504 ratio does mean
For l≥1 prepend and append a 1 to each cyclically legal word of length l. This injects into the legal linear words of length l+2. At l=8, w₁₀=504, so exactly 131/504 of linear length-ten words correspond to the marked cyclic sublanguage (first and last 1, and the inner eight cyclically legal). This proves an exact language probability with the same value as the n=7 Hamilton relative variance. It does *not* identify that variance with this probability at other orders.

Indeed for general l the language ratio L_l/w_(l+2) tends to f'(τ)/τ^5>0, where f(X)=X³−X²−X−1. To derive this, set T₀=T₁=0,T₂=1; then w_s=T_(s+3) and T_j=Σ_{r:f(r)=0}r^j/f'(r) by the three initial values and recurrence. The dominant real root τ gives the stated ratio, whereas the Hamilton relative variance tends to zero as its order grows. The finite coincidence is genuine with two different asymptotics.

## Connections
[Defect versus order](https://github.com/eliottcassidy2000/math/commit/9b132a7529a727b8a30a8fccda2197e45dae0e24) warns that identical coarse values may hide different shapes; [sector route assembly](https://github.com/eliottcassidy2000/math/commit/585dad2f8237dadffedb496f14d23af64a184273) retains a seam before summing; [aligned tooth-narrowing](https://github.com/eliottcassidy2000/math/commit/a8bc692cb5bd4b4f156be5560919e06e2e27648e) is a boundary restriction rather than an interior density. The [peer's intercyclic physical interval packs](https://github.com/eliottcassidy2000/each-problem/commit/b9af8eaa61ff8920cd2612b2d012edc715c29456) supply a second genuine tournament recurrence; its seeds differ from the cyclic trace because it cuts at a boundary. The explicit cycle register here does not prove any further forbidden Hamilton counts.
