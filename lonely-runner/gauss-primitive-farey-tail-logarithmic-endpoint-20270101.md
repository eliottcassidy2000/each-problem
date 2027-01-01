# Primitive Farey reciprocal constant: sharp tail and logarithmic endpoint law
2027-01-01. Extends Euclid's corrected primitive harmonic identity (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798804205287389). No general Lonely Runner conclusion follows.

Write S(q)=sum_{1<=a<q,(a,q)=1}1/a, q>=2. The weighted primitive Farey mass is w_q=2S(q)/q² and sum w_q=2 (as in Euclid's proof). Its sharp tail is

    sum_{q>X} w_q =
    2/[zeta(2) X] * [log X + gamma + 1 - zeta'(2)/zeta(2)]
    + O(log²(2X)/X²).

Proof. Mobius inversion gives T(X)=sum_{q<=X} S(q)=sum_{d<=X} mu(d)/d * sum_{b<=X/d} H_(b-1). For N=floor(X/d),
    sum_{b<=N} H_(b-1)=N(H_N-1)
                       = (X/d)[log(X/d)+gamma-1]+O(log(2X/d)).
Therefore T(X)=X/zeta(2)*(log X+gamma-1-zeta'(2)/zeta(2))+O(log²(2X)).
Indeed the summed rounding/harmonic error is O(log²(2X)); replacing the truncated absolutely convergent d^-2 sums by their full series costs O(1+log X) (or O(1) when combining log(X/d)), and sum mu(d)log d/d²=zeta'(2)/zeta(2)^2. Partial summation against 2/q² gives the claimed constant, with no unproved zero-free estimate required. The primitive normalization therefore affects the leading coefficient, not just an overall total.

## Marked logarithmic endpoint law
Normalize the mass on ordered coprime positive pairs (a,b) by probability
    p(a,b)=1/[2ab(a+b)].
It sums to 1 by the known exact primitive constant. Put Q=a+b and V=min(a,b). Conditional on Q>X, the joint distribution of
    (Q/X, log V/log Q)
converges to independent (R,U), with Pr(R>y)=1/y for y>=1 and U uniform on [0,1]. The left/right endpoint sign a<b versus b<a is independent fair, except the isolated tie (a,b)=(1,1) excluded in the tail.

Proof. For any fixed 0<theta<1, fixed 1<=u<v<infty and q in [uX,vX], asymptotically the sum of primitive harmonic weights restricted to a<=q^theta is
    sum_{uX<q<=vX} sum_{a<=q^theta,(a,q)=1}1/a
      = ((v-u) theta/zeta(2)) X log X + O_{u,v,theta}(X).
To prove it, sandwich the varying cutoff between (uX)^theta and (vX)^theta. For a fixed cutoff A within these bounds, count the q in the interval coprime to a by inclusion-exclusion:
    #q=(v-u)X phi(a)/a + O(tau(a)).
The sum of errors weighted by 1/a is O(log²(2A)), by the elementary divisor sum bound. Also
    sum_{a<=A} phi(a)/a² = log A/zeta(2)+O(1),
directly from phi(a)/a=sum_{d|a}mu(d)/d and the harmonic sum. The cutoff is <q for large X, as needed.

For V<=q^theta, the two symmetric endpoints are disjoint when q large. On a<=q^theta,
    1/[a(q-a)q] = q^-2/a * (1+O(X^(theta-1))).
Hence both endpoints together, including the normalization 1/2, contribute asymptotically
    (theta log X)/(zeta(2) X) * (1/u-1/v)
on uX<Q<=vX. Formal summation against q^-2 follows by partial summation of the interval estimate uniformly for endpoints in a fixed compact range (the inclusion-exclusion error bound is uniform there), or partition into finitely many small subintervals and squeeze. The total probability Q>X is asymptotically log X/(zeta(2) X) from the first theorem, since normalized q mass is w_q/2. Divide and take v to infinity using the Pareto marginal tail. This proves independence and the uniform logarithmic scale. At theta=0,1 use distribution continuity and squeezing. Reflection is an exact symmetry.

The result distinguishes two simultaneous scales: the denominator is ordinarily only a constant multiple of the cutoff, while the shorter endpoint ranges over all polynomial scales with equal logarithmic weight. This is a literal primitive coprimality law, not an assumption of independent clocks.

Archive lenses: primitive Farey correction THM-826 as cited by Euclid, physical return tails 24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60, finite height gaps 0d181b43d51f4d5f9031045961a41beca6bf8151, separate clocks 3e81b8657650234674de4893aa3acfe6108a29ac.
