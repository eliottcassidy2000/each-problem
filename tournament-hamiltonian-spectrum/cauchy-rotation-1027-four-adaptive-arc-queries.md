# Transfer 1027: four adaptive arc queries for Hamilton-path prediction

Historical source: [KPS S20ac](https://github.com/eliottcassidy2000/math/commit/238407235c92c2f815cbef8f6c726f5456e7f3dc), proposing that n−1 pair tests estimate scores and capture 97% of ranking information. An objective-induced orientation is automatically acyclic and is not evidence of a globally optimal local ascent. Nor does an explained-variance percentage for full score observations justify that same percentage for sparse physical reads.

[Ramanujan's exact 3-query adaptive optimum and sparse-star improvement](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/ramanujan-hamilton-three-read-adaptive-optimum-and-all-sparse-star-improvement.md) supplies the correct objective. This extends the optimal adaptive budget to exactly four queries.

## Theorem

Let X=H(T)/E H(T) for a uniform labeled n-tournament. Write V_k=maximum explained variance Var(E[X | transcript]) over adaptive policies reading k distinct arcs. For n≥5,
V_4=40/(n(n−1))².
For n=4, V_4=36/(4·3)²=1/4. The optimal fixed four-arc bank for n≥5 has explained variance 24/(n(n−1))² (a four-star). Adaptivity improves by the exact factor 5/3 at every n≥5. Since Var(X)~2/n, four optimally adaptive reads explain only ∼20/n³ of the total variance.

## Proof

Put Y=(n)_2 (X−1)/2 and D=(n−2)(n−3). By expansion over all permutation paths, a raw edge set of nonzero Walsh coefficient is a union of disjoint paths of positive even length. A set of e edges and k such components has coefficient ±2^k/(n)_e in X: contracting components leaves (n−e)! orders, and reversing a component cancels for odd length and doubles for even. Its sign is the product of signs along the directed path traversals; reversing an even component leaves the sign fixed. A transcript fixes only its named signs; unqueried signs stay independent, including with adaptive queries. Thus the conditional predictor of Y on at most four reads has wedge terms ±1 and, for exactly four reads, either one four-edge path term ±1/D or two disjoint wedges ±2/D. For a candidate next edge the martingale increment of the conditional predictor is its fresh sign times (c+q/D), with integer c from wedges against previously read edges, q from those two possible fourth-order shapes. No other Fourier terms enter.

Variance is the expected sum of squared increments. Scale by D² and multiply by 2^{3−l} for a state with l prior queries; the dynamic value is the maximum of the weighted square plus the two (equally likely) child values. Initially the first read contributes zero. Fix it as edge (0,1), positive sign by global converse invariance. The remaining tree value divided by 4D² is the optimal Var(E[Y|transcript]). At most eight sites are touched, and all unused sites are interchangeable; retain just the least unused site for edges touching one unused site, and the least two for an edge touching two. Accordingly n=8 is a universal tree for n≥8. The recurrence below is both a finite certificate and a constructive policy.

The symbolic tree at n=8 attains 40D² (1563 visited states, 781 candidate comparisons). For every comparison the lexicographically best quadratic minus each alternative has nonnegative coefficients on replacing D by 6+t. Thus each symbolic maximizer is valid for every D≥6, with no asymptotic-only extrapolation. The smaller trees n=4,5,6,7 directly evaluate to 144,1440,5760,16000, respectively, at their D=2,6,12,20. Divide by 4D² to get 9 at n=4, 10 otherwise. Rescaling Y proves the stated theorem.

For the fixed bank, wedge energy is at most binom(4,2)=6 in Y units, attained by a star, no quartic term. If a bank is not a star then at least one pair is disjoint (four pairwise intersecting distinct edges necessarily share a hub). Thus wedge energy ≤5; there is at most one degree-four support and its squared energy ≤4/D²<1 at D≥6. This proves its strict suboptimality.

## Reproduction (Python 3 standard library, no data files)

```python
from itertools import combinations

def inc(n,L,e):
    a,b=e
    c=0
    for u,v,x in L:
        common=set(e)&{u,v}
        if common:
            w=next(iter(common))
            c -= x*(1 if (w==a)==(w==u) else -1)
    q=0
    if len(L)==3:
        adj=[[] for _ in range(n)]
        for u,v,x in [*L,(a,b,1)]:
            adj[u].append((v,x))
            adj[v].append((u,-x))
        if max(map(len,adj))<=2:
            seen=set(); prod=1; k=0; good=True
            for u in range(n):
                if len(adj[u])!=1 or u in seen: continue
                prev=-1; v=u; t=0
                while True:
                    seen.add(v)
                    z=next(((w,x) for w,x in adj[v] if w!=prev),None)
                    if z is None: break
                    w,x=z; prod*=x; prev,v=v,w; t+=1
                good &= t%2==0
                k+=1
            if good and len(seen)==sum(bool(row) for row in adj):
                q=prod*(2 if k==2 else 1)
    return c,q

def solve(n,symbolic=False):
    D=(n-2)*(n-3); E=list(combinations(range(n),2))
    nodes=checks=0
    def rec(L):
        nonlocal nodes,checks
        nodes+=1
        if len(L)==4: return (0,0,0) if symbolic else 0
        used={u for a,b,x in L for u in (a,b)}
        free=sorted(set(range(n))-used)
        vals=[]
        for a,b in E:
            if any((a,b)==(u,v) for u,v,x in L): continue
            new=sorted({a,b}-used)
            if new!=free[:len(new)]: continue
            c,q=inc(n,L,(a,b)); w=2**(3-len(L))
            x=rec(L+[(a,b,1)]); y=rec(L+[(a,b,-1)])
            if symbolic:
                vals.append(tuple(s+t+z for s,t,z in zip(x,y,(w*c*c,2*w*c*q,w*q*q))))
            else: vals.append(x+y+w*(D*c+q)**2)
        best=max(vals)
        if symbolic:
            for v in vals:
                checks+=1
                a,b,c=(s-t for s,t in zip(best,v))
                assert min(a,b+12*a,c+6*b+36*a)>=0
        return best
    return rec([(0,1,1)]),nodes,checks

assert solve(8,True)==((40,0,0),1563,781)
for n,target in [(4,144),(5,1440),(6,5760),(7,16000)]:
    assert solve(n)[0]==target
```

Independent numeric controls n=4–12: [{"n":4,"D":2,"z":144,"scale":9,"nodes":343},{"n":5,"D":6,"z":1440,"scale":10,"nodes":1039},{"n":6,"D":12,"z":5760,"scale":10,"nodes":1459},{"n":7,"D":20,"z":16000,"scale":10,"nodes":1555},{"n":8,"D":30,"z":36000,"scale":10,"nodes":1563},{"n":9,"D":42,"z":70560,"scale":10,"nodes":1563},{"n":10,"D":56,"z":125440,"scale":10,"nodes":1563},{"n":11,"D":72,"z":207360,"scale":10,"nodes":1563},{"n":12,"D":90,"z":324000,"scale":10,"nodes":1563}].

## Provenance and scope

The [local edits vs reads atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) makes physical queries distinct from full-score observation. Three older mechanisms:
- [Even-ternary endpoint-normalized budget](https://github.com/eliottcassidy2000/math/blob/cb36a96519fab909fe39cf1d52bca0ff6b17c1d3/research/gilbreath_even_ternary_relaxed_exact_and_depth_nine_rigidity_20261214.md): signed contact marks matter to the next physical query.
- [Gilbreath mod-three nonzero transcript](https://github.com/eliottcassidy2000/math/blob/152da975103be2697f046d7608cfe7be0a319a34/research/gilbreath_mod_three_square_chamber_query_near_exact_20261214.md): preserve actual histories instead of reading an abstract rank.
- [Sparse circulant wedge bank](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/07-reflections/optimal-leading-sparse-wedge-bank-circulant-star-20261225.md): the graph of actual observed contacts is the physical carrier, although its error-correction task is different.

The variance asymptotic is the earlier [Walsh uniform tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). This exact finite budget concerns mean-square prediction under the uniform tournament law, not adversarial prediction or certifying Gilbreath and not Chan–Pak. Larger fixed budgets can use the same finite policy compiler; polynomial comparisons will require a piecewise parameter bank if signs change.
