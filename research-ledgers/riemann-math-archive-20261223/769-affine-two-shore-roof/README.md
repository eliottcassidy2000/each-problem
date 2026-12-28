# Transfer 769 — the affine two-shore roof and the actual torus boundary

Source [opus S410, HYP-8020](https://github.com/eliottcassidy2000/math/commit/99c1728e9ef5f99c6077a1411cb61bc9ec1ab307) introduces a rung-theory vocabulary and tests the alternating affine lift V_L with 12 speeds at L=30,60,120,240. We prove its observed Möbius formula, give a whole new high-clearance chart for arbitrary shore lengths and steps (equal lengths), and clarify why the true limit of an arbitrary affine lift is a two-dimensional torus rather than just a coarse coefficient set.

## 1. The two-shore theorem

For positive integers a,d,s with s>=1 consider

    V={a+dj : 0<=j<=s} union {2a+dj : 0<=j<=s}.

Let g=gcd(a,d), A=a/g, D=d/g, k=floor(D/3), R=D mod 3, Z=3A+sD. Then define

    T=(A+s k)/Z.

**Always M(V)>=T. If T>=1/4 then M(V)=T. Also M(V)=T for every D=1, without the high-clearance assumption.** For T>1/4 the maximizing phases are explicitly listed below. D=2,5 below threshold are not settled here, although all tested instances agree (they are the only reduced step moduli for which T<1/4 is possible once D=1 is removed).

Proof. Dilation does not change M, so work with reduced A,D and phase t in R/Z. Put x={At}, eta={Dt}, and h=s eta. At clearance lambda>1/4 all phases of both shores lie in [lambda,1-lambda], an interval shorter than 1/2. By reflecting t if necessary take eta in [0,1/2]. Every consecutive difference in each of the two displayed phase sequences must equal eta as a real difference, not eta-1 (the latter is too long). At eta=1/2 no consecutive pair can fit, since s>=1. Thus both sequences are ascending within the interval. Their starting points are x and {2x}. We obtain the following exact high-clearance chart:
- Lower branch x<1/2: lambda<=x, 2x+h<=1-lambda.
- Upper branch x>=1/2: (1+lambda)/2<=x, x+h<=1-lambda.

In the first branch the omitted constraints follow from these: x+h<=1-lambda because x>=0, and 2x>=lambda because x>=lambda. In the second branch x>=lambda and 2x-1+h<=x+h since x<=1, so the listed constraints suffice as well. In either case lambda<=1/3 just from the pair A,2A.

On every physical line-sheet write t=(j+eta)/D and D x = K+A eta for an integer K congruent to A j modulo D. The integer congruence is essential: one cannot optimize x,eta independently.

In the lower branch, D lambda-K<=A eta and s eta<=1-3lambda, whence

    Z lambda<=A+s K.

If K<=k, this gives lambda<=T. If K>=k+1, x>=K/D, so lambda<=1-2K/D<=k/D<T or <=T (including R=0). In the upper branch, D(1+lambda)/2-K<=A eta and 2s eta<=1-3lambda, whence

    Z lambda<=A+s(2K-D).

If K<=floor(2D/3) then 2K-D<=k (with strict inequality at the largest such K if R=1), giving the same roof. Otherwise lambda<=1-K/D<=k/D<=T. This proves that no clearance >max(T,1/4) exists.

The lower bound at every A,D,s is constructive. Set eta=R/Z and x=T. Choose j in [0,D) with Aj≡k mod D (unique because gcd(A,D)=1; for D=1 take j=0). Then t=(j+eta)/D gives precisely x,eta. The two progressions lie wholly in [T,1-T] since 2T+s eta=1-T, and the first point and last point bind. In particular when R=0 the whole phase increments are zero, and the roof is 1/3. Together with the upper bound this proves equality for T>=1/4.

If D=1 and T<1/4 then A<s and the two intervals of integers overlap into [A,B] with B=2A+s>=3A. At level lambda=A/(A+B), every reduced zero center p/q of Farey order B has an eligible speed w(q)=q ceil(A/q) if q<A, otherwise q. For adjacent centers with denominators r,u, their distance is 1/(ru); their bad intervals of radii lambda/w(r),lambda/w(u) touch or overlap if

    lambda*(u/ceil(A/r)+r/ceil(A/u))>=1,

where for denominators >=A the ceiling is 1. Since r+u>=B+1, both cannot be below A. If both >=A this follows from lambda(B+1)>=1. If r<A and u>=A, then u>=B+1-r and ceil(A/r)<=A, so u/ceil(A/r)+r >= (B+1-r)/A+r >= (A+B)/A. Therefore the closed bad intervals cover [0,1], proving the upper bound M<=lambda=T. This finishes D=1.

### Complete high maximizing phases

If T>1/4 all of the high-chart inequalities must be tight. For R=0 only eta=0 with x=1/3 or 2/3 works, giving the pair of reflected unit phases as above. For R=1 only the lower branch at K=k works. For R=2 both the lower branch K=k and upper branch K=2k+1 work. In the lower branch eta=R/Z; in the upper branch eta=1/Z, x=(1+T)/2, with j the unique solution Aj≡2k+1 mod D. Reflect all listed phases modulo 1. Finally for the unnormalized speeds take all g inverse images (t+i)/g, 0<=i<g. This gives the exact number and physical phases: 2g for R=0,1, 4g for R=2. Here no listed solutions can merge when T>1/4: the R=2 increments 2/Z and 1/Z are different, both strictly between 0 and 1/2, and reflect to increments >1/2. At T=1/4 a separate antipodal endpoint chart may be needed; the value is proved but this phase count is not asserted there.

### The archive alternating lift, no height cutoff in its high range

Take a=L+1,d=2,s=5. Then V is exactly the 12 marked speeds of S410, with D=1 for odd L and D=2 for even L. Both give

    M=(L+1)/(3L+13), for every integer L>=9,

because L+1>=10=2s. For L>9 all maximizing phases on the full circle are

    1/(3L+13), 1/2-1/(3L+13),
    1/2+1/(3L+13), 1-1/(3L+13).

The source's first scanned maximizer hid the other three. The formula also gives explicit first-order convergence: 1/3-M = 10/[3(3L+13)]. More generally for fixed d,s along a→infinity, 1/3-T=sR/[3(3A+sD)], so reducing gcd and retaining R really matters; if 3|D the value is already exactly 1/3. This is the arithmetic mechanism behind the apparent Möbius rung.

## 2. The actual boundary of arbitrary affine lifts

Let integer rows (b_i,k_i) be fixed and V_L={b_i+L k_i}; assume all speeds nonzero for large integer L, replace negative speeds by absolute values if needed. Define

    M2=max_{(t,z) in (R/Z)^2} min_i ||b_i t+k_i z||,
    B=max_i |b_i|.

Then for every positive L with the speeds nonzero,

    0 <= M2 - M(V_L) <= B/(2L).

The upper bound follows because the physical line t↦(t,Lt) lies inside the torus. For a maximizing parent phase (t0,z0), choose delta with |delta|<=1/(2L) and L(t0+delta)≡z0 mod1. The second coordinate is exact and the ith phase loses at most |b_i delta| by the 1-Lipschitz property of distance to the integers. Hence the claimed lower bound. The true boundary object is the image of the full two-dimensional phase torus (rank may collapse), not necessarily the one-dimensional coefficient vector k. At t=0 the parent includes the coarse k pattern, so M2>=M({k_i}) when all k_i nonzero.

**Counterexample to universal coarse degeneration.** V_L={L+1,2L+1} has parent M2=1/2 (take t=1/2,z=0), whereas M({1,2})=1/3. The limit is 1/2, not 1/3. For even L it is already attained exactly at t=1/2; for odd L it is not attained (the two speeds are relatively prime and of opposite parity). In contrast the archive two-shore family includes a speed and its double as actual rows, not only as coarse coefficients, forcing its parent M2<=1/3. Since t=0,z=1/3 gives equality for the coarse pattern, M2=1/3 there. That extra row relation is why its boundary interpretation works.

More generally there is a clean parent half-turn criterion: M2=1/2 iff every integral relation sum_i c_i(b_i,k_i)=0 has even sum_i c_i. Necessity follows by evaluating a common half-turn. Conversely the parity assignment defines a character from the row lattice to the circle, sending every row to 1/2; well-definedness is exactly the even-sum condition. A character on a subgroup of Z^2 extends to all of Z^2: in Smith coordinates the subgroup is generated by d_i e_i, and any prescribed value on d_i e_i has a d_i-th root in the circle. The extended character is represented by (t,z), hence the half-turn exists. For a computational test use a Z-basis of the actual row lattice and solve its binary linear system with right side all ones. Using the ambient lattice mod2 without checking saturation can lose this information.

This is an elementary quantitative boundary construction, compatible with but not a re-proof of the entire Giri–Kravitz accumulation theorem. It also makes the logical gap in "rung stack properness" explicit: a low-dimensional coarse coordinate can forget the other phase.

## 3. Audit of the other manifesto anchors

The source's statement that the maximum continued-fraction partial quotient drops monotonically is false even on its printed rational path: maxima for 3/14 and 23/107 are 4 and 7, an increase. The archived intermediate weighted scan is not a global maximizer proof in any case (weighted crossings can be irrational). Transfer 767 proves the endpoint Fibonacci law and the genuine half-weight separation, not monotone flattening. The ledger saturation observations remain scoped to the explicit ghost packing constraints, not a classification of all tight families.

## 4. Supporting archive and peer bridges

- [Abstract structures: repeated square cycles and Pythagorean parity lattice](https://github.com/eliottcassidy2000/abstract-structures/commit/fb231d7051b203a2c239a26d4f759201e8294ee6) keeps the primitive lattice and dilation separately. Here the Smith reduction of the affine rows is literal: saturated vs unsaturated parity determines whether the parent can reach a full half-turn.
- [Numerology: cubic Möbius seam and Pisot control](https://github.com/eliottcassidy2000/numerology/commit/4c68960eceae68def236e2a63a3d6e21f711554f) retains the named unit seam instead of matching an approximate ratio. The ratios here are exact two-leg crossings with a congruence on the sheet label, not a Pisot equivalence.
- [Translations: affine dual partitions for binary tournament seams](https://github.com/eliottcassidy2000/translations/commit/714be8301e7530e3bb80ab3db1b3beed060ae4e8) similarly retains physical lift coordinates before projecting; the parent character criterion distinguishes relations from their folded scalar sizes.
- The [Gauss reduced-denominator wall bank](https://github.com/eliottcassidy2000/each-problem/commit/4049f5d2069779addf148e9fa702b33cc1f16331) keeps marked unit numerators, analogous to Aj≡K mod D in the roof. The [peer's compulsory Fibonacci spine](https://github.com/eliottcassidy2000/math/commit/70dda5142c71f273265810df7d6b70cf23c6ed97) now goes beyond the prior logarithmic lower bound: a private irrational continued-fraction perturbation makes each one of the k+1 spine speeds individually indispensable. That is an exact marked necessity result for the previous weighted theorem, not proof of the present affine roof's low band.

The only unproved roof regimes are reduced D=2 or 5 with T<1/4. Small exact tests return the same value but do not prove it there. No unrestricted LRC or Markov-spectrum identification.

## Exact replay

1,430 exact reduced (A,D,s) values with A,D<=15,s<=10, including 1,275 complete high-clearance phase decks. 92 low samples with D=2 or 5 were consistent but are not promoted to a theorem. Eight source-sized affine lifts (including odd L controls) replay all four phases exactly. The epsilon test is exact: any maximum of a positive-speed lower envelope has denominator <=2 max V, hence a distinct rational value above T is separated by at least 1/(2 max V *den(T)). The smaller tested increment certifies exactness.
```python
from fractions import Fraction as F
from math import gcd,floor
from itertools import product
def intervals(V,a):
    I=[(F(0),F(1))]
    for v in sorted(set(V)):
        J=[]
        for l,r in I:
            for k in range(floor(v*l),floor(v*r)+1):
                L=max(l,(F(k)+a)/v);R=min(r,(F(k+1)-a)/v)
                if L<=R:J.append((L,R))
        I=J
    return sorted(set(I))
def roof(A,D,s):
    k=D//3;Z=3*A+s*D
    return F(A+s*k,Z)
def times(A,D,s):
    k=D//3;R=D%3;Z=3*A+s*D
    j=(pow(A,-1,D)*k)%D
    X=[(F(j)+F(R,Z))/D]
    if R==2:
        j2=(pow(A,-1,D)*(2*k+1))%D
        X.append((F(j2)+F(1,Z))/D)
    return sorted(set(x%1 for t in X for x in (t,1-t)))
checks=0;low=0;decks=0
for A,D,s in product(range(1,16),range(1,16),range(1,11)):
    if gcd(A,D)!=1:continue
    V=[A+D*j for j in range(s+1)]+[2*A+D*j for j in range(s+1)]
    T=roof(A,D,s)
    I=intervals(V,T)
    assert I,(A,D,s,T)
    # max has denominator <=2H. A distinct rational value above T differs by >=1/(2H*den(T)).
    eps=F(1,4*max(V)*T.denominator)
    assert not intervals(V,T+eps),(A,D,s,T)
    if T>F(1,4):
        assert I==[(x,x) for x in times(A,D,s)],(A,D,s,T,I,times(A,D,s))
        decks+=1
    if T<F(1,4) and D in (2,5):low+=1
    checks+=1
print('exact values',checks,'high decks',decks,'unproved low samples',low,flush=True)
# Source even-L, odd-L control with large labels and exact full phases.
for L in (30,31,60,61,120,121,240,241):
    a=L+1;d=2;s=5;g=gcd(a,d);A=a//g;D=d//g
    T=roof(A,D,s);W=sorted(set((x+j)/g for x in times(A,D,s) for j in range(g)))
    assert T==F(L+1,3*L+13)
    V=[a+d*j for j in range(s+1)]+[2*a+d*j for j in range(s+1)]
    assert intervals(V,T)==[(w,w) for w in W]
    print('L',L,T,W,flush=True)

```
