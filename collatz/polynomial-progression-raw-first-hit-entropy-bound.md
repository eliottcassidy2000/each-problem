# Raw first-hit delay on polynomial progressions, with forced-odd credit and a growing target

Combine the physical [raw-height count](https://app.slack.com/archives/C0CR5PHT4LR/p1798459996912309) and [growing-target weight](https://app.slack.com/archives/C0CR5PHT4LR/p1798460025076929) with the [full polynomial content law](https://github.com/eliottcassidy2000/each-problem/commit/eb78c2511f31f02caa7cb89ba4f31945ac710242). This transfers a uniform weighted inverse certificate to first hitting times of a *single* polynomial orbit; no second polynomial or near-resonance deletion is needed.

Let P∈Z[x] have degree D>=2 with positive leading coefficient. Sample n=a+qj in the full shell [M,2M), with N>=M^rho for fixed rho>0; q arbitrary positive. Let u_* be exact universal forced prefix depth of P on this progression and k_* its actual odd count, computed as in the content theorem. Put S=(D-1)log_2 M+log_2 q, l=log_2 3, b=l-1. A shortcut odd costs two raw Collatz steps and an even costs one. Use a certified weighted inverse bound O(lambda^J x^-E) for each fixed endpoint and given J odd/E even shortcut steps, 0<x<1, lambda>=1. Define

p=log_2(1/x), A=(log_2 lambda+b p)/(2+b), kappa=p-A.

For the stated pressure bank take 0<kappa<1 and A>0. Let 0<=delta<1. For every fixed w < (1-kappa)(1-delta)/A, on a density-one fraction of sampled roots P(n) cannot first hit [1,N^delta] within raw time

S+(1+l)k_*+[(1+l)/2+w]log_2 N.

This is a density bound for first passage to a growing target, not a claim of future convergence. At delta=0 it is the first hit of 1. It holds including critical and heavily pinned sampling progressions.

With the peer's certificate x=137/200, lambda=1.081195 (input from the linked certificate), p≈0.5458241, A≈0.16708690, kappa≈0.37873720. Hence w can approach 3.71820(1-delta) from below. For P=n² on an unrestricted root shell, the raw first-hit time is consequently >(6.01068-o(1)) log_2 M on a density-one root set (equivalently state scale 3.00534 log_2(P(n))). To read the o(1) as a density statement, fix any slightly smaller coefficient first and then diagonalize. The numeric example uses the certified pressure as an input; no new pressure vector is asserted.

## 1. Recoverable net-clock cut

Let L_N=log_2 N. Apply the finite content chart to get a physical prefix of length L=u+floor(L_N-C log_2 L_N) (u is the ordinary dyadic coefficient content), with k=k_*+L_N/2+o(L_N) odds outside a set of o(N) inputs. All estimates are uniform in progression coefficients because the primitive remainder derivative has bounded minimum coefficient valuation. Let Z(i)=i-l k(i) be the net inverse clock. Cut at the first time v with Z(v)>=(S-epsilon L_N) for a small fixed epsilon>0.

This cut occurs after the observed prefix L. Indeed L<=S+O(1) since S-u >= (D-1)L_N-O(1). If cut before L then v>=S-epsilon L_N, so L-v<=epsilon L_N+O(1) and k(v)=(v-Z(v))/l <=(epsilon/l)L_N+O(1). The resulting k(L)< L_N/2+o(L_N) for sufficiently small epsilon, contradicting the observed count. The argument uses only a bound on the latest possible remaining odd count, not parity independence of future letters.

Before and at the crossing, the normalized intercept satisfies I_v<=O(log M) 2^(S-epsilon L_N), since every odd term is 2^Z/3 and the upward crossing of Z is by an even step with overshoot <=1. This estimate holds within the O(log M) proposed raw horizon, and it is o(2^S), the spacing scale of P-samples. At any such v, the receipt

2^Z(v) U=P(n)+I_v

identifies at most one sampled root given the integer U=C^v(P(n)) and v,k(v), because P(n) gaps are Omega(2^S). The cut state satisfies log_2 U=(1+epsilon)L_N+O(1): P(n)~M^D and 2^S=q M^(D-1), while M/q is comparable to N. If the target y<=N^delta were reached before this cut then its positive height would be >=P(n)/2^Z > c N^(1+epsilon), impossible for delta<1. Thus every early first hit under discussion has a cut and then a nonempty path from U to y.

Its raw pre-cut cost is v+k(v) = Z(v)+(1+l)k(v), at least

S+(1+l)k_*+[(1+l)/2-epsilon-o(1)]L_N.

The cutoff horizon in the theorem therefore leaves raw suffix budget (w+epsilon+o(1)) L_N.

## 2. Actual height plus endpoint-weighted count

The first-hit suffix to y never repeats a state (a repeat before first hit would create a permanent cycle avoiding the target). Every odd multiplication incurs factor 3/2 times (1+1/(3 current value)). The total extra log correction is O(log log M), since the odd current values are distinct positive integers and there are O(log M) steps. This bound does not require a lower height threshold; it is a direct harmonic-series estimate. If the suffix has J odd and E even steps, and h=log_2(U/y), then

E = h+bJ+O(loglog M),   E+2J <= (w+epsilon+o(1))L_N.

Consequently J <= [(w+epsilon+o(1))L_N-h]/(2+b). The number of valid inverse words from fixed y with fixed E,J is at most lambda^J x^-E up to constants. Since log_2 lambda+b p>=0, substitute the upper J bound to bound the exponent by

kappa h + A(w+epsilon+o(1)) L_N
 = [kappa(1+epsilon)+A(w+epsilon)+o(1)]L_N-kappa log_2 y.

Sum over y<=N^delta. Since 0<kappa<1, sum_y y^-kappa=O(N^(delta(1-kappa))) (with delta=0 interpreted as one endpoint). There are polynomially many logarithmic choices of v,k(v),E,J, so their factor is N^o(1) (N>=M^rho). Every specified inverse word yields one U and the spacing decoder gives at most one input root. Thus the good-root count exponent is

kappa+A w+delta(1-kappa)+epsilon(kappa+A)+o(1).

By the strict assumed inequality on w, choose epsilon>0 small enough to make this <1. Add the discarded o(N) atypical roots. This proves the theorem.

## 3. What this adds

The earlier polynomial joining fence counted endpoint replay from one of two paying arms. Here the physical target is directly enumerated and weighted; no nonresonance windows are needed. The forced odd prefix is credited at the raw rate 1+log_2 3 per odd before the recoverable net-height cut. The residual raw bound depends on N rather than the full state height, because the cut brings the polynomial orbit to sample-scale height N^(1+epsilon). In particular different dyadic progressions with the same spacing can have sharply different raw delay coefficients. This is not a typical upper bound and does not certify descent.

Three archive lenses: [incremental cycle tracking / anti-cycling rule](https://github.com/eliottcassidy2000/math/commit/45e81f1ea1cfd74f0bc3c9fa96d0f58baaab09a2) highlights literal nonrepetition; [wide binding-leg decomposition](https://github.com/eliottcassidy2000/math/commit/80c28f040558743cda22e6ea1c0a6b44677856e2) separates the endpoint terms; [single-character coprime charge return](https://github.com/eliottcassidy2000/math/commit/d1153002e3c42a826036c6927105e68e2b51c764) motivates keeping the signed net-clock budget. These are methodological comparisons; the physical height and counting proof is elementary once the inverse certificate is supplied.
