# Transfer 346 — exact balanced-core quadratic energy and periodic endpoint count

Source [death-star S18](https://github.com/eliottcassidy2000/math/commit/d9d35d0b73ce51afb5f9a70daa1778a25661b5a3), [HYP-7017](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/hypotheses/HYP-7017-coded-rotation-character-reduction-hyp6994.md). S18 correctly refuted far-bank uniformity, but proposed balanced [0,c..c+5] flatness from partial scans. The subsequent [THM-889](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/01-canon/theorems/THM-889-compact-core-resonant-mode-law.md) already identifies the coherent balanced counter-regime numerically and explicitly does not claim a proof of the asymptotic law. Here we give a literal two-scale projection **with an exact quadratic coefficient, even on coprime frames** and an O(1) remainder. This is a scoped coherent-family theorem, not a claim that the general off-resonance program fails.

## 1. Pushforward identity (normalization fixed)

Write e(x)=exp(2 pi i x). Let R_s(c) be the half-open section carrier on the circle from E={0,c,c+1,...,c+5}, for integer c>=1, with exactly six occupied section labels and missing s (1<=s<=6). Its endpoint measure has signed coefficients +1 at entries, -1 at exits. Let S_s(k)=sum eps e(k x) and M_s(c) be the number of genuine endpoints. In this note define Q_s(w)=sum_{ell>=1}|S_s(ell w)|²/ell², i.e. the **positive-mode** convention. An all-nonzero-mode version is twice this.

For every integer w>0 push forward the carrier indicator along t=w x mod 1. Its density is

    g_w(t)=(1/w) sum_{j=0}^{w-1} 1_R((t+j)/w).

The Fourier coefficient at ell of g_w is exactly the coefficient at ell w of the original indicator. Integration by parts gives S_s(k)=-2 pi i k times that coefficient (with positive exponential convention). Parseval, splitting +/- modes, yields the exact identity

    Q_s(w) = 2 pi² w² Var(g_w).

This identity also agrees with the exact Bernoulli endpoint form Q_s(w)/pi²=-sum eps_i eps_j {w(x_i-x_j)}(1-{w(x_i-x_j)}) in this convention. No unit restriction is needed for the pushforward.

## 2. A coherent frame at w=c+6

Introduce x,y mod 1 and f_s(x,y) defined by the anchor 0 and the six phases y+i x for i=0,...,5, with the same seven-section test. The actual carrier is f_s(x,cx). Take w=c+6. On the fiber w x=t mod 1, y=cx=t-6x mod 1, so the six phases are t-jx, j=1,...,6. Define the exact torus slice

    g_s(t)=integral_0^1 f_s(x,t-6x) dx.

Now g_w is simply the w-point equally spaced sample of this same x-slice with shift t/w. There are at most 7*(1+2+...+6)=147 wall points in x, so each slice is a union of at most 148 intervals and the quadrature error is at most 148/w, uniformly up to measure-zero boundary conventions. Consequently Q_s(c+6)/(c+6)² tends to 2 pi² Var(g_s).

There is a sharper rate. The t-circle is cut at

    E = union_{1<=d<=5} {j/(7d): 0<=j<=7d}.

Indeed the x walls are x=(t-k/7)/j for j=1..6, plus 0 and 1; different wall slopes cross only at the indicated rational t or outside the square. On each of the 70 t-chambers the ordered wall labels are fixed, so the slice is a union of intervals with affine endpoints l(t),r(t) of slopes 0 or 1/j and its integral g_s is affine. Ignoring an a.e. finite grid of equalities, the count discrepancy on one interval is

    w^-1 [ {w l(t)-t} - {w r(t)-t} ].

The two fractional parts may be centered by subtracting 1/2. Their arguments have slopes -1 on the fixed boundaries 0,1, and w/j-1 on moving boundaries. For a fixed boundary 0 or 1 the fractional part is the SAME {−t}; these terms require care. For the present slice they cancel: at x=0 and x=1 the six phases all coincide, so f_s is zero there for every t away from the finitely many section thresholds, hence neither fixed boundary bounds an occupied interval on an open chamber. All actual occupied ends are moving walls. Thus for w>12 all slopes have magnitude at least w/12. A centered sawtooth has a bounded periodic primitive; integration against 1 or the affine g_s on a fixed chamber is O(1/w) by integration by parts. Summing the finite intervals and multiplying the outer w^-1 shows integral(g_w-g_s)=O(w^-2), integral(g_s(g_w-g_s))=O(w^-2). The uniform O(1/w) quadrature error also gives integral(g_w-g_s)^2=O(w^-2). Subtract squares of means to obtain

    Var(g_w)=Var(g_s)+O(w^-2)
    Q_s(c+6)=2 pi² (c+6)² V_s + O(1),  V_s=Var(g_s).

The same argument with any fixed Fourier test shows the corresponding fixed-coefficient quadrature error O(w^-2). In particular the leading coefficient and the linear correction in c are both pinned; an O(c) remainder is unnecessary. The proof uses literal marked walls before averaging.

## 3. Rational calculation on 70 chambers

For each open t-chamber take a rational midpoint. Sort all walls x=(t-k/7)/j there (including 0 and 1). Test the six sections plus the anchor at each inter-wall midpoint. Add the affine lengths of exactly the occupied cells into g_s(t)=A+B t. Integrate on [L,R] using endpoint values u,v: integral g=(R-L)(u+v)/2 and integral g²=(R-L)(u²+uv+v²)/3. This is an exact finite rational calculation, not a fit from large c. The replay below contains the loops and a second slice calculation of the common torus mean via y-boundaries.

 s | mean | V_s | endpoint slope m_s
---|---|---|---
1,6 | 1/21 | 46489/13891500 | 232/105
2,5 | 37/735 | 1104233/388962000 | 41/15
3,4 | 44/735 | 2540119/777924000 | 373/105

Thus for s=6, Q_s(c+6)= (46489/6945750) pi² (c+6)²+O(1). The coefficient is approximately 0.06605881856. There are infinitely many actual clean frames: choose c=210k-5 (k>=1), w=210k+1. Every common prime between w and one of c,...,c+5 divides some element of {1,...,6}; w is also prime to 7. Hence gcd(w,7 lcm(c,...,c+5))=1, and w=c+6 exceeds diam=c+5. This disproves any absolute Q_s=O(diam) in the entire balanced class, even restricted to clean w>=diam. It is a *coherent* adjunction, consistent with routing this species to structural sheet tiles. It does not disprove a theorem imposing explicit incoherence.

For reference the actual first Fourier mode also has a nonzero linear slope: the coefficient C_6=integral f_6(x,y)e(y+6x) dxdy has modulus about .02804. A rational cyclotomic certificate can be obtained by integrating each y-affine interval over the 70 x-chambers (the nonresonant slopes avoid zero denominators); reducing 60*(-4pi²)*C_6 as a polynomial in z=e(1/420) modulo Phi_420 has leading term -144 z^95. This is a named mode rather than a maximal-spectrum scan. The weighted Parseval proof of nonflatness above does not depend on this extra certificate.

## 4. Literal endpoint counts are quasi-linear

On each open x-chamber with the same cuts E, y-boundaries y=k/7-i x are sorted and their two adjacent section labels fix the jump indicator. The seam y=0 is included as the circular junction of first and last labels. A marked jumping wall of slope -i and intercept k/7 is hit by y=cx whenever (c+i)x=k/7 mod 1. More generally all seven grid teeth of this owner are being counted. On a fixed rational open x-interval [L,R] the number of hits of that tooth congruence is (c+i)(R-L)+O(1); increasing c by 420 changes it by exactly 420(R-L), since 420L and 420R are integers. At chamber boundaries there can be coincidences, but all one-sided section labels there depend only on c modulo 420; every velocity c+i is positive. Thus the boundary contributions are exactly periodic. All interior hits are distinct and each jump is counted with its actual mark. The exact relation is

    M_s(c+420)=M_s(c)+420 m_s,   m_s=integral N_s(x) dx,

where N_s(x) is the number of y-boundaries switching the s-indicator. The rational m_s values appear in the table. For s=6, M_s(c)=(232/105)c+bounded periodic correction. This is stronger than a growth fit. In particular max |S|²/M=Theta(c): Q<= (pi²/6) max |S|² and the positive quadratic coefficient and linear M yield a positive lower slope; |S|<=M gives the upper. We do not claim the maximizing mode or a least period 420.

## Cross-repo and archive questions

- [Translation-fan monodromy Smith cusp index](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/results/broad_geometry_reconstruction_20261019/geometry/monodromy_smith_cusp_index.md): a rational type does not determine marked integral index. Here the shear y=cx and projection t=y+6x are literal common charts, with 420 periodic correction. Can one retain the same exact wall index through other primitive shear directions?
- [Rule 90 two-source overlapping flip squares](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/rule90-two-source-overlap-tournament-flip-squares.md): an unmarked graph may see neither overlap nor XOR correctly. Here the torus slice preserves the actual signed overlap before taking a square. Can a two-frequency slice retain the missing pair covariance without adding all original endpoints?
- [Dyadic wedge second-highest Smith digit](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/results/hardy_dyadic_wedge_second_highest_two_primary_smith_digit_20261211.md): the top unit shell and next even shell have different mechanisms. Here the quadratic and linear terms come from the same projection while the residual O(1) is a different fine-wall register. Can that residual be resolved as a finite phase law modulo 420?

The [abstract-structures founding atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) T06 distinguishes precise spectral observations; the present variance identity is lossless for the weighted norm but not the entire endpoint tape. The [translations projective quadratic read](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md) similarly distinguishes the one recovered scalar from unrelated characters. [Numerology seven archive](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md) keeps the seven-section denominator distinct from the other 7 occurrences: here 420=7*lcm(1,2,3,4,5) is the actual wall modulus. The peer's [simultaneous two-deletion Farey glue](https://github.com/eliottcassidy2000/each-problem/commit/6178fe57188cde44e9eebd1d31589b5fd77a5f1c) keeps named rational contacts at crossings, as the exact endpoint correction must here; and the [three-row q=3 tent](https://github.com/eliottcassidy2000/each-problem/commit/7b6dc2b511da02fe5f12269fd2000f940b614c3a) is a second example of averaging a literal joint polygon rather than multiplying marginal masses.

## Replay

Two exact rational torus sweeps over 70 chambers, direct physical endpoint scans, exact pushforward second moments at four clean frames, exact endpoint-vs-pushed moment normalization at c=205, and 2,520 physical count-period panels (all c=1..420 and six s). Numerical mode values are diagnostics; the rational coefficient and theorem do not depend on floating-point scans. Python standard library.

```python
from fractions import Fraction as F
from math import gcd,lcm,pi
from collections import defaultdict
import cmath

def label(xs):
    occ={0}|{int(7*(x%1)) for x in xs}
    return next(iter(set(range(7))-occ)) if len(occ)==6 else 0

E=sorted({F(j,7*d) for d in range(1,6) for j in range(7*d+1)})
m=[F(0)]*7;cells=[];mu=[F(0)]*7
for L,R in zip(E,E[1:]):
    x=(L+R)/2
    lines={(F(0),0),(F(1),0)}
    for i in range(6):
        for k in range(7*(i+1)+1):
            h=F(k,7)
            if 0<h-i*x<1:lines.add((h,-i))
    lines=sorted(lines,key=lambda l:l[0]+l[1]*x)
    labs=[]
    for lo,hi in zip(lines,lines[1:]):
        y=(lo[0]+lo[1]*x+hi[0]+hi[1]*x)/2
        s=label([y+i*x for i in range(6)]);labs.append(s)
        if s:cells.append((L,R,lo,hi,s))
        mu[s]+=(R-L)*(hi[0]-lo[0]+(hi[1]-lo[1])*x)
    for s,t in zip(labs,labs[1:]+labs[:1]):
        if s!=t:
            if s:m[s]+=R-L
            if t:m[t]+=R-L
print('m= ',m[1:],'mu=',mu[1:])
G=[];M1=[F(0)]*7;M2=[F(0)]*7
for L,R in zip(E,E[1:]):
    t=(L+R)/2
    lines={(F(0),F(0)),(F(1),F(0))}
    for j in range(1,7):
        for k in range(-7*j,8):
            h=F(-k,7*j);s=F(1,j)
            if 0<h+s*t<1:lines.add((h,s))
    lines=sorted(lines,key=lambda l:l[0]+l[1]*t)
    aa=[F(0)]*7;bb=[F(0)]*7
    for lo,hi in zip(lines,lines[1:]):
        x=(lo[0]+lo[1]*t+hi[0]+hi[1]*t)/2
        s=label([t-j*x for j in range(1,7)])
        aa[s]+=hi[0]-lo[0];bb[s]+=hi[1]-lo[1]
    G.append((L,R,aa,bb))
    for s in range(1,7):
        u=aa[s]+bb[s]*L;v=aa[s]+bb[s]*R
        M1[s]+=(R-L)*(u+v)/2
        M2[s]+=(R-L)*(u*u+u*v+v*v)/3
assert M1[1:]==mu[1:]
print('var=',[M2[s]-M1[s]**2 for s in range(1,7)])
print('Q/c² coefficients numeric=',[float(M2[s]-M1[s]**2)*2*pi*pi for s in range(1,7)])
print('s6 g sample 0,1/7:',G[0][2][6],[(aa[6]+bb[6]*F(1,7)) for L,R,aa,bb in G if L==F(1,7)])
# direct physical check: intervals and M, S(w)/c, Q/c^2 via falling mod sums limited ell
def actual(c,s):
    D=7*lcm(*range(c,c+6))
    E=sorted({j*(D//(7*v)) for v in range(c,c+6) for j in range(7*v)}|{D})
    out=[]
    prev=False
    for l,r in zip(E,E[1:]):
        x=F(l+r,2*D)
        cur=label([v*x for v in range(c,c+6)])==s
        if cur!=prev:out.append((l,1 if cur else -1));prev=cur
    if prev:out.append((D,-1))
    # 0 near is never good here so no duplicate seam
    return D,out
for c in [30,100,205,415,1045,2095]:
    D,J=actual(c,6)
    delta=c+6
    a=sum(sg*cmath.exp(2j*pi*((delta*k)%D)/D) for k,sg in J)
    print('physical',c,'M',len(J),'M/c',len(J)/c,'S/c',abs(a)/c,'unit',gcd(delta,D)==1)
def pushvar(D,J,w):
    E=defaultdict(int);E[0]=0;E[D]=0
    C=0
    for (a,s),(b,t) in zip(J[::2],J[1::2]):
        assert (s,t)==(1,-1)
        l=w*a;r=w*b
        c,rem=divmod(r-l,D);C+=c
        x=l%D;y=x+rem
        if y<=D:
            E[x]+=1;E[y]-=1
        else:
            E[x]+=1;E[D]-=1;E[0]+=1;E[y-D]-=1
    A=B=0;last=0
    for x in sorted(E):
        A+=C*(x-last);B+=C*C*(x-last);C+=E[x];last=x
    return F(B,D*w*w)-F(A,D*w)**2
for c in [205,415,1045,2095]:
    D,J=actual(c,6);w=c+6
    V=pushvar(D,J,w)
    print('Q normalized / (2*pi²)',c,float(V*F(w*w,c*c)), 'target',float(M2[6]-M1[6]**2))
    # rigorous quadrature check on variance; |g_c-g|<=148/w
    assert abs(V-(M2[6]-M1[6]**2))<=F(4*148,w)
    if c==205:
        z=sum(s*t*((w*(a-b))%D)*(D-(w*(a-b))%D) for a,s in J for b,t in J)
        assert F(-z,D*D)==2*w*w*V
def counts(c):
    D=7*lcm(*range(c,c+6));events=defaultdict(list)
    for i,v in enumerate(range(c,c+6)):
        step=D//(7*v)
        for j in range(1,7*v):events[j*step].append(i)
    ls=[0]*6;last=0;M=[0]*7
    for k,idx in sorted(events.items()):
        for i in idx:ls[i]=(ls[i]+1)%7
        occ={0}|set(ls)
        s=next(iter(set(range(7))-occ)) if len(occ)==6 else 0
        if s!=last:
            if s:M[s]+=1
            if last:M[last]+=1
        last=s
    assert last==0
    return M
for c in range(1,421):
    A=counts(c);B=counts(c+420)
    assert all(B[s]-A[s]==420*m[s] for s in range(1,7)),(c,A,B)
print('2520 physical count-period panels')

```
