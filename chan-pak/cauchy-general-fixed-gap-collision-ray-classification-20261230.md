# The only infinite fixed-gap collision rays in a common odd-height prefix bank

Generalizes the [h=11 anti-coalescence proof](https://github.com/eliottcassidy2000/each-problem/commit/06993348aecdaeee8731cd72d685b13f79dc89fa) and [exact gap compiler](https://github.com/eliottcassidy2000/each-problem/commit/8ae09c869f735ed859a2770632219481d31fecdd). Hardy's [common-suffix analysis](https://github.com/eliottcassidy2000/each-problem/commit/be5bf33654a5ef96ebd0480c1fb624e27a38b0e0) handles the opposite extreme of distant equal suffixes. Here classify every possible infinite family at one fixed shift in the recurrence itself.

Let h be positive odd, finitely many distinct positive integer R_i, fixed integer e_i, and F_i(n+1)=h f(n)+R_i(n+1)-e_i((n+1) mod2) with the same f recurrence. For d>0 every pair F_i(n+1)=F_j(n+d+1) belongs either to a finite exceptional set with n=O_{bank}(d^2), or to one of the following exact rays.

## 1. Within one root

The shift must be d=3T, T=2^j, j>=0. Write v=2w+1, w>=0, and delta=w mod2.

For j=0 a ray exists exactly if
[
h(3w+\delta)=3R_i+e_i.
]
Its parameters are n=2^ell v-2, m=n+3, ell>=3.

For j>=1 choose 0<=r0<T. The exact condition becomes
[
h(3w+\delta)=3h(T-1-\operatorname{rev}_j(r0))+h\mathbf1_{r0<T/2}+3R_iT.
]
The equality then holds at n=T(2^ell v-2)+r0, m=n+3T for every ell>=3. For fixed T,r0 the condition admits at most one nonnegative w since 3w+(w mod2) increases strictly. It is impossible if h does not divide 3R_iT; since h odd this is equivalent to h not dividing 3R_i.

## 2. Across different roots

The shift must be d=1 and R_j=R_i-h (the root at the larger parameter has the smaller R). The exact condition is
[
R_j-e_j=h(3w+\delta).
]
Then n=2^ell(2w+1)-1, m=n+1 for every ell>=2. Again the condition admits at most one nonnegative w. No other cross-root infinite fixed-shift ray exists. This classification concerns the recurrence parameter triples; additional realizability as rooted tournaments must be checked separately.

## Proof

Use the same dyadic splice as before, B the least power of two strictly larger than d, n=Ba+r, 0<=r<B. The slope and intercept S_i,C_i are defined in the h=11 proof with general h,R_i,e_i. A common-block equality has nonzero slope: slope equality requires B(R_j-R_i)=h(rev(s)-rev(r)). Coprimality of B,h implies R_j-R_i is a multiple of h, but |rev(s)-rev(r)|<B then gives R_i=R_j, hence i=j and r=s, impossible for d>0. Since C_i=O_{bank}(B), any collision here has a=O_{bank}(B).

Across a carry, m=B(a+1)+s. For even a the coefficient Delta-h/2 is a half-integer and nonzero, again a=O(B). For odd a, write a+1=2^t(2w+1), t>=1. The coefficient on a+1 is A-3h/2^{t+1} with A=Delta+h integer; the remaining term is O(B). For nonzero A this coefficient is bounded away from zero by a constant depending only on h: when 2^{t+1}>6h its magnitude is at least 1/2, and otherwise a nonzero odd numerator over denominator <=6h gives at least 1/(6h). Thus these ordinary collisions satisfy n=O(B^2)=O(d^2) uniformly, without restricting t experimentally.

The sole exceptional case A=0 requires
[
B(R_j-R_i)=h(\operatorname{rev}_k(s)-\operatorname{rev}_k(r)-1).
]
The right-hand factor lies in [-B,B-2], so using gcd(B,h)=1 there are only two options.

* R_j=R_i-h: the factor must equal -B, hence r=B-1,s=0,d=1,B=2. Direct substitution gives Delta=-h, K-Delta=R_j-e_j; the equation in v=2w+1 becomes -3h v+2(K-Delta)+h(3-2delta)=0, exactly the cross-root condition.
* R_j=R_i: then i=j and rev(s)=rev(r)+1. Reversing the carry through ell0>=1 trailing ones forces r=B-2T+r0,s=T+r0, d=3T, T a power of two. Since B is the least power >3T, B=4T. Put A0=2^ell(2w+1) so n=T(A0-2)+r0,m=T(A0+1)+r0; odd a corresponds to ell>=3. From the binary recurrence,
[
f(A0+1)-f(A0-2)=-3w-\delta.
]
Indeed f(A0+1)=f(A0/2), f(A0-2)=f(A0/2-1)+A0/2, and the preceding carry identity yields the displayed difference. For j>=1 the common low suffix r0 contributes exactly 3(T-1-rev_j(r0))+1_{r0<T/2} to the difference of f values; the e term cancels because d even. For j=0 the f difference is already the displayed one, and the e contribution to F(m+1)-F(n+1) is +e_i because n even, m odd. These are precisely the two same-root conditions.

Conversely every indicated arithmetic condition cancels the exact carry equation for every indicated exponent ell. All other fixed-shift collisions satisfy the uniform quadratic cutoff, completing both necessity and sufficiency.

## Exact illustration and five-root consequence

The two classes genuinely occur as arithmetic recurrence families:
* h=3,R=3,e=3,w=1: n=3*2^ell-2 and m=n+3. At ell=3 heights are both 111; at ell=12 both 55299.
* h=3, (R_i,e_i)=(8,2), (R_j,e_j)=(5,5), w=0: n=2^ell-1,m=n+1. At ell=3 heights are both 67; at ell=12 both 32771.

Checked ell=3..12 by literal recurrence for both examples; no assertion that these arbitrary triples are realized prefix boards. The h=11 bank has no R_i-R_j=11 and h divides neither 3R_i nor any 3R_i+e_i, so it has no exceptional rays whatsoever. This explains why the earlier finite compiler succeeds uniformly in d rather than producing an infinite family.

Three archive lenses: [dyadic wedge intercept](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_dyadic_wedge_eleventh_exact_eventual_intercept_20261211.md), [exact independence via reflected bands](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md). The phenomenon is a truly exact dyadic ray associated to a signed 3-step or 1-step carry, rather than a mod-only approximation. Unrestricted integer coverage and distant-collision multiplicity remain open.
