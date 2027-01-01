# Signed Riesz amplitudes: the archived 1.0096 stall is a local optimization failure

Actual source [mac-mini June 15 S5, THM-518, HYP-2547 and MISTAKE-074](https://github.com/eliottcassidy2000/math/commit/481a1eb574c631a1909def10a2aae6cf422fcb8c) reports that coordinate amplitude optimization stalls at ratio 1.0096≥1 and calls the Riesz route wrong for AP extremizer cores. That particular optimization obstruction is false. Here are explicit positive signed Riesz products on all three named examples, certified in exact rational intervals with no grid or sinc truncation.

Let V={v_1,...,v_r}, M(t)=Σ_v 1_(||vt||≤1/14), and R_a(t)=∏_j(1+a_j cos(2πv_jt)), a_j∈[-1,1]. No dissociation of V is assumed; normalize by its actual positive integral.

## Corner theorem

The numerator N(a)=∫MR_a and denominator D(a)=∫R_a are separately affine in every coordinate. D(a)>0 everywhere because the factors are nonnegative and vanish at only finitely many points. Thus the ratio N/D is separately fractional-linear with positive denominator. Fix every coordinate except one: a monotone (or constant) fractional-linear function attains its minimum at one endpoint. Applying this successively to any minimizer proves the global minimum is attained at a corner a_j=±1. Equivalently the sign condition ∫(M−1)R_a<0 is a multi-affine inequality, and the value at any interior point is a convex combination of corner values. This is a finite complete decision procedure for the specified amplitude box and frequencies, not for arbitrary phase shifts.

## Exact certificates

In each row use a_v=-1 on the listed set, and +1 on every other speed. There are 8192 corners per board.

| omitted j and outsider v | negative amplitudes | number of corners certifying ratio <1 | exhibited ratio, enclosed |
|---|---|---:|---|
| j=6, v=56 | 2,3,8,9,56 | 51 | (0.8576416234,0.8576416236) |
| j=6, v=98 | 2,3,4,7,8,9,10,11,98 | 40 | (0.9340157037,0.9340157039) |
| j=12, v=84 | 1,4,6,10,11,13 | 32 | (0.9044622370,0.9044622373) |

The other 8141,8152,8160 corners respectively have ratio strictly greater than one; none is undecided. In the exhibited rows 2^13 ∫R is respectively 16216,11456,7160. The displayed certificates were independently verified by literal Laurent-polynomial multiplication of 2+a_v(z^v+z^(-v)) and direct rational interval evaluation. Negative ∫(M−1)R implies positive strict-safe measure.

## Finite integral, no tail ambiguity

For h≠0, the Fourier coefficient of M is Σ_(v|h) sin(π h/(7v))/(π h/v); at zero it is r/7. Every R_a is a polynomial of Fourier degree ≤Σ_v v. Thus there is NO infinite tail in this pairing: include every nonzero coefficient, i.e. |k|≤floor(Σv/v) in the v-th sinc sum. The archived cutoff K=14 need not include them; a direct finite grid is also not an exact continuum integral in general. The exact coefficient method avoids both mistakes.

For rational amplitudes, coefficients are rational and the finite numerator is a rational multiple of 1/π times an algebraic linear combination of sin(π/7), sin(2π/7), sin(3π/7), plus its constant term. For r≠7 equality of the ratio with 1 is impossible by transcendence of π (D>0). The present certificates use only elementary rational enclosures, without needing an effective transcendence bound.

## Reproducible exhaustive interval transform

Write Q=10^12. The following bounds have numerator denominators Q:
  π in (3141592653589,3141592653591)/Q,
  sin(π/7) in (433883739117,433883739119)/Q,
  sin(2π/7) in (781831482467,781831482470)/Q,
  sin(3π/7) in (974927912181,974927912183)/Q.
I checked the π brackets by the Machin identity and alternating arctangent sums ending at indices 19/20, then the sine brackets using monotonicity on [0,π/2] and alternating Taylor sums ending at indices 7/8, all literal rational comparisons.

The signed-product subset coefficient is transformed by Walsh-Hadamard butterfly. Integer bounds below use the scale 2^r Q. Every multiplication by the positive signed-word count is outward-rounded already at the Fourier coefficient level. Interval differences use lower−upper and upper−lower.

```python
Q=10**12
PI=(3141592653589,3141592653591)
SN=[(0,0),(433883739117,433883739119),
    (781831482467,781831482470),(974927912181,974927912183)]
def ceildiv(a,b): return -((-a)//b)
def coeff(V,h):
    if h==0:
        return ((len(V)-7)*Q//7,ceildiv((len(V)-7)*Q,7))
    L=H=0
    for v in V:
        if h%v: continue
        k=h//v; z=k%14; sign=1
        if z>=7: z-=7; sign=-1
        z=min(z,7-z)
        s,t=SN[z]
        a=s*Q//(PI[1]*k); b=ceildiv(t*Q,PI[0]*k)
        if sign<0: a,b=-b,-a
        L+=a; H+=b
    return L,H

def corners(V):
    n=len(V); B=1<<n; W=sum(V)
    F=[coeff(V,h) for h in range(W+1)]
    lo=[0]*B; hi=[0]*B; den=[0]*B
    def visit(i,mask,pop,P):
        if i==n:
            scale=1<<(n-pop)
            den[mask]=P.get(0,0)*scale
            lo[mask]=scale*sum(c*F[abs(h)][0] for h,c in P.items())
            hi[mask]=scale*sum(c*F[abs(h)][1] for h,c in P.items())
            return
        visit(i+1,mask,pop,P)
        R={}; v=V[i]
        for h,c in P.items():
            for j in (h-v,h+v): R[j]=R.get(j,0)+c
        visit(i+1,mask|(1<<i),pop+1,R)
    visit(0,0,0,{0:1})
    s=1
    while s<B:
        for j in range(0,B,2*s):
            for k in range(j,j+s):
                t=k+s
                L,H,l,h=lo[k],hi[k],lo[t],hi[t]
                lo[k],hi[k],lo[t],hi[t]=L+l,H+h,L-h,H-l
                a,b=den[k],den[t]
                den[k],den[t]=a+b,a-b
        s*=2
    assert all(d>0 for d in den)
    return lo,hi,den
for j,v in [(6,56),(6,98),(12,84)]:
    V=[x for x in range(1,14) if x!=j]+[v]
    L,H,D=corners(V)
    print(sum(h<0 for h in H),sum(l>0 for l in L),
          sum(l<=0<=h for l,h in zip(L,H)))
```

The exact interval transform was evaluated on all 24,576 corners in a separate BigInt implementation. The corner masks with the lowest observed ratio (little-endian negative-amplitude bits) are 4294,5102,3625. Their interval endpoints above are safely rounded outward, not a claim of unique minimization.

These three certificates complete the named examples in the archive's own amplitude method, including the true all-height single-drop minimizer 98 established in [the density proof](https://github.com/eliottcassidy2000/each-problem/commit/08eb96e71a17b0e1e1282405ffd65ba356d61eb6). The complementary [finite-band fast outsider result](https://github.com/eliottcassidy2000/each-problem/commit/c91f748e982868a66561d3c02e092c5594843413) gives a different constructive certificate for all sufficiently high outsiders. Neither establishes that every primitive 13-runner multiple-of-14 configuration admits these fixed-frequency signed amplitudes, nor resolves unrestricted LRC14.
