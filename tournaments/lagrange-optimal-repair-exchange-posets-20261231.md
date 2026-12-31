# Minimum SCC repairs: all shortest exchanges and the score law of optimal pairs

Following the [two-endpoint chart](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) and [all-repairs polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c1efc0e3636a24d71a9303437176ed14fdc940f7). This uses unit costs and named chords, not arbitrary edit weights.

Keep the descending spine on 0,…,n−1 and protect both endpoints. Fix any list of allowed nonspine interior pairs i<j. Let C be the increasing list of actual SCC cuts k (between k−1 and k). Only pairs crossing an original SCC cut are eligible. They point down before repair. Reversal covers precisely those cuts k with i<k≤j. The board becomes strong exactly when all cuts in C are covered: the spine gives all downward transport and every prefix cut must have an upward crossing. The fixed seam edge is never eligible, even if it joins the two extreme SCCs.

## Exchange theorem

At the first uncovered cut take a chord reaching farthest right and repeat, assuming success. Call the cuts at which choices are made t₁,…,t_h. No candidate covers two of these witnesses, so h is the minimum, and **every** minimum repair contains exactly one chord per witness. No tie choices in the greedy run change the witnesses.

For two minima X,Y put one variable at each differing witness. Switched means the Y chord replaces the X chord. A mixed choice is valid iff it covers each gap of actual cuts between consecutive witnesses, and the tail. Only its two adjacent chords can cover a gap, since any other chord reaching it would cover two witnesses. The tail is automatic as both final chords work. With equal chords at either end there is no constraint.

At a gap test the mixed pairs (X_i,Y_{i+1}) and (Y_i,X_{i+1}). A failed first test requires switching i before i+1. A failed second test requires the reverse. Both cannot fail: the left chord reaching farther also works with the other right chord. Thus the constraints orient a subgraph of a path. They make a poset on the differing coordinates and **the feasible mixed repairs are precisely its order ideals**.

In the graph of minimum repairs put one edge for swapping one selected chord for another. Two minima have distance |X minus Y|: each swap can correct at most one witness, and any linear extension attains the bound. Their entire shortest-path interval is the ideal lattice above, and the shortest swap sequences are exactly those linear extensions. The ambient graph need not be a partial cube: three alternative chords for a single witness already give a triangle. In ordinary single-chord flips insert before deleting to realize the symmetric-difference distance, staying strong with at most h+1 chords.

Every orientation of a subgraph of a path on h vertices occurs. Take n=4h+2, two directed triangles at the ends and singleton SCCs elsewhere. Its actual cuts are all integers from 3 to n−3. Put witnesses t_i=3+4(i−1). At each gap with midpoint m=t_i+2, write (end X_i,end Y_i; start X_{i+1},start Y_{i+1}) in **inclusive cut coordinates**:
- To force i before i+1 take (m−1,m; m,m+1).
- To force i+1 before i take (m,m−1; m+1,m).
- For no relation take (m,m+1; m,m).

Start both first intervals at 2 and end the last pair at t_h,t_h+1 respectively. These specify distinct intervals at every witness with at least two cuts each; [l,r] means chord (l−1,r). Both end scores are positive. Allow just these 2h chords. The stated witnesses are greedy, and the missing midpoint gives exactly the intended constraint in each forced gap.

## A score-generating transfer without storing the composition

Scan the actual cuts. Carry the greedy frontier G, initially 0. For each of two prospective optima carry one signed register, initially 0. A nonnegative register is its last chord end. A negative register −p means p is the first actual cut missed since that chord. On cut k:
1. If k≤G, change each nonnegative register <k to −k and leave every other register alone.
2. If k>G, form I of all allowed chords covering k. Empty I rejects the branch. Set G to the largest end in I and multiply by z. Guess an ordered pair of chords from I. Each must start no later than its own pending p, if any. Compare also with the opposite register: a failure marks a precedence arrow. Record a factor u for unequal chords and v per arrow. Replace each register by its chosen end.
3. At termination reject any pending miss.

The first missed cut is sufficient because the proposed next chord reaches the next witness, hence covers every intervening cut starting at its left end. This computes Σ z^h u^distance v^arrows over ordered optimal pairs, retaining named choices. Two alternative chords for the same SCC interval still count separately.

To sum across original boards, when the last cut was a (initially 0) append a strong component [a,b). Multiply by the strong descending-spine polynomial for b−a sites, marking the low outdegree by x if a=0 and high indegree by y if b=n, substituting one for absent marks. Process cut b if b<n, otherwise terminate. Sum on equal states. Uniqueness of SCC decomposition and downward cross arcs give the exact joint law with x,y. There are O(n⁴) register states including a, not exponentially many compositions. For a bank of physical span at most w, clip expired nonnegative reaches to the current position (now expired for future cuts); all other reaches and pending cuts are within w positions of it, so O(n(w+1)³) states suffice. The scalar z-degree can be recorded as a polynomial rather than a state. One register instead of two counts individual optima. To count repairable boards once, just run the deterministic G process. Subtract from the unrestricted marked board series to count failures.

## Replay

All 33,866 simple interval banks on one through five ordered cuts, including empty banks. All 201,445 ordered optimal pairs in feasible banks, including identical pairs. Compare with literal optimal-subset enumeration and test every binary mix.

```python
from itertools import combinations, product
from collections import Counter
def scan(C,A):
    # A consists of inclusive cut intervals
    # (G, first record, second record, distance, relations)
    D=Counter({(0,0,0,0,0):1}); h=0
    for k in C:
        N=Counter()
        for (g,a,b,d,f),w in D.items():
            if k<=g:
                T=lambda r:-k if 0<=r<k else r
                N[g,T(a),T(b),d,f]+=w
            else:
                I=[r for r in A if r[0]<=k<=r[1]]
                if not I:return None,Counter()
                G=max(r for l,r in I)
                ok=lambda r,l:r>=0 or l<=-r
                for x,y in product(I,repeat=2):
                    if ok(a,x[0]) and ok(b,y[0]):
                        p=not ok(a,y[0]); q=not ok(b,x[0])
                        assert not(p and q)
                        N[G,x[1],y[1],d+(x!=y),f+p+q]+=w
        if k>next(iter(D))[0]:h+=1
        D=N
    R=Counter()
    for (g,a,b,d,f),w in D.items():
        if min(a,b)>=0:R[d,f]+=w
    return h,R

def check(C,A):
    sols=[]
    for h in range(len(C)+1):
        for X in combinations(A,h):
            if all(any(l<=k<=r for l,r in X) for k in C):sols.append(tuple(sorted(X)))
        if sols:break
    if not sols:
        assert scan(C,A)==(None,Counter())
        return 0
    S=set(sols); H=Counter()
    for X,Y in product(sols,repeat=2):
        edges=[]
        for i in range(h-1):
            # test only the join by the actual seam set
            touches=lambda a,b:not any(a[1]<k<b[0] for k in C)
            if not touches(X[i],Y[i+1]):edges.append((i,i+1))
            if not touches(Y[i],X[i+1]):edges.append((i+1,i))
        diff=[i for i in range(h) if X[i]!=Y[i]]
        assert len(set(X)-set(Y))==len(diff)
        H[len(diff),len(edges)]+=1
        for bits in product([0,1],repeat=len(diff)):
            z=set(i for i,b in zip(diff,bits) if b)
            T=tuple(Y[i] if i in z else X[i] for i in range(h))
            assert (T in S)==all(j not in z or i in z for i,j in edges)
    assert (h,H)==scan(C,A)
    return len(S)**2
if __name__=="__main__":
    n=p=0
    for m in range(1,6):
        B=[(i,j) for i in range(1,m+1) for j in range(i,m+1)]
        for bits in product([0,1],repeat=len(B)):
            p+=check(range(1,m+1),[e for e,b in zip(B,bits) if b]);n+=1
    print(n,p)
```
