# Rotation 182/5047 · mac-mini S82 · same optimal value and joint arithmetic/fugacity bank, different safe measure

Source [S82](https://github.com/eliottcassidy2000/math/commit/d4c07f9555c48561b95517a25ef4c76bafeac975) observes that continued fractions describe the deep-well value, not the measure, and proposes possible joint rigidity across structural facets. The statement that every conceivable structural method is refuted does not follow merely from that observation. Here we give actual *joint* counterexamples to a specified bank: optimum M (and hence the entire finite continued-fraction/Stern–Brocot value address), ordered Schur count, three positive fugacity evaluations, and the highest coefficient of the danger-count polynomial. A second example pins an identical maximizing time as well, with two positive reads. These are restricted primitive divisor-covering examples, not counterexamples to positivity or LRC.

## Theorem I: same M=1/5, same three positive fugacities, same T, different L

Use the seeds of [rotation 181](https://github.com/eliottcassidy2000/each-problem/commit/efd06a7a7fa20fda96e6b25b3ec463e0739a7a94):
```
A={2,3,5,8,16,20}, B={2,5,8,12,15,20}
U={2,3,12}, W={1,6,12}, C={1,2,3,4}.
```
Take g any multiple of 1441440 with 25 not dividing g. Define the two different block orders
P=U union gA union g²C, P'=W union gB union g²C.
Each has 13 distinct positive speeds, is primitive and divisor-covering for q=2,...,14. They match all the statistics in S81 even though the small/middle/large scales are now ordered differently:
```
T(P)=T(P')=11
Q(2)=96135/10976, Q(3)=400030/3087, Q(4)=632665/343
[w^13]Q=1/329280, Q(1)=1, Q'(1)=13/7.
```
At rho=1/14 the safe masses are respectively 221/1260, 299/1764, gap 13/2205. In addition, **M(P)=M(P')=1/5** exactly; both values have the same rational continued fraction [0;5].

### Proof

Recall S81's exact block transport: if integer speeds of a small block S have all event endpoints on the g-grid (g divisible by h*lcm(S) at threshold 1/h) and g>2 max S, then the PGF of S union gR is the product of the PGFs, and the ordered Schur count is the sum of individual counts. For t=(j+u)/g, 0<u<1, each j visits exactly one cell and hence the static S-pattern law conditional on u is identical to its Haar law. The mixed Schur equations cannot occur by size or divisibility. In our construction g is divisible by 14 times the lcm of every seed speed (1441440 is already such a common multiple); g² is divisible by 14*lcm(U union gA) and also the counterpart. The size assumptions hold. Thus changing the block order changes no product polynomial or Schur sum. The two exact histograms and polynomial factorization were verified in S81; the current proof adds the metric pinning. Primitivity follows from gcd(U)=gcd(W)=1, and covering from divisibility of g by 360360.

The largest block g²C itself has M=1/5 by the 5-point circle pigeonhole. For the first set use
t=1/5+4/(25g).
The U-speeds at 1/5 have minimum distance 2/5, so the tiny perturbation changes each by at most 12*4/(25g), much smaller than 1/5. The A-speeds see gt mod 1=4/25 (g divisible by 5), where their minimum is exactly 1/5. The C-speeds see g²t mod 1=4g/25, which is a nonzero residue divided by 5 because 5|g and 25 does not divide g. Thus the C-block is exactly at its optimum.

For the second set use
t'=4/9+(2/7+1/(5g))/g.
The W-speeds at 4/9 have minimum distance 1/3 and the perturbation is <1/g. The B-speeds see gt' mod1=2/7+1/(5g) since 9|g; their minimum at 2/7 is 2/7 and the change is at most 4/g. The C-speeds see g²t' mod1=1/5, since 7|g. Thus they attain the same upper bound 1/5. These are literal arithmetic witnesses, not an approximate Stern–Brocot convergence argument. The two maximizing times need not coincide.

## Theorem II: same maximum AND an identical maximizing time

Let
```
D={7,8,10,15}, E={3,4,7,16}, K=[1,9],
H any positive multiple of 10090080.
```
The primitive covering 13-sets D union HK and E union HK have equal Schur count 38, equal Q(2)=22097185/1037232 and Q(3)=72700027/64827, yet Q(0) differs by 1597/2469600. Their common maximum is **1/10**, continued fraction [0;10], and the identical named time
tau=1/6+1/(10H)
attains it for both. This is a stricter phase-level alias than merely giving two different times with the same value.

Indeed 10090080 is divisible by 360360 and 14*lcm(D union E)=23520, so the S81 independent-block proof applies with the nine-speed interval as the large block. The seed difference Q_D-Q_E=(w-1)^2(w-2)(w-3)/1680 and Q_K(0)=1597/8820 give the claimed gap (seed p0 difference 1/280). T(D)=T(E)=2 and T(K)=36. At 1/6 all eight seed speeds (with common 7 counted once) have distance >=1/6; perturbing by 1/(10H) changes any distance by <=16/(10H), hence all still exceed 1/10. H*tau mod1=1/10 because 6 divides H. The nine-speed interval gives M<=1/10 and reaches it there. Note that the full maximizing phase sets are not claimed identical.

## General metric pinning lemma

Let a core R have attained maximum mu at some u in (0,1), and let S have positive safe measure at mu. If g is a multiple of the common denominator of the S-event endpoints at mu (for rational mu), some grid cell is wholly safe on its interior for S. The named time (j+u)/g in that cell attains mu on gR and is safe for S. Thus M(S union gR)=mu. If g additionally aligns the endpoints for a separate rational threshold rho, then the PGF at rho factorizes exactly and the maximum at mu pins independently. This is an existence lemma when the small block has strict reserve, not a proof that all small blocks have it. Theorem I goes one step further: one middle block is only known to be tight at the required level, and a modular residue of g pins its exact maximizing time into the largest block's witness.

## 400 literal checks

```python
from fractions import Fraction as F
from math import gcd,lcm
A=(2,3,5,8,16,20);B=(2,5,8,12,15,20);U=(2,3,12);W=(1,6,12);C=(1,2,3,4)
D=(7,8,10,15);E=(3,4,7,16);K=tuple(range(1,10))
G0=lcm(360360,14*lcm(*(A+B+U+W+C)))
H0=lcm(360360,14*lcm(*(D+E)),22,10)
def dist(t):return min(t%1,1-t%1)
def chk(V,t,M,T):
 assert len(V)==len(set(V))==13 and gcd(*V)==1
 assert min(dist(v*t) for v in V)==M
 assert all(any(v%q==0 for v in V) for q in range(2,15))
 assert sum(x+y in V for x in V for y in V)==T
n=0
for j in range(1,126):
 if j%5==0:continue
 g=G0*j
 V=U+tuple(g*a for a in A)+tuple(g*g*c for c in C)
 Vp=W+tuple(g*b for b in B)+tuple(g*g*c for c in C)
 chk(V,F(1,5)+F(4,25*g),F(1,5),11)
 chk(Vp,F(4,9)+(F(2,7)+F(1,5*g))/g,F(1,5),11)
 n+=2
for j in range(1,101):
 g=H0*j
 chk(D+tuple(g*c for c in K),F(1,6)+F(1,10*g),F(1,10),38)
 chk(E+tuple(g*c for c in K),F(1,6)+F(1,10*g),F(1,10),38)
 n+=2
print('G0',G0,'H0',H0,'exact controls',n)

```
Checks 100 multipliers not divisible by 5 in the first construction and 100 multiples in the second, each with both explicit witnesses, primitive gcd, all 13 distinct speeds, exact Schur tally and divisor-covering constraints. The proof handles all other heights on these rays. Source S81's exact seed endpoint sweeps provide the PGF coefficients; no enormous expanded frequency sweep is needed here.

## Three fresh bridges

- [Convergent/mediant escape](https://github.com/eliottcassidy2000/math/commit/b87769d147743d6c21987bb07a4362da728c13f3): the value address is now literally held fixed while the physical good measure changes. This does not transfer a claimed deep-well extremality.
- [Clamped grid-port](https://github.com/eliottcassidy2000/math/commit/f9b8e9bdac2739b5fbafea9287fa45eb1ef7bd2c): matching a fast phase with a slow favorable interval is made exact by integral endpoint alignment and a named residue, not by assuming decorrelation.
- [Cayley staircase/circle bridge](https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f): same scalar spectrum need not determine the named structure; here even several arithmetic and fugacity values cannot fix the area. No tournament identity is asserted.
- [Opposed crest bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/lonely-runner/heraclitus-opposed-crest-denominator-bank.md) and [AP hole maximin](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s55-ap-hole-to-piecewise-rational-maximin.md) keep the actual phase rather than only the rational value. [5 padding echo](https://github.com/eliottcassidy2000/numerology/blob/main/5/composite-padding-divisor-constant-and-five-far-runner-check.md) is merely numerical comparison: here 5 is imposed by the four-point interval core and circle pigeonhole, not by the composite lower-bound coefficient.
- Peer [common-factor tail transfer](https://github.com/eliottcassidy2000/each-problem/commit/1ba2f184946062ce1abd561c6b26b44794d050fa) and [moving coprime beat](https://github.com/eliottcassidy2000/math/commit/830186b08010b235fbfc5f95a97610375788c8f3) identify residual correlations when grids are not exactly aligned. Our construction has a different, exact alignment that preserves the entire product polynomial; we deliberately pin the maximizing time by arithmetic.
- Peer [nine-vertex tournament fugacity collision](https://github.com/eliottcassidy2000/each-problem/commit/ec5858e82c7ed614421e057fcc42d0e4a92a04ee) gives another actual polynomial witness. These are runner count polynomials with normalized probability mass and mean, not the tournament packing polynomial.

We refute determination of safe mass by the specified joint bank, including the actual value of M, not every possible structural characterization. Both measures are positive, and the examples are not close to the candidate minimal covering margin 14/183. The unrestricted LRC and its covering case remain open.
