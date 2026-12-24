# S310: Eisenstein normal form for the complete neutral-tail fiber

Source [S310 neutral tails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session310_positive_clocks_20261113/NEUTRAL_TAILS.md). The archived strong A (order7) and B (order8) have Q_B=tQ_A and H=95. From the exact cycle-packing data,
```
P(t)=t^6+20t^4+60t²+14,
Q_A=tP, Q_B=t²P.
```
The new observation is that P is Eisenstein at 2: all nonleading coefficients even, constant14 not divisible by4. Thus P is irreducible in Q[t]. We can now classify the *possible SCC factorization of every realization of the entire polynomial*, not just the exhibited ordinal words.

Suppose Q_T=t^{2r}P^r, r≥1. Q is multiplicative over ordered strong components and monic integral for each. Singleton components contribute t. The archive's lowest-power law says a strong nonsingleton of odd order has ord_0 Q=1, and of even order has 2 (Hamilton odd cycle or an almost spanning odd cycle). Unique polynomial factorization therefore forces each nonsingleton component C to have
```
Q_C=t^s P^u, u≥1, s∈{1,2};
|C|=6u+s, H(C)=95^u.
```
Indeed u=0 would give H=1, impossible for a strong nonsingleton. Across all such components Σu=r. If the number of singleton components is l, then
```
l=2r−Σs.
```
In particular every strong component's H contains equal exponents of 5 and19; the factor 95^r cannot be split into independently chosen 5,19 carriers even though the scalar count alone allows it. Similarly no H=3 component is possible despite neutral divisibility at other evaluations. All SCC permutations and relocation of singletons preserve the full polynomial, so a realization with l singletons can expose exactly l actual trailing sites after a neutral reorder. No site count here asserts preservation of internally marked ports.

## Exact resource reduction
For each u≥1 let s(u) be the smallest s∈{1,2} for which a strong tournament with Q=t^s P^u exists; infinity if neither exists. We know s(1)=1. Define m(r)=min{Σ s(u_i): Σu_i=r}. Then the maximum attainable detachable trailing sites over the complete uniform-context fiber is EXACTLY 2r−m(r). The converse concatenates strong witnesses for a minimizing partition and appends that many singletons. So the problem is a one-dimensional min-plus resource law with actual strong primitive components as its only atoms.
- Guaranteed r sites are attained by r copies of A with trailing TT_r, from ANY input with the same full Q.
- If no u≥2 is realizable then m(r)=r for all r, making r the exact ceiling, not just a lower bound.
- Conversely more than r sites is possible at some r iff at least one strong power u≥2 exists with s(u)<u: either the odd s=1 case u=2, or any u≥3. An even t²P² component can exist without increasing the ceiling.
- As r→∞, m(r)/r→inf_u s(u)/u, by subadditivity and padding with u=1. Thus the normalized tail ceiling tends to 2−inf s(u)/u; this is an exact variational reduction rather than claiming a finite palette closes the problem.

Every hypothetical new atom has order 6u+1 or 6u+2 and H exactly95^u, with its full polynomial specified, a much narrower search than any equal-H neutral collision. The first decisive search is order13 tP² (odd) and then order19/20 t^s P³, not arbitrary H9025 boards. The existence or exclusion of these new strong atoms is open here; the resource formula is unconditional.

Replay: 18 independent subset-color DP evaluations at t=1..9 on the two literal archived boards. Their degrees 7 and8 make these evaluations sufficient for the polynomial identities.

Three archive links: S309 changed-intercept fixed-bank obstruction (not the same as unchanged-Q neutrality); S303 normal form and finite run resource; S302 third-bin scaling obstruction (note full Q equality here is stronger than two-bin proportionality). Kaczynski's S224 finite min-plus prime-power atom bank is a close arithmetic analogue, while Parmenides' named-interface Smith obstruction explains why the clock's complete polynomial is still not an internal port map. Chan–Pak remains open.
