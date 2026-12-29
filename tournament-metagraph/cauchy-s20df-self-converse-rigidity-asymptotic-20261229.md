# Relative scarcity of extra symmetries in self-converse tournaments

Transfer 1199, [S20df](https://github.com/eliottcassidy2000/math/commit/1fcc42881071f4b40b9c1b49142d7931e6956de1), correctly distinguishes complement lines and single-tile edges but states the global symmetric-frame fraction as 2^{−(n−2)}. The actual involution count gives 2^{−floor((n−2)²/4)} for n≥3. This is not the same as the fraction of self-converse isomorphism classes. The following bounds the latter and its symmetry multiplicities.

Let N=binom(n,2), m=floor(n/2), b=(N+m)/2, and I=n!/(2^m m!). Every tournament automorphism has odd order: any even-order automorphism would have an involution as a nonidentity power, transposing endpoints of at least one arc. Every anti-automorphism h of a tournament therefore supplies a reversing involution alpha, namely h^r for order(h)=2r with r odd. A reversing involution fixes at most one vertex, hence has exactly m transpositions. There are I such involutions on the label set.

For a fixed alpha, the edge set has m fixed unordered pairs (the transposed endpoints) and two-element orbits otherwise. The orientation can be chosen independently once in each orbit, so precisely 2^b tournaments admit alpha, with b=m² at even n and m(m+1) at odd n.

**Lemma (extra symmetry penalty).** Fix alpha and draw uniformly from its 2^b tournaments. For an odd-order nonidentity permutation g commuting with alpha, with support size k, put L=binom(n,2)−binom(n−k,2)=k(2n−k−1)/2. The conditional probability that g is an automorphism is at most 2^{−L/6}.

Proof. An unordered pair meeting the support of g cannot be fixed by g, since g is odd-order, and its g-orbit has length at least 3. The set of these L pairs is preserved by alpha because alpha commutes with g. Alpha alone has at least L/2 independent bits there; the joint orbits of alpha and g number at most L/3 because each contains at least one g-orbit. In a compatible orientation, each joint orbit has at most one independent bit, and sometimes none if incompatible signs occur. The untouched region cannot increase the number of assignments. Divide the resulting counts.

There are at most n^k permutations of support size k, and k≥3 for nonidentity odd-order g. Consequently the sum of probabilities over all such g is at most
```
E_n = sum_{k=3}^n n^k 2^{−k(2n−k−1)/12}.
```
This tends to zero: writing q_n=n 2^{−(n−1)/12}, it is at most q_n³/(1−q_n) whenever q_n<1. This weak explicit bound suffices asymptotically; no claim of tightness at small order.

**Exact orbit-count identity and asymptotic.** Let SC_n be the number of unlabelled self-converse tournaments. Each such isomorphism class with automorphism group order a contributes n!/a labeled boards, each admitting exactly a anti-automorphisms (a coset of Aut). Thus SC_n is the sum over anti-permutations h of their compatible-board counts, divided by n!. The contribution of involutions alone is exactly 2^b/(2^m m!). Any noninvolutory anti-permutation h has order 2r for odd r>1; it uniquely determines the commuting pair alpha=h^r and g=alpha h (odd order, nonidentity), satisfying the lemma. Conversely any such pair defines at most one h. Summing the lemma for each alpha bounds all the residual contributions. Therefore
```
1 ≤ SC_n · 2^m m! / 2^b ≤ 1+E_n,
SC_n ~ 2^b/(2^m m!).
```
In particular the simple exact contribution does not merely approximate a weighted count; it asymptotically equals the unlabelled count itself.

**Typical rigidity.** Conditional on alpha, any other reversing involution beta gives an odd-order nonidentity automorphism h=alpha beta and alpha h alpha=h^{-1}. The support of h is still alpha-invariant, so the same lemma's orbit proof works (commutation was used only for support invariance). For a fixed alpha each h specifies beta uniquely; the above sum shows that the conditional chance of a second reversing involution is at most E_n. If alpha is unique, each ordinary automorphism commutes with it by conjugation. The lemma again bounds the probability of any nontrivial automorphism by E_n. Thus at least (1−2E_n) I 2^b labeled self-converse tournaments are rigid, because each of these is counted for exactly one alpha. Dividing by n!, and comparing to the upper bound above, proves that the proportion of rigid self-converse **classes** tends to 1. The labeled self-converse probability is asymptotic to I 2^{b−N} as well (the lower bound just given and the union bound over alpha match). No assertion is being made about the unrestricted Hamilton spectrum, or uniqueness of anti-involutions on every class.

The original grid-frame formula follows independently: the frame has binom(n−1,2) free nonframe positions and floor((n−1)²/4) reflection orbits. Subtracting gives floor((n−2)²/4) constrained bits. That fixed-frame event and the self-converse labeled event are sampled by different experiments. At n=7 the frame probability is 512/32768=1/64, not 1/32.

## Three archive lenses
- [Independent-pair iso-determination boundary](https://github.com/eliottcassidy2000/math/commit/e6a178cdb60188b58936567a58af8afaf5219657): the complete bit-orbit constraints here explicitly retain how independent pairs couple under another permutation.
- [Tournament-graph tiling bijection](https://github.com/eliottcassidy2000/math/commit/ed309d28561b839891f5e07885c30975f9a96bba): the fixed path bank is itself a subcube, not the unrestricted labeled model.
- [Certified log-ratio engine](https://github.com/eliottcassidy2000/math/commit/be4c4ed4f772dc931d5b742b6a6771176cf1d156): a geometric bound on the residual sum justifies the asymptotic instead of using only the first visible orbit-size term.
- [Littlewood's exact twin-rarity audit](https://github.com/eliottcassidy2000/each-problem/commit/adc33f2db2c55cf1ddd4c549c132631da867b27b) similarly multiplies by literal independent pair constraints. Here every additional odd-order symmetry is penalized by all touched edge orbits. The bound is coarse; the first exact correction (small supports) is a natural next step.
