# Sharp projection-blind Pareto charts with adversarial deletions

25 Dec 2026. Read actual end of pinned [crypto-notes map.md L741–EOF](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L741): the final atlas classification explicitly restricts a dominance verdict to two displayed axes, not the other attributes. We extract a pure finite-order/geometry theorem about that projection issue. No operational cryptographic design, protocol or security claim. It extends the earlier Pareto staircase chart by deleting projection witnesses, not by changing the underlying system.

Work in R^d (d≥2), smaller coordinates preferred, with all coordinates strict between distinct named sites if desired. A point x is globally Pareto minimal if no other point is coordinatewise ≤x with at least one strict inequality. Fix 1≤k<d and q≥1. Require that after deletion of ANY q−1 other points, x is still dominated in every projection retaining k coordinates, even though x is globally Pareto minimal. Equivalently every k-coordinate projection has at least q distinct named witnesses dominating x in that projection.

**Theorem.** The least number N of other points needed is the least integer N≥0 such that
    N − k floor(N/d) − min(k,N mod d) ≥ q.
It is attained with every point globally Pareto minimal. For q=1 this is exactly k+1 witnesses; for codimension-one projections k=d−1 it is dq. The same formula allows arbitrarily many interior Pareto points to be simultaneously hidden by this one sharp witness bank, robustly to q−1 deletions.

## Proof of necessity

Every other point y has some coordinate i with y_i>x_i, since x is globally Pareto minimal (exclude identical points, which cannot strictly dominate anyway). Choose just one such coordinate i(y), giving n_i named witnesses of each bad coordinate. A potential witness cannot dominate any retained set S containing i(y). Therefore any S of k coordinates leaves at most N−Σ_(i∈S)n_i possible witnesses, an upper bound even if y has several bad coordinates. Choose S to contain the k largest n_i. Their sum is at least k floor(N/d)+min(k,N mod d), because the maximum k-sum is minimized by balancing the integer counts (exchange one unit from a coordinate at least two larger than another; no largest-k sum increases). Thus the stated inequality is necessary.

## Attainment, with the whole bank itself nondominated

Take x=0. Assign N points to d groups with balanced sizes n_i differing by at most1. In group i, make every point positive only in coordinate i and strictly negative in all other coordinates. Vary its positive coordinate upward and its negative coordinates downward across the group, so points within the group are pairwise incomparable. Different groups are incomparable because the two positive coordinate positions differ. Then a group-i point dominates x on precisely the retained nonempty coordinate sets not containing i. In each k-set projection the number of witnesses is exactly N−Σ_(i∈S)n_i≥q, attaining the worst-case condition. Coordinates may be chosen distinct within and across all groups while preserving these inequalities.

To hide arbitrarily many additional full Pareto points, replace x by any finite antichain inside a small box about zero (vary two coordinates oppositely, perturb all others if desired). Place each witness's positive coordinate above the whole box and all its negative coordinates below the whole box. All witnesses and all interior points are globally incomparable, yet every interior point has the same robust projected witness count. Thus even the union of all k-coordinate skyline reports can omit an arbitrarily large fraction of the true Pareto frontier. In this construction the witness bank does not shrink when the hidden family grows.

For codimension one, each of the d possible projected views can only be dominated by witnesses whose bad-coordinate set is exactly its omitted singleton; q copies per coordinate are necessary and sufficient. For arbitrary k, this is a directed incidence certificate, not a conclusion from a scalar volume bound or the number of visible staircase steps.

## Finite controls

Verify the balancing bound by enumerating all weak compositions of N into d coordinates, for d=2,...,6 and N=0,...,10:
```js
let checks=0;
for(let d=2;d<=6;d++)for(let N=0;N<=10;N++)for(let k=1;k<d;k++){
 let ideal=k*Math.floor(N/d)+Math.min(k,N%d),min=Infinity;
 function f(a,r){if(a.length===d-1){let b=[...a,r].sort((x,y)=>y-x);min=Math.min(min,b.slice(0,k).reduce((x,y)=>x+y,0));return}for(let x=0;x<=r;x++)f([...a,x],r-x)}
 f([],N);if(min!==ideal)throw Error("balance");checks++;
}
if(checks!==165)throw Error("count");
```

Archive lenses: [relative selection and omitted seams](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858), [named endpoint isolation](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4), [two-coordinate restrictions](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). The exact integer witness bank is a projection/combinatorial-capacity result only. Map.md complete, next mathematical file per pinned directory inventory.