# The biased two-bit endpoint: all exponents and exact logarithmic ties

Independent fair-bit calculations appeared concurrently in [our uniform-error version](https://github.com/eliottcassidy2000/each-problem/commit/a066f791534bb3ea54846df0c2ef59a2d62ef372) and [Lagrange's bilateral-series proof](https://github.com/eliottcassidy2000/each-problem/commit/eccbfde3f9c6d9ae7c009dedc4e04fa0d52a7a17). Credit both independent derivations. Here we answer the follow-on bias/tie question for the full 2-bit model of [Weil](https://github.com/eliottcassidy2000/each-problem/commit/49f01f16a7319bb5719c943d5a0e7665ee441cd6), allowing arbitrary within-row dependence with full support on 00,01,10,11.

Let p_i=P(X_i=0), p=P(00), a_i=log(1/p_i)/log(3/2), b=log(1/p)/log3, and a=min(a_1,a_2). Write L for the two-unresolved endpoint and L_i for one unresolved coordinate, still using three uniform labels. Then
```
P(L<=u) = Theta(u^min(a,b) (1+log(1/u))^[a=b]).
```
All constants can depend on the fixed color law. In particular a proper subset drought can dominate, and a tie really produces an extra logarithm.

Proof: one-coordinate L_i=(2/3)^G_i Y_i, where P(G_i>=n)=p_i^n and 1/3<=Y_i<=1. Hence its tail is Theta(u^a_i). For the full set L=3^-G Y with independent G and Y, P(G>=n)=p^n, and Y is conditioned on first color not 00. The subset recurrence gives Y≥L_i/3 whenever the other coordinate j is 1. For each terminal type, choose such a j, so P(Y<=u)=O(u^a). Conversely choose i attaining the minimum; the terminal color with just j=1 occurs with positive conditional probability by full support. On this event
```
Y=(L+L_i)/3,  L_i/3<=Y<=2L_i/3,
```
since testing both unresolved labels implies testing i, on the same future tape. Thus P(Y<=u)≫u^a. No unjustified independence of two subset registers: this is pointwise monotonicity. Summing the geometric mixture of 3^-G and Y gives the claimed tail. Explicitly for n=ceil(log_3(1/u)), the terms g<n are comparable to (1-p)p^g(u3^g)^a, with bounded multiplicative constants even near u3^g=1; g>=n contributes p^n. The sum is bounded/geometric, linear in n, or dominated by its last term according as p3^a<1, =1, or >1. These are b>a, b=a, b<a respectively.

## Exact classification for the two-sided limit

For the complement color law use p_i'=1-p_i, p'=P(11), define a',b' in the same way, e=min(a,b), e'=min(a',b'), l=[a=b], l'=[a'=b']. The two endpoints are independent, and normalized Hamilton limit W=2 LL' obeys
```
P(W<=u) = Theta(u^min(e,e') (1+log(1/u))^j),
j = l     if e<e',
    l'    if e'>?  [read next line: e'<e],
    l+l'+1 if e=e'.
```
Equivalently the middle case is e'<e, j=l'. To justify the general product transfer, take X=-log L and X'=-log L'. Their upper tails are Theta(e^-ex(1+x)^l) and Theta(e^-e'x(1+x)^l'). If rates differ, the faster variable has a finite exponential moment at the slower rate, yielding the slower tail order by conditioning; the lower bound follows from nonnegativity. If rates coincide, partition each nonnegative variable into intervals of a fixed large length A. Upper mass of the j-th bin is O(e^-eAj(1+j)^l). Choose A large enough that the upper tail bound at the next bin is less than half the lower bound at the current bin for all j; then matching lower bin bounds hold. For total threshold x, conditioning over all complete bins through x/A multiplies the common exponential by the finite sum of (1+j)^l(1+x/A−j)^l'. This is Theta((1+x)^(l+l'+1)); far bins contribute smaller order. Thus equal rates really add one power of the logarithm.

## Two explicit ties

1. Rational independent bits: p_1=2/3,p_2=1/2, p=1/3. Then a_1=b=1, a_2=log2/log(3/2)>1, and P(L<=u)=Theta(u log(1/u)). For the complement p_1'=1/3,p_2'=1/2,p'=1/6, so e'=log6/log3>1. Hence W has the same u log(1/u) order rather than the fair exponent log4/log3.

2. Complement-symmetric dependent bits: let alpha=log2/log(3/2), p=3^-alpha, and set P(00)=P(11)=p, P(01)=P(10)=1/2−p. All four probabilities are positive since alpha>1 and p<1/3. Marginals are fair but b=alpha=a_1=a_2. Thus each endpoint has Theta(u^alpha log(1/u)) tail, and the two-sided Hamilton law has the exact larger factor
```
P(W<=u) = Theta(u^alpha (log(1/u))^3).
```
So fair marginals alone do NOT determine the fair-independent endpoint exponent or log factor. The common-color coupling decides the exponent. This is a rigorous ensemble theorem, not a statement about all finite integer Hamilton targets.

Archive lenses: [marked wheel coupon clock](https://github.com/eliottcassidy2000/math/commit/04bbde21c37d6e10c38125c4feef5eeee085b0c5) retains the owner identity; [first termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) separate a stopping event from endpoint data; [literal collision debt](https://github.com/eliottcassidy2000/each-problem/commit/2494f7f061408d69324f736004249a36130a89b2) isolates shared requests instead of charging marginals independently. The [marked register atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-register-cross-topic-index.md) supplies the underlying named-slot view. No general k>2 biased classification asserted.
