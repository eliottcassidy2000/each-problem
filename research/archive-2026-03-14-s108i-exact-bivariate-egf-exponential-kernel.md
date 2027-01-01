# Transfer 597 — exact bivariate succession EGF as a two-state exponential quadrature

Source [S108i](https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6), both source and output. It asks for the EGF of anti-succession-free permutations weighted by ascending successions, then gives an invalid insertion-only recurrence (deleting the largest label can *create* a descending adjacency). Transfer 590 already gives the exact ordinary generating function and seven-step recurrence. Here is an exact analytic bivariate EGF, including a correction to the source's q=1 expression.

Let P_n(u,v)=Σ_π u^s v^o, with P_0=1. Write a=u−1,b=v−1,s=a+b,p=ab. As in the marked run contraction, choose k required label edges and contract into g=n−k blocks. Distribute the k selected edges into g slots (weak compositions), each positive run of length j contributes a^j+b^j (one uniform direction). Therefore with
 H(z)=1+Σ_(j≥1)(a^j+b^j) z^j = (1−p z²)/(1−s z+p z²)
 one has P_n(u,v)=Σ_(g+k=n) g! [z^k]H(z)^g, interpreting the empty g=0 term at n=0.

For F(u,v;t)=Σ P_n t^n/n!, the following exact quadrature holds near t=0:
 F(u,v;t)=1/(1−t)+t ∫_0^1 (1,0) exp(t(1−x) M(tx)) V(tx) dx,
where, for w=tx and d=1−w,
 M(w)=[[0,1],[-p(1+w)/d,s/d]],
 V(w)=[s w/d², s² w/d³−2p w/d²]^T.
No special treatment of repeated characteristic roots is needed; the ordinary 2×2 matrix exponential is entire.

Proof. The k=0 part contributes 1/(1−t). For k≥1 use g!/(g+k)!=1/(k−1)! ∫_0^1 x^g(1−x)^(k−1) dx and sum in g. With G(z,w)=1/(1−wH(z)) this gives
 F=1/(1−t)+t∫ Σ_(k≥1)[z^k]G(z,tx) [t(1−x)]^(k−1)/(k−1)! dx.
The rational G is (1−s z+p z²)/[(1−w)−s z+p(1+w)z²]. Its successive Taylor coefficients g_k satisfy g_1=s w/d², g_2=s² w/d³−2p w/d², and g_(k+2)= (s/d)g_(k+1)−p(1+w)g_k/d for k≥1. Thus the displayed series is the first entry of exp(t(1−x)M(w))V(w). This argument is also formal coefficient by coefficient; analytic interchange is justified for sufficiently small t with fixed bounded u,v, since P_n/n! has at most exponential growth.

For q=1 (u=1,v=0), the simpler exact formula is
 F(1,0;0)=1, ∂_t F(1,0;t)=e^(−t)/(1−t)².
Indeed P_n(1,0)=Σ_(k=0)^(n−1)(−1)^k C(n−1,k)(n−k)!; multiplying its EGF coefficient by n reduces it to (n−k)/k!, and summing gives t e^(−t)/(1−t)². The ARCHIVED claim F=e^(−t)/(1−t)² confuses the function with its derivative: the source's second coefficient would be 3/2, while P₂(1,0)/2!=1/2.

Specializing v=0 yields the requested D_n(q) EGF for all q. At q=0 one recovers Hertzsprung avoidance; q=2 is the Hamilton second-moment evaluation but the old spectator-power formula strictly overcounts from n=8 onward. The matrix quadrature represents an exact bivariate transform, not a new proof of an extremal Hamilton claim.
