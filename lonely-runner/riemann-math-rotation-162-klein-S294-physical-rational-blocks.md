# Pass 162 — S294: physical block replacement of the local pair, no Fourier truncation

Source [Klein S294](https://github.com/eliottcassidy2000/math/commit/3cac2e27d8546e3addabc0e8f34caf834cf30562), localized overlap. Keep p=1/7, r=1/14, I=[0,r], B={||x||<r}. Let J(a,b)=14|B_a intersect B_b intersect I|. The previously published [effective affine fence](https://github.com/eliottcassidy2000/each-problem/commit/9a4abcc736ff0822098c4b9583da00fa59236af4) has a Fourier cutoff O(η^-2 log³(1/η)). We remove the logarithms with a direct physical block argument.

**Source correction.** The microscopic overlap between bad teeth centered at j/a,k/b, before clipping, is

    (1/(ab)) max(0,min(2r min(a,b),r(a+b)−|jb−ka|)).

The cap 2r min(a,b) is necessary when the narrower tooth is contained in the wider (e.g. both centered at zero, a=2,b=5). The source's uncapped triangular formula then overcounts. For the window, clip both endpoints to I, not merely select whole contained intersections. The actual teeth are disjoint within each family, so a two-pointer exact merge remains valid.

## Physical rational-block lemma

Orient a=max(a,b), b=min(a,b). Fix integer Q>=3. By the pigeonhole proof of Dirichlet approximation choose reduced u/v with 0<=u<=v<=Q, |v b/a−u|<=1/Q. Set w=vb−ua. For u>0 define L(u,v,w) by sampling t uniformly in I, then (x,y) uniformly on the torus fiber v y−u x=w t, and reading both bad indicators. Then

    |J(a,b)−L(u,v,w)| <= 8|w|/a + 14v/a <= 8/Q+14Q/a.

Partition I into full blocks of width v/a and one remainder. On a block t_j=jv/a, write t=(jv+h+x)/a with h=0,…,v−1, x∈[0,1). The physical x phase is exact and y phase equals u(h+x)/v+(w/v)t modulo 1. Freeze the last term at t_j. The frozen y is uniform under uniform (h,x), as h+x covers [0,v) and its affine image covers u full turns. Conditional on x this is the uniform v-root fiber because gcd(u,v)=1. The actual y differs by at most |w|/a. Hence the two joint indicators can differ only when the frozen y falls within |w|/a of one of two boundaries, a set of mass at most 4|w|/a. The continuous fiber-average at t in the same block differs from the frozen fiber-average by at most the same quantity (couple the same h,x). Summing full blocks gives 8|w|/a; the normalized remainder contributes at most 14v/a. This is an error on the actual window, not on independent whole-circle Fourier marginals.

If u=0 use the independent proxy L=p². Here b/a<=1/Q. The slow bad set inside I has at most b/14+2 component intervals. In each, the fast bad measure differs from p times interval length by at most 1/a by completing periods. The slow bad fraction in I differs from p by at most 14/b. Thus

    |J(a,b)−p²|<=b/a+28/a+14/b<=1/Q+42/min(a,b).

For Q>=3 the common bound for either case is 8/Q+14Q/min(a,b).

## Exact proxy and improved cutoff

No trigonometric series is necessary to evaluate L. For u,v>0 let s=w t mod1. The bad density conditional on the fiber is the periodization of the clipped trapezoid

    F(s)=Σ_{k in Z} max(0,min(min(u,v)/7,(u+v)/14−|s+k|))/(uv).

This follows by pushing the restricted product Lebesgue measure under v y−u x (uniform Haar pushforward). Only finitely many translates occur on a period. At w=0 take F(0); otherwise integrate F over [0,|w|/14] and divide by its length. It is even, mean p²; all breakpoints rational. Thus an exact rational proxy is available even in close-ratio clusters.

For twelve increasing speeds C select 1st,4th,8th,12th. If all six proxies exceeded 1/28, the [four-observer affine ledger](https://github.com/eliottcassidy2000/each-problem/commit/9b195b22d3018902b6df378bdb86d9c2a0bf1f62) forces primitive slopes {1,3/2,2,3}, intercept magnitude <=13, slope-one gap <=3, and intercept magnitude <=4 for slopes 3 and 3/2. Indeed any M>=4 has root occupancy <=p ceil(M/7)/M<=1/28, and the even periodic trapezoid mass p²/2 per half period supplies the intercept limits. At min C>=352 the literal rational slope labels multiply exactly by the elimination bound of pass 161 (integer coefficient times first speed has magnitude <=3·9·13=351). The first gap must be three because three adjacent slopes >=3/2 cannot multiply to <=3. Both later speeds must have slope 2 to the first (a slope 3 or 3/2 gives two intercepts differing by 9); their mutual slope one contradicts gap >=4. Thus at least one proxy <=1/28.

Each normalized single bad fraction differs from p by <=14/min C. Consequently, with H=min C>=352,

    14|G(C) intersect I| <= 3/4 + 8/Q + (14Q+28)/H.

Given 0<η<=1 choose Q=ceil(16/η), H>=max(352,ceil(2(14Q+28)/η)). Then the right side is <=3/4+η, and |G(C)|>3/28+η/7 ensures positive strict lonely measure after adjoining runner 1. At η=.01 the sufficient H drops from 64,258,572,289 to **4,485,600** (Q=1600), over 14,000-fold; rate O(η^-2). This is a lower cutoff for this certificate, not claimed optimal or a proof of unrestricted LRC.

## Exact replay

1500 seeded pairs (fast speed 100–9000), including close ratios, half ratios, and slow-small extremes; Q in {8,16,32,64}. Compute the true window by merging exact integer-scaled tooth endpoints; compute L by integrating the trapezoid piecewise on rational breakpoints. All exact error bounds held, including 330 zero-numerator approximants. Maximum ratio observed |J−L|/E=417577/14676186≈0.028453, E the individual estimate above. That is evidence of slack, not a universal sharper constant. Reproducible proxy and approximation:
```python
from fractions import Fraction as F
from math import gcd
def approx(a,b,Q):
    for v in range(1,Q+1):
        u=(2*v*b+a)//(2*a)
        if abs(v*b-u*a)*Q<=a:
            g=gcd(u,v);return u//g,v//g
    raise AssertionError('Dirichlet')
def proxy(u,v,w):
    if not u:return F(1,49)
    r=F(u+v,14);l=F(abs(u-v),14)
    def tent(x):return max(F(0),min(F(min(u,v),7),r-abs(x)))/(u*v)
    def f(x):return sum(tent(x+k) for k in range(-int(r)-2,int(r)+3))
    T=F(abs(w),14)
    if not w:return f(0)
    n=T.numerator//T.denominator;t=T-n
    pts={F(0),t}
    for k in range(-int(r)-2,int(r)+3):
        for z in [-r,-l,l,r]:
            z=z+k
            if 0<z<t:pts.add(z)
    pts=sorted(pts)
    return (F(n,49)+sum((y-x)*(f(x)+f(y))/2 for x,y in zip(pts,pts[1:])))/T
```

Roots: [Half-harmonic barcode / joint placement](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/half-harmonic-barcode-joint-placement-backward-chain-euclid.md) distinguishes literal overlap from sums of incompatible interval minima, motivating tooth containment. [14 as icosahedral cyclic faces and a Hofstadter affine step](https://github.com/eliottcassidy2000/numerology/blob/main/14/icosahedral-cyclic-faces-and-hofstadter-affine-step.md) separates finite orientation count from eventual affine obstruction; here the integer intercept determines a distinct physical threshold, not an implication between those occurrences. [Farey phase to lattice translation](https://github.com/eliottcassidy2000/translations/blob/main/euclid-farey-phase-to-lattice-translation.md) keeps named determinant coordinates rather than measuring the slope alone. Euclid's [consecutive-block two-scale law](https://github.com/eliottcassidy2000/each-problem/commit/4d1cbf2f9e6e1c0d4903fff89d0bb11bfa0908e0) freezes the slowly moving offset in each one-period block; the present proof uses v-period blocks and exact v-root fibers to extend that move to arbitrary pairs, retaining the intercept. Can a simultaneous rational approximation for a triple of physical phases exploit the common block instead of taking the best pair? Open.
