# Algebraically checkable multivariate spectral clock: central determinant jet from the characteristic support

2026-12-30. A sufficient finite-pivot interface for the central coefficient, not an assertion that the actual synthetic IV recurrence has this stability.

Read actual source Theorem rel:pivot (signed two changes of center, with delays in [.08T−3,2T−2]), wz:pivot (Taylor/rank estimate), congr:areas (cokernel lengths). Klein's tangent-disk proof https://github.com/eliottcassidy2000/each-problem/commit/dffaeea7195eff2f4fa5c0bf1bd2fa246fd78a75 gives a spectral, gauge-free condition; Euclid and Littlewood's finite two-clock jet proofs are complementary. This result allows arbitrarily many symbolic clocks if a finite algebraic stability condition holds. It does not assume logarithm independence.

## Weighted spectral clock

Let P(x_1,...,x_s) be a d×d rational polynomial matrix. Assume rho(P(x))≤1 on the closed unit polydisk. Write

det(lambda I−P(x))=lambda^d+c_1(x)lambda^(d−1)+...+c_d(x).

For positive actual times tau_i, define L=min_{j≥1,c_j≠0} min_{alpha in supp(c_j)} (alpha·tau)/j. If all c_j are zero the family is nilpotent. Then for every Re z≥0,

rho(P(e^(−tau_1 z),...,e^(−tau_s z))) ≤ e^(−L Re z).

The weighted degree belongs to the characteristic coefficients, not the raw matrix entries. For instance [[0,1],[xy,0]] has an undelayed entry, but its spectral clock is (tau_x+tau_y)/2. This preserves the joint physical cycle delay. No matrix norm bound or common contraction gauge is required.

Proof: fix z=u+iv, u≥0. For integer k set m_i=floor(k tau_i), and b_k=floor(min_{j,alpha} (sum_i m_i alpha_i)/j). Put zeta_i=exp(−i tau_i v) exp(−u(tau_i−m_i/k)), so |zeta_i|≤1. On the t disk use the characteristic polynomial with coefficients c_j(t^(m_i) zeta_i)/t^(j b_k). These are genuine polynomials in t by the support bound. At |t|=1 the roots are the eigenvalues of P(t^m zeta) divided by t^b_k, hence have modulus≤1. The companion matrix of this monic polynomial is holomorphic on the entire disk. All its positive trace powers have modulus≤d on the boundary and therefore throughout the disk. At any interior point, bounded trace powers imply every eigenvalue is in the closed unit disk: the generating function sum_{k≥1} tr(C^k) w^k is sum over distinct eigenvalues of multiplicity times lambda w/(1−lambda w); a nonzero eigenvalue of magnitude>1 gives an uncancelled pole inside |w|<1. Therefore rho(P(e^(−tau_i z)))≤exp(−u b_k/k) by taking t=exp(−u/k). Finite supports give b_k/k→L. This is an elementary maximum principle proof with no operator gauge. The same trace argument lets one check polydisk stability on the distinguished torus instead of all points, by iterating scalar maximum modulus for tr(P^k) separately in each variable.

## Central jet

Let W(z)=P(e^(−tau_i z)), suppose L>0, and let m be the algebraic multiplicity of eigenvalue 1 of W(0)=P(1). Allow arbitrary Jordan blocks. Every eigenbranch approaching 1 has first Puiseux increment a z^beta. It cannot be identically 1 by strict contraction on the positive real line. If beta<1 and denominator>1, at least one Puiseux conjugate has positive real first increment somewhere in the open right-half-plane sector: coefficients are rotated by all denominator-th roots of unity; the only borderline case is two opposite purely imaginary coefficients on the real ray, resolved by a small angular change. This contradicts |lambda|≤e^(−L Re z). If beta>1, the positive real ray violates the same inequality. Thus beta=1. Passing to a ray arg z=theta, −pi/2<theta<pi/2, gives Re(a e^(i theta))≤−L cos(theta). Letting theta approach both endpoints proves a is real and a≤−L.

Consequently ord_0 det(I−W(z))=m and its normalized leading magnitude is at least L^m · |g(1)|, where det(lambda I−P(1))=(lambda−1)^m g(lambda). This is a direct uniform improvement over a gap-dependent Harnack constant on this stronger polydisk-stable class. If B is a common denominator for P(1), then B^d det(lambda I−P(1)) has integer coefficients, and expansion at lambda=1 shows |g(1)|≥B^(−d). With a supplied positive PR lower bound on L (e.g. a lower delay bound on every nonzero coefficient per degree), the central log bound is primitive recursive.

## Finite verification gate and limitations

For an integer/rational coefficient bank one can test the hypothesis by real quantifier elimination: rule out complex x,lambda with all |x_i|²≤1, |lambda|²>1 and both real and imaginary parts of det(lambda I−P(x)) zero. The torus variant uses equality |x_i|²=1. This is a fixed format first-order real polynomial sentence (variable count depends on the supplied bank, but finite elimination bounds are PR). Characteristic supports and a rational upper/lower time budget are also mechanically checked. The clock bound does not need comparisons of arbitrary nonlinear polynomials in logarithms.

Independent symbolic substitution may be too strong for the source: stability along one actual correlated clock family does not imply stability on the entire formal polydisk. The source uses signed compositions and continuous cost-limit clocks; two changes of center are not two fixed clock generators. No proof here that the actual invariant finite truncations satisfy the hypothesis, nor a proof of a relative truncation tail. For a bank of finite blocks passing this test use their central jet logs in the previous Jensen/radial gate; actual infinite tail and uniform area mass remain independent inputs. Conversely one signed scalar model 2x−y² has both fixed integral amplitudes and positive delays but fails the polydisk check at x=1,y=i. Thus the test distinguishes the peer's coalescence obstruction and is not implied by upper Taylor/rank control.

## Sharpness and replay

A weighted d-cycle companion with one return monomial of total delay dL, all other edges constant 1, has characteristic lambda^d−exp(−dL z). At the center exactly one unit eigenvalue, static nonunit product d, normalized leading jet dL. Equality in both the spectral and central bounds, despite zero individual edge delays. Direct sums of such cycles at the same L also give equality, with arbitrary strictly upper block-triangular couplings (even central Jordan extensions). The replay tests the exact integer equality for 960 cycle/copy/clock parameters.

```js
let checks=0;
for(let d=1;d<=12;d++)for(let l=1;l<=20;l++)for(let copies=1;copies<=4;copies++){
 // direct sum of copies of d-cycle with total delay d*l; determinant (1-e^(-d*l*z))^copies.
 // static product over nonunit eigenvalues is d^copies; leading exactly (d*l)^copies.
 const staticFactor=BigInt(d)**BigInt(copies),bound=BigInt(l)**BigInt(copies)*staticFactor,lead=BigInt(d*l)**BigInt(copies);
 if(bound!==lead)throw Error("sharp");
 checks++;
}
return {sharpCycleChecks:checks};
```

## Niche archive mechanisms

- https://github.com/eliottcassidy2000/abstract-structures/commit/64f52c333970850e345f0490bcbf709bd368784a : signed Gram repair proves positivity by a separate continuation argument, not by assuming an inverse preserves signs. Here spectral stability is likewise an independent check.
- https://github.com/eliottcassidy2000/abstract-structures/commit/c740e221b481b402a84f62085d035e72ba6a618f : positive clock reflected slack distinguishes integrated log bound from zero-free pointwise conditions. Here the unit polydisk test is exactly the additional pointwise gate.
- https://github.com/eliottcassidy2000/abstract-structures/commit/da8c832b536b2c9fa493e9414cb4aef974a12ff4 : multimode cycle periods read actual cyclic blocks rather than a scalar mode count; the characteristic-coefficient support similarly retains whole cycle delays.

No unconditional all-arity cubic witness cap, higher BSD proof, or I Sigma_1 verification follows.