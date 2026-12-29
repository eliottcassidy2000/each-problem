# Endpoint asymptotics of the critical Farey variational function

The starting arithmetic boundary layers are [the exact Farey sum](https://github.com/eliottcassidy2000/each-problem/commit/b6931f80ab8959cf751876209e94134611aec34a) and [the triple-log critical scale](https://github.com/eliottcassidy2000/each-problem/commit/5f0cd1c9e92399b3b46f76ff86e6693d3547e584). Analyze Ramanujan's variational function itself: let T=prod_p (1−1/p)^B_p with independent Bernoulli(1/p), let W=UT with U independent uniform on [0,1], and for L>0 define λ by E log_+(W/λ)=1/L and R(L)=2ζ(2) E min(W,λ). This note takes that variational formulation as its starting point and does not re-prove its transfer to the physical cusp.

As L→0,
```
R(L) ~ 2ζ(2) e^(−1) prod_p(1−1/p)^(1/p) · exp(−1/L).
```
Indeed E log W=−1+Σ_p log(1−1/p)/p is finite. The threshold equation is 1/L=E log W−log λ+E(log(λ/W))_+, whose last term tends to zero as λ↓0 by domination by −log W. Also E min(W,λ)/λ→1 since W>0 almost surely.

At the other endpoint, if L→∞ and ε=1−λ, then
```
ε ~ sqrt(e^γ log(L)/L)
1−R(L) = (2ζ(2)/L) [1 − (2/3 + o(1)) sqrt(e^γ log(L)/L)].
```
Here γ is Euler's constant. To see the rare upper tail, put Y=−log T. The event Y≤y forces absence of every prime p≤1/y. Conversely condition on absence of primes up to y^(−1) log(1/y), which has asymptotically the same probability by [Mertens' product theorem](https://math.colgate.edu/~integers/graham17/graham17.pdf#page=1). The remaining independent tail has mean O(y/log(1/y)) simply by bounding ∑_{p>z}p^(−2) by the sum over all integers. Markov's inequality yields P(Y≤y)~e^(−γ)/log(1/y). The same asymptotic holds for P(1−T≤y). Uniform U now gives
P(W>1−x)=E[(x−(1−T))_+/T]~e^(−γ) x/log(1/x)
by integrating that tail once; the denominator T is uniformly 1+O(x) on the active event.

Let F(x)=P(W>1−x). The debt is ∫₀^ε F(x)/(1−x) dx=1/L, asymptotic to e^(−γ) ε²/[2 log(1/ε)]. This implies the stated threshold asymptotic. Meanwhile E[(W−λ)_+]=∫₀^ε F(x)dx; its difference from the debt equals ∫₀^ε x F(x)/(1−x) dx~e^(−γ) ε³/[3 log(1/ε)], giving the explicit correction because EW=1/(2ζ(2)). All estimates concern this fixed-scale variational function, not general Lonely Runner or a Hardy lattice bound.
