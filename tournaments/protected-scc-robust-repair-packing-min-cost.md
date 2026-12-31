# Robust protected SCC repairs: min prefix score gain = disjoint repair packing

Fix the descending spine and protect the specified named vertices/spine arcs. Only allowed non-spine cross-component chords can be reversed, from a higher original SCC to a lower one. Index SCCs low to high, 1,...,r (r>=2). For a selected bank F define
    d_k=sum_{v in C1 union ... union Ck} (out_after(v)-out_before(v)).
Every internal change cancels. Each converted cross-chord i→j (now upward, i<j) contributes +1 exactly when i<=k<j. Hence d_k equals the number of selected intervals covering cut k. Put q=min_k d_k.

The repaired tournament is strong iff q>=1. It then remains strong after any q−1 chosen reversals are undone; undo all q chords at a minimizing cut to destroy strength. More strongly q is the maximum number of pairwise chord-disjoint subbanks each independently repairing the tournament.

Proof of the packing equality: put downward arcs i+1→i of capacity |F|+1 and individual upward arcs i→j of capacity one for each chosen named chord. Every cut separating 1 from r either contains a downward escape or has source side a prefix. (Downward closure is forced if there is no downward escape.) Its minimum capacity is therefore q. Integral max-flow/min-cut gives q paths, using each named upward chord at most once across all paths. The upward chords on each path cross all prefix cuts and hence independently repair the tournament. The upper bound follows because every repairing subbank crosses the minimizing cut once or more.

Consequently for arbitrary nonnegative per-chord costs, min-cost integral flow of value f+1 in the full allowed network constructs a cheapest bank tolerating f undos. The forward implication uses the minimum cut identity and integrality; any installed robust bank contains the upward arcs of such a flow, and nonnegativity ensures that discarding unused arcs cannot increase cost. The reverse uses the path packing. For capacity-free downward arcs take a finite integer capacity at least max(number of candidate chords+1,f+1). This is exact for undo faults only, not arbitrary additional flips or deletion of the spine.

## Counting all robust banks

For fixed q use a transfer retaining the q largest right endpoints of selected intervals whose left ends have been processed, with multiplicity and zero padding. At cut k process every interval starting there by choose/skip, appending its right endpoint and retaining the top q on a choice. Weight the choice by its variable or by z. Discard a state if its qth largest endpoint is below k after processing those starts. This is exact: later starts cannot cover the missed cut, and discarded smaller endpoints cannot again enter the top q because later additions only increase its order statistics. At the last cut the surviving polynomial counts all banks with robustness >=q. Subtract the q+1 polynomial for exact robustness. With span <=w only O(binomial(w+q+1,q)) possible local tuples are needed after removing expired values. This is complementary to [the q=1 inclusion-exclusion polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c1efc0e3636a24d71a9303437176ed14fdc940f7).

## Independent exact replay

Four components have six possible pairs. For each pair allow 0,1,2 named chords (729 full banks). Independent JS replay examined all 117,649 installed subbanks. For each positive-covered subset, compute exact maximum number of disjoint covers by subset DP:
    pack(S)=max over T subseteq S that covers all cuts (1+pack(S minus T)),
with pack(S)=0 if no T exists.
All 99,532 positive-coverage subbanks agree with the minimum cut multiplicity. The recurrence is evaluated in increasing binary mask order (S minus nonempty T is smaller).

Scope: component intervals and named reversal faults. The [pentagon fixed-base cut theorem](https://github.com/eliottcassidy2000/each-problem/commit/94517a239fc5cdd0ecb011a0dfc2a6360675ecda) also has mandatory cuts, but support lines there may own several elementary edges; the tournament flow equality does not transfer without additional hypotheses. 
