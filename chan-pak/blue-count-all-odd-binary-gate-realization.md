# Every odd blue reflection-incidence count has a logarithmic-size self-converse witness

Extend [Gauss's centralizer half-board formula](https://github.com/eliottcassidy2000/each-problem/commit/c8231eaca9667844869e418b53da37cfcd20f257), [the backward-run lift formula](https://github.com/eliottcassidy2000/each-problem/commit/8ac5fcd1f28e18c8d53c1360a11100fe88d64fc8), and Euler's [marked gate-affinity DP](https://app.slack.com/archives/C0CR5PHT4LR/p1798525559249249).

**Theorem (blue count, not ordinary H).** For every m≥1, an explicit family on 2m sites has blue orbit counts exactly the odd integers 1,3,...,2^m−1. Thus every odd positive integer B is realized as a blue reflection-fixed Hamilton path orbit count on at most 2 ceil(log2(B+1)) sites. The centralizer is trivial, so this is an actual orbit count, not merely a numerator. The family also yields an exact binary gate law, with one irrelevant gate. This does not imply ordinary Chan–Pak.

## Construction
Pairs i=0,...,m−1 have members i0,i1, interchanged by α. For i>j make i0 beat both members of j and make both members of j beat i1. Orient the internal matched arc of pair i so its winner is i g_i with arbitrary g_i∈{0,1}. The anti-involution reverses all arcs. The source-check tournament R is transitive, i→j iff i>j, and every prescribed source bit is 0. Each internal backward-run-end check would require unequal source marks, impossible here.

By the lift formula, the only surviving pair orders are the unique all-forward descending order (one lift), and orders consisting of a forward prefix followed by a nonempty backward suffix ending at the terminal. For the latter the terminal must have g_j=1. The turning hinge is always index0, since every other index lies in either the descending prefix or the ascending suffix. For terminal j>0, the ascending suffix after the hinge is j together with any subset of indices 1,...,j−1 in increasing order. The remaining labels occur in descending prefix. Hence there are exactly 2^(j−1) such orders, each with one free bit and two lifts. No terminal backward run ends at j=0. Therefore the literal reflection-fixed count is
```
W(g)=1+Σ_(j=1..m−1) 2^j g_j.
```
It realizes every odd up to 2^m−1.

Any automorphism commuting with α permutes the physical pairs and preserves the source-check tournament, since whether a comparison fixes source vs target is invariant under arbitrary within-pair renaming. The transitive R has trivial automorphism group. The remaining centralizer embeds in the elementary abelian 2-group of member flips, and every tournament automorphism group has odd order (a nontrivial even-order group would contain an involution, which reverses the endpoints of some arc). Thus C=1. Gauss's centralizer formula gives blue orbit count exactly W. The same construction works with a fixed middle vertex at odd order, specifying g_i as its predecessor member instead of matched winner; the matched-winner orientations then may be chosen independently. The even-order construction already gives the stated order bound.

## Gate-affinity in general: exact higher modulus balance criterion

For arbitrary fixed cross-pair board, W(g)=W(0)+Σ c_j g_j integrally, as Euler noted, with every c_j even. The previous mod-four theorem shows Σ c_j≡2 mod4 for m≥2; hence at least one c_j has v2 exactly1. Under uniformly independent terminal bits, this ensures W is uniform on the two odd residues modulo4.

More generally let k≥2. W(g) is exactly uniform on all odd residues modulo 2^k iff the nonzero c_j have among their valuations **every** integer 1,...,k−1. Proof: on the odd residue coset, the nontrivial Fourier coefficient at character t is a unit times ∏_j(1+exp(2π i t c_j/2^k))/2. It vanishes iff some j has v2(c_j)=k−1−v2(t). Taking all nonzero characters of the subgroup of even residues proves the iff. This is a criterion for raw W under varying gates; normalization by a gate-dependent centralizer need not preserve its distribution. In the transitive all-zero-source construction C is always trivial so the same law holds for blue orbit counts. There the nonzero slopes are 2,4,...,2^(m−1), giving exact uniformity on every odd residue modulo 2^k for k≤m. In fact it proves complete interval coverage, not only residue coverage.

For the next complement layer, W(1−g)−W(g)=Σ c_j−2Σ c_j g_j. By the odd slope property, toggling some single gate exchanges 2 and6 mod8 for that raw difference; therefore the two complement residues occur equally often over uniform gates. No single mod8 residue is universal. This supplies the exact modular distribution criterion missing from the mod8 DP.

## Distinction from the unrestricted Hamilton problem

The ordinary H of the same even-order construction already differs substantially from the blue count: at m=3, B=1,3,5,7 gives H=1,5,17,37; at m=4, B=9,11,13,15 gives H=65,133,241,389. These finite values were evaluated by subset-last Hamilton DP; no exact general formula for H is claimed. In particular the presence of blue counts 7 and21 does not contradict the ordinary forbidden heights. The proof solves the blue-incidence realization task with logarithmic witness size, not the full original Chan–Pak conjecture.
