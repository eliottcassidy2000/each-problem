# Every odd bracket denominator has an exact conductor / class-number decomposition

Weil transfer 272/5415, index 4917, [main S74](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S74.md), [arithmetic report](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md). The archive gives the prime-power weighted square sum and a brute CRT formula at composite q. We eliminate the full CRT enumeration using a positive divisor-stratified formula for every odd q, with a class-number sign consequence.

For odd q>=3 write q=prod p^e, Z=prod p^floor(e/2), H_p=ceil(e/2), A_p=sum_(j=0..H_p-1)p^j, and B_p=p^floor(e/2). For each nontrivial squarefree d|rad(q), let chi_d be the Jacobi character modulo d and S(d)=sum_(a=1..d-1) a chi_d(a). Define
```
W_q(d)= product_(p|d) A_p *
        product_(p|q,p not|d) [(1-chi_d(p)) A_p + chi_d(p)^e B_p].
```
Then, with R_q=sum_(x mod q)[x^2]_q,
```
R_q/q = (q-Z)/2 + sum_(d|rad(q),d>1) W_q(d) S(d)/d.           (1)
```
For squarefree q all W_q(d)=1. In general all the weights are positive. Thus the weighted defect is *never positive*, and it is strictly negative iff some p|q is 3 mod 4. In particular the exact integer bracket survival count of the archive, C_q for multiplier q/(q-1), is
```
C_q=(16q^2-27q+8)/3 + Z + 2 sum_(d|rad(q),d>1) W_q(d) S(d)/d.
```
No claim about primes distributed inside these integer intervals follows.

**Proof of (1).** Partition source roots x by each valuation. If j=v_p(x)<H_p, call the slot active and set g_p=p^(2j), t_p=p^(e-2j); otherwise set g_p=p^e,t_p=1. Let g=prod g_p, t=q/g, so x^2 maps to g*a with a unit mod t, except t=1 gives zero. By the square map on odd prime powers, every active slot has p^j(1+chi_p((g/g_p)a)) choices, since the unit square equation has two roots when the Legendre symbol is +1 and none otherwise, each root lifting p^j times to the original precision. The inactive slot has B_p choices. Put U=prod active p^j times prod inactive B_p. Expanding the product of the factors 1+chi gives summands indexed by squarefree divisors d of rad(t). For p|d the coefficient twist is chi_p(g/g_p), which together multiply to prod_(p not|d) chi_d(p)^v_p(g): all the g_p exponents for active p|d are even. Thus active p not in d contributes twist 1; inactive p not in d contributes chi_d(p)^e.

Weighted unit sum for the trivial character is t phi(t)/2, by pairing a with t-a (t>1 odd). For d>1, first extend chi_d periodically from modulus d to t, then remove primes dividing t but not d using inclusion-exclusion. This gives exactly
```
sum_(a mod t, (a,t)=1) a chi_d(a)
    = (t/d) S(d) product_(p|t,p not|d)(1-chi_d(p)).
```
Indeed before removal the sum is (t/d)S(d) because the character has zero period mean. Removing multiples of a product k of the extra primes gives (t/d)chi_d(k)S(d). Adding the signs gives the product.

Normalize by q: g/q=1/t. The trivial summands contribute half the number of nonzero-square source roots, i.e. (q-Z)/2, because the number of roots in each stratum is exactly U phi(t) (summing nontrivial characters over units yields zero). For each fixed d>1 sum independently over local valuations: p|d must be active, giving A_p. For p not in d, the active contributions give (1-chi_d(p))A_p, and the inactive contribution is chi_d(p)^e B_p. Their product is W_q(d). This proves (1) including all nonunit axes.

**Class-number sign.** For d=1 mod4, S(d)=0 by pairing a,d-a since chi_d is even. For d=3 mod4, -d is a negative fundamental discriminant and chi_d is its primitive quadratic character. The classical [Dirichlet class number formula, Schuetz lecture notes Theorem 7.5.4](https://janschuetz.perso.math.cnrs.fr/lehre/ANT.pdf) gives S(d)/d=-h(-d) for d>3, and direct evaluation gives S(3)/3=-1/3 (the extra units account for the factor). For p not in d with chi=+1 the weight is B_p; when chi=-1 it is 2 A_p+(-1)^e B_p>0 since odd e has A_p>=B_p. Hence every nonzero character correction is negative. If some p|q is 3 mod4, d=p already gives a strict term; if none are, all d=1 mod4. The class-number interpretation is classical, and the new calculation here is the exact all-modulus combination of the positive weights. Substituting R_q into the archive's universal floor formula (T_q=q(q-Z)-R_q) gives C_q.

**Specializations.** For q squarefree the omitted-character slot factor is (1-chi)+chi=1. Thus all nonunit corrections collapse to one copy per nontrivial squarefree conductor, rather than multiplying local unit means. At q=341=11*31, the d=11,31 contributions are -1,-3 and d=341 is even: R_q/q=170-4=166, R=56,606, C_q=617,092. At prime powers, W=A_p agrees with the inherited geometric multiplier; the formula is not merely the product of the prime-power weighted sums. For example q=45 gives R=840, C=10,396; q=99 gives R=4,422, C=51,380; q=225 gives R=22,650, C=267,984; q=363 gives R=61,952, C=699,504.

**Finite-exact replay:** every odd q=3..4001, 2,000 moduli. Compute direct R by modular squaring, evaluate Jacobi sums S(d) by integer reciprocity for all nontrivial squarefree divisors, and compare q times (1) in integers (d divides q). All 6,526 conductor terms, all 2,000 totals matched. The test did not assume the sign or use numerical class-number approximations.

Archive lenses: [original 2,3,11 odd-square bracket cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/procgen_numerology_20260923_odd_square_brackets.md), [pairing ladder and square-sum boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/procgen_brackets_20260924_pairings_transitions.md), [341 conductor strata and discarded axes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_clock_tournaments_20261021/session24-arithmetic/README.md). The peer [conductor fiber energy](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) separates each named conductor before summing a global energy. Here the axis cancellations are exact in each signed character coefficient and leave a positive weight. The integer survival count is now explicit for all odd q; prime count and actual Collatz descent are separate open predicates.
