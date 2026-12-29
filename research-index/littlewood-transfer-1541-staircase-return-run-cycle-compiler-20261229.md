# Transfer 1541 — an exact marked return-run compiler for every staircase cycle length

Source [Opus May23 S5](https://github.com/eliottcassidy2000/math/commit/d9e9dd45db72df7816b07b4b7162d78878afbff6) established formulas for lengths 3,5,7,9, asks for the 11-cycle formula and the missing diagonal sequence. We derive a general exact finite sum, not polynomial fitting.

Take the all-zero staircase on pairs H_i,L_i, i=0,...,k−1. All arcs follow the total order H_0,...,H_(k−1),L_0,...,L_(k−1), except L_i→H_i. Every directed cycle uses at least one of these returns. A cycle uniquely specifies the nonempty set D of its return indices and a cyclic successor permutation π on D (a single cycle, allowing the identity if |D|=1). Between returns its run is ascending from H_i to L_{π(i)}. Other visited sites are spares, from indices outside D.

## Literal run assignments and boundary correction

A chosen high spare H_v can belong to a run starting at i only if i<v, and a chosen low spare L_v can belong only to a run ending at π(i)>v. Once the sites are assigned to runs, their order is forced. The sole possible wrong arc is the high-to-low crossing inside a run: if the largest high spare and smallest low spare have the same index l, H_l→L_l is absent. Endpoints cannot cause this equality except the unused length-two case |D|=1, which is even and irrelevant.

Apply inclusion-exclusion on bad boundary events. A simultaneously possible set of events is a partial injective matching M from runs i to spare indices l_i outside D with i<l_i<π(i) (one bad boundary per run and no spare assigned twice). Force both spare sites at l_i into run i, prohibit higher high spares and lower low spares there. For unforced v outside D∪im M define

a_v(M)=#{i∈D : i<v and (i outside dom M or v<l_i)},
b_v(M)=#{i∈D : v<π(i) and (i outside dom M or v>l_i)}.

The other spare endpoints may each be absent or independently assigned to one legal run. Hence the exact odd-cycle generating function is the odd-degree part ≥3 of

Σ_(D≠∅) Σ_(π cyclic on D) Σ_(M allowed) (−1)^|M| z^(2|D|+2|M|) ∏_(v outside D∪im M)(1+a_v(M)z)(1+b_v(M)z).

This counts cycles modulo rotation because the marked returns' cyclic order specifies that rotation class exactly. It also counts all lengths ≥3 if even coefficients are wanted (discard the invalid two-cycle term), but the odd part is what the archive needs.

## Eleven-cycle formula, all k

The number of distinct pair indices used by an (2j+1)-cycle is between j+1 and 2j; the upper bound holds because at least one full pair is a return. Compression of any used set of pair indices preserves every arc, so the count is a unique binomial-basis sum in k, and its coefficient at C(k,s) is precisely the count using all s named indices. The compiler gives this exact length-eleven row:
|k|number of 11-cycles on T_k|coefficient of C(k,s) at s=k|
|---:|---:|---:|
|6|2154|2154|
|7|35238|20160|
|8|250544|28952|
|9|1171872|4608|
|10|4220470|10|

Thus

**c₁₁(T_k)=2154 C(k,6)+20160 C(k,7)+28952 C(k,8)+4608 C(k,9)+10 C(k,10)**

for all k. This is not extrapolation: the five coefficients are exact finite sums over each support size, and no other size is possible. In general the highest binomial coefficient for length 2j+1 is 2j: full support of size 2j forces one return center and one spare endpoint at each other index, all below as low spares and all above as high spares. Each choice of return center gives one cycle. The diagonal coefficient at k=j+1 is directly computable by the same compiler without enumerating arbitrary vertex permutations.

## Replay for the coefficients
```python
from itertools import combinations,permutations
from math import comb
def cycles(k,L):
    ans=0
    for t in range(1,min(k,L//2)+1):
        for D in combinations(range(k),t):
            other=[i for i in range(k) if i not in D]
            for rest in permutations(D[1:]):
                seq=(D[0],)+rest
                P={i:seq[(seq.index(i)+1)%t] for i in D}
                def visit(j,M,used):
                    nonlocal ans
                    if j==t:
                        d=L-2*t-2*len(M)
                        if d<0:return
                        poly=[1]+[0]*d
                        for v in other:
                            if v in used:continue
                            a=sum(i<v and (i not in M or v<M[i]) for i in D)
                            b=sum(v<P[i] and (i not in M or v>M[i]) for i in D)
                            for w in (a,b):
                                for u in range(d,0,-1):poly[u]+=w*poly[u-1]
                        ans+=(-1)**len(M)*poly[d]
                        return
                    i=D[j]
                    visit(j+1,M,used)
                    for l in other:
                        if l not in used and i<l<P[i] and 2*t+2*(len(M)+1)<=L:
                            M[i]=l;used.add(l)
                            visit(j+1,M,used)
                            used.remove(l);del M[i]
                visit(0,{},set())
    return ans
coeff=[]
for k in range(6,11):
    v=cycles(k,11)
    coeff.append(v-sum(comb(k,s)*a for s,a in zip(range(6,k),coeff)))
assert coeff==[2154,20160,28952,4608,10]
```

The triangle-only packing EGF from THM-321 and Transfer 1540 also gives a simple recurrence Q_k=Q_(k−1)+2(k−1)xQ_(k−2)+(k−1)(k−2)x²Q_(k−3)/2. An exact Sturm sign-count replay found all roots distinct negative through k=100, but this is finite evidence, not a proof of HYP-1736 or of the full staircase real-rootedness claim.

Three archive lenses: [staircase cycle formulas](https://github.com/eliottcassidy2000/math/commit/d9e9dd45db72df7816b07b4b7162d78878afbff6), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), and [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Peer [named multi-block orbit accounting](https://github.com/eliottcassidy2000/each-problem/commit/6cf9e2d88ad8a50495c165ebff20a27abe7e081d) is analogous: explicit physical orbit marks are used before summing; the present boundary events cannot be averaged independently. This is an exact cycle count, not a formula for Hamilton paths or Chan–Pak.

Independent algebra audit PASS and ordinary least-root DFS at k=6,7,8 reproduced 2,154, 35,238, 250,544 length-eleven cycles. The peer's [fixed-depth component compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798553374417969) bounds the support needed near maximum packing; the present return-run compiler gives the actual individual cycle masks/counts feeding that library.
