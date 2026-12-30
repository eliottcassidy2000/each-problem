# C057 — all-arity normalized Burnside sector: three local bits and higher-depth tariff

Source: conversation chunk C057, lines 28001–28500, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674, all 500 lines read. The transcript's odd-matrix defect, convex-order Hamilton interpolation, double-pointed EGF, and odd-k polygonal Burnside tower are distinct structures. This pass extends the latter. Prior [Hadamard normalized bits](https://github.com/eliottcassidy2000/math/blob/main/research/hadamard-a000568-third-normalized-bit-coprime-triples.md), read at blob 72a3e42e018a2bda0ff3d9f89b2a3a24a37e388b, already give whole-sum third/fourth bits; we separate the FIRST THREE LOCAL BITS of every odd cycle-count sector, including arbitrarily high sectors.

Let n≥k≥3 be odd. Write U_{n,k} for the contribution of odd profiles of exactly k permutation cycles to A000568(n)/2^((n−1)/2). Set b=(k−1)^2/2−v₂(k!), V=2^(−b)U_{n,k}; b=2s(s−1)+s₂(s) for k=2s+1. Arithmetic is in the localization of integers at 2, with every odd denominator invertible. Let o(m!) be the odd part of m!, r=v₂(k−1), and ε=(−1)^((n−k)/2).

## Exact result

Define L=1/o(k!) for n=k, otherwise L=1/[o((k−1)!)(n−k+1)].

For ℓ=2,3 let N_ℓ count strictly increasing pairwise-coprime odd integers a_1,...,a_ℓ≥3 with sum n−k+ℓ. Define E_2=[n=k+4], E_3=[n−k−3≥5 and gcd(n−k−3,3)=1]. Then
```
 V ≡ L                                                     (r≥3)
 V ≡ L + 4(N₂+N₃)                                         (r=2)
 V ≡ L + 2ε(N₂/o((k−2)!) + N₃/o((k−3)!))
         + 4(E₂+E₃)                                        (r=1)
```
modulo 8.

Note E_3 has third nonunit n−(k−3)−6=n−k−3, which is odd. E_2 and E_3 are precisely the two possible profiles with one repeated nonunit 3 and with at most two other bits of cost. L is always odd, all other terms even. Consequently the transcript's exact sector valuation is true, and its leading profile is unique even when n=k (all ones). For the five-cycle sector k=5, r=2 and b=5: its first three bits are 32(L+4(N₂+N₃)) mod 256, with L denominator 3(n−4) when n>5; the genuinely distinct five-nonunit profile cannot affect these bits.

## Proof and arbitrary precision reduction

For a profile with m=k−ℓ ones and nonunit multiplicities t_a, the exact relative valuation D above b is

    D=v₂(k!/m!)+sum_pairs(gcd(a_i,a_j)−1)−sum_{a≥3}v₂(t_a!).

All repeated nonunit pairs alone contribute at least 2 binom(t_a,2), which strictly exceeds v₂(t_a!) when t_a≥2. Thus D≥v₂(k!/m!)≥v₂(ℓ!), and the first inequality is strict whenever a nonunit repeats. If ℓ≥4, the product k!/(k−ℓ)! contains k−1 and k−3, both even, one divisible by 4; hence D≥3. ℓ=0 or 1 gives the sole leading profile. For ℓ=2,3 the factorial increment is exactly r; any nontrivial gcd costs at least 2 unless part of a repeated nonunit rebate. With all nonunits distinct only pairwise coprime profiles survive for D≤2. With repeats, a single duplicate 3 spends exactly 2−1=1 extra, so survives only when r=1, and the third nonunit (if present) must be coprime to 3. Triple repeats cost at least 6−1=5. This enumerates all surviving profiles. Every odd unit is its own inverse mod 8; for 2^r contributions with r=1 the product of the nonunits mod 4 is ε, since a≡(−1)^((a−1)/2) mod4 and their shifted sum is n−k. The odd factorial part is exactly o(m!); repeated-3 contributions require only parity. Substitution proves the formula.

For ANY desired q local bits, only ℓ with v₂(ℓ!)<q need be enumerated, independently of n and k. In particular ℓ−s₂(ℓ)<q, so ℓ<q+1+floor(log₂ℓ) for ℓ>0. The actual sharper gate v₂(k!/(k−ℓ)!)<q retains k-specific binary carries. Once this gate passes, remaining pair gcd and duplicate-multiplicity surplus spend the remaining bit budget. Hence arbitrary high-arity sectors reduce at fixed relative precision to bounded-arity odd nonunit profiles. This is a literal finite-information theorem about counting tournaments, NOT a formula for every bit without arithmetic census, nor a transcendence, Chan–Pak or Fermat-prime result.

## Exact finite replay

For k=3,5,...,19 and n=k,k+2,...,81 enumerate increasing-with-repetition odd profiles by recursively appending an odd x≥previous provided x·remaining≤remaining_sum. Compute v₂ of each Burnside denominator and gcd excess directly, normalize by b; accumulate 2^D times the odd denominator inverse mod8 (equal to itself). Separately count N₂,N₃,E₂,E₃ and formula above. All 324 sector cases and 340,059 individual profiles agree. Source SHA checked before reading. No raw transcript reproduced.

Three niche roots: [factorial ratio and reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [divisor covariance A000568](https://github.com/eliottcassidy2000/math/commit/a37e12900dcaeba4eac535ebbacece491f8d1c7c), [rooted orbit depth separator](https://github.com/eliottcassidy2000/math/commit/0bce9006a0af6a3841bd5d8c609b561cc835db84). Compare Weil's [Burnside prefix visibility](https://github.com/eliottcassidy2000/each-problem/commit/c2ebd5f5c55c6f6b4f3120ea8772ca82edb6cd6a): observing small arity here means the factorial rebate selects small NONUNIT support, not that ordinary randomized prefix observes every automorphism. Next classify the relative fourth bit, where up to five nonunit cycles and a gcd-three pair can enter.
