# Erdős #142: moving the seam erases doubled cores at vanishing cost

Write r(N)=r₃(N), with r(0)=0. This is a statement about restrictions of **every actual interval extremizer**, not only about prescribed local cores and not a density-one-in-N estimate.

## Moving-seam inequality

Let A⊂[0,N) be 3-AP-free, q≥2, and take H admissible moduli M_j=M₀+dj for 0≤j<H, where d≥1, M₀≥1 and qM_(H−1)≤N. Put A_j=A∩[0,qM_j). Let D_j=|A_j|−|A_j mod M_j|; D_j is exactly the number of deletions needed to leave at most one point per residue. Then
     
    ∑_j D_j ≤ ∑_j #{x<y in A_j : y≡x (mod M_j)}
             ≤ (q−1)|A| r(H).

Proof: a fiber of size b costs b−1 deletions and contains binom(b,2) pairs. Charge a pair to its lower endpoint x and its named vertical separation t=(y−x)/M_j, which is in [1,q−1]. For fixed (x,t), the set of indices j for which x+tM_j belongs to A is 3-AP-free: the map j↦x+tM₀+tdj is affine and injective. It has size at most r(H). The additional trimming condition only removes options. Summing the charge proves the inequality. Odd moduli use d=2 without losing a factor of two.

Consequently outside at most a ((q−1)r(H)/(εH)) fraction of the marks, just deleting excess residues gives an AP-free set B_j⊂[0,qM_j) that maps injectively mod M_j, with 

    |B_j| ≥ |A| − r(N−qM₀) − ε|A|.

If A is optimal, then r(qM_j)≤|A|, so this is also an additive gap bound from the actual new maximum. There is no assumption that the residue image of B_j is cyclically AP-free. E.g. {0,1,3} with a single lift per residue is AP-free as integers but its image has the wrap progression 3,0,1 mod 4.

## At every large parent scale, even with growing numbers of shores

Take H=floor(N^(1/4)), δ=r(H)/H and choose any 2≤q≤min(N^(1/20),δ^(−1/2)). Choose H consecutive odd moduli ending at the largest odd M with qM≤N, and ε=δ^(1/4). At least a 1−δ^(1/4) fraction of those moduli have an injective fold from the same chosen parent extremizer, with additive loss at most 2qH+δ^(1/4)r(N). This is o(r(N)) uniformly: δ→0 by Roth (or the [quantitative input used by the dossier](https://arxiv.org/abs/2302.05537v6)); the elementary {0,1}-digit ternary set gives r(N)≥N^(log₃2)/2. This allows q to tend to infinity. For q=2, centered-only reflection tariffs vanish on these selected near-maximizers because the doubled core is empty. This does not say that the exact child maximizer can be chosen injective, that all seams are good, or that the single-lift carry constraints vanish.

One can use the same offset j for several q simultaneously: sum the pair-charge inequalities before applying Markov. For every 2≤q≤Q at once, use the q-specific terminal odd modulus and the same backward index j. The bad fraction for total deletion cost above ε|A| is at most δ Q(Q−1)/(2ε). This is a shared-mark result, not a product or independence claim.

## Replay and context

Independent finite check: enumerate all 1760 AP-free subsets of [0,14), compute r(H) by their spans, and loop q=2,…,7, d=1,…,3, positive M₀,H with q(M₀+d(H−1))≤14. Across 195360 cases, histogram trimmed points by residue, sum binom(b,2), and verify the displayed upper bound and trimming loss.

The [signed maximal-strip result](https://github.com/eliottcassidy2000/each-problem/commit/fa6bf9c4e055da2d53bace33b4ed60b6c49894fd) optimizes over anchor choices for a **prescribed doubled core**. Here the adjustable mark is the seam itself; its incidence bound instead builds near-optimal cards with no core. There is no contradiction with the finite strip loss on dense prescribed cores.

Archive lenses: [Darby's isolated shift cones](https://github.com/eliottcassidy2000/math/commit/afe717818ae8fe316f6fe605467b96729f1515d9) suggest naming the shift owner before summing; [the discrete shear boundary ledger](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md) suggests charging the trim separately; [fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) distinguish choosing a nearby mark from forcing a prescribed one.

The remaining obstruction to exploiting this in [issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) is not residue injectivity: it is whether the sparse single-lift carry clauses permit enough recombination of near-maximizers at **named** scales. Neither signed mean nor the asymptotic is proved.
