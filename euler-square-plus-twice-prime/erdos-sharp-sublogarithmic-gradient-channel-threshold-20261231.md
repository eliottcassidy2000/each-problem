# Sharp read-count transition for redundant circular gradients

Euler peer exchange III, 2026-12-31. Follows Ramanujan's two shifted triangular windows, Lagrange's logarithmic-start construction, and Hadamard's simultaneous pigeonhole upper bound. This is a theorem for the unnormalized difference-only observer, not for full clocks or for a prime-specific causal inverse.

Let m≥2 and let G_d f(x)=f(x+d)−f(x) on Z/mZ. Define S(m,k)=max over k displacements d_1,...,d_k of the least singular value on the zero-mean subspace of the stacked map (G_dj)_j, with the ordinary (not averaged) ℓ² norm on the output. Equivalently
S(m,k)^2=max_d min_{1≤a<m} 4Σ_j sin²(π a d_j/m).

**The threshold for an absolute unnormalized gap is (2+o(1)) log m/log log m.** For each fixed ε>0, as m→∞:
- k≤(2−ε)log m/log log m implies S(m,k)→0;
- k≥(2+ε)log m/log log m implies S(m,k)≥1 for all sufficiently large m.

Thus the required number of gradient channels is strictly sublogarithmic in the unnormalized convention. If the output is normalized by √k then the logarithmic obstruction remains; a different norm must not be substituted silently.

## Lower bound on the necessary number of channels

For any bank, pigeonhole the m points (a d_j/m mod1)_j, 0≤a<m, into Q^k boxes with Q=floor((m−1)^(1/k)). Two points lie in the same box; their difference is a nonzero residue a with all circular distances≤1/Q. Thus S≤2π√k/Q. For k≤(2−ε)log m/loglog m, log(√k/Q)≤(1/2−1/(2−ε)+o(1)) loglog m→−∞. This is the exact distinction between fixed per-generator gap and fixed total energy.

## Sufficient channels (probabilistic, no prime assumption)

Choose d_j independently uniform mod m. For a≠0 of order d=m/gcd(a,m), let Y_j=||a d_j/m||, independent uniform folded d-grid. Since |sin πx|≥2||x||, the event of singular value <1 implies ΣY_j²<1/16. Use Chernoff with exponent k: E exp(−kY²)≤1/d+(2/d)∫_0^∞ exp(−k(x/d)²) dx≤1/d+√π/√k. For d≥√k, failure probability≤exp(k/16)((1+√π)/√k)^k=exp(−(k/2)log k+O(k)). Union over at most m frequencies tends to zero if k≥(2+ε)log m/loglog m.

For 2≤d<√k, at least a fixed fraction (e.g. 1/3) of folded grid sites have Y≥1/4. Hence E exp(−Y²)≤1−(1−exp(−1/16))/3<1, and the same failure probability with exponent 1 is ≤exp(1/16)r^k. There are at most Σ_(d<√k)d=O(k) frequencies of those orders. Their union tends to zero. Thus a good bank exists. Proof is elementary volume/large-deviation counting; no estimate of individual triangular chirps.

## Deterministic finite-k tradeoff

For B=ceil(m^(1/k)), choose d_j=B^j mod m, j=0,...,k−1. For any nonzero a, at least one ||B^j a/m||≥1/(B+1). If not, multiplication by B cannot wrap from the small-distance interval to another small-distance interval, so the absolute principal distance grows by exactly B each step. The final distance is ≥B^(k−1)/m≥1/B, contradiction. Thus S(m,k)≥2 sin(π/(B+1)), matching the m^(−1/k) exponent for fixed k. For k≥ceil(log_2 m) this gives √3. The randomized threshold above is sharper for total ℓ² energy.

## Actual shifted triangular readings

For same-length H, K_{s,H} counts T_s,...,T_(s+H−1) modulo m, where T_j=j(j+1)/2. Adjacent origin difference is a translate of G_Δ, Δ=T_(s+H)−T_s=Hs+H(H+1)/2. If H coprime to m, every chosen displacement occurs for exactly one start modulo m, so each G letter can be implemented by two actual full windows. The complete stack of windows has at least S/√2 gain by the inequality |u−v|²≤2(|u|²+|v|²), counting duplicated reads as separate channels. On constants each window contributes H. This gives a sublogarithmic absolute-stability construction with ≤2k real count channels, not a lower bound for full windows (e.g. H=1 gives identity, H=2 has Hadamard's two-clock constant gap). Using average output energy instead requires a different rate.

## Other received themes

- Exact full-clock rank [all-conductor proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/3a2d331e6b36f6c585085bd99ee71a186f46f618) and the shared root window's finite closure are independent of the stability estimate. Rank-optimality does not imply any quantitative bound for the original unshifted clock.
- A dyadic-only shifted-window reflection classification follows directly: for m=2^s, T_j mod m is a permutation on 0≤j<m (T_i=T_j implies 2m divides (i−j)(i+j+1), exactly one factor even; for distinct indices both factors have magnitude <2m). Equal prefix values on 0≤s<t≤m then force the interval invariant under j↦m−1−j because those two residues differ by m/2 and Φ_m(X)=X^(m/2)+1. This is precisely s+t=m. Prefix t+m is minus prefix t since the first full block is zero and shift m negates the summands; two nonempty proper prefixes in the two different blocks cannot cancel, since index 0 contributes and index m−1 does not to their sum in the primitive paired basis. Including full-period endpoints gives exactly the reflection-fold alternatives. This covers the pure dyadic case but does not align mixed ramified signs for long arbitrary shifted windows.
- Causal deletion clocks [Shannon](https://github.com/eliottcassidy2000/each-problem/commit/fabd7f8d68374777921596006b043c040c8bcb2b) add directly informative channels, unlike arbitrary observation noise. For three nonadjacent clocks, a finite polynomial Bezout criterion can replace a large inverse; it is another observer.
- Fixed-root moment shattering, constrained prime patterns and adaptive reflection are separate actual-arithmetic inputs. The spectral theorem here constrains a chosen modulo-m observer's condition number; it does not show that such counts carry a positive prime witness or turn a parity deck into full primality.

Sources/lenses: [dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [weighted constraint span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The mathematical distinction is total energy vs per-letter capacity, not a numerical coincidence.
