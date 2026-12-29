# S40: full dense-core binding, unique maximizing pair and exact high aperture

Source [Klein S40 / HYP-3738](https://github.com/eliottcassidy2000/math/commit/795fd851da08acb156b2f442b07cd959f4a930e5). The archived modular images construct a lower witness n/Φ6(n), but showing one witness alone is not an upper proof; nor does the non-exhaustive S54 band search prove global covering-min for n≥12. Here we give a complete all-height theorem **inside the dense consecutive-core family**, plus the entire above-floor aperture law. This is not an unrestricted LRC or covering-min result.

## 1. Exact one-outlier theorem

Let b≥3, S=[1,b−1]∪{W}, W≥b. Then
    M(S) = 1/b if b∤W;
    M(S) = W/[b(W+1)] if b|W.
If W=b the set is consecutive and has all unit maximizers modulo b+1. If b|W and W>b, there are exactly TWO times in [0,1) achieving the maximum, namely M and 1−M.

Proof. Let c be the consecutive-core clearance. On any pair of adjacent fractions A/q<C/r in the Farey sequence of order b−1, determinant qr times the interval length is 1, and q+r≥b. The core clearance on that interval is min(qt−A,C−rt). To see the lower bound use the unimodular pair (A,q),(C,r) as an integral basis: any rational a/s with 1≤s≤b−1 lies outside the open interval, and its coordinates have opposite signs (or one zero), so |st−a| is at least one of the two positive endpoint errors. The two endpoint functions themselves occur among the speeds. Hence each interval's peak is 1/(q+r), attained at its mediant.

The core global ceiling is 1/b; equality times are the units modulo b. If b∤W then t=1/b attains the ceiling even with W. If W=b the consecutive argument gives 1/(b+1).

Now suppose b|W, W>b. Candidate H=W/[b(W+1)] strictly exceeds 1/(b+1). So every potential maximizer with clearance ≥H lies in a Farey interval q+r=b. Its core peak is a/b with gcd(a,b)=1; on either oriented side write δ=|t−a/b|, with adjacent denominator d=q or r. Then
    c(t)=1/b−dδ,     ||Wt||=||Wδ||≤Wδ.
The minimum of these two bounds is at most W/[b(W+d)]≤H, attained only for d=1 and δ=1/[b(W+1)]. At either such side Wδ=H<1/2, so the inequality is equality. The only denominator-one endpoints are 0/1 and 1/1, adjacent to the two mediants 1/b and (b−1)/b. Their times are H and 1−H. This proves the full upper bound, lower bound and exact maximizing pair.

For n=b+1 runners including the observer, a covering set with this dense core must have W divisible by both n−1 and n (the core contains neither modulus's positive multiples). Conversely this condition suffices, and gcd is one because speed 1 occurs. Thus W=k b(b+1) for positive k. The exact formula is strictly increasing in W, so the unique dense-core minimizing outlier is W=n(n−1), with M=n/(n²−n+1) and exact times n/(n²−n+1), 1−n/(n²−n+1). This repairs the archived upper-bound gap and distinguishes the time pair from merely reducing the rational clearance denominator. It leaves the non-dense competitors open.

## 2. Exact aperture at every height above the old floor

For b|W, W>b, and h>1/(b+1), only Farey intervals with q+r=b can contribute. For each unit d∈{1,...,b−1}, the side with slope d occurs twice, once left and once right (the unique adjacent pair of denominators d,b−d occurs in each order). The side's allowed interval is 0≤δ≤L_d=(1/b−h)/d. The W-clock condition is δ∈[(j+h)/W,(j+1−h)/W] for some j≥0. Consequently for 1/(b+1)<h≤1/b the Lebesgue mass is exactly
    A(h) = 2 Σ_(1≤d<b, gcd(d,b)=1) Σ_(j≥0)
             [ min(L_d,(j+1−h)/W) − (j+h)/W ]_+.
Only finitely many j contribute. Count strictly positive summands times two for the number of positive-width components, and additionally retain zero-width contacts when the lower endpoint equals the upper endpoint. Distinct sides are separated by core peaks (where W vanishes) or the old-floor valleys; nothing merges above the old floor.

For the construction W=b(b+1), each side has at most one j=0 interval above the floor, since W L_d<1/d. Each side has exactly one local peak above the floor:
    H_d=W/[b(W+d)].
It is attained at δ=1/[b(W+d)]. Thus the complete high peak multiset is these values for d coprime to b, each repeated twice: 2φ(b) peaks. The whole peak list is strictly decreasing in d. At any h strictly between the second-largest peak and H_1 and sufficiently close to H_1, exactly the two d=1 components survive; their total length is exactly
    A(h)=2(1+1/W)(H_1−h).
At h=H_1 both shrink to the two exact maximizing points, and the mass is zero. For arbitrary W multiple b, the full side's possible local peaks above floor have value (W/b−dj)/(W+d), at δ=(j+1/b)/(W+d) for j≥0 with that value >1/(b+1). They occur before the corresponding W-tent midpoint because the core ceiling ≤1/3. The formula recovers the extra crossings for large W without a discrete approximation.

## Independent exact replay
For b=3..17 and W=b,...,b(b+4) with W divisible by b or b+1, test every reduced rational a/q with q a positive pair sum/difference or twice a runner speed. Compare clearances by exact integer cross-products, retain every maximum time. 375 cases and 656,375 rational evaluations, zero violations of the formula; for multiples W>b, zero violations of the two-solution time law. At n=14, W=182, the exact maximizer bank is {14/183,169/183}. This replay is separate from the proof.

## Sources and scope
- [S40's three-gap construction](https://github.com/eliottcassidy2000/math/commit/795fd851da08acb156b2f442b07cd959f4a930e5) supplies the actual unit-gap witness; the proof above adds the missing upper bound and full optimizing-time register.
- [Mac-mini S38's measure-zero unit touches](https://github.com/eliottcassidy2000/math/commit/ff20a35c17e54271a5faa76ed4a3c01d08b39969) names all extremal points of the consecutive core, not only their measure. Appending the multiple W converts each into two candidate sides with a named slope.
- [Mac-mini S49's primitive scaling](https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2) distinguishes an allowed covering from its normalized geometry. Here n−1 and n divisibility selects the least W within this family; no inference to all families is made.
- [Gauss's consecutive Farey hinge](https://github.com/eliottcassidy2000/each-problem/commit/1206ac029d9fff0301fea6cfb23ba94a2b285963) treats the core alone; our aperture is its exact residue-clock intersection. The useful cross-topic analogy to the peer's [all-height rational-row packing ceiling](https://github.com/eliottcassidy2000/each-problem/commit/4c9220cec5488aba353b63a42ef02e685080481d) is the distinction between an analytic all-time envelope and a finite grid that misses the binding time. No claim that S54 certifies all n≥12.
