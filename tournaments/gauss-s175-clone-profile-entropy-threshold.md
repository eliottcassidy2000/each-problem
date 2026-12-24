# S175: weighted Burnside clone entropy and quantitative template-order barriers

2026-12-24 UTC, pass 87/5415. Read [S175 clone obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/clone_obstruction/PROOF.md) and [A000568 quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/a000568/README.md). The source corrects S174: 7 and 21 are globally impossible; the open lanes are other odd primes and 7p except p=3. We extend the clone obstruction to arbitrary finite interior atom vocabularies, and bound quantitative growth of the quotient templates necessary for coverage. This does not obstruct general growing nonuniform interfaces or prove nonattainment of any further count.

## 1. A total order budget, not independent clone caps

Use the cited Busch strong minimum f(3a)=3·5^(a−1), f(3a+1)=5^a, f(3a+2)=9·5^(a−1) (n≥3), as recorded in [THM-4744](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4744-interval-chains-attain-busch-and-are-the-extremal-strong-tournaments-through-order-twelve.md). It implies f(n)≥5^((n−3)/3). Thus any strong tournament of H≤N has order ≤B=floor(3+3 log_5 N). Put X=log₂N and β=3/log₂5=1.2920296742..., so B=βX+O(1). This improves the source's separate module bounds to one shared mass budget.

Let g≥1 fixed actual nonempty tournaments X_j, with orders w_j≥1. At each vertex of a quotient template Q, permit an arbitrary nonempty **ordinal word** of these atoms, not just transitive clones; also permit reversals of the atom types by including them in the finite vocabulary if needed. The word's full slot profile is the product of its atoms' full profiles; thus its multiplicity inventory uniquely determines that profile, regardless of internal order. Uniform-module substitution (S173/S175) then implies the whole Hamilton count depends only on the quotient and these inventories. This is a quotient of the observer, not an assertion of graph isomorphism.

If a quotient component is strong and nontrivial, its uniform inflation is strong. If a quotient component is a singleton its inflation is the ordinal word of atoms. Under ordinary SCC products a prime H must come from a single nontrivial source factor, since other factors have H=1. Singleton quotients supply at most g extra prime counts (one per atom type having prime H). Reversal adds no counts. Hence for each nontrivial strong quotient with q roles the sole surviving strong inflation at H≤N has inventory entries n_(i,j)≥0, each row nonzero, and Σ w_j n_(i,j)≤B. Ordered sums do not enlarge the prime lane beyond these components.

Write I_q(B) for the number of such matrices on q named roles. Then

    I_q(B)=[z^B] (1−z)^−1 V(z)^q,
    V(z)=∏_(j=1)^g (1−z^(w_j))^−1−1.

For transitive clones this is precisely binom(B,q), not B^q. Any fixed K-quotient library of max order d supplies at most g+Kd max_(q≤d) I_q(B) prime values. In particular for fixed K,d,g this is O((log N)^(gd)), even for arbitrarily complicated words of a fixed finite nontransitive atom vocabulary. The source S175 result is g=1, w=1.

## 2. Exact decorated Burnside count and uniform asymptotics

Allow all quotient templates of order q; count quotient-plus-inventory pairs modulo simultaneous vertex relabelling (not actual inflated tournament isomorphism). Burnside gives exactly

    D_q(B) = (1/q!) Σ_(σ all cycles odd) 2^e(σ)
                  [z^B] (1−z)^−1 ∏_(l cycle lengths of σ) V(z^l).

Here e(σ) is the number of orbits of unordered vertex pairs. An even permutation cycle prevents fixed orientations because a power interchanges the diametrically opposite two vertices. If all cycles are odd, no power swaps the endpoints of any unordered pair; one independent orientation per orbit is sufficient. Each inventory is constant on every vertex cycle, which multiplies its mass cost by l. This is a literal weighted analogue of the A000568 odd-partition count, retaining both quotient graph and clone inventory.

The identity term is exactly 2^binom(q,2) I_q(B)/q!. If σ has support s≥3, all pairs meeting the support have orbit lengths ≥3: an unordered pair can be fixed setwise only by fixing each of its vertices, since σ has odd order. There are s(q−s)+binom(s,2) such pairs, so

    binom(q,2)−e(σ) ≥ s(2q−s−1)/3 ≥ s(q−1)/3.

Fixed inventories are no more numerous than unrestricted I_q(B). There are at most q^s permutations with support s. The ratio of nonidentity contribution to identity term is at most Σ_(s≥3) [q 2^(−(q−1)/3)]^s=o(1), uniformly in B and the inventory alphabet whenever I_q(B)>0. Thus

    D_q(B)=(1+o(1)) 2^binom(q,2) I_q(B)/q!.

This counts parameter orbits, not distinct Hamilton values. The variant counting only strong quotient templates has the same asymptotic: labelled nonstrong tournaments have proportion at most Σ_(s=1)^(q−1) binom(q,s) 2^(−s(q−s))=o(1) by source-cut union bound; identity dominates as above.

## 3. The growing-quotient entropy barrier

Set W=∏ w_j, D=gq, S=Σ w_j. The standard positive-orthant weighted simplex volume gives

    (max(0,B−q w_1))^D/(D! W^q) ≤ I_q(B)
                                    ≤ (B+q S)^D/(D! W^q).

For the lower bound, floor every coordinate of the simplex of mass B−qw_1 and then add one inventory item of type1 in each row. The unit cells attached to the resulting lattice points cover that smaller simplex before translation. For the upper bound, the unit cube attached to each feasible inventory lies inside the simplex enlarged by qS; cubes have disjoint interiors. Its volume is R^D/(D!∏ weights), by linear scaling of the ordinary simplex. These bounds have a multiplicative ratio exp(O(q²/B)) for fixed atom orders and q=O(sqrt B). Along q~sqrt(2X), they give exact log count up to O(1):

    log₂ D_q(B) = q(q−1)/2 − log₂(q!) − log₂((gq)!)
                    +gq log₂(βX)−q log₂ W + O(1).

For q≤d=O(sqrt X), the sum over all quotient orders is bounded by a constant times the top expression before taking logs, when d~sqrt(2X). Indeed the comparison term 2^binom(q,2) B^(gq)/(q!(gq)!W^q) has successive ratio 2^q B^g/[(q+1)W∏_(j=1)^g(gq+j)]; this is >1 throughout that range for large B, and grows exponentially when q≥d/2. The uniform volume and Burnside factors are bounded above by constants. Thus using all smaller templates does not alter the leading or linear entropy terms.

Define

    C_g = g log₂ β − (g+2)/2 − g log₂ g +(g+1)log₂ e.
    d_crit(X) = sqrt(2X) − ((g−1)/2)log₂ X − C_g + log₂ W.

For each fixed ε>0, if all permitted quotient orders d(N) ≤ d_crit(log₂ N)−ε, their share of all primes through N tends to zero. For d comparable to sqrt X, substitute this upper d into Stirling's formula: the log₂ inventory bound is at most X−ε sqrt(2X)+O((log X)^2). For d smaller the bound only decreases. Compare the elementary Chebyshev lower bound π(N)≫N/log N from S175. Hence a universal construction in this grammar cannot stay below that threshold. The result is a necessary resource inequality; no claim that reaching d_crit suffices.

For clone-only g=1,w_1=1 the correction is explicit:

    d_crit = sqrt(2 log₂ N) − 1.755029286762...

The double factorials matter: one is for quotient label symmetry and the other for sharing a total vertex budget. They cancel the apparent sqrt(X) log X correction from independently capped clone counts. Nontrivial vocabulary orders increase the lower threshold by log₂ W when g fixed; multiple atom types supply the explicit (g−1) log₂ X /2 relief. Example g=2 gives C_2=1.06736353..., g=3 gives C_3=−0.37518972....

## 4. A much stronger obstruction to a small, growing library

Suppose only K(N)=N^{o(1)} transitive-clone templates are permitted, but their internal quotient size may grow. For all d≤B/2, total prime capacity ≤K(N) d binom(B,d). Set h₂(p)=−p log₂p−(1−p)log₂(1−p). If d≤α log₂N, α<β/2, then

    log₂ capacity ≤ [β h₂(α/β)+o(1)] X.

Let α_* be the smaller solution β h₂(α_*/β)=1. Numerically α_*=0.29419203462... (monotone bisection on (0,β/2)). For any ε>0, d≤(α_*−ε)log₂N gives prime density tending to zero. Thus a subpower number of growing clone templates needs **linearly many quotient roles in log N**, not merely the sqrt(log N) needed by the information bound for *all* templates. More generally if K(N)≤N^{κ+o(1)}, 0≤κ<1, necessary lower threshold is the smaller solution of β h₂(α/β)=1−κ. The transitive source case now quantifies the library-size versus interface-complexity tradeoff.

For fixed g>1, the unweighted weak-inventory upper bound binom(B+gd,gd) suffices to show that d=o(log N) still yields N^{o(1)} capacities (use log binom(B+D,D)≤D log(e(B+D)/D)); hence a subpower library of finite atom words also requires d=Ω(log N) to realize positive prime share. All counts are upper bounds on distinct H, regardless of collisions and primality.

## 5. Exact controls and historical links

Permutation-cycle Burnside enumeration through q=7 checked the integral orbit counts and both weighted-volume inequalities for 315 (q,B,alphabet) fixtures, alphabets (1),(1,2),(2,3,5), q≤B≤3q+6. At weights(1,2), q7,B27 there are230038121 named inventories and95765155112 decorated quotient orbits. These are parameter counts, not H counts. The asymptotic proofs use inequalities above, not extrapolation. The Busch order inequality is an explicitly cited known input.

Three historical roots: [THM-4744](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4744-interval-chains-attain-busch-and-are-the-extremal-strong-tournaments-through-order-twelve.md) extremal interval chains, S175 exact target projective Burnside quotient, [S174 prime-wall avoidance](https://github.com/eliottcassidy2000/each-problem/commit/89d6d61c48eff2765511c4e82b655c84da8ac757) (no finite divisor obstruction does not imply sufficient entropy for prime coverage). Fermat's S6100 fixed recipe occupancy is an example where recipe number equals actual height count, unlike our upper bound. Euclid's independent generator forest emphasizes actual rank of retained roles rather than total physical arcs. No claim of global Chan–Pak completeness.
