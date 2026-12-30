# Collatz delta_1: tighten the source's histogram floor and audit the 2000 receiver

2026-12-30. Read-only source audit of randogelist/attack-on-stokes at 91716ef0be65e74ab86e71660d6e0554633f8111, specifically [Prime Transfer notes](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/README.md), [frontier section 5](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/Prime-transfer-frontier.md#5-separate-window-widths-for-the-two-groups-of-bits) and [native M_URH receiver](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean). The source reports checked native density existence, tiny positive floor and failure-gap theorem; the following is a NEW PAPER DEDUCTION USING ITS NAMED ANALYTIC INTERFACES, not a new Lean build. The much stronger B-Tier number 514202.570254312*2^(-54385) in the supplied picture was not located in the pinned notes; no claim to improve that separate number. Density one itself remains open.

## 1. Source histogram: sum actual slice mass before applying the tail bound

The source's paper cutoff is d'=3*2^332 and uses 100d' steps, 50d' odd rank. In its section 5 the outer layers are bounded one at a time by 4*2^n/n^11, then charged up to (n+1)^2 times. But the literal [Central.layer_basic and layers](https://github.com/randogelist/attack-on-stokes/blob/f51f3f92103d6033395db57a9acffb916a2858bc/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Windows/Central.lean#L66-L103) give F_ij <=4 binom(a,i)binom(b,j). Summing the outer rectangle first bounds its total by 4*2^n times a union of two ordinary binomial tail measures. There is no need to multiply worst slice mass by the number of possible pairs. For a sixth-power histogram budget it is enough that each two-sided tail be <=2 n^-6.

Use a'=floor(207 n/1000), b'=n-a', and for n>=D set

    D=71*2^327, u=252/(1000*2^161), v=494/(1000*2^161).

Thus D/d'=71/96, cutting the prior paper rank by 25/96 (~26.04%). Use the central window |i-a'/2|<=un, |j-b'/2|<=vn. Hoeffding gives outside measure at most 2 exp(-2u² n²/a')+2 exp(-2v² n²/b'). Since a'<=.207n, b'<=.794n for n>=D, their exponents at D are >1394 and >1396, while 6 ln D<6*334*.694=1390.776. The ratio ln n/n is decreasing there, so the outer mass bound holds for all n>=D. Thus n^6 sum_outer F_ij <=16*2^n.

Inside the rectangle, i+1 >= n/9.67, h+1 <= .5001n (h=i+j), b'>=.793n, and 3^5001<2^7930. The pinned [Staged.stage8](https://github.com/randogelist/attack-on-stokes/blob/f51f3f92103d6033395db57a9acffb916a2858bc/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Windows/Staged.lean#L327-L335) and [Central.center](https://github.com/randogelist/attack-on-stokes/blob/f51f3f92103d6033395db57a9acffb916a2858bc/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Windows/CentralEnergy.lean#L142-L165) therefore give n^8 F_ij<=6*(9.67)^8*2^1546*2^n. Direct count of pairs <=(2un+1)(2vn+1)<=4.01uv n². Combined:

    n^6 err(n) <= A*2^n
    A=16+4.01uv*6*(9.67)^8*2^1546.

The paper's geometric B=2^6*6!/[.99*.01^6] remains unchanged. Let W=(3^40+1)*50*101^3*(A+B). The pinned [Rate.linear_rate_from](https://github.com/randogelist/attack-on-stokes/blob/f51f3f92103d6033395db57a9acffb916a2858bc/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Windows/Rate.lean#L42-L54), applied with s=3 and current floor(t/100), gives the same one-step comparison as source section5. Group the steps into 100-step blocks; entire remaining loss is bounded by

    W/(100 D^4) * (1/4+1/D) < 731/1000.

Exact rational calculation (below) gives approximately .729467920498. The source fixed median-word argument has unit mean > 3/2*.499 - 2^-11. Thus the excess after loss is >.01701. Let epsilon be the prior Cassidy deficit 1-rho=0.003060860449985... (see [literal Hardy grid](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-hardy-grid.md) and the [distinct calibrated turn](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-cassidy-constant.md)). The only needed numerical property is 0<epsilon<31/10000, so even the tiny difference between the archived literal versus periodic flags is immaterial. In particular the excess is >5 epsilon.

Repeat the exact averaging in section5 steps 3,4, now with mean excess 5 epsilon instead of 1/4. Put R=50D, P=2*3^(R-1), mu=(log(4/3))/2. Summing the 2^j unit orbit over j=0,...,P-1 gives

    delta_1 >= 5 epsilon P/[4 mu (2^P-1)],
    b=1-delta_1 >= epsilon P/[N log 2 (2^P-1)] if a positive failure <=N exists.

Both inequalities are explicitly conditional on the pinned source's value-to-density, median and inverse-bank transfer statements, as in section5. The reduced P more than compensates for the smaller leading factor: P_old>=3P, and [P/(2^P-1)]/[3P/(2^(3P)-1)]=(2^(2P)+2^P+1)/3. Therefore this improves the *pinned section5 paper floor and failure-gap precision*, not the separate image number. No density-one conclusion from this positive floor alone.

The following rational replay is independent of Lean. It certifies every changed scalar inequality:

```js
function G(a,b){return b===0n?a<0n?-a:a:G(b,a%b)}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let d=G(a,b);return[a/d,b/d]}
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),
mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]),div=(x,y)=>F(x[0]*y[1],x[1]*y[0]),
pw=(x,n)=>F(x[0]**BigInt(n),x[1]**BigInt(n)),lt=(x,y)=>x[0]*y[1]<y[0]*x[1];
let D=71n*2n**327n,u=F(252,1000n*2n**161n),v=F(494,1000n*2n**161n);
let tailL=mul(F(2000n*D,207n),pw(u,2)),tailR=mul(F(2000n*D,794n),pw(v,2)),
loglim=F(6n*334n*694n,1000n),A=add(F(16),mul(mul(mul(F(401,100),mul(u,v)),F(6n*2n**1546n)),pw(F(967,100),8))),
B=F(64n*720n*100n**7n,99n),rate=F((3n**40n+1n)*50n*101n**3n),W=mul(rate,add(A,B)),
loss=mul(div(W,F(100n*D**4n)),add(F(1,4),F(1n,D))),
countRatio=mul(add(F(2),div(F(1),mul(u,F(D)))),add(F(2),div(F(1),mul(v,F(D)))));
let gap=add(F(207,2000),F(-100,967)),hz=add(add(F(1,2),u),add(v,F(1n,D)));
if(!(lt(loglim,tailL)&&lt(loglim,tailR)&&lt(loss,F(731,1000))&&lt(countRatio,F(401,100))&&lt(u,gap)&&lt(hz,F(5001,10000))&&3n**5001n<2n**7930n))throw Error("scalar fence");
```

## 2. Exactly what the two-valued -2000 provider does

The pinned native receiver defines signedPrefix as -(1/200) sum_{m=2}^r h(j,m)/2^(clog2 m+L), digit as floor of this prefix, cubicSum over r=0,...,k²-1 and Pass iff cubicSum<=k³. With all entries zero except h(j,2)=-A, A>=0, the digit is zero at r=0,1 and constant d=floor(A/(400*2^L)) for r>=2. Therefore

    Pass(j,k) iff (k²-2)d <= k³.
    All k>=2 pass iff d<=3.

Indeed k=3 detects d>=4, while k=2 first rejects d>=5; for all k>=2, k³>=3(k²-2). The **exact smallest rejecting amplitude** is 1600*2^L. At L=0 the given 2000=80*25 produces d=5, while 1600=80*20 gives d=4 and 400=80*5 is the excess. For any computable predicate P, setting A_j=2000 when P(j-1)=0 and A_j=0 otherwise proves SpecNonhalt iff all P(n)=1 by the existing native spec_nonhalt_iff. At L>=1 the fixed 2000 no longer rejects at all; use 2000*2^L to maintain the calibration. This is an exact arithmetic universality mechanism with a 20% downward robustness margin, not an analytic calibration to actual URH or Collatz. Perturbing the false amplitude by a relative Cassidy epsilon (<.0031) preserves rejection, although the first failing k can shift from 2 to 3. The stage 2^(j-1)(2k-3) retains the row label in its 2-adic valuation; early rejection does not imply solving the encoded target.

## 3. Density-one target, not just a lower bound

The pinned [deterministic pairing note](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/Prime-transfer-pairing.md) under AX1/AX2 gives central disagreement limit D0=(1-b²)/2. A finite computable sufficient predicate can be defined using any computable growth schedule m(j)->infinity: compute the finite paired central-deadline indicator on the prescribed dyadic sample (ordinary central deadline computed by integer powers), and require D0_m(j)>=(1-eta^(2j))/2 with rational eta=31/10000. This is a Cassidy-scale guard without undecidable equality of transcendental comparisons. If every such row passes, the source's conditional limit implies b=0; the source's failure-gap theorem then implies Collatz. The two-valued provider above gives an exact nonhalting equivalent to ALL these finite sufficient tests, by setting its predicate P accordingly. But there is no proved schedule making the tests pass, and even if delta_1=1 we have no given computable convergence rate guaranteeing that chosen schedule. Therefore this is not an unconditional equivalence between Collatz termination and the two-valued nonhalting construction. The logical distinction is essential: finite bounded-clock calibration is computable, arbitrary eventual hitting is not supplied as a computable predicate by the receiver.

The next substantive target is a physical lower estimate on the central disagreement (or a vanishing upper estimate on prefix disjointness); simply shrinking the coefficient in a positive density floor cannot prove delta_1=1.

## Three archive lenses

- [Named injective reciprocal bank](https://github.com/eliottcassidy2000/math/commit/09d2be445bfc1f2c81574eb3410ceece8258e3d8): sum physical occupied pieces rather than charging the worst marginal repeatedly.
- [Marked quota](https://github.com/eliottcassidy2000/math/commit/15155e2ad1a04c7550c43b0c524cd58d4a841ff2): exact two-coordinate budget motivates counting the actual outer mass.
- [Cassidy 25th return](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-cassidy-constant.md): 80 and 2000 fix the integer amplitude relation, while epsilon prices a precision reserve; this does not identify angles with a Collatz map.

No change made to the external repository, no Lean kernel rerun, no unconditional density-one proof.
