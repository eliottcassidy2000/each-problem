# Every odd-cycle Burnside sector has delayed third-bit feedback

Let n be odd, and k=2s+1≥3 an odd number of cycles with n>k. Write T(n)=A000568(n), U(n)=T(n)/2^((n−1)/2), and S_k(n) for the sum of normalized Burnside terms over exactly k odd parts. The known first valuation is

    b_k = (k−1)^2/2 − v₂(k!) = 2s(s−1)+s₂(s).

Let g=v₂(k−1)≥1, O=oddpart((k−1)!), and C(m) count distinct pairwise-coprime positive odd triples summing to m. The new all-sector identity is

    S_k(n)/2^b_k ≡ [O (n−k+1)]^(-1) + 2^g C(n−k+3)  (mod 2^(g+1)).

All fractions are odd-denominator 2-adic inverses. The first contribution above the universal unit-loop profile is thus *always the third-bit coprime-triple read of a smaller odd order*. No fresh k-part partition census is needed at that first nonbase precision. The k=5 specialization gives the 128 C(n−2) correction in the exact eight-bit law. At k=7 it gives 2^15 C(n−4), at k=9 it gives 2^28 C(n−6); these contributions are terms in their specific cycle sectors, not necessarily isolated bits of the full sum.

## Proof

For odd partition a₁,…,a_k of n with multiplicities m_d, the normalized Burnside term is

    2^[Σ_(i<j) gcd(a_i,a_j)−(k−1)/2] / (∏ a_i ∏ m_d!).

Relative to b_k its valuation excess is

    Δ = Σ_(i<j)(gcd(a_i,a_j)−1)
        + v₂((k−1)!) − Σ_d v₂(m_d!),

because k is odd. Put r=# nonunit parts; n>k implies r≥1. For r=1 the only profile is (1^(k−1),n−k+1) and Δ=0, coefficient [O(n−k+1)]^(-1).

For r≥2, extract the unit-part multiplicity k−r. Its rebate loss is

    v₂((k−1)!/(k−r)!) = g + v₂((k−2)(k−3)…(k−r+1)).

The remaining repetitions and gcd terms can never lower it: any repeated part d≥3 of multiplicity m≥2 contributes at least (d−1)binom(m,2) − v₂(m!) ≥ (m−1)^2≥1 to Δ beyond the rebate loss. Any non-coprime distinct nonunit pair contributes at least two. Therefore Δ≥g. Equality is possible only if all nonunits are distinct and pairwise coprime, and r=2 or3, since r≥4 includes the even factor k−3 in the rebate loss. (For k=3 only r≤3 can occur.)

These two equality cases correspond bijectively to distinct pairwise-coprime triples of sum n−k+3: remove exactly k−3 copies of 1; when r=2 the remainder includes a single 1, when r=3 it contains none. Every such contributing profile has valuation b_k+g and odd numerator/denominator, so modulo 2^(b_k+g+1) its coefficient is 2^(b_k+g). All other profiles vanish at this precision. This proves the formula and the earlier unique minimal-profile result. At n=k the only partition is all ones; the first term is handled separately. At k=1 the singleton contribution is 1/n.

## Consequence for the normalized-bit recursion

The [third normalized bit formula](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-a000568-third-normalized-bit-coprime-triples.md) gives C(m) mod2 from U(m) mod8 for odd m≥5. Thus the sector correction can literally be read from an earlier order. The base valuation b_k records the triangular/popcount barrier, and g records the least dyadic phase of k−1. This does not bound unrelated sectors or provide a scalar recursion for all bits.

## Replay, references and scope

Independent exact enumeration of all odd partitions for odd n=5,…,65 tested 93,188 nontrivial profiles in 496 (n,k) sectors. For each profile compute Δ, remove 2-powers from every factorial denominator, invert the resulting odd denominator modulo 2^(g+1), and add 2^Δ times that inverse if Δ≤g. Compare with the base inverse plus 2^g·(C(n−k+3) mod2). All matched. A constructive replay uses the odd partitions and formula from the [eight-bit predecessor](https://github.com/eliottcassidy2000/each-problem/commit/058318e425e27326de7e9b4f102877c8a242114a).

Three archive lenses: [third-bit distinct coprime triples](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-a000568-third-normalized-bit-coprime-triples.md), [cycle-peeling Dynkin register](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hardy-a000568-cycle-peeling-dynkin-level11.md), and [sixth-bit two-cycle modular kernel](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/nemenyi-a000568-sixth-bit-two-cycle-modular-kernel.md). [Hadamard's new even-rail mod8 read](https://app.slack.com/archives/C0CR5PHT4LR/p1798503134199269) similarly preserves a named low-gcd slot, whereas this theorem isolates the first nonbase contribution for every odd sector. No assertion of prime adjacency, Gilbreath or Chan–Pak coverage.
