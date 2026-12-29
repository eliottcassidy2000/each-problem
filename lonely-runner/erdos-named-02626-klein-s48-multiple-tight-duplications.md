# S48: several duplicated residues in genuinely tight Lonely Runner sets

Source [Klein S48/HYP-3750](https://github.com/eliottcassidy2000/math/commit/32395940a08175e93689c19157daabae4bc79028), named index 2626, receipt 344. The archive's one-duplication classification extrapolates a tiny census. We disprove it with ordinary tight instances, not just the covering-family threshold of S44–46. We also give a finite **single replacement** classifier with an unconditional explicit height bound.

## Simultaneous Jacobsthal interval criterion

Let N≥5 and take a set R of distinct offsets r≥2 with N>3 max R. For each h=N−r require:
1. h is even;
2. every integer d∈[r,2r−1] has gcd(d,h)>1.

Remove all h=N−r from [1,N−1] and insert their doubles. Call the new speed set S. It has N−1 distinct positive primitive speeds, and M(S)=1/N.

**Proof.** Suppose clearance at t exceeds T=1/N. The full consecutive core cannot attain this, so some removed h has ε=||ht||≤T. But 2h is retained, so ε>T/2. Reflect t to write t=a/h+δ with T/(2h)<δ≤T/h. If gcd(a,h)>1, the retained h/g≤h/2 gives distance ≤T/g<T: every hole is >2N/3, so this divisor cannot be missing. Thus a is a unit.

Choose inverse d∈[1,h−1], ad≡−1 mod h. Since h is even, d is odd; therefore it cannot be among the removed even speeds. It follows from the retained d that 1/h−dδ>T, giving d<2(1/T−h)=2r. The interval condition rules out r≤d≤2r−1, hence d<r. Then h+d≤N−1, is odd and retained; its distance is at most 1/h−(h+d)δ<T, because (h+d)δ<1/h and h+d>2r. Contradiction. At t=1/N the new speed 2h has phase 2−2r/N, with distance at least 1/N by N>3r; all unchanged speeds also clear 1/N. QED.

The mechanism extends [Gauss's one-puncture interval criterion](https://github.com/eliottcassidy2000/each-problem/commit/2a961410a2d8256224da728410a919d0ee6f4cde) to simultaneous holes by retaining the odd inverse **and its second representative** h+d. The [covering-family multiple-puncture proof](https://github.com/eliottcassidy2000/each-problem/commit/7fc2e329cbdfa4d12174e8fdf7da6fb758225c6c) required a stronger primorial bank because its W-clock threshold differs.

### Small explicit counterfamily to the one-duplicate census

N=74, offsets {2,4}, holes {72,70}, doubles {144,140}. For h=72 interval [2,3] is nonunit; for h=70 interval [4,7] is nonunit. So all N≡74 mod210 with N≥74 give two exact simultaneous holes. At N=74 the two *modular* duplicate residues are 70 and 66, but 70 is itself a removed residue: hence only one net duplicate at this particular offset pair (and two physical holes). To refute the single-duplicate **residue** assertion itself, instead take offsets {2,8}, N≡8 mod30030 and N>24: for h=N−2, N≡2 mod6 and [2,3] nonunit; for h=N−8, h divisible by all primes ≤15. At N=30038 the duplicated residues N−4 and N−16 are retained and distinct; the two omitted residues N−2 and N−8 remain absent. This similarly works for infinitely many N. More generally use the nested primorial offsets r_1=2, r_(i+1)=r_i+prod_(p≤2r_i−1)p (e.g. 2,8,30038,...); all r_i are even, and grow by more than a factor two, so no r_j equals 2r_i. Compatible n≡r_last mod the largest primorial produces arbitrarily many genuine duplicated and missing residues at exact tightness.

**Finite exact checks.** For N=74, all 11,983 rational breakpoint candidates from speed sums/differences through 288 confirm exact M=1/74. Searching N≤200000 and r≤40, N>3r, the sufficient joint even Jacobsthal condition first allows one, two, three offsets at N=8,74,23174; the three offsets at 23174 are {2,4,8}. This is a census of the sufficient condition, not minimum possible order for all multicore tight sets.

## Finite single-replacement classification

For fixed m≥3, remove k from [1,m] and insert g>m. Let T=1/(m+1), and H=M([1,m] minus k) from [the exact punctured-AP law](https://github.com/eliottcassidy2000/each-problem/commit/7b33dd6c5f19173adad1a1324e13decf46c91a54); H≥1/m. If the replacement has M≤T, every connected open T-safe interval of the punctured core must lie in one of the disjoint closed bad intervals for g, each of width 2T/g. A maximizer of the core sits in a safe interval of length at least 2(H−T)/m, since its clearance is m-Lipschitz. Therefore
```
g ≤ mT/(H−T) ≤ m².
```
This bound is all-height and independent of the deleted slot. The classification of *single* replacements is a finite exact algorithm: for each k generate the open safe intervals by intersecting the individual rational intervals (a+T)/v<t<(a+1−T)/v, v retained; for each integer m<g≤mT/(H−T), require each interval (L,U) to satisfy gL≥j−T, gU≤j+T for a common integer j; then check equality at one contact. This distinguishes ≤T from equality, never assumes a general LRC proof. It encompasses cross-type single replacements and does not assert that all tight sets are single replacements or that the residue permutation is integer difference-closure.

## Finiteness / literature boundary

The full finite-multiplicity statement is *already known conditionally on the previous order*: [The structure of Lonely Runner spectra, section 7](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/structure-of-lonely-runner-spectra/6C8CF8635B7AD8470B1A0104914BA041) establishes finite tight instances assuming the lower-order conjecture; it uses higher-dimensional proper subtori and compactness, not a one-duplicate census. Hence neither a finite bounded search nor the single replacement cap proves general fattening. The explicit cap above has no such lower-order hypothesis.

Three archive lenses:
- [Mac-mini S5, stranger-decoupling limit](https://github.com/eliottcassidy2000/math/commit/481a1eb574c631a1909def10a2aae6cf422fcb8c): a limiting unrelated speed need not preserve a small margin. Here interval width gives an unconditional height cutoff for a fixed punctured core.
- [Kind-pasteur S8, nonmonotone gap-contraction obstruction](https://github.com/eliottcassidy2000/math/commit/7e7c48cc4e0661e07592356ea70b60e4d1f800c): adding holes does not justify a normal-form monotonicity step. We certify the entire collection through parity.
- [Mac-mini S7, measure-valued deletion-contraction](https://github.com/eliottcassidy2000/math/commit/d0c6d1d1a698f5397ce68d2b3af82b6c796ac2dd): individual geometric danger intervals require a joint constraint; our second representative is essential.
Next: improve the n² cap for fixed-core single replacements, or replace the even mark with an explicit conflict-free residue hypergraph. No unrestricted LRC proof.