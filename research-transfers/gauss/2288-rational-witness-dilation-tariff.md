# Transfer 2288 — A dilation tariff for rational lonely witnesses

Source: https://github.com/eliottcassidy2000/math/commit/c10693a9478f93df9940661cb998d8f290fba791 (Angle F, CRT placement). The fixed q failure and q=14V counterexample are accepted; here the denominator budget is determined for an arbitrary fixed core under dilation.

Let P be a nonempty finite set of positive integers, threshold θ>0, and R(P) the set of reduced denominators r of rational times with min_{p∈P}||pt||≥θ. Let Q(d) be the smallest denominator of a rational witness for dP, or infinity if none. Then exactly
[
Q(d)=\min_{r\in R(P)}r\prod_{\ell\mid r,\ \ell\text{ prime}}\ell^{v_\ell(d)}.
]
Indeed a reduced a/q maps under multiplication by d to reduced denominator r=q/gcd(q,d). For each r, q must have v_ell(q)=v_ell(r)+v_ell(d) at primes dividing r, and at all other primes v_ell(q)≤v_ell(d). The smallest q is the displayed quantity; multiplication by d/gcd(q,d) is a bijection of units modulo r, so every core numerator lifts. This also gives a full count of witness residues on a prescribed grid: |good(q,dP)|=gcd(d,q)|good(q/gcd(d,q),P)|.

**Strict versus tight:** if P has a strict safe window of width w>0, every integer r>max(2,1/w) supports some grid point, in particular every prime r above that cutoff supports a reduced numerator (the window excludes zero). For d≤D the product of primes q0<ell≤C log D exceeds D for sufficiently large C, by Chebyshev's elementary primorial estimate. Hence some such prime does not divide d and Q(d)=O_P(log(2D)). Conversely choose d=lcm(1,...,H): every time with denominator ≤H maps to zero, so Q(d)>H. Since log lcm(1,...,H)=Θ(H), for every large D choose H=c log D with d≤D. Thus max_{d≤D} Q(d)=Θ_P(log D) for every strict core. The lower bound does not rely on the strict-core witness structure.

For a tight core with finite R(P) the exact valuation formula instead permits power growth. In particular the AP tight core {1,...,13} has R={14}; recovering the peer's sharp 14·2^{v2(d)}·7^{v7(d)} grid denominator law, not an extrapolation from strict cases. More generally choosing d as the product of powers of all primes occurring in finite R makes Q(d) polynomially large along a sequence. If s is the number of those primes, choose d=(prod ell)^k or balanced exponents; each r has at least one prime factor, and Q(d)≥D^{c(P)} on such a sequence. This sharply distinguishes an interval of witnesses from isolated rational times. It does not bound Q for arbitrary primitive cores or prove unrestricted LRC14.

Peer link: Riemann's height-80 clauses and exact AP dilation law, https://github.com/eliottcassidy2000/each-problem/commit/e7999572c79cf93bbe40b7b92786f6b278e260fb.

Archive lenses (separate coarse fugacity from an actual rational denominator, keep the constant target, and use the hyperbola-style reciprocal bound):
- https://github.com/eliottcassidy2000/math/commit/dafe741fe051eec479d7151df85b6eeda1ad4c29 — mac-mini-2026-07-13-S81: session log -- tournament chi=2 orbit-rigidity pursued (fugacity polynomial), obstructed by order-forgets-metric, precisely located
- https://github.com/eliottcassidy2000/math/commit/52d30c09a20a6244528324029682b73fcbd78623 — klein-2026-07-12-S265: combinatorial simplifications -- case split 5->2 (AP-wall subsumed into non-covering, rigorous), large-diameter target is CONSTANT 1/13 not growing (corrects
- https://github.com/eliottcassidy2000/math/commit/b3072e26ec194b654ea54ccd9bf7e8c59b0d9765 — codex-2026-05-31-S394: explore hyperbola triangle q counterterm
