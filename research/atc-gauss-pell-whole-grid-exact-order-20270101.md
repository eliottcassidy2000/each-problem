# Whole-grid exact Gaussian Pell order, including the exceptional trit
2027-01-01. Combines [exact ordinary-integer period](https://github.com/eliottcassidy2000/each-problem/commit/998eae39408fb158a489c655f2e2b1ad21621e6f) with Hadamard's all-prime binomial valuation and Euler's exact exceptional inert-3 tariff, following the actual [ATC XX Gaussian grid](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2355-L2433).

Let p∈Z[i], |p|>3, D=p²−1, λ=p+u (u²=D), h≥1. Put M=D^h unless v_3(D)=1. In that exceptional case let t=v_3(4p²−1)≥1 and put
 M=(D/3)^h * 3^max(1,h−t+1).
The exact order of λ in (Z[i][u]/(u²−D,D^h))^× is

 ord(λ)=lcm(2, N(M)/gcd(Re M,Im M)).

This is an exact integer order with no subgrid restriction.

Proof. For every Gaussian prime π|D outside the exceptional inert 3, the coefficient s_m of u in λ^m satisfies vπ(s_m)=vπ(m), for signed nonzero m. Expand s_m=Σ_{k≥0} binom(m,2k+1)p^(m−2k−1)D^k for positive m; the leading term has valuation vπ(m), and for k≥1 the identity binom(m,2k+1)=m binom(m−1,2k)/(2k+1) gives a strictly higher bound. At the Gaussian prime above 2 the denominator is odd. For rational residue characteristic ℓ≥5, k>v_ℓ(2k+1), and when ℓ=3 with v_3(D)≥2, 2k>v_3(2k+1). Negative m follows by λ^−1=p−u.

For v_3(D)=1 and 3∤m, the leading term is a unit and all others divisible by 3. For m=3k use λ³=p(4p²−3)+(4p²−1)u, whose new radicand is (4p²−1)²D of valuation 1+2t≥3. Apply the strict leading-term argument there, so v_3(s_m)=v_3(m)+t−1 when 3|m. Hence s_m≡0 mod D^h iff M|m.

Reducing λ^m at the factor p+1 shows m must be even for λ^m≡1 mod D^h: its constant coordinate is (−1)^m modulo p+1, and |p+1|>2. Conversely if m=2k and s_m≡0 mod D^h, x_m+1=2x_k². For every π|D, x_k is a unit since the norm relation x_k²−D s_k²=1. Thus
 vπ(x_m−1)=vπ(D)+2vπ(s_m)−vπ(2)≥h vπ(D).
At odd primes this is immediate; at the ramified prime over 2 use vπ(2)=2 and (h+1)vπ(D)≥2. Therefore λ^m≡1 iff m is even and M|m. For ordinary integer m, M|m requires N(M)|m Re M and N(M)|m Im M, giving the least positive integer m spacing N(M)/gcd(Re M,Im M). Combining proves the displayed order.

A decoder for λ^j uses the degree-<2h expansion λ^j=λ^ε (1+2uλ)^q, j=2q+ε, modulo D^h. This replaces exponential congruence witnesses by bounded-degree expressions at fixed h. As the source's sign check still fixes the sign of a nearest-power solution, uniqueness is guaranteed by the exact ordinary-integer period, not merely by |D|^h/3^h. When D is odd and primitive over Z and not divisible by inert 3, the full order is 2 N(D)^h, e.g. p=m(1+i) for nonzero m∈6Z.

No assertion that primitive D holds on the whole Gaussian grid, or about independent analytic interpolation. Ramanujan's entire Chebyshev-coordinate sampling can separately use a coarse lattice with scale chosen from the discrete guard; the polynomial proof avoids the branch radius, independently of this order formula. This is an exact local refinement of index decoding.
