# S192: all fixed-apex boundary tails, pole lattice and exact deepest nested excursions
2026-12-24. Rotation 116/5413. [S192](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S192.md), [boundary-limit proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/boundary_limits/PROOF.md), equations 2–10 and 18–22. The archive proves two-apex tail exponents and a fixed-r boundary coupling. Here extend tail and negative-moment transition to every fixed r, sharpen the full product law to a periodic expansion, and identify almost-sure logarithmic excursion depth in nested growth.

## 1. All-depth subset tails

Fix ambient s=r+1 run slots. U_S is S192's boundary success probability given an infinite iid fair-bit attachment word, for k=|S| still-required labeled slots; U_empty=1. Denote by U_k its law (ambient s fixed), and by Y_k the law conditioned on the first letter having at least one 1 among required slots. Set c_k=(s-k)/s, p_k=2^(-k), b_k=k ln2/ln(s/(s-k)). The inherited first-letter recurrence is U_S(cω)=c_k U_S(ω)+s^-1 Σ_(j∈S)c_j U_(S−j)(ω). It yields an exact independent geometric renewal: U_k=c_k^K Y_k, P(K=j)=(1-p_k)p_k^j. The b_k strictly decrease since -ln(1-x)/x strictly increases on (0,1).

**Theorem:** P(U_k<=x)=Θ_(s,k)(x^b_k); E U_k^(-t) is finite iff t<b_k for positive t. For k>=2, P(Y_k<=x)=Θ_(s,k)(x^b_(k-1)), and E Y_k^(-t) is finite iff t<b_(k-1). For k=1, Y_1>=1/s and all negative moments are finite.

Proof by induction. Conditional on any nonzero required-bit pattern choose j with c_j=1; recurrence lower-bounds Y_k by U_(k-1)'/s where prime denotes the independent tail. Conversely choose the first pattern to have exactly one prescribed 1, probability 1/(2^k-1) conditional on nonzero. Success on every slot implies success on S−j alone, and its first letter has no needed bits; hence Y_k<=c_(k-1)U_(k-1)' there. For k>=2,
(1/(2^k-1))P(U_(k-1)<=x/c_(k-1)) <= P(Y_k<=x) <= P(U_(k-1)<=s x).
The geometric renewal for U_k gives the smaller exponent b_k by splitting at floor(log_(1/c_k)(1/x)); since b_(k-1)>b_k both contributions are bounded by constants times x^b_k, and the event K large gives a lower bound. Base k=1 is immediate from Y_1's positive floor. Critical negative moments diverge by integration. Actual full strong boundary exponent is (r-1)ln2/ln((r+1)/2), versus r ln2/ln(r+1) unconditioned. For r=3 these are 2 versus 3/2. The archived r=2 result is the exact specialization, not new.

## 2. Exact periodic refinement and Mellin poles

Fix k, abbreviate c,p,b,Y. Write x=c^N t, c<=t<=1. Choose β' strictly between b and b_(k-1) (any β'>b at k=1). Define
```
Lambda(t)=(1-p)t^(-b) Σ_(l∈Z) p^l F_Y(t c^(-l)).
```
This converges uniformly on [c,1], because positive l use F_Y<=1 and negative l use F_Y(v)=O(v^β'). It is bounded and uniformly positive (large positive l give F_Y=1). Reindexing proves Lambda(ct)=Lambda(t) since c^b=p. The renewal sum with j=N+l now gives
P(U_k<=x)=x^b [Lambda(t)+O(x^(β'-b))].
A log-periodic expansion, not a claim that Lambda is nonconstant or continuous.

For complex z with Re z<b, E U_k^-z=(1-p)E Y_k^-z/(1-p c^-z). The numerator is analytic on Re z<b_(k-1) (or entire at k=1) by moment domination. Hence a meromorphic continuation with possible poles b+2πi Z/ln(1/c); nonreal poles might cancel, but the real pole survives with divergence coefficient (1-p)E Y_k^-b/ln(1/c) times 1/(b-z).

Take independent copies U,U' and Y,Y'. U U'=c^(K+K')W, W=Y Y', with negative-binomial mass (j+1)(1-p)^2p^j. Its tail F_W(v)=O(v^β') by finite β'-negative moments. For x=c^N t,
```
P(U U'<=x)/x^b = (N+1) Lambda_2(t)+Psi_2(t)+O((N+1)x^(β'-b)),
Lambda_2(t)=(1-p)^2 t^-b Σ_l p^l F_W(t c^-l),
Psi_2(t)=(1-p)^2 t^-b Σ_l l p^l F_W(t c^-l).
```
Both sums absolutely converge, Lambda_2 is periodic, bounded and positive, and Psi_2 bounded on the fundamental interval. Proof: reindex the exact renewal and bound the omitted negative tail geometrically. Thus the unconditioned limit r!U_r U_r' has this precise leading log-periodic tail (replace x by ε/r!) and bounded correction. The strong product has Θ(x^b_(r-1) log(1/x)) for r>=2 by elementary product-tail integration; no identical periodic formula for Y products is asserted. For r=1 strong product has positive floor.

## 3. Sharp deepest excursions in actual nested growth

Use a bi-infinite iid attachment word. For increasing prefixes w_m=(ω_1,...,ω_m), normalized Z_m=H_Q(w_m)/s^m. Let U=U_r(ω_1,ω_2,...)>0 and V_m=U_r(1-ω_m,1-ω_(m-1),...) (reverse complement). S192's deterministic two-ended coupling with p=floor(m/2), q=m-p gives
|Z_m-r!U V_m|<=C_r(r/s)^floor(m/2).
The extra negative-index letters merely extend the terminal observer; they are not tournament data. U and V_m need not be independent.

**Theorem, all fixed r and cores simultaneously:**
```
limsup_(m→∞) [-ln Z_m/ln m] = 1/b_r = ln(r+1)/(r ln2) almost surely.
```
On the event the first letter is nonzero, infinitely many prefixes are strong and the same limsup restricted to strong sizes equals 1/b_(r-1) for r>=2, and zero for r=1. If the initial letter is zero no prefix is strong; no claim about an empty subsequence.

Upper bound: for a>1/b_r, Σ_m P(V_m<=m^-a)<∞ by the marginal law, irrespective of dependence. Eventually V_m>m^-a; fixed positive U and exponentially small error do not affect exponent. Lower bound: on dyadic epoch [2^j,2^(j+1)), use disjoint candidate runs of all-one original letters of length L=floor((1-η)j/r). Each succeeds with p_r^L. Probability no such run is <=exp(-const*2^(ηj)/j), summable. At its end V_m<=s^-L. Therefore along these endpoints -ln Z_m/ln m >=(1-η)/b_r-o(1); η↓0. 

Strong sizes: with initial nonzero, all ordered apex pairs eventually have a two-step connection via chain names with the appropriate two bits, almost surely. Thereafter apexes share one SCC and the first/last boundary conditions force all chain vertices in it. So eventually strong iff the last letter is not all ones. For the upper bound use joint event V_m<=m^-a and first complemented letter nonzero; its probability is controlled by Y_r. For the lower bound prescribe a last complemented letter with exactly one 1 and precede it by L original letters whose other r-1 complementary bits are zero. This event costs 2^-r*2^(-(r-1)L). Ignoring the one satisfied slot, V_m<=c_(r-1)^(L+1). Disjoint blocks with L~(1-η)j/(r-1) yield 1/b_(r-1). For r=1 strong boundary is bounded below, so Z_m stays away from zero on strong times. This is actual nested behavior, not a minimum over all words or a distinct integer coverage claim.

## 4. Exact controls and separate interval-chain lead

All required slot-subset recursions on all words for ambient r=1..4 (lengths6,6,5,4 respectively) checked by exact integer probability numerators. Each update tested zero-set scaling, selected-slot lower bound, and monotonicity when ignoring a slot.
[{"r":1,"L":6,"words":64,"count":768},{"r":2,"L":6,"words":4096,"count":98304},{"r":3,"L":5,"words":32768,"count":1310720},{"r":4,"L":4,"words":65536,"count":4194304}]

S192's [interval-cycle proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/interval_cycles/PROOF.md) proves real-rootedness for ordinary chains and parity-corrected weights on deletion. I checked the generalized deletion polynomial via exact signed primitive polynomial remainder Sturm counts, accounting for gcd degree: every m_i∈{0,1,2} up to10 blocks and 3,600 random generalized chains of11..28 blocks (m_i in0..10). Every polynomial has only real roots. 
{"exhaustive":{"stat":[{"k":1,"num":3,"bad":0,"badpatterns":0,"patterns":[]},{"k":2,"num":9,"bad":0,"badpatterns":0,"patterns":[]},{"k":3,"num":27,"bad":0,"badpatterns":0,"patterns":[]},{"k":4,"num":81,"bad":0,"badpatterns":0,"patterns":[]},{"k":5,"num":243,"bad":0,"badpatterns":0,"patterns":[]},{"k":6,"num":729,"bad":0,"badpatterns":0,"patterns":[]},{"k":7,"num":2187,"bad":0,"badpatterns":0,"patterns":[]},{"k":8,"num":6561,"bad":0,"badpatterns":0,"patterns":[]},{"k":9,"num":19683,"bad":0,"badpatterns":0,"patterns":[]},{"k":10,"num":59049,"bad":0,"badpatterns":0,"patterns":[]}],"examples":[]},"random":{"count":3600,"bad":[]}}
This is evidence for a hereditary extension within generalized chains, NOT proof. The cumulative interval kernel already has negative 2x2 minors for all-zero chains, so simple total nonnegativity does not suffice. The general real-root question is left as a further direction. This does not contradict the other agents' exact nonreal/non-log-concave cyclic triple inflation controls.

## 5. Dictionary and limits

- [S191 Hermite martingale hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/483b07574a29e3ac79dde038521e5b9b76e64d3a): uniform tournament concentration versus rare terminal windows in a fixed-feedback ensemble; same conditional structure, very different actual extremes.
- [S81 nested rotation gauges](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668): named prime-power component layers versus the required-slot entropy register changing the pole line.
- [S12 two-ended signed chart](https://github.com/eliottcassidy2000/each-problem/commit/2e61f46e362a7e201d43923de10f6374f235de08): prefix/suffix and physically free middle; boundary coupling retains chronology even while its aggregate has an exact renewal law.
- Lagrange's tilted-head ballot exponent and Heraclitus' prefix bounds motivate literal runs rather than temporal independence; Cauchy's hard-core Poisson law and Noether's ordinary-class mean bias distinguish ensemble weights.

No global Collatz or Chan–Pak conclusion, no exact attainable H count, no global shtuka. Next: a small-channel correction for rare fixed-apex words and an interlacing proof for the generalized interval chain.
