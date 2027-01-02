# Exact three-root first-passage law for the greedy inverse 7/4 credit

Jan 2, 2027. Builds on the [least-unit-parent rank-one clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798898748855549), [all-time 7/4 martingale](https://app.slack.com/archives/C0CR5PHT4LR/p1798898891568769), and [pathwise iid coboundary](https://app.slack.com/archives/C0CR5PHT4LR/p1798898912716589). This is a deduction in their Haar greedy inverse model (not a new Lean replay or uniform physical-start result).

Write mod-3 states 1,2. The transition exponents in state 1 are e=2,4 to state 1 and e=2 to state 2; in state 2 they are e=1,3 to state 1 and e=1 to state 2. Each of the three options in a row has probability 1/3 under Haar. Put C_j=7j−4E_j. The cited coboundary gives iid letters L in {1,2,4} and
C_j=sum_{i<=j}(7−4L_i)+4[h(state_j)−h(initial)],
h(1)=1,h(2)=0; the next state is 2 iff L=1, otherwise 1.

## Exact state shift and first passage boundary

For integer B>=1, let p_i(B)=P_i(sup_j C_j>=B). Couple the two initial states with the same iid letters. For every j>=1, C_j from initial state 1 is exactly C_j from initial state 2 minus 4. Since C_0=0 this proves p_1(B)=p_2(B+4), for B>0. The same coupling preserves first-passage time and overshoot when the thresholds are shifted.

Set p(B)=p_2(B). The first step from state 2 gives increments +3,+3,−5, with destinations 1,2,1. Therefore
```
3 p(B)=2+p(B+9),                  B=1,2,3
3 p(B)=p(B−3)+p(B+1)+p(B+9),      B>=4.
```
The (already proved) martingale bound ensures p(B)->0. This recurrence plus decay uniquely specifies p: if a difference of two decaying solutions has positive maximum absolute value, it is attained. At B<=3 the homogeneous first line cannot attain that maximum; at B>=4 equality would propagate the same absolute maximum to B+9 indefinitely, contradicting decay.

## Exact algebraic solution and leading constant

The kernel polynomial is f(z)=z^12+z^4−3z^3+1. It has exactly three roots inside |z|<9/10: on the boundary, |z^12+z^4+1|<3|z|^3, so Rouché applies. There is one positive root rho<1 because r^9+r+r^(−3) is strictly convex in log r, equals 3 at r=1, and initially decreases as r moves down from 1; the second positive crossing is rho. No negative real root exists, and the other two roots inside the circle must be a nonreal conjugate pair z,zbar, all distinct. More precisely the same Rouché inequality holds on every circle rho<R<1 by strict convexity; on |z|=rho equality forces z^4,z^12,1 to have the same phase as z^3, so only the positive rho attains this radius. Thus |z|<rho. Let (rho_1,rho_2,rho_3)=(rho,z,zbar).

Define Lagrange polynomials ell_i(X)=product_(j!=i)(X−rho_j)/(rho_i−rho_j). Then
```
c_i = 2 ell_i(1)/[rho_i(3−rho_i^9)],
p(B)=sum_i c_i rho_i^B.
```
Indeed each exponential satisfies the homogeneous interior recurrence; the first three equations reduce to the moments sum c_i rho_i(3−rho_i^9) rho_i^m=2 for m=0,1,2. The displayed coefficients solve these by interpolation at 1. They define a decaying solution, hence the unique actual probability by the previous argument.

Numerically (illustrative approximations):
rho=0.779003102785369, z=−0.364704253853922+0.556855799030203 i, |z|=0.665655747134141.
c_1=1.190913054340044; c_2=0.223916117614248+0.060733897465609 i, c_3=conjugate.
Consequently p_2(B)=1.19091305434 rho^B+O(|z|^B), p_1(B)=0.43856786414 rho^B+O(|z|^B). Uniform initial unit state gives leading coefficient 0.81474045924. The previous exponential exponent is 1/rho=1.283691934505..., but this yields an exact constant and geometric, oscillatory residual as well.

## Overshoot distribution

First upward crossing can only arise in state 2, on the +3 step; its two possible destination states are equally likely, independent of the threshold and the attained overshoot. Thus conditional on hitting, the final marked state is exactly uniform and independent of the overshoot (and the hitting time). Overshoot o lies in {0,1,2}. For p_o(B)=P_2(hit and overshoot=o), replace boundary RHS 2 by 2*1[o=3−B] in the first line; the interior recurrence remains. By the same uniqueness,
```
p_o(B)=sum_i [2 [X^(2−o)]ell_i(X)/(rho_i(3−rho_i^9))] rho_i^B.
```
In particular the limiting conditional overshoot probabilities (o=0,1,2) are proportional to (1,−(z+zbar),|z|^2), normalized by |1−z|^2. Approx. (0.46029790598,0.33574520870,0.20395688532). The same limit holds from state 1 by the exact +4 shift. This resolves the requested overshoot constants in the marked Haar model without treating the actual exponents as iid.

## Numerical cross-check and physical shells

A noncertifying floating replay of the algebraic expression versus 1000-step direct backward probability recursion agrees to 1.2e−16 for B=1..12. The exact proof above needs no floating computation. Direct recursion starts p_0(B)=0 for B>=1, uses the two displayed lines with all right-hand p values at the previous horizon, and converges increasingly by first-passage monotonicity. Initial values p(1..6) approximate (0.6967585973,0.6927360822,0.6871830599,0.3612547104,0.3430071964,0.2994072848).

The [relative finite-cylinder shell transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798898863420129) and [7/4 application](https://app.slack.com/archives/C0CR5PHT4LR/p1798898891568769) give, for thresholds B→∞ with B<=alpha log X, alpha< u* Lambda'(u*)/log 3, a relative o(1) truncation and sampling loss at a suitable depth (1−delta)log_3 X. In that regime they therefore transfer the exact uniform coefficient 0.81474045924 to the finite-depth physical odd-unit shell, not merely upper/lower powers. More precisely the coefficient is the exact algebraic expression c_1(1+rho^4)/2. The argument works for each overshoot subevent too: its omitted late mass is no larger than the entire late-hit mass, and its limiting probability is positive. This is a shell frequency of the least-unit inverse credit, not a theorem that every positive integer descends or a global proof of Collatz.

## Archived mechanisms

- [Kummer sign lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): distinguish a persistent mode from a finite-level contribution; here the conjugate roots are genuine decaying modes.
- [Pollock Laurent unit rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38): a recurrence spectrum can solve a constrained rail exactly without resolving the global problem.
- [Collatz additive carry ceiling](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d): a coefficient crossing is a distinct condition from physical forward descent; the exact Haar probability does not fill the missing individual-integer crossing obligation.
