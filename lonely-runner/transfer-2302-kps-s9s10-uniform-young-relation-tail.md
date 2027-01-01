# Transfer 2302 — uniform absolute relation tails without a support-six assumption

## Source and historical correction
The exact archived [S9/S10 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1151-from-kind-pasteur-2026-06-19-kind-pasteur-2026-06-19-s9s10.md) identifies the free harmonic-coordinate envelope as a remaining obstacle and suggests a successive-minima count. Its full support-six premise is not true. The author's own later [alert MSG-1159](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1159-from-kind-pasteur-2026-06-19-alert-thm-538-support-6-floor.md) explicitly corrects the missing zero-coordinate factors and confirms that genuine support-three AP relations contribute. We credit that correction. The new theorem below gives the exact general support-two kernel and, independently of the disputed support floor, a uniform absolutely convergent relation tail by discrete Young convolution. It removes a convergence obstacle, not the actual extremal inequality.

## 1. Full signed kernel and literal support-two factors

Fix r positive distinct integer speeds e=(e_1,...,e_r) and zero anchor. For T subset of sectors {1,...,6}, put F_T(x)=1-Σ_{j in T}1_[j/7,(j+1)/7)(x) on the circle. The cover measure is the inclusion-exclusion sum of integrals of prod_i F_T(e_i x). Its full Fourier kernel is

    K_r(n)=Σ_T (-1)^|T| prod_i hat F_T(n_i).

The zero term is M7=Σ_t (-1)^t C(6,t)(1-t/7)^r. Write B(a)=integral_0^{1/7} exp(-2π i a x) dx and ζ=exp(-2πi/7). For a nonzero index a with 7 not dividing a,

    hat F_T(a)= -B(a) Σ_{j in T} ζ^{a j},

whereas hat F_T(0)=1-|T|/7. A nonzero multiple of seven has zero coefficient. In a genuinely visible support-two vector n=(a,b,0,...,0), let z=r-2 and S=6 if a+b=0 mod7, S=-1 otherwise. For T of size t, the sum of the diagonal sector-pair terms is S*C(5,t-1), since Σ_{j=1}^6 ζ^{(a+b)j}=S. The off-diagonal sector-pair sum is (1-S)*C(4,t-2), because both nonzero residue root sums are -1. Thus

    K_r(a,b,0,...,0) = B(a)B(b) / 7^z *
      Σ_{t=0}^6 (-1)^t (7-t)^z *
           [ S C(5,t-1)+(1-S) C(4,t-2) ].

Out-of-range binomial coefficients are zero. The two weighted sums have the exact Stirling-number forms

    D_z = -5! Σ_{j=5}^z C(z,j) Stirling2(j,5),
    E_z =  4! Σ_{j=4}^z C(z,j) Stirling2(j,4).

Indeed substitute u=t-1 or t-2; the finite differences act on (1+v)^z at v=0,...,5 or 4, then expand by the binomial theorem. Hence D_z<=0,E_z>0 for z>=4. If S=6 the scalar factor 6D_z-5E_z is strictly negative; if S=-1 the factor -D_z+2E_z is strictly positive. Since B(a),B(b) are nonzero, the kernel is nonzero in EVERY such visible pair for r>=6. In particular, at r=7 (k=8), D_5=-120,E_5=360, so the exact coefficient factors are -360/2401 or +120/2401 after division by 7^5. Distinct speeds 2 and 1 yield the literal AP relation (a,b)=(1,-2), whose full kernel equals (120/2401)B(1)B(-2), nonzero. This is a support-two relation between distinct speeds, not an artificial equality-of-speeds vector. These are signed coefficient factors; they do not assert an ordering of the real parts of B(a)B(b).

Thus the genuine active-coordinate inclusion-exclusion floor cannot justify dropping low-support terms from the full relation sum. The zero-coordinate dependency matters at every support-two relation of this sort.

## 2. Uniform absolute tail theorem
Let L(e)={n in Z^r:Σ e_i n_i=0}. For any support of size s>=2, first ignore the 7-visibility filter (which can only decrease the absolute bound). On the integer line define f_i(m)=1/|n| when m=e_i n for nonzero integer n, and f_i(m)=0 otherwise. Its ℓ^p norm is (2ζ(p))^(1/p), independent of e_i. The sum of prod_i 1/|n_i| over the support relation is the convolution of these nonnegative functions evaluated at 0. This encodes the exact relation into a one-dimensional convolution before taking the absolute bound.

For R>=1, restrict to a tail where some |n_i|>R and take the union over the s choices of that index. For the distinguished tail factor choose exponent t=max(2,log R); for every other factor choose

    p = (s-1)t / ((s-1)t-1).

Then 1/t+(s-1)/p=s-1. The generalized discrete Young inequality bounds the convolution at zero by the product of these norms. This can be obtained iteratively from the usual two-factor Young inequality (Hölder on each convolution followed by summation); the resulting last factor is an ℓ-infinity norm. In particular,

    ||f_tail||_t <= [2 R^(1-t)/(t-1)]^(1/t) <= 2e/R,
    ||f||_p <= [2(1+1/(p-1))]^(1/p) = [2(s-1)t]^(1/p).

The first bound uses the integral test for the reciprocal tail, the latter ζ(p)<=1+1/(p-1). Also R^(1/t)<=e by the choice of t. Consequently, uniformly over every list of positive speeds,

    Σ_{relation on support s, max|n_i|>R} prod_i 1/|n_i|
       <= (2e s /R) [2(s-1) max(2,log R)]^(s-1).

No successive-minima hypothesis, bounded metric spread, large covolume, or stability of a relation pattern is needed for this convergence estimate.

For the seven-sector problem, |hat F_T(n)|<=min(|T|,7-|T|)/(π|n|)<=3/(π|n|)<1/|n| at nonzero n, using either T or its complement and the exact single-interval Fourier integral. Zero coefficients are bounded by 1. There are 64 subsets T. Support one cannot occur in a nonzero actual relation (all speeds positive). Hence the full kernel tail satisfies

    Σ_{n in L(e), max|n_i|>R} |K_r(n)|
       <= 64 Σ_{s=2}^r C(r,s) (2e s/R)
                         [2(s-1) max(2,log R)]^(s-1).

This is a uniform O_r((log R)^(r-1)/R) bound. It proves absolute convergence, including all nonvanishing lower supports, and the free harmonic coordinate divergence in the source is no longer an obstruction. Its constants need not be small on moderate R; it establishes convergence, not a cap bound.

For a completely rational illustration, take r=7, t=40 fixed and R=2^80. The exact tail-factor bound is <=R^(-39/40)=2^-78 since 2/(t-1)<1. Then the full tail is at most

    64 Σ_{s=2}^7 C(7,s) s[80(s-1)]^(s-1)/2^78
      = 2688916130964105/147573952589676412928
      < 1/10000.

This huge cutoff is not advertised as practical. [Transfer 2301](https://github.com/eliottcassidy2000/each-problem/commit/d2f1a6fc694ab3f3bacdbae6a682d392f96fcfdf) gives a much smaller visible-cube certificate for relation-free charts; the present theorem is stronger in a different way, controlling the absolute full Fourier tail for all charts.

### Justification of the exact Fourier identity
Convolve each F_T with the ordinary positive Fejér kernel of degree N. It stays between 0 and 1 and converges at every nonwall point. Each e_i is a nonzero integer, so x hitting any wall of any row is a finite, measure-zero set. Dominated convergence applies to the finite product along the actual integer-speed orbit. For a finite Fejér product the integral is exactly the finite relation sum, with weights prod_i (1-|n_i|/(N+1))_+. These weights are bounded by 1 and converge to 1 at every fixed n. The absolute relation summability just proved (also separately for any F_T) allows passing to the limit. Thus the full signed kernel identity, INCLUDING support-two onward, is justified with uniform absolute convergence of the tail. This avoids an uncontrolled exchange of conditional infinite sums.

## 3. An effective global maximum procedure (no claim of a practical finite census)
For fixed r, the global supremum of the cover measure over all sorted distinct positive integer speeds is a computable real. Choose a finite R large enough that the explicit uniform tail is below a requested approximation error. Enumerate all assignments of signs -1,0,+1 to the finitely many values Σ e_i n_i for nonzero integer n in [-R,R]^r. A sign assignment is realizable by distinct positive integer speeds iff the corresponding rational linear feasibility problem is feasible:
e_1>=1, e_{i+1}-e_i>=1, n·e=0 for the prescribed zeros, ±n·e>=1 for the prescribed signs. Indeed integer speeds satisfy these exact inequalities, and a rational feasible solution can be multiplied by a positive common denominator to make it integral without altering any sign. Rational feasibility and witness extraction use elementary finite linear elimination; all constraints are rational. The zero-relation subset determines the finite Fourier sum completely, independent of the particular representative speeds. Compute each finite sum to certified precision (finite elementary complex constants, paired conjugates), maximize over the realizable sign assignments, and use the uniform tail to enclose the true supremum. Both upper and lower bounds follow because every realized cell has an actual speed representative.

Consequently any *strict* separation from a proposed rational cap is decidable in the limit by a sequence of increasingly precise finite enclosures (if the actual supremum equals the cap, this procedure need not terminate). If the supremum exceeds the cap, a realizing sign cell eventually also yields an explicit integer-speed counterexample. If the supremum is strictly below the cap, an upper enclosure eventually proves it. This is not a claim that the S9/S10 numerical evidence supplies the strict gap. The method is extraordinarily expensive, and reduces the convergence issue rather than asserting an unexecuted bounded-core census as a theorem.

The proof uses the exact single-speed arithmetic, the marked relation observer, and a discrete convolution inequality. It complements rather than replaces the later far-element occupancy recursion. The archived THM-538 correction and the open extremal cap obligation remain in force; unrestricted LRC(14) is not proved.

Independent audit confirms finite-difference coefficients, absolute convolution tail, exact rational example, Fejér identity and the rational-sign feasibility/supremum procedure. The prior alert receives priority for identifying the original support-floor error.
