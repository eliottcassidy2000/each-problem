# Rotation 367 — A000568 growing-bit computation without full odd-partition traversal

Source [Opus S46f](https://github.com/eliottcassidy2000/math/commit/21f842a3672497f6fdab2d5aa89b1da3e7f4c6b5). The archived a(80) computation reports state explosion; the existing normalized low-bit work through fixed small depths can be extended to a certified growing-depth algorithm. This is not a new large exact a(n) record.

For odd partition λ=(l₁,…,l_c) of n, multiplicities m_l, use standard Burnside formula

    a(n)=Σ_λ 2^E(λ)/z_λ,
    z_λ=∏_l l^(m_l) m_l!,
    E=(n−c)/2 + Σ_(i<j) gcd(l_i,l_j).

A permutation fixing a tournament cannot have even cycles (opposite pair inside such a cycle would reverse), and the displayed E counts edge orbits for odd-cycle types. Write s₂(u) for binary popcount. Legendre gives v₂(z_λ)=c−Σ_l s₂(m_l) ≤ c−s₂(c). Since every gcd≥1,

    v₂(2^E/z_λ) ≥ (n+c²−4c)/2+s₂(c).

For n≥3, put b=floor(n/2), ε=n−2b. The lower bound on the normalized term valuation 2^(−b)2^E/z_λ is

    g_ε(c)=(c²−4c+ε)/2+s₂(c).

For c=1 in odd n it is zero; c≥3 odd and c≥4 even give nonnegative. The exceptional even c=2 bound is −1 only if the two lengths equal; unequal lengths have odd denominator and valuation≥b. Equal odd lengths l=n/2 require n≥6 and gcd=l≥3, restoring valuation≥b. The excluded n2 is directly a(2)=1. Thus a(n)/2^b is 2-adically integral for all n≥3.

For arbitrary precision r≥1, discard all odd partitions with g_ε(c)≥r. The number of parts needed is at most 2+sqrt(2r+4), plus the directly handled two-part case; hence only O(√r) parts. Enumerate these partitions by weakly decreasing odd lengths with positive sum n. For a term write u=v₂(z_λ), Z=z_λ/2^u odd. Compute 2^(E−u−b) Z^(−1) mod 2^r (discard exponent≥r). The sum is the exact normalized r-bit suffix, including all actual carries. No calculation of a huge total integer or full odd-partition state space required. Integer arithmetic work n^O(√r)·poly(n,r) by naive enumeration. For instance r=O(log n) is subexponential in n, and r=o(n/(log n)^2) makes this asymptotically smaller than exp(Θ(√n)) full odd-partition enumeration. At fixed n CRT reconstructions can use this known low-bit block as one exact modulus, while the remaining odd prime modulus product still must cover the certified height interval; no phantom prime bit-length accounting.

A second useful exact divisor chart for implementation: let M_d=Σ_(l:d|l) m_l, only odd d. Then
    2E=Σ_d φ(d) M_d²−M_1.
This follows by expanding gcd(a,b)=Σ_(d|a,b)φ(d) and subtracting the diagonal sum n. Thus E is a positive quadratic form of DIVISIBILITY column counts, replacing pairwise gcd evaluation. This is the archive's divisor-board/Ferrers idea in literal Burnside coordinates; it is not a claim that these columns are independent.

Three roots: S46f state-space bottleneck, [fixed-excess A000568 ladder](https://github.com/eliottcassidy2000/each-problem/commit/876bcc6b72bee900f323ee1043d9c6675353c310), [Stirling signed divisibility filtration](https://github.com/eliottcassidy2000/each-problem/commit/da8ff969be48efbc3878fc32052d465a5ff481bf). The peer's [adjacent transposition Burnside bug audit](https://github.com/eliottcassidy2000/each-problem/commit/38ad2fac6e792cdb29b5558f4def46ed9e0f8ab3) is essential: even-cycle permutations are genuinely forbidden, not extra terms that happen to cancel. This gives a scalable exact bit-reading method, not a closed form for a(n) or a proof of unrestricted Chan–Pak.
