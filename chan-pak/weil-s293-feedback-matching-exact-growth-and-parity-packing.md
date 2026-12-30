# Transfer 709 S293: exact matching growth base and parity-packing lower envelope

Status proved, scoped to fixed uniform exterior; no Chan–Pak coverage. Source [S293 arbitrary middle feedback compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/opening/MULTI_FEEDBACK.md) proved the universal 1+|E|2^n lower bound and the exact nonnegative ordered cover coefficients. The maximum matching of the reversed feedback edges is a stronger invariant.

Let A,M,B be tours with all A→M→B arcs and all A→B except a fixed reversed set E subset A×B. Write ν=matching number of E as bipartite graph, h=|A|+|B|, n=|M|.

## Exact transitive exponential rate

For the source's admissible exterior permutation π, let r be the count of reversed B→A steps. All these steps use pairwise disjoint endpoints. Thus r≤ν. The number s of legal middle slots is EXACTLY r+1: #AB-#BA=1[start A]-1[end A], and s=#AB+1[start B]+1[end A]. Conversely any matching of size ν occurs as the B→A steps of an admissible skeleton: put a Hamilton path of the unmatched A vertices first, concatenate its matched pairs in any order b_i,a_i, then put a Hamilton path of the unmatched B vertices last. Empty prefix and suffix are allowed. All transitions between pairs are A→B and therefore legal (mandatory occupancy if the edge reversed). All actual same-shore steps are Hamilton paths. This proves max s=ν+1 exactly.

For a transitive middle, a skeleton with s slots and m mandatory slots contributes sum_{j=0}^m (-1)^j binom(m,j)(s-j)^n. Its leading coefficient is 1 at base s. Hence for fixed exterior and ν≥1,

    H(G_E(TT_n)) = N_ν (ν+1)^n + O_h(ν^n),

where N_ν is the number of admissible exterior permutations with exactly ν B→A steps. This coefficient is positive, and at least ν! times the number of maximum matchings (recover matching and order from the skeleton; choose one Hamilton path per leftover shore). The error bound can explicitly be h! 2^(h+1)ν^n. When ν=0, H=H(A)H(B) for every transitive middle. For arbitrary M the source's coefficientwise Redei comparison gives H(G_E(M))≥H(G_E(TT_n)), with equality only for transitive M as before. Thus the exact exponential rate of the MINIMUM over all n-site middle tournaments is ν+1, not merely 2. A target c entails an exponential size budget at this larger base. No bound is claimed on the largest middle response.

## Full odd-cycle-packing lower envelope with named matchings

Use the inherited odd-cycle packing formula H(T)=sum_P 2^|P| over disjoint directed odd-simple-cycle packings P (empty included). For a matching Q of r feedback pairs, select r disjoint odd-cardinality middle subsets S_1,...,S_r, and one Hamilton path in each S_i to form the cross cycle b_i→a_i→path→b_i. Cover the remaining sites with arbitrary disjoint odd cycles confined to the three shores. This produces disjoint sets of actual packs across named matchings and subset choices (exactly r cross cycles, each contains one A and one B). Let

    W_Q=H(A-minus endpoints of Q) H(B-minus endpoints of Q), with H(empty)=1.
    L_r(b)=sum_{j=0}^r (-1)^j binom(r,j)(r+1-2j)^b.

For a middle packing P let w=|P|, l=total vertices used, b=n-l+w. Contract each odd cycle to one block and leave all other vertices as singleton blocks. Assign the b distinguishable blocks to r+1 named colors, with each of the first r colors of odd size. Every block has odd physical size, so the number of such allocations is 2^-r L_r(b) by the parity filter. The cycle-pack coefficient 2^r from the r cross cycles cancels that factor; the middle pack contributes 2^w. The exact sum of the indicated family of disjoint pack contributions is thus

    H(G_E(M)) ≥ sum_{Q matching in E} W_Q sum_{P in M} 2^|P| L_|Q|(n-l+|P|).

For Q empty L_0(b)=1, giving the original H(A)H(B)H(M) baseline. For r=1, b≥1 when n≥1, L_1(b)=2^b, so the source's W_odd weight is exactly

    W_odd(M)=2^(n-1) sum_{P} 2^(2|P|-l).

In particular each middle triangle adds 1/2 inside the latter normalized sum, and each 5-cycle adds 1/8. For singleton A and B with their reversed arc, the lower envelope is equality (every mixed cycle must pass through both exterior vertices, and at most one exists in a pack). For a transitive middle the sole P is empty: every matching of size r contributes W_Q L_r(n), with L_r(n)~(r+1)^n for fixed r≥1. For r=2 the exact weight is 3^n−2+(-1)^n. This makes the matching-dependent growth budget quantitative even without counting admissible permutations.

The parity filter can be checked by enumerating (r+1)^b block assignments for small r,b; no independence between physical overlapping potential cycles was assumed: first choose a DISJOINT pack. The complete proofs are the slot-count identity, explicit maximal skeleton, and injective cycle-pack construction above.

Three archive lenses in S293: [uniform module excursion factorial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/control/MODULE_IDEAL.md) justifies distinguishing named orderings from unordered matching; [sixfold hidden-state transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/six_history/PROOF.md) suggests keeping the full parity-character register; [two-switch carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/switches/PROOF.md) separates fixed-incidence growth from true interface changes. The peer [2–3 all-degree pack gap](https://github.com/eliottcassidy2000/each-problem/commit/76a5c7d5301efcc780af54fd268433ca020c0199) similarly charges actual subpacks, rather than discarding all overlaps into a single edge count. The new feedback packing must be across physically disjoint exterior pairs.
