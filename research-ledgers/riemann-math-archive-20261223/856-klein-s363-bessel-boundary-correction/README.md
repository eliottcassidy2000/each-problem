# Transfer 856 — the central-charge boundary has a two-register Bessel correction, not automatic positivity

Source [Klein S363 / THM-1640](https://github.com/eliottcassidy2000/math/commit/656b0ccab31c915f1ebb03737d3001898feec3b9). The top radial coefficient identity is valid, but the paper correctly retracts its top-term domination. One further correction: an arbitrary complex polynomial in Z and conjugate Z does not imply conjugate coefficients on opposite charges. That holds for real-valued P (or an appropriate constant-phase class) only. Also odd moments vanish for the beta=0 three-charge case. The positivity proof covers conjugate paired coefficients, not the general complex pair.

The later [Watson/degree-gap archive](https://github.com/eliottcassidy2000/math/commit/04d939bff11ecc3d16a9a1e6a954f513170482d2) already proves the strict gap and leading hyper-Bessel boundary, and suggests descending one asymptotic order at its zeros. We derive the *explicit* next term: it carries the next coefficients of both the radial center and the return product. The first correction can genuinely vanish, so the differential equation alone does not close the boundary.

## 1. Exact moment setup

For P=Z^p a(r)+beta(r)+conjugate(Z)^q c(r), r=|Z|² has Exp(1) law for standard circular complex Gaussian Z. Let g=gcd(p,q), r_1=q/g, r_2=p/g, L=r_1+r_2, and h(r)=r^(pq/g) a(r)^(q/g)c(r)^(p/g). Integrating uniform angle gives balanced-return channel k:

    M_m=E(P^m)=sum_{0<=Lk<=m} (m)_(Lk)/[(r_1 k)!(r_2 k)!] E[h(r)^k beta(r)^(m-Lk)].

Here (m)_j is the falling factorial. This holds over arbitrary complex coefficients and includes the {-1,0,1} case L=2, h=r a c. If beta is nonconstant and nonzero, let D=deg beta, b its leading coefficient and write

    beta(r)=b r^D (1+B/r+C/r²+O(r^-3)).
    h(r)=a r^A (1+U/r+O(r^-2)),   a≠0.

Coefficients absent at low degree are zero. Let G=LD-A, and assume the central-charge side G>=L. This means the zero-charge symbol is radially dominant with a gap large enough to tame the full channel sum; it does not require the moment coefficients to have common sign.

## 2. Leading controlled regime (replay of known degree-gap theorem)

Choose a fixed C_*>=0 large enough that |beta(r)|<=|b|(r+C_*)^D and |h(r)|<=|a|(r+C_*)^A for every r>=0. Then the absolute value of channel k, divided by |b|^m Gamma(Dm+1), is at most

    exp(C_*) (|a|/|b|^L)^k (m)_(Lk) Gamma(Dm-Gk+1)
      /[(r_1 k)!(r_2 k)! Gamma(Dm+1)].

Proof: shift the integral by C_*, bound the resulting incomplete gamma integral by the full gamma integral. Because (Dm)_(Lk)>=D^(Lk)(m)_(Lk) and G>=L, the bound is at most exp(C_*) |z|^k/[(r_1k)!(r_2k)!], with z=a/(b^L D^L). Any extra G-L factors in the denominator are positive integers. This summable majorant works even for k proportional to m.

For fixed k, gamma concentration at r/m=D gives a factor exp(B/D), after normalization by the appropriate gamma function. To justify convergence under the complex integrand, use the same shifted-gamma bound outside a concentration interval; its relative contribution tends to zero. At G>L all fixed k>0 vanish in the limit; at G=L each survives. Thus

    M_m/[b^m Gamma(Dm+1)] -> exp(B/D)             if G>L,
    M_m/[b^m Gamma(Dm+1)] -> exp(B/D) F(z)        if G=L,

where F(z)=sum z^k/[(r_1k)!(r_2k)!]. In particular all sufficiently late moments are nonzero when G>L, or G=L and F(z)≠0. This reproduces the later archive's central-side result.

## 3. The exact first correction on the boundary G=L

Put theta=z d/dz, c0=1−1/D, K=(U−LB)/D+LB/D², V=(C−B²/2)/D²+B²/(2D³). Then for every fixed pair of polynomials satisfying G=L,

    M_m / [b^m Gamma(Dm+1) exp(B/D)]
    = F(z) + [ V F(z)+(K+c0 L/2) theta F(z)−(c0 L²/2) theta² F(z) ]/m + o(1/m).    (1)

**Proof.** First fix k, n=Dm−Lk and divide the radial integral by a^k b^(m−Lk) Gamma(n+1). The integrand relative to its gamma density is

    (1+B/r+C/r²+...)^(m−Lk) (1+U/r+...)^k.

For r near Dm write xi=r−Dm. Its log, with the branch near 1 for both factors, is

    B/D − B xi/(m D²) + B xi²/(m² D³)
    + k(U−LB)/(mD) + (C−B²/2)/(mD²) + error.

Under the Gamma(n+1) law E xi=1−Lk, E xi²=Dm+O((1+k)²). Expanding the exponential, the linear and quadratic-in-xi terms combine to LB k/(mD²). The square of the linear fluctuation contributes B²/(2mD³). Thus the radial integral multiplier is exp(B/D)[1+(V+kK)/m+o(1/m)].

The combinatorial-Gamma factor is

    (m)_(Lk)/(Dm)_(Lk)
      = D^(-Lk)[1−c0(Lk)(Lk−1)/(2m)+o(1/m)].

Multiplying yields the displayed operator in (1).

For the error under summation, retain k<=floor(log m). On |r−Dm|<=m^(2/3), each reciprocal and log Taylor remainder is bounded by a fixed coefficient times a sum of terms of orders (1+k)^C/m², (1+k)^C |xi|/m², and (1+k)^C |xi|³/m³, for some fixed C (powers or coefficients may depend on the two polynomials and L). Exponentiating after its constant term introduces the same order of integrated remainder: the linear term is O(m^-1/3), the explicit quadratic term is O(m^-2/3), and the cubic and cross terms are bounded by the indicated third absolute moment and lower moments. Gamma E|xi|³=O(m^(3/2)+(1+k)^3), from its fourth centered moment and the shift Lk. Thus the integrated error is O((log m)^C/m^(3/2))=o(1/m), uniformly on the retained k bank. The combinatorial ratio Taylor remainder there is O((1+k)^4/m²), also o(1/m). Outside the central r interval, the polynomial absolute-value majorant in section 2 shifts the Gamma law by a fixed C_*; Chernoff's bound gives O(exp(-c m^(1/3))) relative to Gamma(n+1) uniformly for k<=log m. The omitted k>log m terms and tails of the first correction series are smaller than every inverse power of m by the factorial majorant, even after any fixed polynomial weight in k. Hence termwise expansion and summation give (1). This is not a mere fixed-k asymptotic extrapolation.

## 4. A complete conditional-on-coefficients three-charge criterion at Bessel zeros

For L=2, r_1=r_2=1 and F(z)=sum z^k/(k!)². Direct term differentiation gives theta² F=z F. F(0)=1, and any nonzero root z_* is simple: if F and F' vanished at z_* then uniqueness of the second-order analytic ODE zF''+F'−F=0 near that ordinary point would make F identically zero. No location theorem for Bessel zeros is needed.

At any root z_* of F, the first correction simplifies exactly to

    [K+c0] z_* F'(z_*).

Thus whenever the coefficient equation

    (U−2B)/D + 2B/D² + 1−1/D = 0

FAILS, every sufficiently large moment is nonzero, even at the leading boundary zero. This extends the leading limit to an explicit codimension-two possible failure locus: both the leading Bessel zero and the stated lower-coefficient relation must hold before a further asymptotic level is needed. It does not establish noncancellation on that residual locus. In particular arbitrary physical degree D>=2 with beta=b r^D and h=a r^(2D−2) is completely covered for all nonzero a,b: K=0 and c0≠0. The D=1 monomial critical boundary would require constant h, impossible for the nonzero physical product r a c.

The subleading equation genuinely matters. For D=2, beta=r²+r, h=4z_* r², B=1,U=0, gives K=-1/2 and c0=1/2. The first correction vanishes (although the moments do not vanish; the earlier finite-degree theorem covers this example). Therefore one cannot invoke theta²F=zF and simply declare every root noncancelling at first order. The two named subleading terms must be retained. For L>2 formula (1) is valid with its corresponding hyper-Bessel function; we make no all-root claim for those higher ODEs.

The source's positivity result still applies to phase-real P, and the opposite-charge radial theorem is separate. Our new restriction treats genuinely complex coefficients away from that positivity class. It does not solve the interior competing-channel entropy saddle, or unrestricted GMC(2).

## 5. Numerical asymptotic controls (not proof)

For beta=r^D(1+B/r) and h=z D² r^(2D−2)(1+U/r), compute the actual normalized moment by finite binomial expansions and the exact Gamma ratios; use high precision only for z and output. At z=−j_(0,1)^2/4≈−1.44579649, D=3,B=U=0, the predicted first residual coefficient is -0.4161530566; m=20,40,80 give -0.4241977965,-0.4203737356,-0.4183040675. At the exceptional D2,B1,U0 root the predicted first residual is zero and these values are 0.006828765824,0.003152634374,0.001517721409. At z=1/2,D2,B1,U2 the leading F=1.56608293 and predicted first correction -0.2450599198 is approached by -0.2578996047,-0.251279451,-0.2481220502. These values check the signed correction, not general nullcone exclusion.

```python
import mpmath as mp
from math import comb
mp.mp.dps=65
def val(m,D,z,B,U):
    a=z*D*D
    fall=[mp.mpf(1)];n=D*m
    for j in range(1,n+1):fall.append(fall[-1]*(n-j+1))
    R=mp.mpf(0)
    for k in range(m//2+1):
        coef=mp.mpf(comb(m,2*k)*comb(2*k,k))*a**k
        inner=mp.mpf(0)
        for j in range(m-2*k+1):
            if j and B==0:break
            for l in range(k+1):
                if l and U==0:break
                inner+=mp.mpf(comb(m-2*k,j)*comb(k,l))*B**j*U**l/fall[2*k+j+l]
        R+=coef*inner
    return R/mp.exp(B/D)
def F(z):return mp.hyper([], [1], z)
def dF(z):return mp.hyper([], [2], z)
root=-(mp.besseljzero(0,1)**2)/4
for D,z,B,U in [(2,mp.mpf('0.5'),mp.mpf(1),mp.mpf(2)),
                (3,root,mp.mpf(0),mp.mpf(0)),
                (2,root,mp.mpf(1),mp.mpf(2)),
                (2,root,mp.mpf(1),mp.mpf(0))]:
    V=-B*B/(2*D**2)+B*B/(2*D**3)
    K=(U-2*B)/D+2*B/D**2
    c=1-mp.mpf(1)/D
    expected=V*F(z)+(K+c)*z*dF(z)-2*c*z*F(z)
    print(D,z,B,U,F(z),expected)
    for m in [20,40,80]:
        y=val(m,D,z,B,U)
        print(m,mp.nstr(y,10),mp.nstr(m*(y-F(z)),10))
```

## 6. Niche archive and peer mechanisms

* [Laguerre–Polya boundary archive](https://github.com/eliottcassidy2000/math/commit/04d939bff11ecc3d16a9a1e6a954f513170482d2): the known leading hyper-Bessel limit is the starting point; (1) shows why its derivative test must include actual lower coefficients.
* [Bessel-zero logarithmic variance in the Fejer–Jacobi release shift](https://github.com/eliottcassidy2000/math/commit/c7690e0560eb8dba64974d53599f0daa8b63de49): the first profile depends on endpoint value, the correction also on slope; here B and U are precisely an analogous extra slope read.
* [Signed physical correction saddle threshold](https://github.com/eliottcassidy2000/abstract-structures/commit/bb8f42a1534d96ac45a9f150ce089d8f49987440): a relative error that is small away from a boundary is no certificate of exact cancellation at that boundary.
* Peer's [uniform first finite-size correction for tournament variance](https://github.com/eliottcassidy2000/each-problem/commit/44bbcaa07e047275b20bb2b9e9bee29769edbe63) likewise justifies summation by truncating the factorially controlled bank and keeping the next contact term. The gamma correction uses a different physical measure but the same proof architecture.

This is a scoped central-side noncancellation theorem, correcting the blanket claim of positivity and the automatic first-root release. The central resonance interior and the named exceptional coefficient locus remain to be resolved.
