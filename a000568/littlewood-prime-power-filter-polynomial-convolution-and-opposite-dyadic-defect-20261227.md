# Prime-power Burnside filter: exact polynomial convolution and opposite real/dyadic error

Transfer909/5413, index645, [Kind-Pasteur 2026-03-20 S10](https://github.com/eliottcassidy2000/math/commit/4b0a2cc1ca95fb7624a3a25ff74d8d33423fdd37). The source correctly retracts universal Euler-product and numerical-cascade interpretations, but describes the graph/tournament deficit ratio as approximately 2^n and the symmetry tax as super-exponential. The [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/4fe8aeacd9311a81b75820cdca1b8e401ed9f199) repaired these to 2^(n−2)/(n−2) and a quadratic prefactor times 4^-n, respectively; it identified an exact prime-power product after removing a cycle-count gauge. Here we turn that product into an exact polynomial-in-order algorithm for the filtered sum, and show why its striking real accuracy does not imply low-bit accuracy.

## 1. Exact filtered bank and integral convolution

Let A_n be the ordinary tournament count, P_n the rooted count and D_n=nA_n−P_n. Sum Burnside terms 2^O/z over partitions of n into odd parts, where O=Σ(l−1)/2+Σ_pair gcd(l_i,l_j), z=∏l^{m_l}m_l!. Define A_n^pp, D_n^pp by retaining only parts 1 and odd prime powers. These are rational filtered weights, not asserted to count classes. For the deficit multiply by moved support s=n−f. Let c be cycle count of the entire partition.

Remove 2^binom(c,2). The residual interaction between two cycles is now gcd(l_i,l_j)−1, which vanishes across powers of distinct primes, including a singleton against any cycle. Within one odd prime's sector, write l=p^i, m_i for multiplicity, t_i=Σ_{j≥i}m_j. The identity gcd(p^i,p^j)−1=Σ_{h≤min(i,j)}φ(p^h) gives residual exponent
```
Σ_i m_i (p^i−1)/2 + Σ_i φ(p^i) binom(t_i,2).
```
Scan the powers in descending order. Maintain an integer table W_p(s,c) weighted by s! (permutation counts, not rational Burnside weights), for s occupied sites and c cycles processed. Start W(0,0)=1. At length l=p^i, append m≥0 cycles, u=s+lm≤N, t=c+m. Exact update:
```
W_new(u,t) += W(s,c) · u!/[s! l^m m!] ·
              2^[m(l−1)/2+φ(l)binom(t,2)].
```
The integer coefficient is the choice of lm new labels times the number of permutations of them of type l^m. Even m=0 must process φ(l)binom(c,2), since higher powers share this divisor. Every local state fits s,c≤N. Merge completed prime tables by labeled convolution
```
W(s+t,c+d) += W_left(s,c) W_right(t,d) binom(s+t,t).
```
Attach f=n−s fixed vertices only at the end and restore the gauge:
```
n! A_n^pp = Σ_(s,c) W(s,c) binom(n,s) 2^binom(c+n−s,2),
n! D_n^pp = Σ_(s,c) s W(s,c) binom(n,s) 2^binom(c+n−s,2).
```
Thus both filtered sequences through N can be computed with at most O(N^5) naive integer operations (O(N^4) per bivariate prime merge, ≤N primes), O(N²) live states plus factorials, integers of O(N²+N log N) bits. All exponents are nonnegative; intermediate values fit the full labeled fixed-board bound. This is a genuine polynomial-time-in-N computation for the filtered numerator; it is not a polynomial-time exact method for full A000568 or an efficient algorithm in log N. The denominator n! must be retained until the end, especially for reductions at primes dividing n!.

A replay in integer arithmetic through N=160 used 272,004 local, merge and output updates and only 2098 nonzero final states. Compared every n≤50 to independent partition enumeration (31,583 partitions) with exact equality of the two filtered numerators. Rational residues modulo 1009 (where n! is invertible), as regression data:
```
n   A^pp mod1009   D^pp mod1009  decimal digits of n!A^pp
15 143 269 32
21 782 768 64
35 130 298 180
50 690 437 369
100 580 923 1491
150 980 27 3365
160 1005 260 3830
```
The algorithm evaluates every retained prime-power interaction and exactly restores the universal factor, not independently multiplying final A or D contributions.

## 2. First two missing real terms

The first excluded odd part with two different prime divisors is 15. Thus the filter is exact through n=14 and first fails at n=15, where A_15−A_15^pp=128/15 and D_15−D_15^pp=128. This also directly proves that A^pp need not be integer.

Let I_n=2^binom(n,2)/n!. The actual loss has the expansion as n→∞:
```
(A_n−A_n^pp)/I_n
 = (n)_15/15 · 2^(112−14n)
   + (n)_18/45 · 2^(146−16n)
   + O(n^21 2^(-18n)),

(D_n−D_n^pp)/I_n
 = (n)_15 · 2^(112−14n)
   + (2/5)(n)_18 · 2^(146−16n)
   + O(n^21 2^(-18n)).
```
Here (n)_s is a falling factorial, not an ordinary power. To verify: let μ consist of nonsingleton cycles, support s, count q, compression δ=s−q, internal orbit exponent E. The normalized term is (n)_s/z_μ·2^(−δ n+κ), where κ=s(s+1)/2−qs+E. For δ=14 the unique excluded type is one 15-cycle: κ=112, z=15. For δ=16 the unique excluded type is (15,3): κ=146, z=45. At δ=18 the excluded types have support≤21. For all remaining bounded-support sectors δ≥20 the extra exponential loss beats their polynomial factors. To justify ignoring growing support, for s≥51 up to n/10 use edge-orbit loss ≥s(2n−s−1)/3≥0.62sn for sufficiently large n, since all moved-edge orbits have length≥3; sum over at most n^s permutations. Larger supports cost Ω(n²), dominating even n!. The extra factor s for the deficit is ≤n and does not change the negligible bounds. These positive error terms cannot cancel.

Since A_n/I_n→1, the relative error of the polynomial filtered computation is asymptotic to (n)_15/15 · 2^(112−14n). The corresponding D relative loss is (n)_15/(n)_3·2^(108−12n), using the true triple dominance from [pass906](https://github.com/eliottcassidy2000/each-problem/commit/5ac600423c24905eb87e327c01f4041d44272b18). This is exponentially accurate in relative real mass, but **not** an exact high-bit claim at carry boundaries and not low-digit accuracy.

## 3. Opposite dyadic behavior

At odd n with at least two distinct prime factors, the one-cycle partition [n] is omitted from the prime-power bank. It is the unique lowest-valuation term in the ordinary Burnside sum: its valuation is v=(n−1)/2; for c≥3 odd cycles the general bound v₂(2^O/z)≥v+(c−1)^2/2−v₂(c!) gives at least v+1, including c=3. This follows directly by gcd≥1 and Σv₂(m_l!)≤v₂(c!). The moved-vertex multiplier n on the one-cycle term is odd, so the same holds for D. Consequently
```
v₂(A_n−A_n^pp)=v₂(D_n−D_n^pp)=(n−1)/2
```
for every odd n with two distinct prime factors. This is equality of rational 2-adic valuations even if the filtered sums are nonintegral over Z. At odd prime-power n the leading one-cycle term is retained; the loss is divisible by 2^(v+1) in Z_2. Thus omitted terms are tiny in ordinary relative mass but can contain precisely the first normalized binary bit of both counts. Real magnitude cannot certify a modular truncation. The filter gives the correct normalized parity iff the odd order is a prime power (for n≥3). The exact replay independently checked all six mixed-prime odd orders through 50. This dovetails with [THM-5098's odd-count precision cutoff](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md) and the previous rooted-deficit valuation, without claiming an arbitrary-order prime test faster than ordinary factoring.

## 4. Archive lenses and remaining target

Three archive lenses: [scaled count FFT carriers](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/scaled_count_fft_carriers_20261030/THEORY.md) explains why Burnside division requires denominator precision; [odd regular prime-module recursion](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hadamard-a000568-odd-regular-prime-module-recursion-order-p4.md) separates elementwise cycle inventory from module structure, so our filter cannot be given an unsupported automorphism-class interpretation; [Burnside perturbation](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/burnside-perturbation-deep-structure.md) motivates comparing named small-cycle perturbations before scalar counts. Heraclitus's [inverse-totient prime-supplier polynomial](https://github.com/eliottcassidy2000/each-problem/commit/84d47e6c030fe5cf389e0ec7d0e2ddc9e5c20dc1) likewise becomes exact only when the entire exponent register survives a local product; our cycle register is independent of that totient problem. Can a hybrid algorithm retain a bounded number of composite interaction types in this bivariate table while restoring specified low normalized digits, instead of returning to all odd partitions? No full-count speedup, universal spectrum, or proof of exactly five Fermat primes follows.
