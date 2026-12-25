# Transfer 680–682: physically realized local OCF functions and adaptive lower bounds

The [formal p-adic evaluation theorem](https://github.com/eliottcassidy2000/each-problem/commit/a086bdfe356ed66151fcc167eca61088ca050c08) gives exactly r−1 paid queries for bounded-degree polynomial functions with constant term 1, but its monic adversary was not a physical tournament polynomial. Here actual tournaments realize a whole coefficient neighborhood, yielding the exact adaptive lower bound at high enough precision for fixed degree. Their order may grow with precision; this is not a claim for a fixed order or a minimal number of vertices.

## Physical linear factors modulo every prime power

Take a transitive ordered core and add one apex. Write O for a core vertex beaten by the apex, I for one that beats it. Every directed cycle uses the apex, so the OCF polynomial is 1+mz. An ordered O-I pair i<j contributes one odd cycle if j=i+1 and 2^(j−i−2) if j−i≥2: paths through the transitive gap have even interior size. Choose the core word (O^L I^L)^t. A single matched block contributes ((2^L−1)^2+1)/2. Across two distinct blocks (in the order in which cycles are possible) the contribution is (2^L−1)^2 times a nonnegative power of 2, by summing the geometric distances; the minimum distance for a crossing between distinct blocks is 2L+1.

For p=2 and precision a, take L≥a. Each block contributes 1 modulo 2^a, and every cross-block term is 0. For odd p take L with 2^L≡1 mod p^a, e.g. the multiplicative order. The within-block coefficient is then 1/2 mod p^a, and the cross-block terms are zero. Choosing t between 0 and p^a−1 realizes **every** λ mod p^a as an actual coefficient of 1+mz≡1+λz. The case t=0 can be taken as a singleton. Ordinal join multiplies OCF polynomials, since no directed cycle crosses its ordered component boundary. Thus every product of d desired linear factors with constant terms 1 is physically realizable modulo p^a, with OCF degree at most d.

## A whole physical coefficient neighborhood

Let P₀(z)=∏_(i=0)^(d−1)(1+i z), and let e=v_p((d−1)!), for d≥1. If P has integer coefficients, degree ≤d and constant 1 and P≡P₀ coefficientwise modulo p^(2e+1), then P is physically realizable mod p^a. To see this, reverse the polynomial: R(X)=X^d P(1/X) is monic, and the base has roots −i. At −i the base derivative valuation is e_i=v_p(i!(d−1−i)!)≤e. The congruence perturbation preserves that derivative valuation and gives v_p(R(−i))>2e_i. The strong Hensel criterion provides a root within valuation >e_i of −i. These roots are distinct: v_p(i−j)≤e_i and ≤e_j, so the neighborhoods cannot overlap. The degree-d monic polynomial therefore splits into d linear factors over Z_p. Reverse and reduce the factors modulo p^a, then use the physical join construction.

## Adaptive evaluation consequence

For queries at z=p^b t, b≥1, let w_j=bj+v_p(j!). Write s=2e+1. Define r'=min(d+1, first j≥0 with w_j≥a−s) when a>s, and r'=1 otherwise. At least r'−1 paid queries are necessary on the physical subclass, even adaptively. Run any deterministic strategy on P₀. If it has queried m<r'−1 paid nodes z_i, perturb by p^s z∏_(i=1)^m(z−z_i). This is in the physically realizable neighborhood and has the same prior answers and constant. Its top finite difference at degree m+1 is p^s p^(b(m+1))(m+1)!, which is visible by m+1<r'. The same argument works for zero-error randomization with a fixed seed. The formal upper bound is r−1, r=min(d+1, first j with w_j≥a). Thus the two bounds coincide at sufficiently high precision, in particular when a>s+w_d: the exact physical query cost is then d. In the smaller-radius regime this statement leaves a precision-band gap. It does not prove that every optimal bank criterion for formal functions also classifies fixed banks on unrestricted physical polynomials.

## Three archive lenses

- [680: conflict-aware OCR moments](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). Correct overlaps require actual directed compatibility. Here the corresponding concern is whether a formal perturbation is physically realizable, handled by the apex construction rather than inferred from coefficients.
- [681: the exact two-size plateau](https://github.com/eliottcassidy2000/math/commit/4242049577c4e48376c18697396d76838d82ab85) records OCR(7)=OCR(8)=120/131; equality at two sizes does not justify its asserted asymptotic plateau.
- [682: V-shaped correction](https://github.com/eliottcassidy2000/math/commit/86bc95633d565b980dfa516a8457601a92d9d299) explicitly overturns extrapolation from the two equal early values; its corrected n≥9 values are sampled rather than a proof of a limiting OCR law. A finite receipt and an asymptotic claim must be distinguished.

Next: reduce the coefficient precision tariff, or realize adaptive witnesses without allowing the physical order to grow. No general Hamilton extremal theorem or prime adjacency result follows.
