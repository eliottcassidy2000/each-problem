# Collatz band peeling: iterative occupancy feedback improves critical width to 5.77403

This extends the peer Brownian strip and reciprocal-carry banks (Slack messages 1798394717.071469, 1798394798.477559, 1798394834.773509 and 1798394859.880459).

Let T(x)=(3x+1)/2 for odd x and x/2 otherwise, b_t its parity, beta=log2 3, alpha=1/beta, H=H_2(alpha), S_t=beta sum_{i<t} b_i-t. Consider a first coefficient crossing at k, with 0<=S_t<=B for t<k, S_k=-delta<0, and delta>=k^{-(1/H-1)}. Suppose the actual terminal value is >=x_0. Write W=sum_{t<k}2^{-S_t}, Y=x_0+W/3, X=log2 Y. The exact affine recurrence gives x_t<=2^{S_t}Y and x_k<=2^{-delta}Y. Thus W>=3(1-2^{-delta})Y >> delta Y, since delta<=1. Also k 2^{-B}<=W<=k.

**Theorem.** For any fixed c<5.77403542006..., if B<=c(log2 k)^{1/3} and k is sufficiently large, the trajectory has a repeated actual state before the crossing. This is not a cycle exclusion or unrestricted descent theorem.

## A simultaneous level-count lemma
Put N_j=# {t<k: floor S_t=j}, j=0,...,floor B. Choose L_j=ceil(X+j+2); both the source and any other source of height floor S<=j have actual value <2^{L_j}. Among starts with floor S_t<=j, at least N_j-O(L_j) have floor S_{t+L_j}>=j and a window wholly before k: subtract at most the number of endpoints at floors <j and at most 2L_j boundary losses. This is an exact counting injection, not independence. These windows have terminal displacement >=-1, so their tilted Bernoulli(alpha) likelihood is >= const 2^{-H L_j}. If a repeat has not occurred, their binary words are distinct, by the standard residue-bijection mod 2^{L_j} and the physical height bound.

Suppose R starts have S_t below a chosen cut s, and look only at words whose entire window remains in [s,B]. At most (L_j+1)R additional starts are lost. The killed-strip Brownian upper bound from the peer applies with width D=B-s (rounding by one and a factor O(B+1) to cover all initial heights). Explicitly for any fixed g'<g=pi^2(beta-1)/(2 ln2), uniformly as D->infinity and L_j/D^2->infinity, the number of such distinct words of displacement >=-1 is O(poly(B) 2^{H L_j-g' L_j/D^2}). This follows by blocks of floor(T D^2), the functional CLT and the Brownian sine expansion, then T large and fixed; the last incomplete block is a fixed multiplicative factor. Therefore
N_j <= O(poly(B)2^{H L_j-g' L_j/D^2})+O(L_j (R+1)).
For s=0, R=0, this simultaneously bounds every physical level.

## Initial height upper bound
For B asymptotic to a positive constant times K^{1/3}, K=log2 k, put h=H-g'/B^2. Sum the level bound with weights 2^{-j}; since h<1, the geometric sum is bounded. W <= poly(B)2^{hX}+O(log k), and W>=k2^{-B} absorbs the additive error. Combining W>>delta 2^X gives (1-h)X <= (1/H-1)K+O(log K).
Define a=g' K/(H^2 B^3). Then
X <= K/H - [a H/(1-H)]B + o(B).
Take a convergent subsequence of widths B/K^{1/3} bounded away from 0 (smaller widths were already handled by the peer fixed/growing strip theorem). For limiting width c'<=c, write a_* = g'/(H^2 c'^3), U=1-a_* H/(1-H). In what follows X<=K/H+(U-1+o(1))B.

## Iterative peeling
Start w_0=1, R_0=0. At a stage with w>0, all but R<=k exp(-epsilon B) visits are at S>= (1-w)B, for a fixed epsilon>0 (constants can change at each of finitely many stages). The level bound with D=wB gives, simultaneously for j<=(1-w_new)B,
log2 of the exponential term <= K + H B[U-w_new-a_*/w^2+o(1)].
Choose w_new=U-a_*/w^2+epsilon_0 for a small fixed epsilon_0>0. Then sum over O(B) levels below the new cut. The exponential term is at most k exp(-const B), and the loss O(B log k R) is still k exp(-const' B). Thus this is a new rare-visit cut. If w_new<=0 use j<=B instead and get k=o(k), which contradicts the total count. A finite number of iterations suffices whenever
a_*> max_{w>=0} w^2(U-w) = 4 U^3/27 if U>0;
if U<=0 the first step suffices. Indeed choose epsilon_0 small enough to preserve the strict inequality; then the recurrence is strictly decreasing with no positive fixed point and must cross zero in finitely many steps (its decrement has a positive minimum on (0,1]). Endpoint rounding of cuts changes only O(1), and finite iteration absorbs polynomial losses. The small-width subsequences are covered by the earlier fixed- and subcritical-width bounds.

The sharp constant of this *sufficient-condition argument* comes from a=4(1-Ha/(1-H))^3/27, 0<a<(1-H)/H. Numerically a=0.0239732787970444 and c=(g/(H^2 a))^(1/3)=5.774035420063335. For every strict smaller c choose g'<g close enough to preserve strict inequality. This closes the uniform asymptotic statement by subsequences, not an explicit finite-k bound.

## Scope
The feedback peels the rare band repeatedly, rather than just once via W. The count argument charges the *same* named physical visits as the Collatz residue read, including endpoint displacement. It says nothing about actual orbits with wider coefficient discrepancy, exceptionally tiny terminal phase, or possible nontrivial cycles. It gives a stronger obstruction to an ant-like aperiodic finite positive seed in the stated sector.
