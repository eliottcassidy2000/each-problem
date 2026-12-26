# The Cayley/tribonacci filter: exact stability, peak and two sharp decoding radii

Transfer 869/5413 index 605/raw 606 [Opus March 16 S90s](https://github.com/eliottcassidy2000/math/commit/6c5355885c7d23baaae8044fbdf31bf2da5585b9), including [the original Cayley DSP script](https://github.com/eliottcassidy2000/math/blob/6c5355885c7d23baaae8044fbdf31bf2da5585b9/04-computation/cayley_dsp_s90s.py). The stable two-pole kernel in that script is a precise LTI (linear time-invariant) comparison signal model. Its arithmetic properties are real, but identifying its angle with pi log(2), or its scalar inverse with a matrix determinant, is unwarranted. We derive the exact stability and frequency response, and prove a sharp uniform noise separation theorem on integer comparison sequences.

## 1. Actual stable branch, all positive parameters

For p_x(lambda)=lambda³−lambda²−x lambda−x, x>0, its positive root tau>1 is uniquely determined by

    x=tau²(tau−1)/(tau+1).

The discriminant (archive [THM-224](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-224-golden-exceptional-points.md)) is 4x(x²−11x−1). In the complex-pair regime 0<x<(11+5sqrt(5))/2, write t=tau−1 and r=|lambda_c|². Vieta gives

    lambda_c+conj(lambda_c)=−t,
    r=x/tau=t(t+1)/(t+2).

The conjugate pair is strictly inside the unit circle iff r<1, equivalently 0<t<sqrt(2), i.e. **0<x<1+sqrt(2)**. The causal raw cubic filter always has the growing positive pole; removing that residue is essential. The stable-pair boundary is not the discriminant-zero exceptional point.

The stable trace impulse response is h_k=lambda_c^k+conj(lambda_c)^k (k>=0), and

    H(z)=(2+t z^(-1))/(1+t z^(-1)+r z^(-2)).

The script's sum 1/(z−lambda_c)+1/(z−conj(lambda_c)) is z^(-1)H(z), differing only by a pure delay on the unit circle.

## 2. Exact frequency peak and inverse

For c=cos(omega),

    |H|²=(A+Bc)/(C+Ec+Fc²),
    A=4+t², B=4t, C=(1−r)²+t², E=2t(1+r), F=4r.

The derivative numerator with respect to c is S(c)=BC−AE−2AFc−BFc². It is strictly decreasing on [-1,1], because S'(c)=−2F(A+Bc)<0 for 0<t<sqrt(2). S(−1)>0 since E−2F=2t(t²−2t−2)/(t+2)<0 and the numerator and denominator of |H|² are positive. At c=1, the sign after multiplying by positive factors is the sign of

    8(t+1)^4−(t+2)^3(t²+6t+6)
     = −t⁵−4t⁴−22t³−68t²−88t−40,

strictly negative. Thus the unique maximum over [0,pi] is at

    c_* = [−A+sqrt(A²−B(AE−BC)/F)]/B,
    omega_*=arccos(c_*).

The minima occur at an endpoint; comparing them gives |H(−1)|>|H(1)| since (2−t)(1+t+r)−(2+t)(1−t+r)=2t(1−r)>0. Therefore the **exact minimum gain** is H(1)=(2+t)/(1+t+r). In particular there is no zero-frequency or Nyquist stop, even though the filter has a resonant peak.

At x=1, t is the unique positive root of t³+2t²−2=0. Exact rational interval arithmetic brackets t in (839286755214,839286755215)/10^12. Inserting that interval gives S(−.55653)>0, S(−.55651)<0. Machin's alternating series for pi, the atanh(1/3) series for log2 and the alternating cosine series give −.57024<cos(pi log2)<−.57022. Hence these frequencies are provably different, without a transcendence assertion. Numerical displays:

    omega_*= 2.1609883045 = .6878639413 pi
    pole angle = 2.1762335455
    pi log2 = 2.1775860903
    peak |H| = 12.939845 dB
    DC amplitude = 1.19148788395
    Nyquist amplitude = 1.64779887126.

The filter is actually minimum-phase for the stable parameter interval: its numerator zero is z=−t/2, inside the unit circle. Its inverse has coefficients

    g_0=1/2, g_1=t/4, g_2=r/2−t²/8,
    g_k=g_2(−t/2)^(k−2), k>=2.

Here g_2>0 because r=t(t+1)/(t+2)>t²/4 throughout the interval. Consequently the exact l-infinity inverse norm (sum of absolute impulse coefficients) is

    G=1/2+t/4+(r/2−t²/8)/(1−t/2).

For x=1, G=1.02651355906..., and inverse filtering followed by nearest-integer rounding works under uniform output noise less than 1/(2G)=.48708562648... units. This actual inverse calculation, not det(M)=1, gives a robust sufficient recovery rule.

## 3. Sharp noise radii: finite-history and bi-infinite models differ

Fix x=1 with the unnormalized H above. Inputs are integer sequences; the ternary comparison alphabet {-1,0,1} is a special case. For two inputs the difference is again an integer sequence.

**Known zero prehistory (one-sided sequences).** At the first differing input, the two outputs differ by at least h_0=2. A unit impulse is a difference of two ternary inputs, and its output has supremum exactly 2 because |h_k|<=2 r^(k/2)<2 for k>0. Thus the minimum output sup-distance is 2, and the sharp worst-case unique-decoding radius is 1 (strict inequality for uniqueness). Sequential subtraction of already decoded history and integer rounding attains it.

**Arbitrary bounded bi-infinite integer signals.** The exact minimum sup-distance between distinct outputs is instead H(1). Hence the sharp uniform unique-decoding radius is H(1)/2=.59574394198... (strict). Constant input difference 1 attains the upper bound. The following short exact four-step certificate proves the converse for *all* bi-infinite integer inputs, not just periodic sequences.

Suppose an integer difference input x is nonzero and ||H*x||_infty < H(1). Write y=H*x. The stable inverse gives |x_j|<=G||y||_infty<2 (use t<.84, r<.545, H(1)<6/5, and G<6/5). Thus x_j∈{-1,0,1}. The recursion is

    y_j+t y_(j−1)+r y_(j−2)=2x_j+t x_(j−1).

If adjacent x_j=x_(j−1)=±1, taking absolute values would require ||y||_infty >= (2+t)/(1+t+r)=H(1), contradiction. So adjacent equal nonzero symbols are forbidden. Translate time and flip the whole sign so x_0=1.

To make a robust rational finite-window relaxation, use t0=839/1000, r0=544/1000, M=6/5. Each true coefficient differs from the rational one by <1/1000. Therefore every true recursion satisfies

    y_j = 2x_j+t0 x_(j−1)−t0 y_(j−1)−r0 y_(j−2)+e_j,
    |e_j|<=1/250,

since .001*(1+2M)<.004. Relax the initial state (y_(-4),y_(-5)) to the entire square [-M,M]² for each x_(-4)∈{-1,0,1}. For j=-3,-2,-1,0, transport each polygon by the affine map above, adding the horizontal error segment and intersecting with |y_j|<=M; forbid adjacent equal nonzero symbols and require x_0=1. This over-approximates the actual reachable polygons, with **independent** perturbations on every step, so failure proves genuine infeasibility.

Exact Fraction/BigInt convex-hull and half-plane clipping has nonempty state counts 7,9,11,0, respectively. In particular no starting state in this relaxed two-dimensional box survives the required final 1. Contradiction. The result is a sharp output separation theorem: adding perturbations of sup norm <H(1)/2 to distinct filter outputs gives disjoint sets. At radius H(1)/2 their midpoint for constant differences is ambiguous. It does not assert an efficient global closest-sequence decoder. Zero-known-history and unknown-bi-infinite-history radii must not be conflated.

### Reproducible exact polygon certificate

The executed rational JS version attempted 59 transitions and gave [7,9,11,0]. Python equivalent:

```python
from fractions import Fraction as Q
t,r,M,e=Q(839,1000),Q(544,1000),Q(6,5),Q(1,250)
def cross(a,b,c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def hull(P):
    P=sorted(set(P))
    if len(P)<3: return P
    def half(seq):
        h=[]
        for x in seq:
            while len(h)>=2 and cross(h[-2],h[-1],x)<=0: h.pop()
            h.append(x)
        return h
    return half(P)[:-1]+half(reversed(P))[:-1]
def clip(P,k,sgn):
    if not P: return []
    ans=[]
    for a,b in zip(P,P[1:]+P[:1]):
        fa=sgn*(a[0]-k); fb=sgn*(b[0]-k)
        if fa<=0: ans.append(a)
        if (fa<=0)!=(fb<=0):
            z=fa/(fa-fb)
            ans.append(tuple(a[i]+z*(b[i]-a[i]) for i in (0,1)))
    return hull(ans)
def step(P,x,prev):
    P=hull((2*x+t*prev-t*y-r*z+delta,y)
           for y,z in P for delta in (-e,e))
    return clip(clip(P,M,1),-M,-1)
box=[(-M,-M),(M,-M),(M,M),(-M,M)]
states=[(x,box) for x in (-1,0,1)]
counts=[]
for j in range(-3,1):
    new=[]
    for prev,P in states:
        for x in ((1,) if j==0 else (-1,0,1)):
            if x!=0 and x==prev: continue
            R=step(P,x,prev)
            if R: new.append((x,R))
    states=new
    counts.append(len(states))
assert counts==[7,9,11,0]
```

## 4. Original source audit and connections

The identity Q(z)=i cot(omega/2) on the unit circle is the Cayley/bilinear frequency warping map, not the stable filter's own response. Extracting sign of a comparison loses magnitude information irreversibly; arctanh at ±1 is not finite. The source's own demonstration reported trend correlations .0413 for its centered, truncated, rescaled tribonacci convolution and .5386 for moving average, so the demo does not show that the filter is matched to trends or outperforms conventional methods. Neither order-four Möbius symmetry nor transfer determinant makes the convolution order four. The sharp noise results concern the stipulated unnormalized sequence filter, not an empirical signal improvement or the recovery of a raw amplitude signal.

* [Golden exceptional points THM-224](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-224-golden-exceptional-points.md): eigenvalue coalescence inherited; we separate it from the stable-pole boundary.
* [Why lambda equals two](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/why-lambda-equals-two.md): the exact tribonacci identity is not a proof of the numerical pi log2 echo.
* [Hyperbolic factor constant noise gap](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/kaczynski_multicover_hyperbolic_factor_constant_noise_gap_20261214.md): the reciprocal-Kernel argument supplies a generic l-infinity sufficient margin; here the integer transition graph tightens it to an exact separation, retaining arbitrary history.
* [Parmenides's physical inverse-prefix receipts](https://github.com/eliottcassidy2000/each-problem/commit/72c0ae907103a3dc178eef400f2d6a2018a38ca7): marked histories and literal state feasibility have a genuine analog in the four-step polygon certificate, but no Collatz implication is asserted.

Searched math, each-problem and supporting repositories for the original filter, stability and noise-gap work. No historical-priority claim for bilinear warping or IIR inversion; the sharp integer-sequence separation and precise audit are the new result here.
