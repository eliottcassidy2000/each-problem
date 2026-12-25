# Transfer 283 — the Farey depth grammar has a natural boundary and an exact limiting residue law

Archive source: [mac-mini 2026-07-15 S111](https://github.com/eliottcassidy2000/math/commit/2ef19c4b44c5a18d7b2f52b8696ad2ccc2059923), [THM-874](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/01-canon/theorems/THM-874-moebius-log-squared-grammar.md). S111 proves the geometric/Farey profile distinction and asks for a roots-of-unity synthesis. The following proves an analytic obstruction and its exact arithmetic meaning at every conductor. It concerns the depth constants, not the time-variable Fourier coefficients of a fixed good set. S111's separate conditional low-M rigidity assembly remains conditional; this does not replace THM-726 or settle LRC(14).

## 1. Complete radial expansion at every root of unity

Let

    F(z) = Σ_(d≥1) μ(d)/d² log²(1/(1−z^d))
         = Σ_(s≥2) a_s z^s,
    a_s = Σ_(i+j=s, gcd(i,j)=1) 1/(ij) = 2H*(s)/s.

The archive proves the second equality by Möbius inversion. The power series converges in |z|<1; the series of logarithms is absolutely locally uniformly convergent using its branch defined there. Fix primitive ζ of order q, set z=e^(−t)ζ, L=log(1/t), t→0+. Define

    D_q(w) = Σ_(q|d) μ(d)d^(−w)
           = μ(q)/[ζ_Riemann(w) ∏_(p|q)(p^w−1)]
           (Re w>1),

where D_q=0 at non-squarefree q, and ζ_Riemann denotes the Riemann zeta function, distinct from the root ζ. The Euler product follows by selecting each prime of q once with sign − and allowing all remaining squarefree factors. Define the convergent finite constant

    E(ζ)=Σ_(q∤d) μ(d)d^−2 log²(1/(1−ζ^d)).

Then the full radial expansion is

    F(e^(−t)ζ) = D_q(2)L² + 2D'_q(2)L + D''_q(2) + E(ζ)
                 + O_q(t(1+L²)).

Proof: on multiples of q with d t≤1, log(1/(1−e^(−dt))) = L−log d+O(dt). Squaring incurs O(dt(1+|L−log d|)); after weighting and summing ≤ O(t(1+L²)) by the harmonic-sum bound. For d>1/t the actual squared logarithm decays exponentially and the polynomial approximation has total absolute weighted tail O(t), since ∫_(1/t)^∞ (1+log²(dt))/d² dd=O(t). On nonmultiples, ζ^d ranges over finitely many unit roots other than 1. The logarithm along the radial segment is bounded and has bounded radial derivative depending on q. The error from replacing its radial value by its boundary value is at most C_q min(dt,1). With weights d^−2 the sum is O_q(t(1+L)). Absolute convergence justifies termwise derivative evaluation of the multiples: coefficient of L is −2Σ μ(d)log d/d² =2D'_q(2). This proves the formula including branches and signs.

**Consequences.**
- At squarefree q the leading coefficient is exactly μ(q)/(ζ_Riemann(2)∏_(p|q)(p²−1)), independent of numerator. Its sign alternates with the number of distinct prime divisors. Every such boundary root is radially unbounded.
- At nonsquarefree q every resonant multiple has μ=0, so the radial limit is the finite E(ζ). This does not mean analytic continuation across that point.
- Roots of prime order are dense on the unit circle. Thus **the unit circle is a natural boundary**. A convergent D-finite germ (solution of a linear ODE with polynomial coefficients) can have finite-plane singularities only at zeros of its leading coefficient. Hence F is not D-finite, in particular not algebraic or rational. This supplies a precise version of the archive's multi-scale obstruction; it does not assert impossibility for arbitrary analytic substitutions or nonlinear differential equations.

The leading sign alone can be misleading at moderate radial depths: at order 6 the asymptotic coefficient is positive, but at t=0.01 a negative radial real part divided by L² is observed. The log term and finite nonresonant constant really matter.

## 2. Hard-cutoff depth distribution modulo every q

Let S_N(q,a) = Σ_(2≤s≤N, s≡a mod q) a_s. Then
    S_N(q,a) = (log N)²/ζ_Riemann(2) · P_q(a) + O_q(log N),
where the exact normalized probability vector is
    P_q(a) = (1/q) ∏_(p|q,p|a) p/(p+1)
                       ∏_(p|q,p∤a) p²/(p²−1).

In particular the sum of all the a_s through N is (log N)²/ζ(2)+O(log N). To prove it directly, start from the primitive pair sum. Möbius-invert gcd(i,j), writing i=du,j=dv. A term is possible iff g=gcd(q,d) divides a, and then u+v has one prescribed residue modulo Q=q/g. For fixed Q≤q and X=N/d, the unrestricted weighted pair count in that class with u+v≤X is

    (log X)²/Q + O_q(1+log X).

Indeed replacing the triangle by the square u,v≤floor(X) costs at most H_floor(X)^(2)≤ζ(2) by the identity Σ_(u+v≤M)1/(uv)=H_M²−H_M^(2). In the square each residue-class harmonic sum is (log X)/Q+O_q(1). There are Q ordered residue pairings for the specified sum. Summing the Möbius weights d^−2, replacing log²(N/d) by log² N incurs O(log N) since Σ log²(d)/d² converges; the coefficient tail d>N is O((log N)²/N). Thus the leading coefficient is
    (1/q) Σ_(gcd(d,q)|a) μ(d)gcd(d,q)/d².
At p∤q the local factor is 1−p^−2. At p|q,p|a it is 1−1/p, while at p|q,p∤a it is 1. Factoring out 1/ζ(2) proves P_q.

**Literal finite model:** P_q is the sum-of-coordinates law of uniform pairs (u,v) modulo q with gcd(u,v,q)=1. At each p^e|q there are p^e possible pairs with prescribed sum; if p divides the sum, p^(e−1) pairs with both divisible by p are excluded, otherwise none. Total pairs are q²∏(1−p^−2). This gives exactly the displayed formula, not a heuristic independence assumption. The laws are compatible under reduction by uniform lifting of primitive pairs. Consequently the weighted depth distribution converges on each finite quotient to the pushforward under addition of the Haar law on profinite pairs conditioned to be primitive at every prime. That conditioning event has positive Haar mass 1/ζ(2). In particular for r≥1,
    Pr(p^r | s) → 1/[p^(r−1)(p+1)].
Distinct prime valuation tests are independent in the limiting law via CRT, but uniformity of s modulo q is false.

At q=14 the exact probability is 1/24 for residue 0, 1/12 for 7, 7/144 for the six nonzero even residues, 7/72 for the six units. The factor 7/72 is a logarithmic depth-weight, NOT the corridor constant 1666/6435 or a measure of simultaneous physical runner safety.

## 3. The same conductor coefficient is the Fourier transform of the limiting law

With characteristic exp(2π i a s/q), at primitive a the finite local primitive pair model has Fourier transform μ(q)/∏_(p|q)(p²−1). For p^e, e≥2, the density depends only on s mod p and primitive Fourier modes cancel over p^(e−1) lifts. For p, the transform is −1/(p²−1) by the one exceptional zero residue. Products under CRT prove the claim. Inverse Ramanujan expansion:
    P_q(a) = (1/q) Σ_(d|q) μ(d)c_d(a)/∏_(p|d)(p²−1).
Thus the complete hard-cutoff normalized modular law and the Abel log² coefficient agree at every conductor. This answers the profile-side roots-of-unity question exactly. It does not identify THM-873's time-Fourier discrepancy constant: that requires the actual good-interval positions and lengths, which the depth weighting forgets.

## 4. Archive lenses and new questions

- [Carmichael fixed-ray binary natural boundary](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/cauchy_carmichael_fixed_ray_binary_natural_boundary_20261210.md): both establish dense singularities via selected roots, here unconditional on prime inventories and with a log² resonance coefficient rather than an infinite product. Can the sign of a root's survival help detect a missing prime channel? Not a Fermat-count proof.
- [Prouhet cyclotomic norm lift depth](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/prouhet-cyclotomic-norms-exact-witt-lift-depth.md): Frobenius orbits preserve the local valuations; here the full denominator conductor preserves the asymptotic mode, and the prime-power modes beyond exponent one vanish. Can a mixed signed stencil recover the vanished modes? Analogy only, no absolute shtuka construction.
- [Harmonic two-depth inverse](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/harmonic_simplex_shell_density_two_depth_inverse_20261210.md): splitting primitive Fourier bands recovers local center ledgers; here the finite residue density from inverse Fourier is exact, but discards higher-prime-power modes in the limit. Can the O(log N) secondary term distinguish those modes quantitatively?
- Peer [Gauss's coefficientwise Morgan–Voyce extremality](https://github.com/eliottcassidy2000/each-problem/commit/f8011993ae7cbcf0e2a0e8eccea225b0f8cddbba) gives one finite spectral polynomial generating all coefficients; the Farey depth generating function instead has a dense arithmetic spectrum of singularities. Does an intermediate finite truncation obey a quantitative resolution bound when two conductors are close? This contrast is analytic, not a tournament Hamilton comparison.

Active [abstract structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations) layers: a rigid exact primitive-pair finite model under a reversible Fourier transform; the 14 resonance echo is quantified independently, with no conflation with the physical profile. The source's general multi-outlier rigidity remains an independent proof obligation.

## 5. Reproducible checks

8,256 exact residue checks (q=1..128) against literal primitive pairs and inverse Ramanujan coefficients; 149 exact finite coefficient checks. The trailing numerical examples are illustrative only, not needed for the proof. The finite primitive-pair census and Ramanujan inverse use exact rational arithmetic.

```python
from fractions import Fraction as F
from math import gcd,log,exp
from collections import Counter
import cmath
def factors(n):
    out=[];p=2
    while p*p<=n:
        if n%p==0:
            e=0
            while n%p==0:n//=p;e+=1
            out.append((p,e))
        p+=1
    if n>1:out.append((n,1))
    return out
def mu(n):
    f=factors(n)
    return 0 if any(e>1 for _,e in f) else (-1)**len(f)
def div(n):return [d for d in range(1,n+1) if n%d==0]
def A(q):
    r=F(mu(q))
    for p,e in factors(q):r/=p*p-1
    return r
def ram(q,a):return sum(d*mu(q//d) for d in div(gcd(q,a)))
def P(q,a):
    z=F(1,q)
    for p,e in factors(q):
        z*=F(p,p+1) if a%p==0 else F(p*p,p*p-1)
    return z
checks=0
for q in range(1,129):
    c=Counter((i+j)%q for i in range(q) for j in range(q) if gcd(gcd(i,j),q)==1)
    total=sum(c.values())
    for a in range(q):
        assert F(c[a],total)==P(q,a)==sum(A(d)*ram(d,a) for d in div(q))/q
        checks+=1
print('exact local residues and Ramanujan inverse:',checks)
print('q=14', [str(P(14,a)) for a in range(14)])
# exact finite radical identity via coefficient sums
for s in range(2,151):
    lhs=sum(F(1,i*(s-i)) for i in range(1,s) if gcd(i,s)==1)
    rhs=sum(F(mu(d),d*d)*sum(F(1,i*(s//d-i)) for i in range(1,s//d)) for d in div(s))
    assert lhs==rhs
print('exact coefficient checks: 149')
# radial examples; chosen cutoff has exp(-D tau) tiny.
N=400000
mob=[1]*(N+1);prime=[True]*(N+1)
for p in range(2,N+1):
    if prime[p]:
        for j in range(p,N+1,p):mob[j]*=-1;prime[j]=False
        for j in range(p*p,N+1,p*p):mob[j]=0
for q in (1,2,3,4,6,8,10,12,15):
    vals=[]
    zeta=[cmath.exp(2j*cmath.pi*a/q) for a in range(q)]
    for t in (0.01,0.001,0.0001):
        L=log(1/t); lim=0j;v=0j
        for d in range(1,min(N,int(30/t))+1):
            if mob[d]:
                z=exp(-d*t)*zeta[d%q]
                v+=mob[d]*cmath.log(1-z)**2/d**2
        vals.append(round(v.real/L**2,8))
    print(q,vals,'leading',float(A(q))*6/(3.141592653589793**2))

```
