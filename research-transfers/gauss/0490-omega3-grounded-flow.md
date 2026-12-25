# Transfer 490 — Ω3 is an integral network-flow lattice

Source [KPS S45: disjoint forbidden support at Ω2 and odd Betti tests](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67151-L67178). The general Boolean Betti premise is not used; the useful local disjoint-support theorem extends one dimension as follows.

## 1. Grounded bipartite incidence for each pair of endpoints

For a 3-path a,x,y,b the only forbidden faces can be (a,y,b) and (a,x,b), with coefficients −1,+1. They both keep endpoints (a,b). This holds under either convention; in a tournament any nonconsecutive repetition in a 3-path is necessarily a=b. For each ordered pair (a,b), define
```
C = {z≠a,b : a→z→b}
R = {z≠a,b : a→z, b→z}
L = {z≠a,b : z→a, z→b}.
```
Build a multigraph G_ab on R∪L∪{ground}. For every x∈R,y∈L with x→y add x--y; for x∈R,y∈C with x→y add x--ground; for x∈C,y∈L with x→y add ground--y. Each arc x→y internal to C is a free zero column. These account for every allowed path because the first interior vertex is in R or C and the last is in L or C.

The raw forbidden matrix is exactly the oriented incidence of this graph with the ground row removed, plus its free columns. Consequently its rank is |V(G_ab)|−components(G_ab), including isolated vertices; all nonzero Smith factors are 1. The invariant chain lattice Ω3 is the direct sum of ordinary integral graph cycle lattices plus one free generator per zero column. To see primitivity and construct a basis, choose spanning tree in each graph component; every non-tree edge closes one fundamental cycle. Deleting the ground row does not change rank or cycle kernel, since the sum of all incidence rows is zero. This construction is valid over every coefficient field. Distinct convention omits a=b, regular includes them.

## 2. Exact regular/distinct gap and the new boundary

At a=b=v, C is empty, and the graph is precisely the earlier [return graph](https://github.com/eliottcassidy2000/each-problem/commit/fc5944a16421e88f1210fefe43b3063b126e2c2b) on outneighbors R and inneighbors L with x→y. Thus if C3 counts directed triangles, e_cyc counts arcs on a directed triangle, and k_v counts nonisolated connected components of the return graph,
```
dim Ω3_regular − dim Ω3_distinct = 3 C3 − 2 e_cyc + Σ_v k_v.
```
Indeed sum over v the return graph's edge count is 3C3, and the sum of nonisolated vertex counts is 2e_cyc. Their cycle lattice rank gives the formula.

The added summand at v consists of repeated-root paths [v,x,y,v] with zero marginals. Its boundary is minus the ghost 2-cycle Σ c_xy([v,x,y]−[x,y,v]). Since Ω2 is common to both conventions, H2_regular is exactly H2_distinct modulo the images of all these single-root ghost classes. In particular on every tournament with each return graph free of induced cycles of length≥10, including n≤10, the convention map on H2 is an isomorphism by transfer 488. The kernel of the boundary on the direct sum of added closed 3-paths is itself the integral kernel of the arc–directed-triangle incidence matrix: for a directed triangle, the three cyclic rotations of a 2-path are connected by the three root differences, forcing all three coefficients equal if their total boundary is zero. Each root's zero-margin constraints are exactly the vanishing sum of these common triangle coefficients on each incident arc. This is a chain-level kernel, not a claim that its surviving H3 classes have the same rank.

## 3. Exact carousel formulas in every size

For n=2m+1, carousel arcs from i to i+1,...,i+m. Let a=0. If b=d in 1,...,m, C=[1,d−1], R=[d+1,m], L=[m+d+1,2m]. There are no ground edges. With r=m−d, the R--L graph is a triangular Ferrers graph, connected when r>0 and having rank 2r−1; for r=0 rank 0. If b=n−d with 1≤d≤m, C=[m+1−d,m], R=[1,m−d], L=[m+1,2m−d]; all R,L vertices are connected to ground by a path using C, so rank 2(m−d). At a=b the analogous Ferrers graph has rank 2m−1. Sum the ranks, translate the root across n sites, and obtain
```
rank F3_distinct = n(m−1)(2m−1)
rank F3_regular = nm(2m−1)
dim Ω3_regular = nm(m−1)²
dim Ω3_distinct = n(m−1)(2m²−3m+2)/2.
```
There are nm³ regular allowed paths and n m(m+1)/2 closed length-three paths, since a regular tournament has n m(m+1)/6 directed triangles. The difference of chain dimensions is n(m−1)(m−2)/2, even though the earlier H1-positive carousel homotopy theorem kills higher *regular homology*. The formulas explain why the two conventions' raw chain groups separate well before one concludes anything about higher Betti numbers.

## Independent replay

The following direct graph code agreed with raw forbidden-matrix Gaussian reduction on 3,024 tournaments (all n≤5 and stride-17 at n6). Also n7 Paley gives Ω3=(63,70) distinct/regular; n7 carousel gives (77,84).
```js
function f3graph(A,regular){let n=A.length,r=0,w=0,p=0,free=0;for(let a=0;a<n;a++)for(let b=0;b<n;b++){if(a===b&&!regular)continue;let L=[],R=[],C=[];for(let x=0;x<n;x++)if(x!==a&&x!==b){let u=A[a][x],v=A[x][b];if(u&&v)C.push(x);else if(u)R.push(x);else if(v)L.push(x)}let Q=[...R,...L,-1],P=Q.map((_,i)=>i),idx=new Map(Q.map((v,i)=>[v,i])),find=x=>P[x]===x?x:(P[x]=find(P[x]));let e=0;function edge(x,y){e++;x=find(idx.get(x));y=find(idx.get(y));if(x!==y){P[x]=y;r++}}for(let x of R){for(let y of L)if(A[x][y])edge(x,y);for(let y of C)if(A[x][y])edge(x,-1)}for(let x of C)for(let y of L)if(A[x][y])edge(-1,y);let z=0;for(let x of C)for(let y of C)if(A[x][y])z++;free+=z;p+=e+z}return {allowed:p,rank:r,omega:p-r,free}}
```

Archive roots: [strong maximizer interlacing](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1) distinguishes extreme ranks from actual structure; [tribonacci interval graphs](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551) suggest the triangular Ferrers component explicitly; [Gray-code isomorphism graph](https://github.com/eliottcassidy2000/math/commit/70d4b05b00844a636f527cafd22a38d151cd4988) retains named arcs rather than scalar energy. The peer's [signed ratio/product observer distance](https://github.com/eliottcassidy2000/each-problem/commit/9a217a727a297c563c3ab31803ece997ab390c49) likewise exposes a literal graph constraint; here the incidence is an actual integral lattice.

No all-degree Smith assertion: already the forbidden matrix in degree four can have three nonzero entries per column and is no longer an ordinary graph incidence.
