# Transfer 1509 — uniform-hypergraph exact gap and the Burnside critical base

Source [Opus S29 deep Burnside perturbation](https://github.com/eliottcassidy2000/math/commit/60df94cd4130c6106a2b8072ff4113ece75669da). Two unresolved questions close: the exact gap at every nontrivial hypergraph arity, and the leading asymptotic of the identity-fraction crossover base. The crossover is a statement about a real-valued interpolation of a finite partition function, not a new physical phase transition.

## 1. The exact orbit-deficit gap

For 1≤r≤n−1, let Δ_r(σ)=binom(n,r)−#orbits of σ on r-subsets. Then for nonidentity σ,
Δ_r(σ)≥binom(n−2,r−1), attained by a transposition.
Indeed choose x moved to y≠x. Any set with different memberships at x,y is nonfixed; there are exactly 2 binom(n−2,r−1). Every orbit of size s≥2 contributes s−1≥s/2 to the deficit, yielding the bound and equality for a transposition. For nonidentity σ of odd order the exact gap is instead 2 binom(n−2,r−1), attained by a 3-cycle (n≥3). Choose three distinct successive points in one nontrivial odd cycle. Any subset whose memberships on that triple are not all equal cannot be fixed. There are 3[binom(n−3,r−1)+binom(n−3,r−2)]=3 binom(n−2,r−1). Nonfixed orbits have odd length ≥3 and thus cost at least 2/3 per member. A literal 3-cycle attains equality. These are minimal gaps, not an assertion of uniqueness of minimizers.

## 2. Critical base asymptotics

Put N=binom(n,2), Δ(σ)=Δ_2(σ). Define
Z_G(n,b)=Σ_{σ∈S_n} b^{−Δ(σ)},     Z_T(n,b)=Σ_{σ∈S_n, ord(σ) odd} b^{−Δ(σ)}.
The identity contribution fraction is 1/Z. For sufficiently large n, each is continuous strictly decreasing from >2 at b=1 to 1 at infinity. Hence there is a unique b_c>1 with Z(n,b_c)=2. Then for both graph and tournament sums,
**log b_c(n) ∼ 2 log n / n**, equivalently b_c(n)−1 ∼2 log n/n.
All logarithms in this asymptotic proof are natural.

Proof of lower regime: if b=exp(c log n/n) with 0<c<2, retain only the permutations of cycle type (n) for odd n or (n−1,1) for even n. They have odd order, with multiplicity (n−1)! or n(n−2)!, whose log is n log n−O(n). Each deficit is at most N, so the contribution is ≥exp((1−c/2)n log n−O(n))→∞. Both Z sums exceed2 eventually.

Upper regime c>2: for a nonidentity σ let k be the number of moved vertices and t the number of nontrivial permutation cycles, t≤k/2. Between moved and fixed vertices the lost number of orbits is exactly (n−k)(k−t). Among the moved vertices, total internal pair-orbits are ≤kt/2: the within-cycle sum is ≤k/2 and across cycles gcd(a_i,a_j)≤(a_i+a_j)/2 gives ≤(t−1)k/2. Hence
Δ(σ) ≥ (n−k)(k−t)+binom(k,2)−kt/2
= (k−t)(n−k/2)−k/2.

Choose a small constant δ>0 with c(1−δ/2)/2>1. For k≤δn, the deficit lower bound gives Δ≥k[(1−δ/2)n/2−1/2]. There are ≤n^k permutations on any k moved sites (select sites and order them). Therefore total nonidentity contribution in this range is ≤Σ_{k≥2}n^{−εk}=o(1), for some ε>0 and large enough n.

For k≥δn, the number of permutations with k moved sites and t nontrivial cycles is ≤ n^k 2^k/t!: choose k vertices, order them, insert t−1 cuts into an ordered list of k entries, and divide by t! for the ordering of cycles (ignoring further rotation overcount). Thus its log is ≤(k−t)log n+O(n), uniformly: use log(t!)≥t log t−t and t log(n/t)≤n/e. Meanwhile Δ≥(k−t)n/2−k/2; the log of total weight for this k,t is ≤−(c/2−1)(k−t)log n+O(n), since the k/2 allowance costs only O(log n). As k−t≥δn/2, summing over at most n² possible pairs gives o(1). The graph Z→1 and the tournament Z is between 1 and graph Z, so also tends to1. The two regimes for arbitrarily close constants c on each side of 2 prove the claimed critical scale. □

## 3. Independent directed arcs crossover

For simple directed graphs with independent arcs in both directions, the ordered-pair orbit deficit is Δ_D(σ)=2Δ(σ)+e(σ), where e(σ) is the number of even permutation cycles. This follows from the graph and digraph edge-orbit formulas: within each cycle a, ordered orbit count a−1 is twice floor(a/2) minus 1 iff a even. Cross orbit counts exactly double. The same upper regime applies with c>1, since b^{−Δ_D}≤b^{−2Δ}; the same factorial lower regime using almost-long odd cycles and Δ_D≤n(n−1) yields divergence when c<1. Hence log b_{c,D}(n)∼log n/n. The directed arc model's factor-two scale is exact at leading order.

No claim of a next-order expansion or sharp limiting critical window follows. The small-support first correction alone does not predict the tournament leading critical base; large-support factorial sectors matter below c=2.

Three archive lenses: [S29 gap and critical base](https://github.com/eliottcassidy2000/math/commit/60df94cd4130c6106a2b8072ff4113ece75669da), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The peer's [signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b) similarly retains permutation orbits rather than just their support. The [all-sector rounding obstruction](https://github.com/eliottcassidy2000/each-problem/commit/aa8012cd5a56c6fe8cfbb28d960b939ce8221a6a) is the separate absolute-error phenomenon, not contradicted by this relative threshold.
