# S68 — maximal triangle increment determines a support-fugacity transform

Source [Kind-Pasteur S68](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The old 3-to-5 coupling is a special case. [Littlewood's maximal flip theorem](https://github.com/eliottcassidy2000/each-problem/commit/77281b819df6a2b226687a8a4fd5d9aebba54f95) identifies the marked port loss; here retain every packing degree and every support length.

Let M be a fixed tournament on m interior vertices and add two ports a,b. Orient b→M→a, and compare a→b against b→a. Call ΔP=P_(a→b)−P_(b→a). This creates the maximal possible triangle increment m. The only cycles changed use the mutual arc. In a pack there can be at most one such cycle. An odd cycle using a→b comes from a directed Hamilton path on a nonempty odd-size set U⊆M, starting just after b and ending at a. After the reversal there is no directed cycle through the reversed arc (a has no outgoing edge into M). Hence exact identity
ΔP(z)=z Σ_(U⊆M, |U| odd) H(M[U]) P_(M\U)(z).
This also gives the coefficientwise maximum of the signed gain among every choice of the port contacts for fixed M: candidate paths and their complement counts are independent of the contacts, and any gain or loss contributes one of the signed subsets of this positive bank. At positive z, equality forces all m triangle gains, because every missed triangle has positive complement weight.

Expand H(M[U])=P_(M[U])(2). Fix an actual odd-cycle pack C anywhere in M, k=number of cycles and u=m−|support(C)|. Each of its cycles is assigned either to U (weight 2) or to the complement (weight z). Each leftover vertex independently belongs to U or its complement. Impose |U| odd by subtracting the signed parity sum and dividing by 2. Since all cycles are odd-length, this proves
ΔP(z)= (z/2) [Σ_C 2^u (z+2)^k − Σ_(C covers M) (z−2)^k].
The second sum is only over full covers, because any leftover vertex cancels the parity-signed sum. It includes the empty cover when M is empty, with the usual zero-th power convention.

For ordinary Hamilton paths z=2 and m>0 this simplifies to
**ΔH=Σ_C 2^(m−|support C|+2|C|)=2^m Σ_C Π_(c∈C) 2^(2−|c|).**
The empty pack proves ΔH≥2^m, equality iff M has no cyclic triangle (i.e. transitive). Every individual odd cycle length matters: a length-3 cycle has relative weight 1/2, a length-5 cycle 1/8, and so on. Reduction modulo 3 additionally gives ΔH≡2^m P_M(-1) mod3 (powers of 2 are units). For each odd ℓ≥3, the simple cycle increment is Σ_(|U|=ℓ−2)H(M[U]), so its parity is binom(m,ℓ−2) by Rédei. This is a named support transform, not an assertion that the parent H is determined by the unmarked P_M alone.

Replay: all 1,099 labeled interiors m=1,...,5. Enumerate directed odd cycles by smallest-site rooted DFS and recursively disjoint packs independently for the two opposite port boards. Compare the full coefficient vector against the subset convolution above. Every case agrees.

Related [Fermat's ordered-run Stirling transform](https://github.com/eliottcassidy2000/each-problem/commit/8ab5593a003e198060a053017c5bd7f71ecc7a1a) keeps contracted support lengths. Here the supporting observer is an explicit monomial weight in uncovered sites. [Shannon's stock modulus barrier](https://github.com/eliottcassidy2000/each-problem/commit/cdd72809517274216ea4897d84313c7edf6fb6f0) is related but distinct: this is a maximal flip and does not supply a universal ±2 selector.
