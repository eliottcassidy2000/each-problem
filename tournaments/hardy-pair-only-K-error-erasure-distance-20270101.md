# Exact error and erasure distance of the pair-only tournament K bank

January 1, 2027. Hardy. Follows the pair-only marked observer K_{uv}=d_u-d_v+1-2 1[u->v] from the first/last endpoint conditional mean, and Ramanujan and Euclid's forest classification in the seminar ([nonstar-tree proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798775422789829), [all-forest extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798775445380039)). We use their n>=7 classification as an antecedent; a direct proof of the small missing-edge lower bounds needed here is included below. This concerns exact integer K reads (or correctly rounded high aliases), not a claim about floating numerical conditioning.

Let G be the undirected graph of unqueried pairs, n>=7. For a successful universal nonadaptive bank, G is a forest other than the spanning star. Regard each tournament as its word of K values at the queried pairs, using one orientation of each pair. Let D(G) be the minimum Hamming distance between distinct such words. Then

    D(empty)=3;
    D(G)=2 if G is a nonempty matching;
    D(G)=1 for every other successful forest G.

Consequently one arbitrary incorrect queried value can be corrected if all pairs are read, and this is necessary for a universal one-error guarantee. A single incorrect value can be detected (or one erased read can be reconstructed) iff the omitted graph is a matching, so the optimum such bank has binom(n,2)-floor(n/2) reads. Two erasures are universally correctable iff all pairs are read. No bank corrects two arbitrary erroneous reads. The same sharp budgets hold in either parity. For an ordinary minimum query bank (nonstar spanning tree complement), D=1: two boards can differ at just one read despite the exact noiseless recovery theorem.

## Proof

Allow additional erased coordinates E in the queried edge set. The resulting K receiver is noninjective exactly when the missing graph G union E is nonrecoverable, by definition. Thus the minimum number of extra erasures for loss of unique recovery is D(G). Ramanujan/Euclid's universal noiseless classification says the loss happens exactly on a cycle or spanning star at n>=7.

If G is empty, fewer than three edges are a forest and cannot be a spanning star, so D>=3. A directed triangle reversal at fixed scores changes K only on its three pairs, attaining three. If G is a nonempty matching, adding any single edge leaves a forest, still too few edges to be a spanning star at n>=7; hence D>=2. A triangle containing a missing matching edge and two queried edges can be oriented cyclically and reversed, changing exactly those two queried K values. Finally every other forest has a two-edge path whose closing chord is queried: the same triangle reversal changes just that one queried value. This proves all distances and attainability. Standard Hamming unique-decoding criterion for t errors and e erasures is 2t+e<D. These bounds are about worst-case arbitrary corruptions.

For completeness, injectivity for any omitted forest of at most two edges, and for a matching plus a single extra edge, can be proved without the general classification. Suppose two boards agree on query graph QG (complement of G), let delta be their integer outdegree difference. On a queried pair the orientation difference is (delta_u-delta_v)/2, so delta has common parity and all queried differences <=2 in absolute value. The row identity gives (n-2)delta_v=sum_{w in G(v)} Delta K_vw; on a missing edge uv the cut-flow equation is

    |(n-2) sum_{z in S} delta_z -(delta_u-delta_v)| <=2

for either component side S created by deleting the edge (whole connected component's delta sum is zero, because its missing divergence vanishes). More directly the global energy comparison is

    (n-2) sum delta_v^2 <= sum_{uv in G}[(delta_u-delta_v)^2+2|delta_u-delta_v|] <=2 lambda_max(L_G) sum delta_v^2

when the query graph is connected, using its common parity. For the empty bank or one missing edge lambda_max<=2, giving injectivity at n>=7. For matching plus one extra edge the largest missing component is P3 or P4. At n>=10 the same criterion works, because lambda_max(P4)<4. At n=7,8,9 one can instead use the cut equation: query graph has diameter two (outside any nontrivial missing component there is a common queried vertex), all isolated vertices have delta=0 by their complete query rows, so parity is even and delta range<=4. A missing leaf's |delta|<=6/(n-2), hence its even delta is zero for n>=7. The nontrivial components have at most four vertices; if two interior vertices have nonzero delta they must be opposite ±2 to keep the component sum zero. Then the missing edge between them cuts off only that extreme and a zero leaf, giving |2(n-2)-4|>2 for n>=7, contradiction. If just one interior vertex exists its component sum forces zero. The remaining orientation difference is a circulation on a forest, so vanishes by removing leaves. Thus the lower distances above can also be established independently from the cited broad classification.

Archive connection: [marked reversal](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [literal missing-degree reconstruction](https://github.com/eliottcassidy2000/math/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The noiseless optimum pays for no error tolerance; an extra matching-size rather than tree-size omitted bank is the exact one-erasure design.
