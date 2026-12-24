# Pass 252 — all nonunit singleton deviations and signed denominator pairing

Source final-index3963, July17 death-star S36, [THM-942](https://github.com/eliottcassidy2000/math/commit/5272ea282da61edb3ec583e2ae0fb566e8d4b973): exact unit singleton deviation and dense-core fee completion. This transfer removes the unit hypothesis from the singleton arithmetic, without claiming the pair/higher deviation obligations or the LRC capstone.

## Exact count for every denominator

Take integer h>=2 and positive q,v. Safe band of a residue p is q<=2h(vp mod q)<=(2h-1)q (both endpoints included). Work on p=1,...,q-1. Let g=gcd(v,q), Q=q/g, and let r be Q modulo 2h with the zero residue written 2h. The safe count is g B_h(Q), where B_h(Q)=Q-2ceil(Q/(2h))+1. This remains valid at Q=1 (zero safe positions).

Indeed the map p -> vp mod q sends the full residue group onto the subgroup of multiples of g, every image repeated g times. Its zero image is never safe, so deleting p=0 changes no safe count. The quotient band has the inclusive integer endpoints ceil(Q/(2h)) and Q-ceil(Q/(2h)).

Define failure N_v(q)=q-1-g B_h(Q) and deviation D_v(q)=N_v(q)-(q-1)/h. Substitution gives

h D_v(q)=g(h-r)-(h-1).

Thus positive singleton deviation is possible exactly when 1<=r<=h-1 and g(h-r)>h-1. For unit v (g=1), this recovers -2+1/h<=D<=0. At h=7, this is -13/7<=D<=0. If Q is divisible by 2h then D=-g-(h-1)/h; if Q is congruent to h then D=-(h-1)/h, independently of g. For h=7, q divisible14, a positive deviation requires that g absorb the entire 7-power of q (since otherwise Q is a multiple of seven and r=7 or14).

For a finite speed collection, choose q along powers of 2h large enough to exceed every speed's valuation at every prime dividing 2h. Then Q is divisible by 2h for all speeds simultaneously. All singleton deviations are strictly negative, even if none of the speeds is a unit; g is the product of the speed's prime powers supported on 2h. This gives an explicit infinite favorable denominator family for the singleton rung, not for the full deviation sum.

## Exact opposite-denominator law

D_v is periodic in q with period P=2hv. Pair q with P-q interpreted in 1..P. Both gcd values agree, and the reduced residues are complementary unless both are 0. Consequently

D_v(q)+D_v(P-q) = -2(h-1)/h - 2g*1[2h divides Q].

This pair always has negative total deviation, and retains the precise extra charge from the ramified zero class.

For every residue-symmetric denominator bank under q -> P-q the mean singleton deviation is <=-(h-1)/h. For multiple speeds use common P=2h lcm(v_i); the same pairing holds term by term. The absolute size of a favorable individual nonunit deviation may grow with v, so the old uniform unit estimate is not valid individually for arbitrary nonunits.

## Closed mean and arithmetic multiplicativity

Over a full period (uniform positive denominators 1..P), the mean of D_v equals

-(h-1)/h - (1/(2h)) sum_(d|v, gcd(d,2h)=1) phi(d)/d.

Proof: put d=v/g. The gcd class occurs with probability phi(d)/v. Conditional on that class, Q ranges uniformly over units modulo d, extended to a full lcm(d,2h)-period. Nonzero complementary residues balance. The class Q≡0 mod 2h is possible iff gcd(d,2h)=1, and then has conditional probability 1/(2h) by CRT. Each such entry has extra deviation -g, giving the formula. The divisor factor is exactly product_(p^a||v,p not dividing 2h) [1+a(1-1/p)], by Euler's totient multiplicativity. In particular if v has no prime factors outside 2h, the mean equals the unit mean despite potentially large positive deviations in individual denominators.

This is a denominator-average identity, not a uniform assertion about every individual q or the singular-series pair correlations. In the archived signed debt sum the k=1 contribution is minus the sum of D_i; reflected denominator pairing and the power family give a nonnegative contribution there.

## Exact replay

For h=2..12, v=1..35, checked every q in one period 2hv. The raw multiplication table was compared for q<=150 (46,738 controls), the opposite-pair identity for all 97,020 denominators, and the mean formula for all 385 (h,v) pairs. All exact integer calculations passed; the check uses hD to avoid rational rounding.

## Cross-links

[Five-comb shifted numerator](https://github.com/eliottcassidy2000/each-problem/commit/1d22772228b25785d592e4325c6bb88faee9a6f1): an extra residue coordinate distinguishes exact phase feasibility. [Reflection quantile ledger](https://github.com/eliottcassidy2000/each-problem/commit/c1dcb75e7bfef3fac3edfe050dff375d84eff996): pairing is meaningful only before deleting named carrier data. Here the gcd reduction and the zero-residue class are the named charge. No inference between the Erdős matching and LRC singleton estimates is asserted.

Remaining: exact bounded pair deviations or a uniform higher-order correlation bound on a favorable denominator bank. The original THM-942's formal proof relates to the unit case; this transfer is an elementary proof, not a new Lean build.
