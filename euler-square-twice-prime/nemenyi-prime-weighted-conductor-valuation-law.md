# Prime-weighted conductor valuation law on fixed Euler rays

**Status: unconditional deduction from Kai's Mitsui prime-element theorem, for fixed squarefree d=3 mod 8.** No pointwise assertion for individual f or varying d, and no proof of the full Euler conjecture.

Let K=Q(sqrt(d)), chi the quadratic character of discriminant 4d, h its ideal class number and R its regulator. Fix 0<lambda<mu<sqrt(d). In F<f<F+H, with f odd, count positive odd a in lambda f<a<mu f with (d f^2-a^2)/2 prime. Denote the resulting count by R_d(f). For sufficiently small c(d)>0 take F exp(-c sqrt(log F))<=H<=F. Then

    W = sum_f R_d(f) ~ (mu-lambda)/(4 L(1,chi) log F) * integral_F^(F+H) t dt.

For every fixed odd modulus m and residue r, the proportion of W with f=r mod m tends to

    (1/m) product_(q|m) [(1-rho_r(q)/q)/((1-1/q)(1-chi(q)/q))],

where rho_r(q)=1 if q|r or q|d, and 1+chi(q) otherwise. All limits are uniform over these H for fixed parameters.

In particular prime-representation-biased conductor valuations at any finite bank of odd primes become independent, with exact tail

    Prob(v_q(f)>=k) = 1/[q^(k-1)(q-chi(q))]   (k>=1).

This differs from the ordinary integer tail q^(-k). The complete asymptotic squarefree-conductor share of W is

    product_(q odd prime) (1-1/[q(q-chi(q))]) > 0.

More generally the k-free share for fixed k>=2 is the same product with q replaced in the first factor of its denominator by q^(k-1). This is a theorem about weighted representations, not the fraction of conductors represented.

## Proof of first moment and residue factor

Source: Wataru Kai, Notes on Mitsui's Prime Number Theorem with Siegel zeros, Theorem 3.1.1, https://arxiv.org/pdf/2209.11816#page=10 . Use fractional ideal J=(2,1+sqrt(d)) of norm 2, not a principal generator assumption. For alpha=a+f sqrt(d) odd a,f, norm alpha is negative and congruent 6 mod 8, hence v_J(alpha)=1. Prime elements of J in the two-dimensional convex trapezoid specified above have (alpha)/J prime; their norm divided by 2 is the desired positive prime or a square of an inert rational prime. The latter contribute O_d(F) elements: norms restrict that prime to O_d(F), and each ideal has O_(d,lambda,mu)(1) associates in the bounded archimedean-ratio interval.

Work modulo q_0=(2m)O_K, with m fixed odd. For any a,f odd and prescribed coordinates mod m, the pair of coords determines exactly two classes modulo (2m)J: the quotient (2m)O_K/(2m)J has order two. Both classes generate J/(2m)J iff gcd(a^2-d f^2,m)=1. For fixed f=r mod m the number of admitted a mod m is A=m product_(q|m)(1-rho_r(q)/q); therefore the number of generator classes is 2A. Meanwhile phi_K((2m))=2m^2 product_(q|m)(1-1/q)(1-chi(q)/q), including ramified odd primes with chi=0. The additive embedding Jacobian is 2sqrt(d). Kai's coefficient is w_K/[N(J)*phi_K(q_0)*2^2*hR]=1/[4 phi_K(q_0)hR]. Hence the weighted sum with weight log p is asymptotic to
    A sqrt(d)/(hR phi_K(q_0)) * (mu-lambda) integral_F^(F+H) t dt.
The fixed modulus exceptional-zero term is negligible because the norm is uniformly comparable to F^2. The error O_d,m(F^2 exp(-c0 sqrt(log F))) is o(FH). As log p=2 log F+O_(d,lambda,mu)(1), division gives the count. For m=1 use A=1, phi_K((2))=2 and L(1,chi)=hR/sqrt(d). Taking the ratio gives the stated residue formula. The character-weighted root count in that formula is local, not an assumed independence of primes for a single conductor.

For a fixed prime power q^k, the unit-norm pair count modulo q is (q-1)(q-chi(q)). Of these exactly q-1 have f=0, and higher-digit lifts are unconstrained. Thus the valuation-tail law follows, with finite-bank independence by CRT. For q=3 and 11 the tails differ by whether they split in K, rather than by the old square-gap exception. Example d=3: chi(3)=0, chi(11)=1; Pr(3|f)=1/3 and Pr(11|f)=1/10. For d=11: chi(3)=-1, chi(11)=0; Pr(3|f)=1/4 and Pr(11|f)=1/11.

## From fixed local bank to exact infinite k-free share

The standard one-dimensional upper-bound sieve on the a interval gives
    R_d(f) <<_d F G(f)/log F,
    G(f)=product_(q|f,q odd)(1+1/(q-2)).
Indeed away from d and f the root probability is (1+chi(q))/q, at q|f there is just one root; fixed character Mertens supplies the dimension-one baseline, and the displayed factors upper-bound each replacement. For all sufficiently large F the norms are of order F^2, so all primes counted pass the small-prime sieve. Expand G as sum_(b|f) g(b), with g squarefree multiplicative, g(q)=1/(q-2)=O(1/q). Then sum_b g(b)/b converges, and sum_(b<=2F) g(b) << log^C F.

For any q^k, sum_(f in interval,q^k|f) G(f) << H/q^k + log^C F, since
    sum_b g(b)/lcm(b,q^k) <= q^(-k)(1+g(q)) product_(p!=q)(1+g(p)/p).
A union bound over q>Y with q^k<=2F thus costs << H/Y^(k-1)+F^(1/k)log^C F. After weighting by F/log F and dividing by W this is O(1/Y^(k-1))+o(1), uniformly over the specified H. Fixed-bank CRT limits now give the claimed entire Euler product by first F->infty, then Y->infty. The same argument shows a positive fraction of all odd conductors in these windows are squarefree and have >>_d F/log F prime representations: the restricted first moment has a positive share and sum_f R_d(f)^2 << H(F/log F)^2 by the identical divisor expansion for G^2 and Cauchy-Schwarz. This last conclusion still does not eliminate exceptional conductors.

## Exact local replay

For d=3,11,19,35,43,51,59,67; q=3,5,7,11,13,17,19 and e<=3 with q^e<=1000, enumerate every pair (a,f) mod q^e with a^2-d f^2 nonzero mod q. For each 1<=k<=e verify count(q^k|f) * q^(k-1)*(q-chi(q)) = total. All 240 equalities passed. The archimedean theorem itself is cited, not computationally replayed.

## Archive return

- Session74 bracket arithmetic at math pin 7f04d85d9a8881722055cd72d0c50defb4569941, 05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md: actual weighted local residues and prime-power zero strata, not bare squareclass support.
- Same pin research/square-sum-2311-sharp-pell-bridge-only-prime-scale.md: fixed physical Pell seam and infinitely many composite scales; here the physical conductor receives a representation weight, not a Pell-prime extrapolation.
- Same pin 05-knowledge/results/liouville_mobius_eleven_20261027/README.md: the Möbius exclusion guard has more state than the Liouville sign. The infinite squarefree product here requires a separate uniform large-prime-square cutoff, not just local signs.

The prime-element theorem pays for fixed fields and pooled conductors. A uniform individual-conductor prime extraction remains open.
