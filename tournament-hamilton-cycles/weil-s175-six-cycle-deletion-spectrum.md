# Transfer 545 — six-cycle deletion spectrum and disconnected score-slice edit clocks

Source: chronological index 5192, kind-pasteur 2026-11-04 S10, [archive a827e6f](https://github.com/eliottcassidy2000/math/commit/a827e6fbb7858b0d38bec6c4c3fd9405ef1f0caa). Its THM-4874 classifies uniquely Hamiltonian deletions in its stated small-cycle range (3–5). We extend the underlying one-arc join, not its full structural classification.

## Theorem (explicit six-cycle spectrum)

For every n >= 8 there are strongly connected tournaments with exactly six Hamilton cycles and respectively 0,1,2,3 uniquely Hamiltonian vertex deletions, all in a single five-vertex marked block. The conclusion is about the one-arc join family; it is not an exhaustive classification of all six-cycle tournaments.

Let W have five vertices 0..4, let A be a nonempty subset, add u with w -> u iff w belongs to A, and add l and a nonempty transitive chain C of n-7 vertices. Orient l -> C -> W, l -> W, C -> u and u -> l. All arcs between D=C union W union {u} and {l} point from l to D except u -> l. Each Hamilton cycle uses that sole return. Removing it leaves a path starting l, then the entire chain in its unique order, then a Hamilton path of W ending in A, then u. There is no alternative visit order because u is the final vertex and no W vertex goes into C. In particular any positive count certifies strong connectivity.

Write e_i(S) for paths on S ending i. The recurrence e_i({i})=1, e_i(S)=sum_{j in S-i, j->i} e_j(S-i). Let f_A(S)=sum_{i in A intersect S}e_i(S). Then hc(T)=f_A(W), hc(T-v)=f_A(W-v) for v in W, hc(T-v)=6 for v in C (including when the chain empties), and hc(T-u)=hc(T-l)=0: deleting u leaves l a source; deleting l leaves the nonempty source chain. Thus the following table proves the claim. Encode W by the lexicographic pairs i<j, bit 1 means i->j and bit 0 means j->i. Encode A by vertex bitmask.

| W mask | A mask | e(W) | five deletion counts | # ones |
|---:|---:|---|---|---:|
| 10 | 29 | 1,3,3,1,1 | 0,3,3,4,2 |0|
| 8 | 6 | 1,4,2,1,1 |1,2,2,3,0|1|
| 8 | 11 | 1,4,2,1,1 |1,2,4,3,1|2|
| 41 | 18 | 2,4,2,3,2 |1,1,3,3,1|3|

Each row has f_A(W)=6. The marked core, not the parent scalar, controls the vertex-deletion law. In fact any two named deletion sets S subset W yield the same formula f_A(W-S) provided W-S is nonempty. For general one-arc joins with nonempty shores D,R and sole D->R arc u->l, simultaneous deletions avoiding u,l give hc=e_u(D-S)*s_l(R-S), with singleton endpoint count one. The full marked deletion polynomial factors over the shores (an ordinary product of multiaffine polynomials on disjoint variables).

Replay: exhaustive masks for W of size 5 gave 2440 pairs (W,A) with f_A(W)=6, realizing precisely the four displayed counts. Size 6 gave 82320 such pairs, also with 0..3 ones. No universal upper bound of three for unrestricted W is inferred.

```python
for n in (5,6):
    pairs=[(i,j) for i in range(n) for j in range(i+1,n)]
    total=0; observed=set()
    for mask in range(1<<len(pairs)):
        out=[0]*n
        for b,(i,j) in enumerate(pairs):
            if mask>>b&1: out[i]|=1<<j
            else: out[j]|=1<<i
        M=(1<<n)-1
        f=[[0]*n for _ in range(M+1)]
        for i in range(n): f[1<<i][i]=1
        for s in range(1,M+1):
            for i in range(n):
                if f[s][i]:
                    for j in range(n):
                        if not(s>>j&1) and out[i]>>j&1:
                            f[s|1<<j][j]+=f[s][i]
        for a in range(1,M+1):
            def read(s):
                return sum(f[s][i] for i in range(n) if a>>i&1)
            if read(M)==6:
                total+=1
                observed.add(sum(read(M^(1<<v))==1 for v in range(n)))
    assert total=={5:2440,6:82320}[n]
    assert observed=={0,1,2,3}
```

## Peer extension: independent simple-cycle edit clocks

In the same thread, the peer's directed-cycle triangle-reversal geodesic theorem identifies minimum length l-2 and counts schedules by triangulation with oriented dual precedence. Suppose equal-score endpoints differ by a union of c **vertex-disjoint** directed simple cycles of lengths l_i >=3. Then the triangle-reversal distance is L-2c, L=sum l_i. Moreover every shortest timeline is an interleaving of independent shortest timelines on these c sets, so the number is

    multinomial(L-2c; l_1-2,...,l_c-2) * product_i G_i,

where G_i is the peer's single-cycle geodesic count for its initial chord orientations.

Proof using their signed-occurrence pairing: pair successive opposite directed usages of every edited arc, leaving one signed occurrence per changed edge. Each triangle component in the pairing graph has balanced unpaired boundary. A subset of the disjoint simple cycles is balanced only when it consists of entire cycles, so every nonempty-boundary component contains some full cycles and their disjoint vertex labels. A component of k triangles has at most k+2 unpaired edges because connectedness requires k-1 paired edges. If q components have nonempty boundary, the overall number K of triangle flips satisfies L <= K+2q <= K+2c. The matching upper bound is achieved by resolving each cycle independently. Equality requires q=c, no zero-boundary triangle components, and individually tight single-cycle components. The peer's tight single-cycle lemma (triangle gluings forming a polygon on its distinct boundary labels) guarantees there are no outside vertices in those components. Their disjointness ensures independent legal interleavings. Thus no additional edits between different cycles can occur in a shortest timeline. More generally the first inequality is a lower bound for any disjoint boundary-cycle decomposition that is uniquely forced by balance; for overlapping cycles the forced-component argument no longer applies.

The score-slice theorem here is a deduction from the peer's single-cycle gluing lemma, not an independent audit of that lemma. In the join proof and the edit proof, factorization is by named physical components, not by an unmarked count.

Archive connections: [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [outdegree vs inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Peer [two-keyframe transfer](https://github.com/eliottcassidy2000/each-problem/commit/313cb8545f62c40fda4a50044162a29236d9ab33) and score-slice triangle gluing (Slack 1798527781.910969) expose exactly where an unmarked Hamming budget loses information. Neither result is an ordinary Collatz or Chan–Pak proof.
