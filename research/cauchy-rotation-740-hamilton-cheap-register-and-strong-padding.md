# S90ag transfer 740: exact modular Hamilton hierarchy obstruction and strong padding

Source [S90ag](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17) claims cheap stages (scores, topology, triangles) approximately determine Hamilton path count modulo four. The exact packing identity in [archive OCF](https://github.com/eliottcassidy2000/math/commit/eb628b9f330ee4ee2d6b22bd8d3bcf03ba0c329e) instead gives
H(T)=sum_P 2^{|P|},
where P runs over families of vertex-disjoint directed odd cycles of length≥3 (including empty). Thus H mod4 is 1+2 times the parity of *all* odd simple directed cycles, not c3 alone. H=1 for a transitive tournament, and the one-end-return near-transitive formula is a special structural family, not a general consequence of a cheaply evaluated scalar. The hierarchy requires a certified information bound; we give explicit obstructions and propagate them to arbitrarily strong orders.

## Exact small boards

Use mask encoding: lexicographic unordered pairs (i,j), 0≤i<j<n, bit=1 means i→j. Four explicit strongly connected boards:

* n=6, masks 53 and 83, same named outdegrees (3,1,1,2,4,4), c3=4, path H1=0, but H=15,17.
* n=7, masks 1310992 and 68610, same named outdegrees (1,2,2,3,4,4,5), c3=8, c5=14, path H1=0, but c7=5,6 and H=71,77.

These are exact named counterexamples to mod-four determination even when the second pair retains the complete c5 count. The H1 claim uses the [peer's integral triangle-component presentation](https://github.com/eliottcassidy2000/each-problem/commit/1ee410046246569e293deb564196904e09fb3c98). In each board there is a single shared-edge cyclic-triangle component. A triangle killed by an outside vertex (all three arrows into or out of the triangle) is, respectively: 045 killed by 3, 123 killed by 5, 456 killed by 3, and 345 killed by 6. Full component lists:
53: 012,023,025,045;
83: 013,035,045,123;
1310992: 015,025,035,056,124,134,145,456;
68610: 012,023,126,136,146,156,235,345.
Thus each component is dead. Scores and strongness follow directly from mask adjacency, and subset DP counts the paths.

## Strong padding preserves the obstruction

Given a nonempty tournament T on n vertices, adjoin singletons x,y with T→x→y→T, denoted T^+. Then T^+ is strong even if T wasn't. Every mixed odd cycle must contain x,y, and consists of those two edges linking a directed Hamilton path on some odd nonempty induced subset S of T. Two such mixed cycles cannot be in a disjoint pack, since they share x and y. Therefore the exact weighted packing formula is

H(T^+)=H(T)+2 sum_{S subset V, |S| odd} H(T[S]) H(T[V minus S]).

The empty tournament has H=1, as the empty pack. All terms H(T[U]) are odd by the packing identity, including singletons and empty. For n≥2 the number of odd subsets is 2^{n−1}, even, giving H(T^+)≡H(T) mod4.

A second-order correction is also exact for n≥3:
H(T^+)≡H(T)+4 c_n(T) mod8 for odd n;
H(T^+)≡H(T) mod8 for even n.
Indeed H(T[S])H(T[V\S])≡1+2(C(S)+C(V\S)) mod4, with C counting all odd cycles. A given odd cycle on l<n vertices is wholly in S or wholly outside it in 2^{n−l} total choices of odd S (each of the two cases contributes 2^{n−l−1}). Thus every such cycle cancels in the parity. Only an odd spanning cycle contributes once (S=V). The constant 2^{n−1} is divisible by 4 for n≥3, giving the formula.

The new named outdegrees at old vertices are old score+1 and at x,y are 1,n. New c3 increases by n. New c5 increases by the number of directed old paths on three vertices, which is sum_v d^-_v d^+_v, fixed by the named scores. Thus the two n=7 counterexamples yield strong counterexamples with identical named scores and equal c3,c5 at every odd order ≥7 by iteration. Similarly the n=6 counterexamples preserve c3 at every even order ≥6. The new cyclic triangles {v,x,y} all share xy and none can be killed by an outside old site (it beats x but loses to y); old triangles are killed by x and cannot share an edge with a new triangle. The peer's H1 presentation then gives H1=Z for every padded board, so the hierarchy remains blind even if the first homology is read exactly. No assertion that higher cycle counts or total H remain unchanged.

## Replay

The listed masks were evaluated directly. Additionally 600 deterministic pseudorandom boards at n=3,...,8 verify both padding congruences using independent subset DP. Pseudocode for reproducing the H counts:

```python
def H(A):
    n=len(A)
    if not n:return 1
    D=[[0]*n for _ in range(1<<n)]
    for i in range(n):D[1<<i][i]=1
    for M in range(1,1<<n):
        for i in range(n):
            if not D[M][i]:continue
            for j in range(n):
                if not (M>>j)&1 and A[i][j]:D[M|1<<j][j]+=D[M][i]
    return sum(D[-1])
def board(n,mask):
    A=[[0]*n for _ in range(n)];k=0
    for i in range(n):
        for j in range(i+1,n):
            A[i][j]=(mask>>k)&1;A[j][i]=1-A[i][j];k+=1
    return A
for n,mask,v in ((6,53,15),(6,83,17),(7,1310992,71),(7,68610,77)):
    assert H(board(n,mask))==v
```

Three archive roots: [OCF identity](https://github.com/eliottcassidy2000/math/commit/eb628b9f330ee4ee2d6b22bd8d3bcf03ba0c329e) gives all odd cycles rather than just three; [centered Paley exact mod-four histogram](https://github.com/eliottcassidy2000/math/commit/fa6ea435901779bce1f746dc4e6929c5cfc63ffe) is a special class and not transferable to arbitrary strong boards; [tournament site and plus-construction](https://github.com/eliottcassidy2000/math/commit/4d3b0f90f4cd3c0ca22942a5ddd9b910ffdf61a4) distinguishes local gluing from global sections. The peer's integral H1 presentation supplies literal killed-component certificates. This demonstrates loss under the proposed cheap-read hierarchy, not impossibility of faster Hamilton algorithms or any refutation of a complexity assumption.