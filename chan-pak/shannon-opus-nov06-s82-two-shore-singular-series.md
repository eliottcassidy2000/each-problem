# Two-shore singular series for bilinear one-apex joins
Rotation 130/5413, opus 2026-11-06 S82. [Archive addendum](https://github.com/eliottcassidy2000/math/commit/c940db05a44f878337083945e0a9433b6a21fcf5), THM-4885 and HYP-9478: fixed order<=7 bank covers all odd values <=2^35 except 7,21 (one archived run, not independently reproduced here at that limit). S82 proves total two-term representation mass and studies residue biases. The following gives the exact **fixed-modulus residue-resolved two-term law** for the F1 pair family, using the preceding [guarded mixing result](https://github.com/eliottcassidy2000/each-problem/commit/5b42f398383baaccfcf5559ccf93ed5ab862ac0e). Marginal mass, not coverage; periods and Poisson miss law not asserted.

## Definitions
g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2). e(v)=1 if v even, else 0. Let
F(u,v)=(u+1)(v+1)+g(u)g(v)-e(u)e(v).
R_(q,a)(X)=#{0<=u<=v:F(u,v)<=X,F(u,v)=a mod q}, q fixed odd. Set C=pi^2/12, I=[0,1], e(r)=1 for r>=1/2, else 0 (boundary immaterial).

For independent uniform pairs (x,y),(x',y') in (Z/q)^2 define L_q(z)=Pr(xx'+yy'=z). CRT gives L_q=product of prime-power distributions. For p^k,
L_(p^k)(z)=(1/p^k)(1-p^-2) sum_(j=0)^(k-1) p^-j 1_(p^j|z) + p^(-2k) 1_(p^k|z).
In fact the minimum valuation of x,y is j<k with probability p^-2j(1-p^-2), making the dot product uniform on multiples of p^j. If both vanish it is zero.

Define
C_(q,a)= integral over I^2 of L_q(a+e(r)e(s))/(1+rs) dr ds.
D_(q,a)= (1/2) integral over I^2 of L_q(a+e(r)e(s)) (1+ln(1+rs))/(1+rs) dr ds.

Then
**R_(q,a)(X) = (C_(q,a)/2) X ln X + (K_(q,a)-D_(q,a)) X + o_q(X).**
The explicit convergent limit K_(q,a) below depends only on the one-apex digit orbit. In particular the fraction of all counted representations in residue a converges to C_(q,a)/C, with error O_q(1/ln X).

## Exact two-shore factor
Set w=[C-2(-Li_2(-1/2))+(-Li_2(-1/4))]/C = 0.196407771616768... . This is the integral over [1/2,1]^2 of (1+rs)^(-1), divided by C. Therefore
C_(q,a)/C = (1-w)L_q(a)+w L_q(a+1).
At prime p the normalized class factor is
f_p(a)=1-p^-2 + ((1-w)1_(a=0)+w 1_(a=-1))/p.
The classes 0 and -1 have different bonus weights. The smaller bonus at -1 is asymptotically real even if hidden by the slow finite-scale 7-clock convergence. The bulk p^-2 deficit is exact. For p=3 the normalized factors in order a=0,1,2 are (1.156752965, .888888889, .954358146); p=7 gives 1.094390727 at 0, 1.007650090 at -1, .979591837 elsewhere.
For different primes p,l, the normalized factor mod p*l at a=0 EXCEEDS the product of the two marginal factors by w(1-w)/(p*l). At a=0 mod p and -1 mod l the sign is reversed. Thus multiplying independent marginal local factors is incorrect even in the limit. CRT is exact **conditional on one common parity-pair bit**, not unconditionally. The mixture, not a scalar Euler product, is the right arithmetic tensor.

## Proof: inner weighted cutoff, uniform in the seed
Use S82's digit bound g(v)=v rho(v)+O(log(2+v)), where rho is the complemented low-bit radical inverse (zero bits below the leading 1). The full state chain (v mod q,g(v) mod q,v mod2) is conjugate to the preceding Q chain under (x,y,z)->(-x-1,-y,1-z) and complementary incoming digit. The finite minorization and all fixed-q rates therefore transfer. Leading zeros preserve the state starting at v=0,g=1. In any suffix cylinder, after fixing the suffix the first two residues are asymptotically independent uniform. The cutoff bound from KP S13 also transfers uniformly for normalized slopes in [1,2].

For fixed u write c=u+1, A=g(u), B=e(u), t=A/c<=1, h=gcd(A,c,q). For d=0,1 set I_d(t)=integral over J_d of (1+t s)^(-1) ds, J_0=[0,1/2), J_1=[1/2,1]. Define
lambda_(q,a)(u)=(1/c) sum_d I_d(t) (h/q) 1_(a=-Bd mod h).
For v variable, F=A g(v)+c(v+1)-B e(v); the affine residue of uniform (v+1,g(v)) fills a coset with exactly probability h/q conditional on d. For all u<=sqrt X, with constants depending only on fixed q,
#{v>=0:F<=X,F=a mod q}=X lambda_(q,a)(u)+O_q((1+X/c)^(1-delta_q)).
Indeed normalize by c: slope 1+t rho in [1,2], additive error O(log(2+X/c)), v bounded by X/c since A g(v)-B e(v)>=0. The suffix cylinder count and dyadic interval coding of the preceding proof use uniform slope constants throughout this range. The unconditional parity integral Riemann-sum error O(sqrt(X/c)) is absorbed by reducing delta_q<1/2. The exceptional v=0 affects O(1). Summing this for u<=U=floor sqrt X-1 gives error O_q(X^(1-delta_q/2)).

## Proof: harmonic outer sum
Fix a dyadic block u in [N,2N), N=2^k, and any initial subinterval ending at V. On the block, t=rho(u)+O(log N/N). The function I_d(t) is bounded Lipschitz uniformly; B is determined by the low bit. Freeze h0=floor(k/4) high and low bits after the leading 1 (for small k absorb constants). This partitions the block into equal cylinders of size 2^(k-2h0). On each, u/N and rho(u) vary O(2^-h0), parity is fixed, and (u+1,g(u)) mod q is within O_q(2^(-beta_q(k-2h0))) of uniform. Replace each 1/(u+1) by a representative weight with error O(2^-h0/N); cylinders crossing the cutoff V cost O(2^-h0) in the weighted sum. Integrate the high-coordinate inverse weight exactly over [1,V/N], and the low-coordinate functions over [0,1]. Conditional on r and s, uniform outer residues make the probability h/q indicator average to L_q(a+e(r)e(s)). Consequently
sum_(N<=u<=V) lambda_(q,a)(u)=C_(q,a) ln((V+1)/N)+O_q(N^-epsilon)
for some epsilon>0. Endpoint replacement by V+1 costs O(1/N). This applies to full and partial blocks, uniformly in V. Hence the convergent limit
K_(q,a)=lim_(U->infinity) [sum_(u=0)^U lambda_(q,a)(u)-C_(q,a) ln(U+1)]
exists, with error O_q(U^-epsilon), by a summable dyadic series. It is effective: the finite block estimate supplies a tail bound. Inserting U~sqrt X proves the first two terms for the count with v unrestricted and u<=U. For q=1 (no residue restriction) this reduces to the S82 harmonic constant.

## Proof: subtract the diagonal triangle
Subtract v<u<=U, F<=X. Under independent uniformly sampled u,v up to U, the scaled positions u/U,v/U and complemented radical inverses rho(u),rho(v) converge jointly to four uniform coordinates on [0,1], independently of the two uniform pairs of residues modulo q. To see this, discard positions below eta U and use finitely many dyadic shells with fixed top/bottom cylinders, followed by the full-state mixing bound; then refine cylinders and send eta to zero. The normalized Hamming-net boundary is Riemann integrable, as are the parity cuts, the diagonal position boundary and the product cutoff; all have measure zero. The g-vrho error O(log U) and the unit shifts give an o(1) error in F/U^2. Thus the ratio of discarded pairs to X tends to
integral over 0<mu<lambda<1 and I^2 of 1_(lambda mu (1+rs)<=1) L_q(a+e(r)e(s)).
For fixed r,s, the unordered position triangle has area half the area of the square satisfying lambda mu<=1/(1+rs), namely (1+ln(1+rs))/(2(1+rs)). This gives D and the theorem. Summing over a gives C=pi^2/12 and precisely the archived S82 total-law subtraction. No assumption on independence of representations of one fixed target is used.

## Independent finite replay (not a fit to the limiting constants)
Literal loops on u<=v, u+1<=sqrt X, v+1<=X/(u+1); recurrence g evaluated exactly.
|log2 X|number of pairs|normalized mod3 (0,1,2)|normalized mod7 (0,1,2,3,4,5,6)|
|---:|---:|---|---|
|18|1282673|1.27347,.83375,.89278|1.07885,1.01236,.88674,.94747,1.03055,.98107,1.06297|
|20|5727794|1.24228,.85148,.90624|1.10994,1.01244,.93399,.94153,1.00278,.95681,1.04251|
|22|25301482|1.21616,.84730,.93653|1.12937,.99509,.96313,.95279,.98587,.94341,1.03034|
The slow/oscillatory approach is consistent with archive observations, not evidence of a value-set density result. Code:
```python
def replay(k):
    X=2**k
    g=[1]*X
    for v in range(1,X):
        m=v//2
        g[v]=g[m]+(m+m%2 if v%2==0 else 0)
    r3=[0]*3;r7=[0]*7
    for u in range(int(X**.5)):
        for v in range(u,X//(u+1)):
            H=(u+1)*(v+1)+g[u]*g[v]-int(u%2==v%2==0)
            if H<=X:
                r3[H%3]+=1;r7[H%7]+=1
    return r3,r7
```

## Three recovered niche roots and peer bridge
* [March16 KP S116n32](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50): von Staudt chain 1,2,6,42,1806 and sigma=2n+phi. The 3,7,43 factors are coupled by a common divisor-register; here the common parity bit explains why 3 and 7 local factors cannot be multiplied after averaging. Numerical echoes are not identification of the two theories.
* [June22 Codex S87c](https://github.com/eliottcassidy2000/math/commit/80df8573da8497b38941dae0108a73b08bc4da35): formal LRC cover-box measure bound from disjoint cells. The conditional digit cylinders provide an exact disjoint measure/capacity bank, with boundary estimates rather than an independence guess.
* [July09 KP S106](https://github.com/eliottcassidy2000/math/commit/5f469c4b00de63af969446e032fd13460d7a61f5): formal drift-controlled near-AP separation, residual tight window. The harmonic sum vs diagonal subtraction is an analogous scale-separation: far branches give the log term but the comparable-size window pays the entire second-order subtraction.
* Germain's S195 factorial Smith observer reads full cover coordinates; Cauchy's S20 marked spectral orbit loses the Hamilton split. Both reinforce why the bit e(u)e(v) must stay as a physical shore label before doing local arithmetic. The surviving task is not to tune the marginal distribution but to obtain pair-collision/absence bounds at *specific* odd targets, ideally from a marked physical certificate. Chan-Pak remains open.
