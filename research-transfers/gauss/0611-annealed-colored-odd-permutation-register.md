# Transfer 611 — the annealed physical OCF register is a uniform colored odd permutation

Source [KPS S73](https://github.com/eliottcassidy2000/math/commit/d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9), which sought a structural explanation for fugacity two, the mean Hamilton count and the binary choices. The claimed constant 75% Fourier level-zero mass is not universal (the earlier corrected variance results apply). Here the factor two has an exact, distinct probabilistic interpretation.

Consider all pairs (T,F) in which T is a labeled n-vertex tournament and F is a disjoint pack of named directed odd cycles in T, each cycle marked by one of two colors. Choose a uniformly random such pair. T then has probability proportional to H(T)=P_T(2), and conditional on T the two-colored pack is uniform. This is the Hamilton-size-biased tournament, not the unconditional uniform tournament measure.

## Exact permutation correspondence in law

A fixed colored pack F using L vertices fixes exactly L arcs of T. Thus it has 2^(C(n,2)−L) tournament completions. Its marginal probability is proportional to 2^(−L). Complete the pack by treating every unused vertex as a singleton cycle and giving each singleton an independent fair color. Each completed colored permutation with all cycle lengths odd now has exactly the same probability: its former weight is 2^(−L), and splitting the unused singleton colors multiplies it by 2^(−(n−L)), yielding the constant 2^(−n). Conversely deleting colored fixed points gives precisely the pack, with its original cycle colors retained. This is equality in distribution, not a natural deterministic bijection between every tournament and a permutation.

The count Z_n of odd-cycle permutations with two colors on each cycle is obtained by the labeled-cycle exponential formula:
`Σ_(n≥0) Z_n y^n/n! = exp(2 Σ_(k odd≥1) y^k/k) = (1+y)/(1−y).`
Hence Z_0=1 and Z_n=2 n! for n≥1. In particular averaging OCF over uniform tournaments gives E H = 2^(−n)Z_n = n!/2^(n−1), agreeing with the direct path count. This explains exactly why two colors and odd-cycle lengths yield the simple denominator without equating Fourier energies with cycle counts.

## Exact finite and asymptotic length laws

For C_j the number of cycles of odd length j (including j=1 as unused names), and finitely many nonnegative r_j, put L=Σ j r_j. Counting ordered marked cycles gives
`E ∏_(j odd) (C_j)_(r_j) = ∏_(j odd) (2/j)^(r_j) · a_(n−L)/a_n,`
where a_0=1, a_m=2 for m>0, a_m=0 for m<0. Proof: choose the disjoint marked names, order each marked cycle up to rotation, color it in two ways, then put a uniform colored odd permutation on the remaining names. In particular factorial moments of fixed cycle lengths agree exactly with independent Poisson(2/j) moments whenever L<n. At fixed finite bank of lengths these counts converge jointly to those independent Poissons; the moment generating series around zero is dominated by the exponential generating factorial moments (ratios at most one). Unused names converge to Poisson(2). The physical pack covers all but O(1) names in this annealed measure, not in an arbitrary fixed tournament.

The cycle containing any fixed name in a uniform colored odd permutation of n≥1 has exact distribution
* probability 2/n for every odd j<n;
* probability 1/n at j=n if n is odd;
* zero otherwise.

This follows by counting choose(n−1,j−1)(j−1)!·2 ways for that marked cycle and Z_(n−j) completions. Conditional on the chosen cycle (including its names/color), the remainder is uniform in the same model. Iteratively remove the cycle of the smallest remaining vertex; the size fractions relative to the current remainder therefore converge jointly for each fixed number of steps to independent Uniform[0,1]. To justify the iteration, the elementary one-step law is a Riemann sum converging uniformly for continuous test functions as the remainder tends to infinity; after any fixed number of steps the remaining proportion converges to a product of positive independent uniform complements, so the remaining size tends to infinity in probability. Equivalently the successive fractions of total size have the usual uniform stick-breaking limit U_1,(1−U_1)U_2,... . No fixed tournament independence is implied.

## General positive fugacity and two-color special point

For uniform T, the exact expected polynomial has exponential generating series
`Σ_(n≥0) [2^n E P_T(z)] y^n/n! = exp(2y + z Σ_(k odd≥3)y^k/k) = exp((2−z)y)((1+y)/(1−y))^(z/2).`
This follows from the same disjoint-cycle completion weight: one unused name contributes 2 after rescaling by 2, an actual oriented odd cycle contributes z. At z=2 the singleton and nontrivial cycles have equal color counts, making the elementary regenerative clock above possible. Other fugacities are distinct assemblies. A uniformly random tournament followed by a conditional pack sample does not have this annealed assembly law, since that would omit H-size bias.

## Archive lenses
* [Split/inert/ramified filtration](https://github.com/eliottcassidy2000/math/commit/40a0bc9f93cf8e050d069744433507c40bb1459d) keeps the different arithmetic strata separate.
* [Kendall–Wei spectral excess](https://github.com/eliottcassidy2000/math/commit/257dc20c1936f9812d8a1247ebc92561f1511ee8) warns against inferring a named stochastic stock from a spectrum.
* [Odd-part Gauss-sum filter](https://github.com/eliottcassidy2000/math/commit/884df373076afad8977d902e5b966fa86cdf7700) motivates extracting the odd cycle lengths before exponentiating, rather than assuming random independent paths.
The peer's [two planted Hamilton spines](https://github.com/eliottcassidy2000/each-problem/commit/1c4fb61caaa177d43a24cf8d8c284aac12fd25b3) have a different H²-biased measure, and the [wrapped conditional parity sampler](https://github.com/eliottcassidy2000/each-problem/commit/c4d623bc0edd33e69e02a515a29996f2fb3196d2) is a deterministic special family. Neither is the joint pack law here.