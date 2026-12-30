# The sharp physical joining-tail exponent is 1/2

## Theorem

For the Haar/cylinder sparse-minus relation walk starting X=(3^m+1)/4 and Y=9X-2 with odd m in the inverse-limit exponent distribution, let T be the first simultaneous shortcut time with identical affine formulae. There exist finite positive constants c,C such that
\[
 c N^{-1/2}\le \Pr(T>N)\le C N^{-1/2}\quad(N\ge1).
\]
In particular the exponent is sharp without a logarithmic loss. This is an all-length probabilistic theorem; it excludes neither exceptional positive integer exponents nor a common non-1 destination. The same upper bound (with a state-dependent constant) holds for any fixed relation Y=3^d X+c after its initial fixed parity bits have been read.

The lower bound and recurrence transitions are in [the first exact affine join census](https://github.com/eliottcassidy2000/each-problem/commit/ff6a1237988279060a52fb6585848809e18f4482). The [almost-sure joining proof](https://github.com/eliottcassidy2000/each-problem/commit/b965642a4a7a487380562df1534df62dea5d2774), independently corroborated by [the stopped-moment proof](https://github.com/eliottcassidy2000/each-problem/commit/e6090dbf6b56a094d252620af54457df162012a7), gives a sharper tool than deterministic-time offset tightness: on zero-gap returns, V=|c|^s obeys E[V_next|c] <= rho V + D with rho=(3/4)^s<1, 0<s<1, and finite constant D. Once d=0,c=0 is reached set subsequent states to zero.

## 1. Finite expected excursion count, not finite expected duration

Let R be the number of complete zero-gap excursions before absorption, starting at zero gap with finite V. Choose a finite set F={V<=M} large enough that off F the drift is <=-1. Summing the stopped drift gives E[time to F in return-count units] <= V. Each nonzero state in F has a prescribed finite parity itinerary to absorption by the explicit reduction in the first proof. Because F is finite, there is a common number L of return units and common success probability epsilon>0. Run a trial of L returns; then if not absorbed wait until F is hit again. The unconditional expected V at trial end is at most rho^L M+D/(1-rho), even if the trial fails. The unconditional expected total duration of this trial and the ensuing return to F is bounded by L+M+D/(1-rho). Conditional on reaching any trial at F, this bound holds uniformly, and the probability of another trial is <=1-epsilon. Summing the geometric trial count shows E[R] is finite (and bounded by a constant plus starting V).

Furthermore, writing V_r=0 after absorption, the drift inequality for the killed return chain is
\[
 E V_{r+1}\le \rho E V_r+D\Pr(R>r).
\]
Summing and telescoping yields
\[
 (1-\rho) E\sum_{r<R} V_r\le E V_0+D E R<\infty.
\]
At d=0 the waiting until mismatch has exactly v2(c) steps, since both same-parity branches divide out one factor of 2, and for every nonzero integral c, v2(c)<=log2|c|<=|c|^s/(s log 2). Hence expected **total physical time at d=0** is finite, including one outgoing mismatch per excursion.

For a fixed initial d=i>0, the first hit of zero is almost sure and has finite offset s-moment: the terminal-suffix proof applies using the killed Green function G(i,h)=2 min(i,h)<=2i in place of 2. The coefficient on the initial V is bounded by b^i, since the down/up difference is i and ab<1. This also gives finite E[R] after the first hit of zero. The sparse starting state after its forced first step is (2,1), so all constants are fixed.

## 2. Truncate by gap height, not physical time

Fix integer H>i. Stop at absorption or first reaching gap H, whichever occurs earlier. For an embedded excursion beginning at level 1, the probability of reaching H before 0 is 1/H, by gambler's ruin; for the initial level i it is i/H. The event of starting any given excursion is measurable at its start. Thus, summing conditional probabilities over actual initiated excursions, the probability of reaching H before absorption is at most (i+E R)/H. This union bound needs neither independence of the excursion count from its lengths nor a deterministic bound on that count.

At positive gap h, let v(h)=v2(3^h-1). The pre-mismatch phase spends at most two steps in the high-valuation region in expectation (one branch exits with probability >=1/2), then at most v(h)-1 in the strictly descending valuation region. Including the mismatch step, a safe uniform upper bound for the expected physical cost per visit of the embedded gap chain is v(h)+3, independent of offset. By the elementary 2-adic valuation formula, v(h)=1 for odd h and v(h)=2+v2(h) for even h. Thus
\[
 \sum_{h=1}^{H-1} (v(h)+3)\le 6(H-1),
\]
using sum_{h<=M} v2(h)=sum_{j>=1} floor(M/2^j)<=M. **The full height sum removes the apparent logarithmic tariff.**

Within one excursion stopped by either 0 or H, expected visits to any h<H are at most the untruncated killed Green function G(1,h)=2, or G(i,h)<=2i for the initial excursion. Conditional on the history at each embedded visit, its expected physical cost is bounded as above, so Tonelli gives an expected cost <=12H per initiated excursion (<=12iH for the initial one). The cost until absorption or first gap H is therefore bounded in expectation by
\[
 12H(i+E R)+ C_0,
\]
where C_0 is the finite total expected zero-gap cost from section 1. No conditional bound on excursion lengths and no assumption of independent physical holding times is used.

## 3. Balance the two barriers

Let T_H denote the truncated physical time. Then
\[
 \Pr(T>N)\le \Pr(\text{reaches H before absorption})+\Pr(T_H>N)
 \le (i+E R)/H+\{12H(i+E R)+C_0\}/N.
\]
Take H=max(i+1,ceil(sqrt N)). This is O(N^(-1/2)), with no log. For the sparse initial pair, after one forced step the clock starts at 2. Its first zero in mismatch time has survival P(-1<=S_n<=2)~2 sqrt(2/(pi n)), and every mismatch consumes at least one physical step. This gives the matching lower bound. Equivalently E[T^q]<infinity exactly for 0<q<1/2. The exponent result is not a claim of an exact asymptotic leading constant.

## Connections

[Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) use the first-entry rather than eventual-occupation register; here the first upper gap gives a gambler's-ruin charge. [Two-cluster hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) motivate separating the mismatch clock from physical waiting. [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns that a uniform finite test need not control an unbounded tail; here the exact valuation sum is the missing all-height estimate.
