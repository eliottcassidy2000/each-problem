# The sharp zero-information adaptive arc bank

Archive transfer S84, source [March 14 session](https://github.com/eliottcassidy2000/math/commit/99aebf0d5daa2230fd53db70039675e9ce2c3a3e). The archived single-arc zero mutual information extends to many adaptive reads, while its finite-size 27% extrapolation cannot be a nonzero asymptotic Shannon information fraction when the observation is the integer Hamilton-path count.

Let T be a uniformly random labeled n-tournament. Let H(T) count directed Hamilton paths. A deterministic arc-reading procedure is **private with respect to H** if its entire answer transcript (including the identity of each measured arc and the stopping time) is independent of H. Queries are distinct; deterministic selection rules mean that a particular leaf of depth k has unconditional probability 2^(−k).

**Theorem.** Every leaf of such a private adaptive procedure has depth at most v₂(n!)=n−s₂(n), where s₂ is binary digit sum. There exists a deterministic procedure with exactly this many reads on every board, whose transcript is independent not merely of H but of the entire unlabeled isomorphism class. For nonadaptive procedures the corresponding maximum is floor(n/2), and a fixed set is private iff it is a matching.

**Upper bound.** H=1 exactly for the transitive class: any nontransitive tournament contains a directed triangle whose three Hamilton paths each extend injectively by successive vertex insertion; transitive has exactly one. There are n! labeled transitive tournaments. Independence implies that for any leaf of depth k exactly n!/2^k of these boards reach that leaf. Integrality forces k≤v₂(n!). Legendre's factorial formula gives v₂(n!)=n−s₂(n). This applies to variable stopping too, not only fixed length. No secret labels or external random choices are needed.

**Construction.** Partition the named sites into disjoint blocks with distinct power-of-two sizes from the binary expansion of n. In each block, run a balanced knockout bracket: recursively choose a winner in each equal half, query their arc, and keep its tail as the next winner. This uses size−1 arcs per block. The previously observed directed edges within a complete block form a rooted tree with a marked winner; its rooted directed isomorphism type is independent of all answer bits. This follows recursively: the two equal subtrees are isomorphic, and the edge is directed from the new root to the loser root. At each query, swap the two current equal rooted subtrees by a label permutation preserving every earlier observed orientation. Other completed blocks are fixed, and there are no previous edges between the current subtrees. This permutation reverses the yet-unread comparison and preserves the entire tournament isomorphism class. It therefore bijects the two extensions of the transcript within every class having the prior transcript. Each bit is fair conditional on the class and the whole past. The full transcript, including chosen identities, is independent of the class. Equivalently a Sylow-two recursive swap bank exhausts the valuation budget. The length is sum_j(2^j−1)=n−s₂(n).

**Fixed bank.** If a matching, swap the endpoints of any selected edge, independently of the others. This gives all 2^k outcomes equally often in each class. If not a matching, there are two measured arcs sharing a vertex. Write their orientation signs a,b with positive sign pointing away from that vertex. The conditional normalized mean is
E[H | a,b]/(n!/2^(n−1)) = 1 − 2ab/[n(n−1)].
Indeed any Hamilton permutation contributes a product of the exposed arc likelihood factors. Each single sign cancels by reversal, and the two-edge term can only arise when the three vertices occupy consecutive positions with the shared site in the middle; there are 2(n−2)! such permutations, and their product of orientation signs is −1. Thus even the two-sign marginal leaks H; the larger bank cannot be independent.

**Entropy guard.** For the ordinary deterministic observation H, I(T;H)=Ent(H)≤log₂(n!) because 1≤H≤n!. Dividing by m=binom(n,2) tends to zero for *any* distribution of T, including uniform labeled or uniform unlabeled. A nonzero 27% limit needs a different normalization or a different information statistic. The sharp private query depth is linear in n, not a statement about the amount of entropy learned by arbitrary readouts.

Exact full-board replay for n=2,…,6 checks every Hamilton-count fiber and every adaptive transcript: 33,866 boards, depths 1,1,3,3,4; transitive-fiber leaf counts 1,3,3,15,45. The construction proves independence for all isomorphism classes, even though replay only uses H.

```python
from collections import Counter,defaultdict
from itertools import combinations
from math import factorial
def bracket(A):
    n=len(A); out=[]
    def cup(V):
        if len(V)==1:return V[0]
        m=len(V)//2
        x,y=cup(V[:m]),cup(V[m:])
        b=(A[x]>>y)&1;out.append(b)
        return x if b else y
    p=0
    for j in range(n.bit_length()-1,-1,-1):
        if (n>>j)&1:
            cup(list(range(p,p+(1<<j))));p+=1<<j
    return tuple(out)
def ham(A):
    n=len(A);dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for s in range(1,1<<n):
        for i,z in enumerate(dp[s]):
            if z:
                k=A[i]&~s
                while k:
                    b=k&-k;k-=b;dp[s|b][b.bit_length()-1]+=z
    return sum(dp[-1])
for n in range(2,7):
    E=list(combinations(range(n),2)); count=defaultdict(Counter)
    for v in range(1<<len(E)):
        A=[0]*n
        for j,(x,y) in enumerate(E):
            if (v>>j)&1:A[x]|=1<<y
            else:A[y]|=1<<x
        count[ham(A)][bracket(A)]+=1
    d=n-n.bit_count()
    for H,c in count.items():
        assert len(c)==1<<d and len(set(c.values()))==1
    print(n,d, len(count),1<<len(E),count[1].most_common(1),flush=True)

```

Links: [fixed-support orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [binary block stabilizer conservation](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/prime_power_bijections_session_20261020/README.md), [pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). Euclid's [dyadic Royle inverse bank](https://github.com/eliottcassidy2000/each-problem/commit/c16759d56bcca79343512692ee9dbee21b03948d) asks about recursive swaps: these swaps yield an exact valuation optimum for private adaptive measurements, not a claimed Fourier Smith divisor. Cauchy's [vertex Weyl heat bath](https://github.com/eliottcassidy2000/each-problem/commit/7de744673bc686f4deddeb0f7deaabc0a54cf546) keeps invariant harmonics, while this procedure reveals only orientation information invisible to every invariant.

Next: classify maximal private adaptive protocols and their endpoint distributions; arbitrary nonadaptive arc exposures cannot replicate the rooted-tree symmetry.
