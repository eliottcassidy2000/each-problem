# KPS S20: arbitrary fixed-arc triangle mean/variance and sharp forest priming

The [actual S20 score partition-function broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1174-from-kind-pasteur-2026-06-20-kps-s20-the-three-tiling-recu.md) and [tile engine](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/tile_address_score_gf_engine_kps.py) obtain exact triangle moments when the directed Hamilton spine is fixed and all other arcs fair independent. The following isolates the precise invariant for ANY fixed oriented arc bank.

Let F be the undirected graph of fixed arcs on n vertices; orient F arbitrarily. Let s_i be its signed outminusin degree (NOT the full tournament score), let G=K_n−F be the free graph, and g_i its degrees. Complete each edge of G independently and fairly. Then
```
E c3 = n(n²−1)/24 − (sum_i s_i² + 2|G|)/8,
Var(c3) = (sum_{ij in G}(s_i−s_j)² + sum_i binom(g_i,2))/16.
```
Thus the mean knows only the number of fixed arcs and the partial degree energy; the variance additionally knows the incidence of free edges with their named endpoint scores.

Proof. For a full tournament with row sums z_i of skew sign adjacency, c3=n(n²−1)/24−||z||²/8 (equivalently subtract the transitive triples counted by pairs of outneighbors). Orient each free undirected edge arbitrarily as a reference and let b_e=e_i−e_j be its incidence column, x_e independent fair sign. Then z=s+sum_e b_e x_e. Expanding its square gives the mean as stated. The nonconstant Walsh coefficients of c3 are −<s,b_e>/4 at degree one and −<b_e,b_f>/4 at degree two for unordered distinct edges. Orthogonality of Walsh monomials gives the variance. The squared incidence inner product is one iff the free edges share an endpoint and zero otherwise, yielding exactly the free wedge count.

For a fixed consistently oriented spanning path, s is supported on its two endpoints (values +1,−1). Therefore the formula gives the source's mean (binom(n,3)+n−2)/4 and for n>=3 the variance (n³−7n²+20n−16)/32. This is one special graph in the larger family.

## Exact forest extremum

Relative to an entirely fair tournament, fixing r arcs improves E c3 by (2r−||s||²)/8. At every vertex s_i has the parity of deg_F(i). Minimum ||s||² equals the number of odd-degree vertices of F: add a dummy vertex joined to each odd-degree vertex in each connected component, orient the resulting Euler tour, then remove the dummy edges. Every even-degree site has s=0 and every odd-degree site |s|=1. Thus the best orientation for the mean is exactly the minimum partial degree energy, without a separate combinatorial search.

If F is a forest with exactly r>=1 edges on n>=r+1 labels, every nontrivial tree component has at least two odd-degree vertices. The minimum possible total is two, attained by one path plus isolates. Conversely a tree with only two odd-degree vertices has exactly two leaves, hence is a path, and two odd-degree vertices force just one nontrivial component. Therefore the maximum primer premium over fixed oriented forests is (r−1)/4, attained precisely by a consistently oriented r-edge path with isolates. A directed cycle is a different regime: all partial scores zero, so its premium is r/4. This proves why a directed spine is the optimum mean primer among forests, without implying it is optimal among all fixed arc sets or for Hamilton counts.

## Exact check

All 59,805 partial ternary arc banks on n=3,4,5 were enumerated. Counting every fair binary completion of each partial bank (1,052,736 completions with repetition across banks) reproduces both formulas using integer arithmetic. Replay:
```python
from itertools import combinations,product
for n in (3,4,5):
    E=list(combinations(range(n),2))
    for marks in product((0,1,-1),repeat=len(E)):
        s=[0]*n;G=[];g=[0]*n
        for (i,j),v in zip(E,marks):
            if v==0:G.append((i,j));g[i]+=1;g[j]+=1
            else:s[i]+=v;s[j]-=v
        cnt=1<<len(G);S=SS=0
        for word in product((-1,1),repeat=len(G)):
            z=s[:]
            for (i,j),v in zip(G,word):z[i]+=v;z[j]-=v
            C=(n*(n*n-1)-3*sum(t*t for t in z))//24
            S+=C; SS+=C*C
        mn=n*(n*n-1)-3*(sum(t*t for t in s)+2*len(G))
        vn=sum((s[i]-s[j])**2 for i,j in G)+sum(t*(t-1)//2 for t in g)
        assert 24*S==cnt*mn
        assert 16*(SS*cnt-S*S)==vn*cnt*cnt
```
Actual integer JavaScript replay executed. This fits the archive's [signed quartic mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [score balance](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [cut-cycle parity](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). It is a finite conditioned ensemble theorem, not a proof of any universal path-extremal conjecture.
