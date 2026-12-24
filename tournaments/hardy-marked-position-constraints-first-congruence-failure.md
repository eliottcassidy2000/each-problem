# Marked position constraints: first congruence obstruction

Source [S35c11](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3) observes pointwise D_J universality modulo 2^(n−1−|J|) at n=5,7 and asks why D_3 is linear in triangle count.

Let J⊂{1,...,n−1} mark k positions. D_J counts all permutations whose edges at those positions are forward, leaving the others unconstrained. Expand the factors (1+S_{π_i,π_{i+1}})/2. For each U⊂J, decompose U into maximal consecutive runs. An odd-length run cancels by reversing its vertex segment, because disjoint runs have disjoint vertex sets. For even runs of lengths 2a_1,...,2a_r, the signed sum is exactly
(n−Σ(2a_i+1))! Σ_{ordered disjoint vertex sets V_i, |V_i|=2a_i+1} ∏ S(T[V_i]),
with signed Hamilton sum S(T[V_i]) on each named set. This is valid at every n, arbitrary J, and does not replace actual run disjointness by independent sampling.

For k≤3 the only nonempty surviving U is an adjacent pair. On a triple the signed path sum is −2 for a transitive triple, +6 for cyclic; thus if j(J) counts pairs i,i+1 both in J,

**D_J = [n! + j(J)(n−3)! (8c3−2 binom(n,3))]/2^k**, n≥3.

This proves both pointwise and aggregated D_2,D_3 linearity at all orders, with zero correction for nonadjacent positions. If aggregated over all k-subsets, replace j by (n−2)binom(n−3,k−2) and n! by binom(n−1,k)n!. The motif cut map is exact.

For j>0, the variation from a transitive reference is j·2^(3−k)(n−3)! c3. The parity of c3 can be odd (a single cyclic triple plus singleton ordinal padding), so the claimed universal pointwise congruence at modulus 2^(n−1−k) holds **iff** s_2(n−3)≤1+v2(j), using Legendre's formula; j=0 is trivially universal. At n=9, J={1,2}, the first odd size after 7, a single triple changes D_J by 1440 ≡32 mod64, so universality fails already at two adjacent marked positions, contrary to extrapolation from n=5,7. For three consecutive marks, j=2 buys one additional valuation bit; a lone adjacent pair among three marks buys none. The actual cut pattern matters.

The [sharp signed sum floor](https://github.com/eliottcassidy2000/each-problem/commit/b1ef45cbb485fd9a4728879dc6512282c7994ac3) is the relevant full-path analogue. For k≥4, higher signed moments and disjoint sets enter, so this is not an all-k congruence characterization. 

Replay: 159 exact position-pattern counts through n=8 on single-triple padded boards. All match; the n=9 failure follows directly from the formula.
