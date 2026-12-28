# Four-rail square-sum rigidity without consecutive squares

Corpus pass 78, lines 39592–40116 (33/93 personally read, starting at pass 46). The passage connects the two missing Chan–Pak counts, crossed deletions, square-sum 15 path, fivefold cyclotomic module and level-11 curves. We strengthen the square-sum construction by removing the consecutive-square assumption and even the preassigned translation length, in its stated alternating-parity four-rail shape. Only the mathematical result is recorded here.

## The theorem
Let A=a²<B=b²<C=c² be positive squares with a,c odd, b even. Consider the repeated square-sum reflection word A,B,C,B starting at even x0, each complete block translating x down by D=A+C−2B>0. Require all four rails, the final first-rail value 2, and termination at the third rail of its block. Suppose the word visits every integer 1,...,B−1 once and no others. Then necessarily (a,b,c)=(3,4,5), x0=8, D=2. Thus the source's consecutive-square condition is redundant in this shape.

Proof: the four rails at a first-rail value x are
x, A−x, x+B−A, C−B+A−x.
All four have precisely one residue per rail modulo D. Since 2B is divisible by 8 and the odd squares are 1 modulo 8, D≡2 mod8 (indeed 2B divisible by8). The interval has at least 15 vertices: B=4 would force A=1 and the first reflection to leave the domain. Since at most four residue classes mod D cover this entire interval, min(D,B−1)≤4. It follows that D=2. A positive family satisfying the conditions cannot have x0=2 only, since then it visits just three vertices. Write x0=2L. The path has 4L−1 vertices, so B=4L=2x0. Its second rail is the increasing odd interval A−x0,...,A−2, and the third rail is the decreasing odd interval x0+B−A,...,2+B−A. The third rail cannot contain 1, because its minimum is at least 3 as B>A. Therefore A−x0=1, so A=B/2+1 and C=2B+2−A=3B/2+1.

Set b=2k. The last two identities become
a²−2k²=1, c²−6k²=1.
The simultaneous Pell system has exactly one positive solution (a,k,c)=(3,2,5). This is the R=2,S=6 case of W. S. Anglin, *Simultaneous Pell equations*, Math. Comp. 65 (1996), 355–359, DOI [10.1090/S0025-5718-96-00687-4](https://doi.org/10.1090/S0025-5718-96-00687-4). The open primary paper Katayama, Furuya and Nishioka, [On Polygonal Square Triangular Numbers (2020), §§2.1–2.3](https://www-math.st.tokushima-u.ac.jp/journal/2020/2020-1.pdf), provides three proofs. In particular their integral-point method sends (a,k,c) to X=12k²+3,Y=12akc on E:Y²=(X−3)(X−1)(X+3). Their complete integral-point list has X∈{−5,−3,−1,0,1,3,9,51}; the only X=12k²+3 with k>0 is 51. Thus k=2 and the square roots are forced. This is a new reduction of the four-rail problem to a published theorem, not a new resolution of simultaneous Pell equations.

Conversely the unique parameters yield the 15 distinct vertices
8,1,15,10,6,3,13,12,4,5,11,14,2,7,9,
with reflected sum word 9,16,25,16 repeated and ending 9,16. Every step is a square-sum edge. 

## The genuinely common triangular/pentagonal/square number
The same k is necessarily even (a²−2k²=1 mod 8); choose c's sign so c≡−1 mod6 (c≡±1 mod6). Then m=(a−1)/2, n=(signed c+1)/6 satisfy triangular T_m=k²/4 and generalized pentagonal P_n=k²/4, and the Pell uniqueness forces m=n=k/2=1. The molecular square-sum path thus selects the unique positive square triangular pentagonal number, rather than just numerological resemblance to plane tilings. Its marked elliptic point is (51,360) on 192a2; this is not either of the level-11 curves in the passage.

## Limits and links
This proves rigidity only for the specified A,B,C,B rails and parity, endpoints and stop. It says nothing against Hamilton square-sum paths with changing reflections, varied start or stop, or additional rails. It does not prove Chan–Pak or identify count 21 as a causal obstruction.
Three prior lenses: [reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) suggests pairing the two repairing connector totals; [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) retains the residue lanes; [Bott/level-11 Frobenius](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/LEVEL-11-FROBENIUS-AND-THE-FIFTY-FIVE-TOWER.md) distinguishes marked arithmetic curves, not merely common rank.
The earlier neutral-carousel transfer uses a cyclic seam with a moving marked pair; the four-reflection word here instead needs every arithmetic value to be covered once. Ramanujan's common-phase CRT itinerary similarly preserves joint residues rather than multiplying marginal gap counts.
