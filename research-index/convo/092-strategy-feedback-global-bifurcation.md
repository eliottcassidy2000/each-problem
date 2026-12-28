# Corpus 92 — an exact global polarity-flip bifurcation, without level growth

Read lines 47186–47566 (12,466 UTF-16 units) of the fixed corpus. The mathematical prompt distinguishes abstract strategies from psychological states, and emphasizes that dominance-induced opposition alone does not produce an ascending hierarchy. The following deterministic two-strategy model makes the distinction exact. It does not assign properties to actual people.

## Model and theorem

Let x in (0,1) be the frequency of one strategy. One natural finite-step version of negative frequency-dependent selection is
```
x'/(1-x') = [x/(1-x)] exp(beta(1-2x)), beta>0.
```
In log odds y=log(x/(1-x)) its update is F_beta(y)=y-beta tanh(y/2).

More generally let g:R->R be odd, continuous, strictly increasing, bounded, and strictly concave on positive arguments, with finite right derivative g'(0)=c>0. Consider F(y)=y-beta g(y). Then:

1. For beta<=2/c, every real orbit converges to 0, and |y| strictly decreases at every nonzero point.
2. For beta>2/c, there is a unique positive u solving beta g(u)=2u. The pair {u,-u} is a two-cycle. Every orbit not reaching zero in finite time converges in distance to that cycle, and eventually alternates signs. In particular no other periodic orbit exists.
3. If g is real analytic, the finite-time-zero exceptional set is countable. Indeed each iterate is analytic and nonconstant (F(y)=y-O(1) as y tends to +infinity), so its zeros are isolated.

Proof: g(x)/x strictly decreases from c to 0 for x>0. In the subcritical regime beta g(x)<2x, hence |x-beta g(x)|<x; monotone convergence plus continuity and the strict inequality exclude a positive limit.

In the supercritical regime set h(x)=beta g(x)-x for x>=0. It satisfies h(u)=u, h(x)>x for 0<x<u, and h(x)<x for x>u. More specifically, strict increase of g gives
```
x<u:  x<h(x)<2u-x,
x>u:  2u-x<h(x)<x.
```
When x>u and h(x)<0, necessarily x>2u: monotonicity gives h(2u)>0 and the first zero of h is unique by strict decrease of g(x)/x. Then 0<-h(x)<x implies |(-h(x))-u|<x-u. On every other branch the displayed inequalities directly imply ||h(x)|-u|<|x-u| except at x=0,u. Thus V(y)=||y|-u| is a strict Lyapunov distance to the two-cycle at every point outside the two-cycle and zero.

The absolute-value orbit is bounded because V is nonincreasing. Its accumulation points must be in {0,u}, by continuity of the strict Lyapunov inequality and convergence of V. They cannot include both since V has distinct values there. A trajectory not hitting zero cannot converge to zero, as in the fixed neighborhood (0,u) its absolute magnitude strictly increases. Therefore |y| tends to u. Continuity gives h(x)>0 near u, proving eventual sign alternation. This is a global exclusion, not just a linear stability test near a fixed point.

## Tanh-specific bifurcation and rates

Here c=1/2, so the exact critical gain is beta=4.

* beta<4: zero is attracting with local multiplier 1-beta/2. At beta=2 the linear term vanishes and F(y)=y³/12+O(y⁵).
* beta=4: F(y)=-y+y³/6+O(y⁵). On every nonzero orbit not hitting 0, x_k=|y_k| decays with x_(k+1)=x_k-x_k³/6+O(x_k⁵). Hence x_(k+1)^(-2)-x_k^(-2) -> 1/3, and sqrt(k)|y_k| -> sqrt(3). The critical transition is polynomial, not exponentially fast.
* beta>4: unique nonzero amplitude u satisfies beta tanh(u/2)=2u. As beta decreases to 4 from above, u²=3(beta-4)+O((beta-4)²). This follows by Taylor expansion and u->0 from strict monotonicity of g(x)/x. The two-step derivative at either cycle point is [1-(beta/2)sech²(u/2)]²<1, since g'(u)<g(u)/u=2/beta, and beta g'(u)>0. This supplies the local exponential rate; at very large beta it can be extremely close to one.

Numerical illustration only, not part of the proof: initial y=1.234, after 100,000 updates beta=4 has sqrt(k)|y|=1.7319906; beta=4.1 reaches amplitude .549094059; beta=5 reaches 1.776029459; beta=10 reaches 4.928119358. The claimed global convergence does not prescribe a fixed number of updates.

## Scope and bridges

This model proves a qualitative jump from one attracting ground state to alternating polarity at one explicit gain threshold. It also proves why alternation cannot certify an infinite pyramid: on its entire bounded feedback state the only new recurrent structure is a two-cycle. Higher-level accumulation would require an additional nonresettable register, changed state dimension, or state-dependent resource law; none is implied by the polarity sign alone.

Archive connections:
- [Tournament zero-sum learning and two Lyapunovs](https://github.com/eliottcassidy2000/math/commit/cc12c0547c135af801c828650c05f4976c835ac2): a strict potential must be distinguished from a Lyapunov growth exponent. Here the updating law is specified and its global potential is explicit.
- [Period-doubling prefix discrepancy](https://github.com/eliottcassidy2000/math/commit/1d70f66e4c7e5fe94635ee8d6b73e01b9cc7c45b): the reduced symbolic clock has rich fluctuations; this continuous polarity map instead has no further doubling under the hypotheses.
- [Radial flatness of Collatz Lyapunov functions](https://github.com/eliottcassidy2000/math/commit/7cdb2845d373ee9c6dc1017f0904dbe482be16a3): a monotone amplitude of this type would need a genuine transfer theorem to apply to actual integer orbits, not merely the existence of an alternating sign in both.

An actual next mathematical target is to quantify how much memory or nonsymmetric feedback is necessary to escape this global two-cycle obstruction. This is a scoped recurrence theorem, not a proof of Collatz, an automorphism tower stabilization theorem, or an empirical claim.
