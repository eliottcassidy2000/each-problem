# Transfer 458 / 5399: Klein S73, Farey alternation and upper-tail law

Source logical index 2740, `klein:2026-07-01:S73`, pinned [source commit d9d355f](https://github.com/eliottcassidy2000/math/commit/d9d355f84ba46ed041d94dbb0f580626497075dc), HYP-3806 and actual exact-Fraction/grid script. The archived set is {1,...,n-2,n(n-1)}; its two marked maximizers were checked by a grid, and the broader covering-min proof was left open. Here we extend the exact computation to every multiplier L>=2 and the entire upper-tail measure above 1/n, allowing a far speed to wind many times inside the narrow cells.

## Exact law
Let n>=4, q=n-1, K=Lq, C={1,...,q-1,K}, and F(t)=min_{v in C} ||vt||. For 1/n<h<=1/q put Delta=1/q-h, and define
`J_h(y)=floor(y)(1-2h)+max(0,min({y},1-h)-h)` for y>=0.
Then the Lebesgue measure of {t in [0,1]:F(t)>=h} is exactly
[
\frac{2}{K}\sum_{1\le b<q,\ (b,q)=1} J_h(K\Delta/b).
]
In particular the global maximum is M=L/(K+1), attained exactly at M and 1-M. The only binding speeds there are 1 and K. For L/(K+2)<h<=M, the upper-tail law simplifies to 2(K+1)(M-h)/K. Thus the top-level density is explicit and the two points and their unequal one-sided derivative magnitudes are genuine physical data, not grid-determined. The covering subclass (all denominator q'<=n covered by at least one speed divisible by q') requires n|L, so within this family the least M occurs at L=n. This is not the general covering-min conjecture.

## Proof
The dangerous interval about a reduced fraction a/b with b<=q-1 from the consecutive core is [a/b-h/b,a/b+h/b], up to endpoints. Multiples of b contribute narrower intervals at that same center. For h<=1/q, intervals centered at nonadjacent Farey fractions cannot consume any part of the safe interval between adjacent fractions: alternatively the standard nearest rational characterization follows by comparing slopes at the two bounding adjacent fractions (proof below). An adjacent pair a/b<c/d in Farey order q-1 has bc-ad=1 and b+d>=q. Its core-safe interval is
[a/b+h/b,c/d-h/d], nonempty iff h<=1/(b+d). Since h>1/(q+1), only b+d=q survives. Write its mediant u/q=(a+c)/q. Relative to the mediant the interval is [-Delta/b,+Delta/d]. Since K is divisible by q, K times the mediant is integral. On either side, the far-speed condition reduces to a literal interval of length K Delta/b (or /d) in a periodically repeating good set [h,1-h] modulo one. Its allowed length is J_h of that argument divided by K. Every ordered pair (b,d) of positive coprime integers with b+d=q occurs exactly once as adjacent denominators in the Farey sequence of order q-1 (solve bc-ad=1 in the respective numerator ranges). Both denominator directions therefore yield the stated sum.

For completeness: if t is between adjacent Farey fractions a/b,c/d and r/s is any reduced fraction of denominator s<=q-1, it lies outside the open interval. Write (r,s)=u(a,b)+v(c,d) using the unimodular determinant. When r/s<=a/b, v<=0, u>=1 because s>0, so |st-r| = u(bt-a)-v(c-dt) >= bt-a. On the right the analogous coefficient inequality gives >=c-dt. Hence the two adjacent dangerous tests suffice, including ties.

At any h>M, K Delta<h, so no side contains a point satisfying the far-speed inequality; for h=M the sole possible side denominator is 1, with displacement exactly M/K. The adjacent pairs with a denominator 1 are just 0/1,1/(q-1) and their reflection. Their only surviving points are t=M,1-M (the core side starts at h from 0). At these points K M=L-M, so the far speed binds. For the consecutive core and 2<=v<=q-1, vM>=2M and vM<= (q-1)M<1-M, proving no other binding speed. This establishes M globally. For h>L/(K+2), every b>=2 has K Delta/b<h. The b=1 term is unwrapped with K Delta<2h<=2/q and K Delta<1-h for n>=4 (strict at q=3). J_h=K Delta-h, giving the simplified law.

Covering denominator indices up to n: all indices <=n-2 are covered by themselves; the last two n-1 and n must divide K. The former already does, the latter iff n|L. M=L/(Lq+1) increases strictly in L, giving exactly the old L=n value n/(n^2-n+1) in this restricted family.

## Exact independent replay
3,420 cases (n=4..18, L=2..20, h=1/n+j/(12n(n-1)), j=1..12) agreed with direct rational intersection of *all* speed-safe intervals. Use integer denominator q_h*lcm(C), where q_h is the denominator of h. Intersect the intervals [(k*q_h+p_h)*lcm(C)/v,((k+1)*q_h-p_h)*lcm(C)/v] for each speed v and k=0,...,v-1; sum disjoint lengths. This is independent of the Farey formula. BigInt arithmetic was used throughout.

## Boundary of the bridge
The five archived occurrences of two collapse here to the two named endpoint cells; neither the general Chebyshev alternation theorem for linear approximation spaces nor a two-point LP certificate for arbitrary speed sets follows from this. The complete upper tail is governed by actual denominator sides, full periods, and residue pairing; changing K away from a multiple of q moves the mediant phase and destroys this formula. The intended next generalization is to retain those nonzero mediant phases rather than assume all candidates share the same alternation.

Related: [selected Farey-path defect theorem](https://github.com/eliottcassidy2000/each-problem/commit/b6b2c47a0052eda148ea09d462986dbdff89dc8d) treats overlaps of named centered intervals; our law instead counts exact surviving side lengths after a periodic extra speed. [Additive missing-denominator certificate](https://github.com/eliottcassidy2000/each-problem/commit/14fcaa6be02ac5e4807f9140420d99219d346fe0) handles uncovered indices, whereas this restricted construction covers them when n|L. Not a proof for all covering sets or unrestricted LRC.
