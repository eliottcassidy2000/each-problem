# S82 transfer: exact resonant survival and the failure of unit-grid rigidity

[Archive S82 / HYP-3255](https://github.com/eliottcassidy2000/math/commit/8457266451281352c496e17536243d165fff470d) reports sample survivors for adding W=14,28,42,56 to B={1,...,13}\{7}. It also proposes a finite equioscillation system of the three sum-14 binding pairs. Here are two exact separations of the physical off-grid and residue-only registers.

## 1. Entire last-speed family
For every integer W≥14, the maximum safety of B∪{W} is:
* 1/7 if 7∤W, exactly six witnesses k/7, 1≤k≤6;
* W/[7(W+8)] if 7|W, exactly two witnesses 1/7−1/[7(W+8)] and its reflection.

Proof: the 52 consecutive-center gaps of B have peak histogram, with 1/j for j=7,14,15,16,17,18,19,20,21,22,23,24,25 respectively occurring 6,6,4,4,8,2,6,2,4,2,4,2,2 times. The exact computation is the S78 formula
min_{s,v∈B}(s ceil(v b)−v floor(s a))/(s+v)
over consecutive rational centers a<b. All six highest peaks are k/7 (read from AP 1..6). If W not divisible by 7 each is still safe.

When 7|W, at k/7 let j=k⁻¹ mod7 with 1≤j≤6. The left/right binding slopes are 7+j and 14−j respectively, from speeds congruent to ±j mod7. Every such gap has base safety bounded by those two one-sided tents of height 1/7. The new speed is bounded by W|t−k/7|. Intersect them: each upper bound is W/[7(W+b)], with smallest possible b=8 at k=1 on the left and k=6 on the right. This exceeds every secondary peak (≤1/14) for W≥14. At t=1/7−1/[7(W+8)], speed 8 and W both reach that bound. The other positive binding speed 1 falls less, the negative binding speeds increase, and all remaining speeds had distance at least 2/7, with loss ≤13/[7(W+8)]<1/7. Thus exactly two maxima. At W=14,28,42,56 values are 1/11,1/9,3/25,1/8. All 337 integer W=14..350 were replayed by integer center gaps; values and multiplicities agree.

## 2. Exact survivor mass, all resonant speeds
At δ=1/14 the positive-length safe intervals of B are precisely
[15/112,27/182], [43/154,41/140], [71/168,55/126], and their reflections. There are additionally six singleton unit-grid witnesses (which contribute zero measure). This comes from the same 52 center gaps using nearest-center endpoints. Base mass c=4319/51480.

Define periodic F on [0,1] by F(x)=−6x/7 for x≤1/14, (x−1/2)/7 for 1/14≤x≤13/14, and 6(1−x)/7 otherwise. Its derivative is 1[||x||≥1/14]−6/7 away from endpoints. For W=14m,
cap(W)=6c/7 + C(m)/(14m), where C(m)=Σ_{[a,b]}(F(14m b)−F(14m a)).
Exact period of C is L=51,480. The six interval endpoints give a period dividing L. For minimality, let Q=14L=720720 and use integer register 7Q C. On shifting by L/p for p=2,3,5,11,13, the respective register values at m=1,0,0,0,0 change from −3477796,0,0,0,0 to −2757076,240240,144144,−65520,166320. Hence none of the prime-factor reductions of L is a period.

Over one complete period the register extrema are at m=1 and L−1, with C=−124207/180180 and its negative. Exact exhaustive replay is the following short integer loop:
```
P=[(15,112,27,182),(43,154,41,140),(71,168,55,126),
   (71,126,97,168),(99,140,111,154),(155,182,97,112)]
Q=720720
def G(m,a,b):
    x=((14*m*a)%b)*(Q//b)
    if x<=Q//14: return -6*x
    if x<=13*Q//14: return x-Q//2
    return 6*(Q-x)
C=[sum(G(m,c,d)-G(m,a,b) for a,b,c,d in P)
   for m in range(51480)]
assert min(C)==-3477796 and max(C)==3477796
```
Thus cap(14m)≥6c/7−124207/(180180·14m), with equality at m=1 in the uniform worst-survivor bound. The smallest cap over all resonant speeds is exactly 57191/2522520, at W=14. It retains ≈27.0239% of the original mass. At W=28,42,56,140 the masses are respectively 134411,160151,173021,183317 over 2522520. This proves survival for the named seed, rather than asserting the resonant case has become generic.

## 3. Infinite primitive counterexamples to sufficiency of the unit-grid system
For A=14m+1 (m≥1) let S_A={A,...,A+12}. This gives all nonzero residues mod14, all three sum-14 unit pairs, complement symmetry, and strict two-sided local maxima at every primitive unit-grid time, exactly at height 1/14. Yet its global maximum is exactly 1/2−3/(A+6). At t=1/[2(A+6)], all phases lie in the centered interval of radius 3/(A+6), achieving this. Conversely for any better t all 13 phases must be in an interval [.5−ε,.5+ε] with ε<3/(A+6)<1/4. Consecutive phase differences in this interval are the same signed representative of t mod1, because their length is <1/2. The span 12||t||≤2ε gives ||t||≤ε/6, while ||At||≥1/2−ε and ||At||≤A||t|| imply ε≥3/(A+6), contradiction. These are primitive (consecutive) and their max approaches 1/2. Residue symmetry plus local equioscillation is emphatically not a sufficient global tightness condition.

Three archive lenses:
- [Fourier pair-resonance versus screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md): a surviving endpoint-period register has to be priced, rather than replaced by the mean.
- [Source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md): the same residue pattern can conceal different physical rising/falling slopes.
- [Spread-AP finitization](https://github.com/eliottcassidy2000/math/blob/6c0586d1a59a06021f6de69aad369024165a8848/07-reflections/the-spread-ap-residual-finitized-exactly-kps-S69.md): a growing parameter is controlled through a fixed arithmetic boundary.
Peer [oriented modulus 38 family](https://github.com/eliottcassidy2000/each-problem/commit/9add0ce27abf228063bf251d04d4dd878466c337) also separates strict local maxima on a rational grid from the continuous global maximum. Neither general rigidity nor unrestricted LRC follows.
