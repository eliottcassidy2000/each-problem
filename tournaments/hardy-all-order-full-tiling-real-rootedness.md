# All-order real-rootedness despite claws: full tiling and its deletion deck

Source [KPS S14](https://github.com/eliottcassidy2000/math/commit/0654d455472e02108d9a8082a7de8c24867ec264). The universal conjecture was already disproved in [THM-025](https://github.com/eliottcassidy2000/math/blob/6ee34d3426f0acd199e9f7b2c6d9aae85fab3c30/01-canon/theorems/THM-025-real-roots-disproved.md). Here is a complete proof on the full-tiling family, with arbitrary nonnegative deletion fugacity. In particular the full conflict graph has real-rooted independence polynomial even after the claws begin at n=9. No claim for arbitrary induced subgraphs.

Let a=1+y≥1. From [S13 renewal](https://github.com/eliottcassidy2000/each-problem/commit/0fd5f8182be23e092ad015b6ba389e40e1d355b2), the polynomial F_n(x) in cycle activity x has generating function

    Σ F_n(x) z^n = (1−z²)/(1−az−z²+(a−x)z³).

F_0=1,F_1=a,F_2=a²; degree k=floor(n/3), positive coefficients (odd intervals and singleton tiles).

## Theorem
For every real a≥1, all k roots of F_n are distinct negative real numbers. More precisely all are strictly less than x_c=a−(s_0³+a s_0²−s_0), where s_0=(2√(a²+3)−a)/3≥1.

Proof: Parametrize x=a−(s³+a s²−s), s>s_0. The characteristic polynomial R³−aR²−R+a−x has one root −s and a conjugate pair r, rbar with

    Re(r)=(a+s)/2, |r|²=s²+as−1, θ=arg(r)∈(0,π/3).

Here s_0 is the double-root threshold from (a+s)^2=4(s²+as−1); the parameter x is strictly decreasing in s≥1, x_c≤0. As s increases from s_0 to ∞, θ goes continuously from 0 to π/3 (indeed strictly increases, by differentiating cosθ). Partial fractions give F_n = A_0(−s)^n + 2 Re(A r^n), with

    A_0=(s²−1)/(3s²+2as−1), A=(r²−1)/(3r²−2ar−1).

A_0∈[0,1/3), Re A=(1−A_0)/2>1/3 because F_0=1. Also |r|>s since as>1. Thus 2|A||r|^n>A_0 s^n, so wherever the continuous phase nθ+arg A equals jπ, the sign is exactly (−1)^j. Since Re A>0, take arg A∈(−π/2,π/2), and A→1/3 as s→∞. At the lower end, if a>1 the coalescing roots have positive r0>1 and Im A→−∞ (denominator (r+s)(r−rbar)); phase tends to −π/2. Therefore a point at phase zero exists before the first positive jπ. If a=1, A=(r+1)/(3r+1) and phase tends to zero; a point sufficiently near the lower end has positive sign, since 2Re A→1 and A_0→0. At the upper end the phase tends to nπ/3. Choose increasing first hits of jπ for integers 1≤j<n/3. This gives alternating signs beginning with a positive point. If n=3k, use the sign (−1)^k for sufficiently negative x from its positive leading coefficient; if n≠3k use j=k. Hence k disjoint open sign-change intervals in x<x_c. By degree these are all the roots, each simple. QED.

Exact finite control independent of the phase proof: generate F_n with recurrence F_n=aF_{n−1}+F_{n−2}+(x−a)F_{n−3}. For a=1,2,3,7 and n=3..100, count negative roots by Sturm chain (signed pseudo-remainders with positive primitive rescaling). All 392 polynomials have exactly floor(n/3) negative distinct roots. The same proof covers each real a≥1.

Archive crosslinks: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4). Peer [half-order entropy threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) likewise keeps the actual spectral phase. Next: asymptotic root law and quantitative zero fence.
