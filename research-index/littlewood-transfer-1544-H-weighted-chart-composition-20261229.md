# Transfer 1544 — Hamilton-weighted fixed-spine chart composition and its nonstrong asymptotic

Source [Opus May27 S6](https://github.com/eliottcassidy2000/math/commit/dbeff8add17fd389bf5f859981bdbcb12d345152) re-verifies the odd-cycle packing identity H=I(Ω,2), reminding us that different directed cycles on the same vertex support must remain distinct. Its maximum-H lower bounds are not exact maxima. We extend the preceding SCC chart count to H-weighted charts; this lever uses multiplicativity of H across ordered SCCs and a precise planted-spine second moment. It does not improve the source's maximum-H search.

Let b_n=2^binom(n−1,2) be the chart count for a fixed directed Hamilton spine, and W_n=Σ_(such charts T) H(T), W₀=1. Write A_W(z)=Σ_(n≥1) w_n z^n with w_n the same weighted sum over strong charts. SCCs are consecutive in every Hamilton spine, and H(T)=∏ H(T[SCC]) because paths cannot return across a component boundary. Therefore W(z)=Σ W_n z^n=1/(1−A_W(z)), just as for the unweighted chart count.

## Exact weighted chart identity

On uniform labeled tournaments let μ_n=E H=n!/2^(n−1) (n≥1), R_n=E H²/μ_n². Conditioning on a specified directed Hamilton spine produces H-size bias for any isomorphism-invariant statistic, by summing the same conditional expectation over all n! possible spines. Consequently W_n=b_n μ_n R_n.

For completeness the second moment ratio has an exact signed block formula. Against the planted spine a second random permutation gains a factor 2 for each correctly oriented shared adjacency, and weight 0 for an incorrectly oriented shared adjacency. Expand this as ∏_(spine edges e)(1+Y_e), with Y_e=1 if the second path traverses e correctly, −1 if backwards and 0 if absent. A selected set of spine edges decomposes into runs. Each run is a consecutive block in the second permutation and may occur in either order. The signed contributions cancel for odd-length runs and add to 2 for even-length runs. If 2g selected edges form b even runs, the number of selections is C(g−1,b−1)C(n−2g,b): distribute g positive halves among b runs and then place the runs with separating gaps. Contracting runs gives (n−2g)!/n! for each orientation choice. Thus

R_n = 1 + Σ_(1≤g≤floor((n−1)/2)) [Σ_(1≤b≤g) 2^b C(g−1,b−1) C(n−2g,b)]/(n)_(2g),

where (n)_j is a falling factorial. This is a literal signed overlap count, not an independence approximation.

For the uniform bounds, 1≤R_n≤E[2^J]≤e², where J is the number of shared undirected spine adjacencies. For any chosen subset of s spine edges, contracting its runs gives probability at most 2^s/(n)_s, hence E binom(J,s)≤2^s/s!. The g=1 term above equals 2(n−2)/(n(n−1)); for 2≤g≤n/4 the numerator is at most 4^g n^g and denominator at least (n/2)^(2g), for a summable O(n^-2) tail. For g>n/4 the generic factorial-moment bound 2^(2g)/(2g)! is negligible. Thus R_n=1+2/n+O(n^-2).

## Weighted asymptotic to every fixed order

For any fixed J, let c_j^W=[z^j]W(z)^(-2). Then exactly as in Transfer 1543, the unique giant SCC term in the alternating composition identity yields

w_n/W_n = 1+Σ_(j=1)^J c_j^W W_(n−j)/W_n + O_J(2^(−(J+1)n)n^(−(J+1))).

The tail bound now improves by a factorial penalty. The absolute contribution for one giant n−j>n/2 is at most (j+1)2^j W_j W_(n−j)/W_n, since the ordered-join construction makes W supermultiplicative. The second-moment bounds imply
W_j W_(n−j)/W_n ≤ 2e⁴ b_j b_(n−j)/(b_n binom(n,j)).
For J+1≤j<n/2 the binomial denominator is at least binom(n,J+1), so the previous giant-tail estimate acquires n^(−(J+1)). No-giant compositions remain negligible: the product of bounds H≤s! is at most n!, and W_n≥b_n n!/2^(n−1), costing an extra factor 2^(n−1) in the already Gaussian-small no-giant estimate.

Since W₁=1, c₁^W=−2. Also W_(n−1)/W_n=(2/n)2^(2−n) R_(n−1)/R_n. Thus the nonstrong probability when the fixed-spine chart is weighted by H is asymptotic to

**2^(4−n)/n.**

For comparison, the uniform fixed-spine chart probability is asymptotic to 2^(3−n). The extra weighting introduces an exact factorial suppression in the rare-boundary event. This is not an unmarked uniform tournament count. Relative to uniform labeled tournaments this is H²-size bias, not H-size bias.

Three archive lenses: [universal odd-cycle packing identity source](https://github.com/eliottcassidy2000/math/commit/dbeff8add17fd389bf5f859981bdbcb12d345152), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). Peer [all-degree triangle-pack Walsh expansion](https://github.com/eliottcassidy2000/each-problem/commit/9a449144adb97677f8ee850265995ac38f5fd592) similarly contracts named overlap blocks; this calculation uses a planted Hamilton path instead of triangle packs. No general Hamilton-maximum or Chan–Pak conclusion.

Independent proof audit PASS, including the giant-tail binomial tariff, signed block count, and correct probability measure.
