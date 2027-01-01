# Exact height-weighted twist-base distribution

Extends Hadamard's count obstruction (Slack 1798825514.666099) to the full law and its critical moment. This is short integral naive-height ordering, not conductor ordering.

Consider nonzero AB, nonsingular short integral models y²=x³+Ax+B with |A|³,|B|²≤H and no prime with p⁴|A,p⁶|B. They form a unique short minimal pair for each rational isomorphism class within this convention. Put d=max{k:k²|A,k³|B}. The d is squarefree and the pair (A0,B0)=(A/d²,B/d³) is twist-primitive: no prime has p²|A0,p³|B0. Conversely any such pair and squarefree d produce a minimal pair with this exact d. Work with positive d; negative twist signs are absorbed in B0. Set T=H^(1/6).

Let N_d(H) count models at this d. For squarefree 1≤d≤T, Möbius inversion at the base counts nonzero pairs excluding common p²,p³ by

    sum_(l≤T/d) mu(l) · 4 floor(H^(1/3)/(dl)^2) floor(H^(1/2)/(dl)^3).
    
The contribution from singular pairs is O(T/d) (A0=-3a², B0=±2a³). Expanding floors and extending the main sum, using the tail of zeta(5), gives uniformly

    N_d(H)=4H^(5/6)/(zeta(5)d^5)
             +O(H^(1/2)/d^3 + H^(1/3)/d² + T/d).

For nonsquarefree d or d>T the count is zero. Summing over d gives N(H)=4H^(5/6)/zeta(10)+O(H^(1/2)+T log H), since sum squarefree d^(-5)=zeta(5)/zeta(10). Therefore the discrete law of d converges in total variation, with error O(H^(-1/3)), to

    Pr(d=k)= (zeta(10)/zeta(5)) mu(k)^2/k^5.

Indeed the sum of absolute count errors is O(H^(1/2)), and the limiting missing tail k>T is O(T^-4). This is the product law where each prime p enters independently with probability 1/(p^5+1); absolute convergence verifies the infinite products. The tail Pr(d≥D)~zeta(10)/(4 zeta(5) zeta(2) D^4) follows by partial summation of the squarefree counting function (itself immediate from sum_{a²|k}mu(a) and a floor sum).

## Weighted threshold, not just tightness

For s<4 (including negative s), E_H d^s converges to

    zeta(10) zeta(5-s)/(zeta(5) zeta(10-2s)).

The simple bound N_d≤4H^(5/6)/d^5 and N(H) asymptotic give domination by a summable d^(s-5). At the critical moment s=4, summing the uniform error with weight d^4 gives O(H^(5/6)): the three error summations respectively cost H^(1/2)T², H^(1/3)T³, and T^5. Also sum_{d≤T}mu²(d)/d=log T/zeta(2)+O(1). Hence

    E_H d^4 = zeta(10)/(6 zeta(5) zeta(2)) · log H + O(1).

The normalizing N(H) error times log H goes to zero. For s>4, E_H d^s is Θ_s(H^((s-4)/6)); upper follows from d≤T and count bound, lower by retaining (A0,B0)=(-1,1) and all squarefree d in [T/2,T] (positive density). Thus the typical twist length stays bounded while its fourth moment is already divergent. No rank information is implied by this divisor count.

This formalizes the obstruction to deriving the all-curves half-rank theorem from pointwise long-twist asymptotics for fixed families. Even a uniform long-twist theorem cannot control the typical small-d bases without a distinct short-twist/base-height argument.

Archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [moment tails](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301), [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd). The critical exponent 4 is the weight threshold of the model-height divisor law, not an elliptic-rank theorem.
