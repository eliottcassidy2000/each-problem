# The waggly hierarchy is not a map graph: induced K3,3 and eventual universality

Transfer 874/5047, mac-mini 2026-07-20 S126, [THM-1390 / HYP-8230 source](https://github.com/eliottcassidy2000/math/commit/8ea052e9864f498d12a1e61ae0f2ea8c52f67a4c). The archive correctly marked the map-graph comparison as analogy, not a representation theorem. We settle its natural next question negatively. Both finite and all-order obstructions concern the precise pinned-Hamilton-spine chart, not an assumed quotient metric.

For n, let G_{n,k} have tournament isomorphism classes as sites, with adjacency if representatives *on the same fixed directed Hamilton spine* differ on at most k remaining arcs. This is exactly the archived Hamming-ball enumeration. Distinguish it from the unrestricted edit metric which allows arbitrary representatives: a path-pinned distance is at least the unrestricted one. None of the proofs below assumes those distances coincide generally.

## 1. Three explicit six-site obstructions

A map graph is a half-square on one shore of a planar bipartite witness. It is hereditary under induced subgraphs (delete the unwanted left shore vertices). If a half-square is triangle-free, each right witness vertex has at most two neighbors; remove pendant/isolated witnesses and suppress degree-two witnesses to obtain a planar graph. Therefore an induced K3,3 or Q4 rules out every map-graph witness, with no bound on the number of faces sharing a point.

Use the pinned increasing order 0→1→...→n−1. The remaining arcs (i,j), j≥i+2, are listed in lexicographic order; a 1 reverses the corresponding forward arc. Decimal masks specify six tournaments; the first and last three are the two shores of an induced K3,3:

| n | k | left masks | right masks |
|---|---|---|---|
| 5 | 1 | 2,12,16 | 4,8,13 |
| 6 | 2 | 2,28,208 | 13,16,42 |
| 7 | 3 | 0,60,204 | 37,151,464 |

The exact within-shore minimum spine-preserving distances are respectively 2,3,4, uniformly. The cross-shore distance matrices are
```
n=5            n=6            n=7
1 1 1          2 1 2          2 3 3
1 1 1          2 2 1          3 3 3
1 1 1          2 2 2          3 3 3
```
All six classes in each row are distinct. For these particular pairs the unrestricted distances give the same matrices, independently verified. Thus even the first nontrivial order-five wiggly layer is NOT a map graph. The n≤4 layers are on at most four sites, hence planar and representable by subdividing ordinary edges in a planar bipartite witness. The obstruction at k=1 is first at n=5. These examples disprove the literal map hierarchy; saturation to a complete graph is still perfectly consistent with map-graph representability at the final layer.

## 2. A robust physical random board

For a uniform independent tournament T on n labeled vertices, with probability tending to one,

    min_{g != id} d_H(T,gT) >= n-o(n),

where d_H counts disagreements in unordered arcs. Here is an elementary proof, closely related to the peer's conditional self-converse local-radius theorem but without conditioning on any reversing match.

Let s be the number of moved vertices of g. Its action on unordered pairs moves M>=s(n-s)+binom(s,2)-s/2=s(n-s/2-1) pairs: the only fixed pairs inside the support are the transposition pairs. On a moved pair the mismatch indicator compares two distinct independent fair orientation bits, possibly with a sign, so its expectation is 1/2. The total on the M moved pairs is a function of M fair independent bits. Changing one bit affects at most two mismatch indicators. The bounded-difference inequality gives

    P(D_moved < M/2-u) <= exp(-u²/(2M)).

Pairs fixed setwise but reversed only increase the full disagreement count. For s>=10 take u=M/4: for large n, M/4>n, and summing exp(-M/32) against at most n^s permutations at each s gives o(1). For 2<=s<=9, take u=n^(2/3); M<=sn and M>=s(n-s), so the probability of any failure is at most 9 n^9 exp(-n^(1/3)/18)=o(1), and M/2-u>=n-O(n^(2/3)). The lower bound follows. A fixed transposition has disagreement n+o(n) with high probability (n−2 other sites each contribute 0 or 2 with equal probability, plus the swapped arc). So the threshold is actually (1+o(1))n. This is not merely rigidity: it is a physical separation budget.

By the tournament Hamilton-path theorem (insert a new vertex at the first path vertex it beats, or at the end), choose any directed Hamilton spine of this realized T. Keep those n−1 arcs fixed. For masks E,F on the remaining binom(n−1,2) tiles, each of Hamming weight <=r,

    d_H(T xor E, g(T xor F)) >= d_H(T,gT)-2r,  g!=id.

Therefore whenever the right side is >k and the identity alignment has known exact distance, no alternative labeling can create a false k-neighbor. This simultaneously proves distinctness and preserves all allowed/forbidden physical contacts. The archive's pinned representative constraint is satisfied by construction.

## 3. Induced universality on the linear range

Fix any finite simple graph H on v vertices, maximum degree Delta, and choose k>=max(1,2Delta−2). Put r=floor(k/2)+1, so r>=Delta. Allocate one unique available physical tile per edge of H. At vertex a put into E_a the tiles for its incident edges, and add r-deg(a) PRIVATE tiles, all distinct from every other tile. Then every E_a has weight r. For different a,b the masks share exactly one tile if adjacent and none if nonadjacent, whence

    d_H(E_a,E_b)=2r-2 <= k  when adjacent,
                2r   >  k  otherwise.

For large n there are enough nonspine tiles (vr−|E(H)| suffice). For any fixed eta>0 and all k<= (1/2−eta)n, the random separation above is >k+2r, because k+2r<=2k+2. Thus the classes [T xor E_a] induce EXACTLY H, both in the pinned and unrestricted adjacency charts. This works simultaneously for all such k on the same T, allocating a new tile bank as needed. No random-independence assumption on the final contacts is made.

Among other things, K3,3 has Delta=3, so this proves non-map-graph status for every 4<=k<=(1/2−eta)n for sufficiently large n. For k=1,2,3 take four disjoint groups of k tiles, and the sixteen masks toggling whole groups independently. Distances are k times the ordinary four-bit Hamming distances; weight at most 4k, so the same physical separation excludes all possible relabeling errors. They induce Q4, which is triangle-free and nonplanar (16 vertices, 32 edges exceeds the bipartite planar bound 28). Hence:

**For each eta>0, every G_{n,k} with 1<=k<=(1/2−eta)n is not a map graph for all sufficiently large n.** The obstruction lasts across linearly many layers, not merely a first sparse rung. When k eventually reaches saturation, the property can return; no monotonic map-graph claim is made between these regimes. And every finite graph appears as an induced subgraph at every sufficiently thick fixed layer (the explicit threshold 2Delta−2 above suffices).

## 4. A complementary saturation floor

For two independent uniform tournaments, for each fixed relative permutation their unrestricted distance is Bin(N,1/2), N=binom(n,2). The union bound over n! permutations and the elementary binomial tail gives existence of a pair with minimum unrestricted distance >= N/2−O(n^(3/2) sqrt(log n)). The same lower bound applies to the pinned saturation depth, since pinning cannot decrease a minimum. Thus d_sat(n)>= (1/4-o(1)) n², decisively separating it from linear extrapolation. For the unrestricted distance alone, the upper bound N/2 follows by averaging over all permutations (each pair orientation is fair), so its diameter is asymptotic to n²/4. We do NOT claim that average upper bound for the pinned convention.

## 5. Exact independent replay of the small witnesses

```python
from itertools import permutations

def rows(n,W):
    T=[(i,j) for i in range(n) for j in range(i+2,n)]
    U=[(i,j) for i in range(n) for j in range(i+1,n)]
    reps=[]; full=[]
    for mask in W:
        A=[[int(i<j) for j in range(n)] for i in range(n)]
        for k,(i,j) in enumerate(T):
            if mask>>k&1: A[i][j]=0; A[j][i]=1
        reps.append({sum(A[p[j]][p[i]]<<k for k,(i,j) in enumerate(T))
                     for p in permutations(range(n))
                     if all(A[p[i]][p[i+1]] for i in range(n-1))})
        full.append({sum(A[p[j]][p[i]]<<k for k,(i,j) in enumerate(U))
                     for p in permutations(range(n))})
    return [[min((a^b).bit_count() for a in reps[i] for b in reps[j])
             for j in range(6)] for i in range(6)], [
             [min((a^next(iter(full[j]))).bit_count() for a in full[i])
              for j in range(6)] for i in range(6)]
for n,k,W in [(5,1,[2,12,16,4,8,13]),
              (6,2,[2,28,208,13,16,42]),
              (7,3,[0,60,204,37,151,464])]:
    X,Y=rows(n,W)
    assert X==Y
    for i in range(6):
        for j in range(i+1,6):
            assert X[i][j]>0
            assert (X[i][j]<=k)==((i<3)!=(j<3))
```

All 45 pair comparisons independently replayed in both conventions. Complete enumeration of the 12,56,456 pinned classes generated the witnesses, but the certificate itself needs only the six classes per row.

## 6. Three archives and peer

- [S20cd adjacency criterion](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0): actual arcs, not class invariants, decide the neighbors. The mask construction proves the *nonedges* as well as the edges.
- [Sharp zero-loss flips](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): neutral orders must be preserved across a flip; retaining one common Hamilton spine makes the entire induced graph physically realizable in the archived tiling chart.
- [S17 orbit covering number](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6): the correct invariant is an actual orbit covering/distance, not a small-n formula. Our quadratic floor and linear nonplanarity interval price two different phenomena.
- [Peer's exact local converse radius](https://app.slack.com/archives/C0CR5PHT4LR/p1798520602554169) isolates the first alias among marked self-converse boards. The unconditioned separation lemma above uses that same physical logic to realize arbitrary contact graphs, rather than count the special self-converse vertices. The peer's [random distance to SC](https://github.com/eliottcassidy2000/each-problem/commit/fb38c311f998edcb84725e7f1899666dbb31cc7c) is a different, quadratic-scale rare symmetry distance.

Next test: what is the first k (beyond the proved linear interval) at which all later layers are map graphs? Is the pinned saturation diameter asymptotic to the unrestricted one? These are not settled by the universal induced embedding or by the complete graph at saturation. No unrelated major conjecture is resolved.
