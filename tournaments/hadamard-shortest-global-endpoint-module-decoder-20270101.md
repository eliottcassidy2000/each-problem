# Shortest global endpoint decoder of the regular module-converse fiber

Sources: [Gauss's 11-site founder and carousel inflation](https://github.com/eliottcassidy2000/each-problem/blob/5fce0d5e49d1718ce434991a53602c886dc9f791/tournaments/gauss-regular-module-converse-all-named-card-fibres.md), actual full proof read; [whole spanning-card sign result](https://app.slack.com/archives/C0CR5PHT4LR/p1798822310907759). This extends the latter to every path length, and identifies the first detectable length on the full vertex set without induced-card access.

Write P_{s,t}(v) for the number of ordered covers of s distinct vertices of U by t nonempty directed paths, with first path starting at v, summing over all supports of size s containing v. Let Δ_{s,t}(v)=P_{s,t}(v;U)−P_{s,t}(v;U^op). At v=1 (zero-based), every Δ_{s,t}≤0, and Δ_{s,1}<0 for every s=7,...,11. Its nonzero rows (t=1,2,... with later zeros omitted) are

s=7: −4,−8
s=8: −36,−64,−64
s=9: −26,−196,−432,−288
s=10: −40,−424,−1192,−1536,−768
s=11: −44,−364,−1308,−2472,−2400,−960.

Every v has Δ_{s,t}=0 for s≤5 and all t. At v=0, Δ_{6,1}=8. At v=5,7, the whole table has the opposite weak sign from anchor1, again strict for s=7..11,t=1. These exact finite facts come from the following DP (same physical masks as source); the output for every subset size s, not just s=11, is retained.

~~~python
masks=[62,220,248,992,1480,850,1921,1825,1543,1047,47]
n=11
def counts(v,rev):
    dp={1<<v:{(v,1):1}}
    tab=[[0]*(n+1) for _ in range(n+1)]
    for S in range(1,1<<n):
        if S not in dp: continue
        s=S.bit_count()
        for (j,t),d in dp[S].items():
            tab[s][t]+=d
            for l in range(n):
                if S>>l&1: continue
                w=dp.setdefault(S|1<<l,{})
                w[l,t+1]=w.get((l,t+1),0)+d
                if (masks[l]>>j&1) if rev else (masks[j]>>l&1):
                    w[l,t]=w.get((l,t),0)+d
    return tab
for v in range(n):
    A=counts(v,False);B=counts(v,True)
    D=[[A[i][j]-B[i][j] for j in range(n+1)] for i in range(n+1)]
    assert all(not x for row in D[:6] for x in row)
    if v==0: assert D[6][1]==8
    if v==1:
        assert all(x<=0 for row in D for x in row)
        assert all(D[s][1]<0 for s in range(7,12))
    if v in (5,7):
        assert all(x>=0 for row in D for x in row)
        assert all(D[s][1]>0 for s in range(7,12))
~~~

The implementation was replayed with exact integer-valued JS arrays (all counts bounded by 11!2^10<2^53). Each new vertex either begins a new path (always possible) or extends the current path iff its arc is present, yielding the stated recurrence.

## Global decoding

In a carousel with m odd blocks, each path is described by a word of its maximal module runs. This word must be a directed walk of the quotient, consecutive symbols distinct. Also record s_j, the number of physical vertices used in each visited module. Conditional on the word and these sizes, the module choices factor as their ordered disjoint path-cover counts, with no extra multiplicity: a run-cover entry is assigned to each occurrence of that module in its word order. For unmarked modules these counts are invariant under converse, by reversing each path. At focal module i the difference for a starting anchor v under module converse is precisely Δ_{s_i,t_i}(v). Thus the total difference is a sum with nonnegative coefficients independent of other bits. For within-board start-minus-end, reflect the outer carousel about i and reverse the run word: quotient legality is preserved and unmarked module counts are identical across both orientations. The focal run-cover ending at v can be compared with the first run ending at v by permuting its ordered run labels in the local cover count. Thus the very same weighted sum gives the within-board imbalance.

For every path length 7≤ℓ≤11m, select s_i between 7 and 11 and fill the remaining ℓ−s_i vertices in successive new quotient blocks in its forward cyclic order; each visited block uses one nonempty run, with size ≤11. This configuration is always possible: choose s_i=min(11,ℓ) then distribute the rest in at most m−1 blocks. Each other block has a path on any of its chosen supports by Rédei (or take initial segments of a spanning one). It supplies a positive coefficient with Δ_{s_i,1}<0. Hence the global start-minus-end sign at anchor1 is strictly negative or strictly positive according to its own bit, for EVERY ℓ from 7 through the full board size. No other orientation interferes. Anchors5 and7 work with the opposite signs.

For ℓ≤5 all coefficients vanish at every anchor. For ℓ=6 only s_i=6 can contribute, and then no other module was visited so there is exactly one run. At anchor0 the total global difference is therefore exactly +8 for U (−8 for U^op) independent of m. Thus the shortest global single-endpoint path-length decoder is precisely six vertices. It is a sharper observer than the full spanning test and requires no induced-card access. Does not recover arbitrary tournaments, nor settle Chan–Pak.

Archive: [vacancy covers](https://github.com/eliottcassidy2000/math/commit/6fc30ed980a70c6d6f9c403b1f097c3db14cdf58), [named module ports](https://github.com/eliottcassidy2000/math/commit/76b3b1a77d124100f03026420f6b821533cdec15), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
