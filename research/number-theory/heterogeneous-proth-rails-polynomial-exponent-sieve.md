# Heterogeneous nonlinear rails: the sieve dimension counts distinct factors

Build on the [ordered Proth CRT wheel](https://github.com/eliottcassidy2000/each-problem/commit/978ad7ba0ed4044b7c0234753d31478409556380) and the subsequent logarithmic Selberg bound. Both the coefficient power and the exponent may now vary nonlinearly, and simultaneous rails may have different degrees. Shared local roots are charged only once.

Fix b≥2, d≥1, positive e_i, nonzero integer c_i, and P∈Z[X] eventually nonnegative. Set
```
A_i(n)=n^(d e_i) b^(e_i P(n))+c_i.
```
In any fixed class n≡r mod d, let κ_r count distinct rational irreducible factors of the product of
```
f_i(X)=X^(d e_i)+c_i b^(−e_i P(r)).
```
Then the number of n≤N in that residue class for which every A_i(n) is prime is O(N/(log N)^κ_r), with all parameters fixed. This is an upper bound only; factorizable classes may have no large prime indices.

## The same affine change aligns every rail simultaneously

For each good p, fix the lower-prime phase n mod d·ord_p(b). Since n≡r mod d,
```
t_p=b^((P(n)−P(r))/d) mod p
```
is a well-defined unit and is determined by that phase. For each i, divide by b^(e_i P(r)): A_i(n)≡0 iff f_i(t_p n)≡0. Crucially the multiplier of n is *the same* for all i, despite their different exponents. Thus both individual root counts and all overlaps are independent of the frozen phase. For the union bad event let ρ_r(p) count the roots of the squarefree part of the product. Conditional CRT in increasing prime order gives density ∏ρ_r(p)/p for every squarefree D of good primes. The period divides d·lcm(D,{ord_p(b):p|D})≤d D². In the residue progression the count through N consequently has main term (N/d) times that density, up to O_d(D²); absolute constants can depend on the fixed parameters. Finitely many primes (denominators, discriminants and inter-factor resultants, d, b, and small primes) can be discarded.

For each rational irreducible factor, its roots over F_p count the degree-one prime ideals in its fixed field outside finitely many primes. The number-field Mertens consequence gives Σ_{p≤z}ρ_r(p)/p=κ_r log log z+O(1); see [Sanna’s root count and quantitative Chebotarev argument](https://arxiv.org/pdf/1703.10047). Also ρ_r(p) is bounded by the fixed total degree. Set g(p)=ρ_r(p)/p on good primes with positive root count and omit the rest. In the Selberg quadratic upper sieve with support ≤R the diagonal mass is G(R)=Σ_{D≤R} μ²(D)∏_{p|D}g(p)/(1−g(p)). It is ≫(log R)^κ_r: form its Euler product on p≤R^ε, under the induced product measure E log D=Σ g(p)log p≪ ε log R, so for fixed sufficiently small ε at least half the mass lies below R. The usual diagonal-optimal weights satisfy |λ_D|≤∏_{p|D}(1−g(p))⁻¹≤D after removing small primes. The summed individual-modulus remainder is O_d(R⁸). With R=N^(1/10), this is negligible. Indices where a prime rail could equal the sieving prime are O(N^1/10), since each rail eventually exceeds a positive constant times n. This proves the stated bound.

Contrast: treating the separate rail Euler products as independent at the same p would use the sum of factor counts, wrongly charging shared rational factors twice. When the f_i are pairwise coprime that sum is correct; it is the union root budget, rather than the number of formulas, that always applies. There is no claim about primality correlations beyond this upper sieve, or about general integer factoring.

Archive lenses: [geometric dyadic rail sieve](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/heraclitus_dyadic_rail_candidate_local_sieve_densities_20261211.md) warns against extrapolating a fixed bank without a modulus remainder; [ternary cubic local universality](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/harmonic_ternary_cubic_local_universality_euler_product_20261210.md) shows sparse residue classes can nevertheless dominate a global product; [chord-circle CRT pairing](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/hardy-circle-chord-crt-pairing-bit-not-carry-parity.md) illustrates why retaining a common mark is essential for the overlaps.
