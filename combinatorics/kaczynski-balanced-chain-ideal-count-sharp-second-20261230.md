# Exact second-largest ideal count at fixed size and width

This sharpens Gauss's [coefficientwise Ferrers bound](https://github.com/eliottcassidy2000/each-problem/commit/7f328d5045419b9c38c0f13eb09df530f5735fe3). It is for unweighted ideals of finite posets, after the positive implication reduction; not arbitrary signed or weighted source guards.

Fix integers n>w≥2; let balanced chain lengths be a or a+1, with n=aw+r, 0≤r<w. Write L1≥L2 for the two largest balanced lengths and M=(a+1)^(w−r)(a+2)^r for the maximum ideal count. The maximum is attained by the disjoint balanced chains. Among all other posets of size n and width w, the exact second-largest count is

    M − M/[(L1+1)(L2+1)].

Moreover every equality case has one of these forms:
(A) disjoint balanced chains with precisely one cross comparability, from the bottom of one of the two longest chains to the top of the other (either orientation);
(B) disjoint chains whose lengths are obtained from the balanced multiset by replacing two equal largest lengths L,L by L−1,L+1 (only if L≥2 and at least two longest chains exist).

Proof: by Dilworth partition any poset into w nonempty chains. An ideal is determined by its prefixes on these chains, so their length product bounds the count.

If the chain lengths are unbalanced, repeatedly balance two lengths x,y with y−x≥2 by replacing them by x+1,y−1. Each move improves their prefix product by exactly y−x−1, times the other factors. The LAST move ends at the balanced multiset. It improves the full product by at least the product of the other balanced factors, which is at least M/[(L1+1)(L2+1)]. Hence the original product is at most the stated second-largest count. Equality requires exactly one move, y−x=2, and removal of two largest balanced factors (these two adjusted equal lengths must both be longest, or both tied for that property). No additional cross comparability is permitted because it would exclude at least one legal prefix tuple and strictly lower the actual count. This yields (B).

If the chain lengths are balanced but the poset is not their disjoint union, take a cross comparability x<y where x lies at rank i of a chain of length L and y rank j of another of length K. Any prefix tuple choosing at least j elements in the y-chain but fewer than i in the x-chain is forbidden. Exactly i(K−j+1) times the product of all other factors are excluded, at least M/[(L1+1)(L2+1)]. For equality the two lengths are maximal, i=1, j=K. That relation alone forbids the single corresponding prefix-pair times the entire other cube. Any different cross comparability excludes at least one further prefix tuple: on those same chains a different rectangle cannot be a subset of this single pair; on different chain pairs choose free prefixes to violate it while satisfying the first. Hence equality yields (A).

Construction (A) is possible for all n>w≥2, since L1≥2. Adding bottom-to-top relation introduces no other cross relation by transitivity, and width stays w (choose a different element on the longer chain). Thus the bound is attained. For n=w the antichain is the only poset of that width; for w=1 only the total chain, so the nonmax bank is empty.

Refinement: for the single cross comparability with ranks i,j the exact rank-polynomial deficit from the independent chain product is
    (1+...+z^(i−1))(z^j+...+z^K) ∏_{other chains}(1+...+z^length).
This gives a named coefficientwise penalty on the actual forbidden Ferrers rectangle even when not in the extremal case.
