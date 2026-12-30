# From a strict loneliness margin to uniform safe measure

2026-12-30. A quantitative Bohr translation lemma, applied to the seven-divisible fibres of the fourteen-runner problem. This complements the [elementary template and pair-overlap bounds](https://github.com/eliottcassidy2000/each-problem/commit/04f3a5ae785098b7b7ada367f757ce2a3cde0d6e), which have much better constants when their templates occur.

## Margin lemma

Let W consist of d positive integer speeds, and suppose a time t0 has all clearances at least δ+ε, where δ>0 and 0<ε≤1/2. Then the safe-time measure at threshold δ is at least ε^d, independently of the largest speed.

Elementary box proof of a slightly weaker bound: partition the phase cube into m^d half-open boxes of side 1/m, m=ceil(1/ε). For two independent uniform times t,s, the probability their phase vectors are in the same box is the sum of squares of box probabilities, at least m^(−d) by Cauchy–Schwarz. The difference u=t−s is uniform modulo one, and on that event ||v u||≤ε for every v∈W. Thus the Bohr set
```
B_ε={u mod1 : ||v u||≤ε for every v∈W}
```
has measure at least m^(−d). The translate t0+B_ε is δ-safe by the reverse triangle inequality on the circle.

For the exact ε^d version, let f be the indicator of the centered arc of length ε and define the triangular tent T_ε=(f*f)/ε on the circle. Since ε≤1/2,
```
T_ε(x)=(1−||x||/ε)_+.
```
Its Fourier coefficients are |f_hat(k)|²/ε≥0, absolutely summable, and its mean is ε. By termwise integration of an absolutely convergent Fourier product,
```
measure(B_ε) ≥ ∫ ∏_{v∈W} T_ε(vu) du ≥ ε^d.
```
Indeed every resonant coefficient product is nonnegative, including the constant-frequency product ε^d. No independence of runner phases is assumed.

### Two separated translates

If δ+3ε≤1/2, the bound improves to **2ε^d**. The translates t0+B_ε and −t0+B_ε are both safe. If disjoint, their measures add. If they intersect, 2t0 lies in B_(2ε) by the triangle inequality. Each phase vt0 then lies within ε of 0 or 1/2; the former is excluded by clearance≥δ+ε>ε. Hence every clearance is at least 1/2−ε≥δ+2ε. Apply the basic margin lemma at radius 2ε (which is ≤1/2 under the hypothesis) to obtain measure≥(2ε)^d≥2ε^d. This covers even an endpoint intersection, and all statements are for closed safety; strict safety removes only finitely many boundary times.

## Unconditional eight-divisible case from a classical bound

Take thirteen distinct positive speeds V, exactly r=8 of which are divisible by 7. Write W={v/7:7 divides v}, so |W|=8. We use a **published classical theorem**, not a new proof of eight-speed loneliness:

* Yong-Gao Chen and T. W. Cusick, *The View-Obstruction Problem for n-Dimensional Cubes*, Journal of Number Theory 74(1), 126–133 (1999), [DOI 10.1006/jnth.1998.2309](https://doi.org/10.1006/jnth.1998.2309), prove existence of clearance at least 1/(2d−3) when 2d−3 is prime and d≥4.
* Guillem Perarnau and Oriol Serra, *Correlation Among Runners and Some Results on the Lonely Runner Conjecture*, Electronic Journal of Combinatorics 23(1), P1.50 (2016), [DOI 10.37236/5123](https://doi.org/10.37236/5123), Proposition 22, give another proof.

For d=8, the prime is 13, giving core clearance≥1/13. At δ=1/14 the margin ε=1/182 meets the two-translate guard. Therefore
```
measure(core safe at 1/14) ≥ 2/182^8.
```
Write t=(a+τ)/7, a=0,...,6. All eight seven-divisible speeds are clear whenever τ is core-safe. Each of the five other speeds forbids at most one a, since its seven phases form a complete equally spaced grid and the strict danger interval has length 1/7. At least two a's survive. Integrating gives the universal full-safe lower bound
```
measure(full safe) ≥ 4/(7*182^8)>0.
```
Thus no template, no bound on speed height, and no assumption on prime residues is required in the exactly-eight-divisible case. The constant is intentionally modest; the elementary template result gives 10/637 when the reduced subset contains a scaled {1,2,4}.

## Stronger smaller-runner results, with attribution

Here r means the number of *moving* core speeds relative to a stationary observer, so the smaller Lonely Runner theorem involves r+1 total runners. If it gives core clearance≥1/(r+1), then for 7≤r≤12 the above margin is
```
ε=1/(r+1)−1/14=(13−r)/(14(r+1)).
```
The two-translate guard holds and the seven-fibre integration yields a full-safe measure at least
```
[2(r−6)/7] * [(13−r)/(14(r+1))]^r.
```
In particular the published computer-assisted result *Nine and Ten Lonely Runners* by Tanupat Trakulthongchai ([Electronic Journal of Combinatorics 33(2), 2026](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v33i2p46)) supplies r=8,9, giving respectively (4/7)(5/126)^8 and (6/7)(1/35)^9.

The arXiv preprint *Eleven, twelve, and thirteen lonely runners* by Touch Sungkawichai and Tanupat Trakulthongchai ([arXiv:2604.23906](https://arxiv.org/abs/2604.23906)) claims the analogous computer-assisted proofs for r=10,11,12. If those results are accepted, the displayed transfer applies to those r as well. Their full computations have not been independently audited in this note. No result for fourteen or fifteen total runners is used, and no unrestricted fourteen-runner theorem is inferred.

The pair-overlap template estimates remain unconditional elementary alternative witnesses and, where applicable, much stronger measure estimates. The new transfer is specifically a height-independent quantitative consequence of a pre-existing strict clearance margin.