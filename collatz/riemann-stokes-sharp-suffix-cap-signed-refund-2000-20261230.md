# Collatz density: sharp suffix offset, signed refund, and the 2000 register (2026-12-30)

Source: randogelist/attack-on-stokes, pinned [91716ef](https://github.com/randogelist/attack-on-stokes/tree/91716ef0be65e74ab86e71660d6e0554633f8111). This is a mathematical refinement of the source's [paper calculation §5](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/Prime-transfer-frontier.md), using its stated checked lemmas. It is **not a new Lean build or proof that delta_1=1**. No AX1, AX2, prime-transfer, or meeting hypothesis is used in the constant refinement.

## 1. Sharp suffix cap

For a Good word of length p, expose bits b_v from the terminal end, with s_v the weight of the already exposed v bits. Write R_v=3^s_v/2^v. The Good condition is 5s_v<=3v+200 at every suffix. The source's affine offset recurrence gives
    offset(w)/2^p = (1/2) sum_{v=0}^{p-1} b_v R_v
                  = (R_p-1)/2 +(1/4) sum_{v=0}^{p-1} R_v,
because R_{v+1}-R_v=(b_v-1/2)R_v.

Every R_v is bounded by r_v=3^min(v,floor((3v+200)/5))/2^v. These simultaneous maxima are attainable: the exponent increases by either zero or one. Thus the sharp finite-p maximum is the displayed expression with R replaced by r. It increases with p (each added term is nonnegative) and has supremum
    M=(1/4) [sum_{v=0}^{100}(3/2)^v + (32/5) sum_{v=101}^{105} r_v] - 1/2
     = 3607642645124079315670664658074062157043873647287 /
       1584563250285286751870879006720
     < 2.277e18.
The 5-step tail ratio is 27/32. This replaces the old 50*3^40 in the [Cap.lean packing argument](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Spine/Cap.lean), reducing the uniform offset bound by a factor exceeding 266. Keep the original point-positivity assumption and Fits; only change the packing cap. For a weight i and endpoint class mod 3^b, all offsets lie in one residue class mod D=3^(i+b)<=2^p; fixed-weight offset injectivity gives cardinality <= M*2^p/D+1. Consequently the cap can be replaced by (floor((3p+200)/5)+1)(M+1). For either cut size p<=t at t>=40400 this is <= (601/1000)(t+1)(M+1).

## 2. Signed free-step refund

The source [Free.lean](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Spine/Free.lean) explicitly computes the product of the normalization and the residue packing bound as cap/(6*2^D), then weakens it to cap/2^D. Moreover [Variation.lean](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Spine/Variation.lean) has signed gain g(D,j,z) summing to zero over z mod 3^(j+1): the first indicator is 3 on one lift and the second is 1 on three lifts, for each word. Use max(0,-g) rather than abs(g) in cap_sum. Its sum is exactly half the absolute sum. Thus the free step costs at most cap*err(D)/(12*2^D). The barrier loss retains cap*(99/100)^(D+1). All other arguments in two_changes are unchanged. This is a factor 12 on the free error, not on the barrier.

## 3. Explicit reduced cutoff

Let d=7*2^328 and T=100d, R=50d, period P=2*3^(R-1). For n>=d, split m=floor(n/5) and ell=n-m, using central widths
    u=6/2^165, v=12/2^165.
The central per-layer estimate and pair-count argument of the source §5 apply: h+1<=.503n, i+1>=n/10.1, and (2un+1)(2vn+1)<=4.1uv n^2 (at n=d and thereafter). Because layer_basic gives F_ij<=4 binom(m,i)binom(ell,j), sum the *whole* outside bank rather than taking a maximum over individual layers. Independent fair binomial weights give
    sum_outer F_ij <= 16*2^n exp(-600*n/d).
Indeed the two Hoeffding exponents at d are 630 and >=2v^2*d/.801>600. For all n>=d, n^6 times the exponential factor including 16 is <2^1230: at d use log d <331*.7, log 2>2/3, log 16<2.8; for n/d>=1 use log(n/d)<=n/d-1. We obtain
    n^6 err(n)/2^n <= A=(41/10)*u*v*6*(101/10)^8*2^1546+2^1230.
Apply the linear-rate argument with normalized cap C0=(601/1000)(M+1), free error A/12, and original geometric bound B=2^6*6!/(.99*.01^6). At t>=T, D=floor(t/100), t+1<=101D and D>=d. Directly the step cost is <= W/(D^3*(t+1)^2) with W=C0*101^3*(A/12+B), exactly as in §5 with the replacement coefficients. Sum all t>=T in blocks of 100 to obtain
    total loss <= W/(100*d^4)*(1/4+1/d) < 0.297 < 0.49.
All constants verified by rational arithmetic. No enormous tower evaluated.

The units-average argument in source §5 now gives mean surviving mass >= (3/2)*.499-2^-11-.49 >1/4. In fact our sharper .297 leaves >.45. The same original Step 3 and Step 4 therefore give
    delta_1 >= P/[16 mu (2^P-1)],
    1-delta_1 >= P/[20 N log(2) (2^P-1)] if a failing start <=N exists,
where mu=(1/2)log(4/3). Since 12R<25*10^101 and 3^25<10^12, this yields delta_1 > 10^(-10^(10^101)), one decimal rung better than the source's paper 102, two better than its reported Lean 103. The failure floor improves as well, but the actual limiting prime disagreement or uniform meeting estimate remains unproved. This is a refinement of an already tiny *lower* floor, not a density close to one.

Exact arithmetic replay (Python, no external packages):
```python
from fractions import Fraction as F
from math import factorial
r=lambda v:F(3**min(v,(3*v+200)//5),2**v)
M=(sum(map(r,range(101)))+F(32,5)*sum(map(r,range(101,106))))/4-F(1,2)
d=7*2**328; u=F(6,2**165);v=F(12,2**165)
A=F(41,10)*u*v*6*F(101,10)**8*2**1546+2**1230
B=F(64*factorial(6)*100**7,99)
W=F(601,1000)*(M+1)*101**3*(A/12+B)
tail=W/F(100*d**4)*(F(1,4)+F(1,d))
assert (2*u*d+1)*(2*v*d+1)<=F(41,10)*u*v*d*d
assert 10*u*u*d>600 and 2*v*v*d/F(801,1000)>600
assert tail<F(297,1000)
assert 12*50*d<25*10**101 and 3**25<10**12
print(M, float(tail))
```

## 4. 2000 and Cassidy's constant: exact threshold, not just an echo

The pinned [M_URH_EQUIVALENCE receiver](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean) computes the signed prefix with normalization 200 and denominator 2^(clog2(m)+L). Restrict one row to h(j,2)=-B, B nonnegative integer, with every other column zero. Digit is zero for r<2, and D=floor(B/(400*2^L)) thereafter. The test is exactly (k^2-2)D<=k^3 for every k>=2. As k^3>=3(k^2-2) for all these k, D<=3 passes; D>=4 fails at k=3 (28>27), and D>=5 already fails k=2 (10>8). Therefore the minimal amplitude for universal rejection of a false computable predicate at scale L is **1600*2^L**; 2000*2^L is precisely the first amplitude rejecting at k=2. Using 2000 at L=0 is sufficient, not minimal for nonhalting equivalence. Row j is scheduled at stage 2^(j-1)(2k-3); 4 versus 5 shifts first rejection by factor 3.

From [the archived Cassidy calibration](https://github.com/eliottcassidy2000/each-problem/commit/3251a425bc2ee2ebf0cbc392d5c10dc3270a495f), eps0=1-rho≈0.00306086045, Theta≈80.03886359. The ideal 25*80=2000, whereas 25*Theta≈2000.97159. Attenuating amplitude by eps0, i.e. floor(2000*(1-eps0))=1993, moves the row from digit 5 to digit 4: the universal rejection survives but moves from k=2 to k=3. In fact every 0<eps<=1/5 survives as an eventual reject for integer amplitude floor(2000(1-eps)), and eps>1/5 loses the rejection. This makes the numerical echo a literal discrete stability boundary in the receiver. No claimed transcendence of eps0 itself.

The unrelated [Petersen tree count and elliptic discriminant 2000](https://github.com/eliottcassidy2000/numerology/commit/52f40a7fe6789cf0b3c8e21d4e8286fe841c4e94) provide independent 2000 occurrences, not equivalences. The [three-exit 7/4 weighted charge](https://github.com/eliottcassidy2000/each-problem/commit/51057ee140e09559914abc3495c807d60d038abd) warns that a symbolic critical tail need not pay physical marked survivors. Our signed refund is instead a finite exact zero-sum identity; it does not settle the marked first-crossing debt. The universal two-valued provider codes forall n P(n) for a *computable* predicate. The Collatz statement is naturally forall n exists t H^t(n)=1. Encoding finite-deadline failures is automatic, replacing the existential time by a certified computable bound is not. Thus the M_URH gate itself does not collapse this gap.

Next test: exploit the much larger residual cap slack to localize the gain according to actual endpoint fibers rather than all residues. Any proof of a vanishing upper deficit must establish a new global estimate; taking the positive floor to ever larger decimal rungs does not establish delta_1=1.
