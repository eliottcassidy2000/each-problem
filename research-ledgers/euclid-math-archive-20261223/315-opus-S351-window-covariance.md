# Rotation 315 — exact common-window covariance and lcm cancellation

Source [Opus S351](https://github.com/eliottcassidy2000/math/commit/70892fdd879566a81f7bf89d52138a5c9be01335) proves the sharp single-comb upper bound on a half-cell-shifted unit window. Paper observation: because a single integer-speed comb is periodic with period 1/a, its integral over *every* unit window equals 2λ, even when both ends straddle teeth. No common half-cell shift is needed to sum the measures. This does not assert a formal Lean extension.

The new problem is a common fractional-length window, where endpoint straddling actually matters. Fix 0<ρ=2λ<1 and define a common random shift x uniform mod 1:
    W_a(x,L)= integral from x to x+L of 1[||at||<ρ/2] dt − ρL.
The mean is zero by periodicity/Fubini. Write g=gcd(a,b), ell=lcm(a,b), α=ρ b/g, β=ρ a/g, γ=ell L.

## Exact covariance

    Cov(W_a,W_b) = [2 g^4/(π^4 a^3 b^3)] sum_{n>=1}
        sin(πnα) sin(πnβ) sin²(πnγ)/n^4.

Proof: the centered indicator of the basic comb has Fourier coefficient sin(πkρ)/(πk) at nonzero integer k. A length-L sliding integral multiplies a mode at frequency ka by exp(πikaL) sin(πkaL)/(πka). In the common-shift inner product, modes match precisely when ka=jb=n ell, so the phases cancel and the two signed frequency halves give the factor 2. The Fourier series of the window integral is absolutely summable; thus all products and integrations are justified.

In particular
    |Cov(W_a,W_b)| <= g^4/(45 a^3 b^3),
by zeta(4)=π^4/90. The covariance vanishes exactly as a sufficient condition whenever ell L is an integer, even if neither aL nor bL is integral. For rational L=r/s in lowest terms, s|ell ensures zero covariance. Also if ρ b/g or ρ a/g is integral, it vanishes. These are not claimed necessary conditions. The sign is not always positive: with ρ=1/7, a=1,b=8,L=1/3, the exact covariance is −1/225792.

## Rational evaluator, no trigonometric approximation

Let periodic B4(t)=u²(1−u)²−1/30, u={t}, and p=(α−β)/2, q=(α+β)/2. Define J(t)=B4(t)−[B4(t+γ)+B4(t−γ)]/2. The covariance equals
    −g^4 [J(p)−J(q)]/(6 a^3 b^3).
Expand the product sin A sin B sin² C into cosines and use the Fourier expansion sum cos(2πnx)/n^4 = −π^4 B4(x)/3. This makes the covariance exact over Q for rational L and ρ. Diagonal a=b gives the variance of the window mass. For L=1 all covariances vanish, agreeing with the constant exact mass.

For a bank of nonnegative weights w_a with total weight W, let Z=sum w_a W_a. Then a random common window has
    Pr(Z >= η) <= Var(Z)/(Var(Z)+η²)
by one-sided Chebyshev; similarly for the negative tail. Var(Z) is the exact sum w_a w_b Cov. This quantifies the set of good starting phases, not merely existence. If denominators have complementary residue factors so s|lcm(a,b) for all distinct bank speeds, the variance is the sum of diagonal terms; this is uncorrelated, not independent. For example s=6 and speeds 2,3 each has a nonconstant window mass but their covariance at L=1/6 is zero.

## Exact replay

1296 rational cases a=1,...,8, b=a,...,8, L=k/q, q=2,...,9, k=1,...,q−1 at ρ=1/7. Integrated product of the piecewise-linear window functions over their combined rational breakpoints (exact BigInt fractions), compared to the B4 identity. All agree; 388 cases satisfy ell L integral, all with zero covariance. The following Python reproduces the same test independently:
~~~python
from fractions import Fraction as Q
from math import gcd,lcm
rho=Q(1,7);lam=rho/2
def frac(t):return t-t//1
def primitive(a,t):
    u=a*t;r=frac(u)
    return (rho*(u//1)+min(r,lam)+max(Q(0),r-(1-lam)))/a
def W(a,x,L):return primitive(a,x+L)-primitive(a,x)-rho*L
def exact(a,b,L):
    P={Q(0),Q(1)}
    for w in (a,b):
        for j in range(w):
            for s in (-1,1):
                p=(j+s*lam)/w
                P.update((frac(p),frac(p-L)))
    P=sorted(P)
    z=Q(0)
    for x,y in zip(P,P[1:]):
        u,v=W(a,x,L),W(a,y,L)
        r,s=W(b,x,L),W(b,y,L)
        z+=(y-x)*(2*u*r+u*s+v*r+2*v*s)/6
    return z
def B4(t):
    u=frac(t);return u*u*(1-u)**2-Q(1,30)
def closed(a,b,L):
    g=gcd(a,b);A=rho*(b//g);B=rho*(a//g);gamma=lcm(a,b)*L
    def J(t):return B4(t)-(B4(t+gamma)+B4(t-gamma))/2
    return -Q(g**4,6*a**3*b**3)*(J((A-B)/2)-J((A+B)/2))
n=z=0
for a in range(1,9):
    for b in range(a,9):
        for q in range(2,10):
            for k in range(1,q):
                L=Q(k,q);v=exact(a,b,L)
                assert v==closed(a,b,L)
                n+=1
                if (lcm(a,b)*L).denominator==1:
                    assert v==0;z+=1
assert (n,z)==(1296,388)
~~~

Archive lenses:
- [ANOVA residual channel](https://github.com/eliottcassidy2000/math/commit/e72fc7d03bc7775444255b8f0577011e88cb4b1d) distinguishes cross terms from individual modes.
- [Fourier pair resonance and screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md) motivates isolating shared frequency before summation.
- [Marked reflection Smith graphs](https://github.com/eliottcassidy2000/math/commit/eb4b60033c188ab97cd9abeda4c20b8b3d19f993) preserves physical endpoint tags.
- [Peer signed Fibonacci Walsh ledger](https://github.com/eliottcassidy2000/each-problem/commit/ce170709035a706bdf8e57517360a4bf70877595) separates the signed cancellation from absolute weights. Here the lcm filter can annihilate a whole covariance even when the two individual window fluctuations survive.

No statement is made about the selected predecessor window. The covariance is of single-comb masses at a common uniform shift, not the mass of the union; it can be used for a sufficient union-bound test but does not automatically control the true union or prove LRC(14).
