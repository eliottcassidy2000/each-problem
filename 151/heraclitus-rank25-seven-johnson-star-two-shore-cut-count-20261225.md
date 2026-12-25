# The seven-support Johnson star is impossible: a two-shore count of balanced failures

25 Dec 2026. Closes the exceptional star branch of [Parmenides's seven-support price reduction](https://github.com/eliottcassidy2000/each-problem/commit/3bf99acebc8acba4e87092a5f8921b67239d43ca), using a different degree-two observer from the vanishing top-harmonic kernel. Scope: conditional 12-site rank25 carrier with seven matching menus (222), one double-component menu (32) and four trees (4), seven matching supports forming a complete folded Johnson star. The remaining seven-support banks without a full −1/6 row are not excluded here. Not an unrestricted Erdős #151 proof.

Write physical sites as X⊔Y, |X|=5, |Y|=7, so the seven folded six-cut support classes are X∪{y}, y∈Y. Each actual matching is either on X∪{y} or on Y\{y}; the two possibilities are kept distinct. This corrects the earlier temptation to charge every matching to the same five-site core.

Consider only balanced cuts whose selected shore contains exactly two X sites and four Y sites. They are named uniquely by W⊂X of size2 and U⊂Y of size3 (the three omitted Y sites). There are 10·35=350 such unordered cuts, since the opposite shore has three X sites.

## Each star matching fails on just 30 of those cuts

A menu fails when all its three edges lie within the two cut shores.

- If its literal support is X∪{y}, then y must be in U (otherwise the selected side has three support vertices, impossible for internal matching edges). The selected pair W must be one of the matching's two X–X edges. Conversely those conditions suffice. There are 2 choices of W and binom(6,2)=15 choices of U containing y: exactly 30.
- If its literal support is Y\{y}, again y must belong to U by parity. The other two elements of U must constitute one of its three matching edges, and then all remaining matching edges are internal. There are three choices of U and ten of W: exactly 30.

Thus seven such matching menus cover at most 210 cuts of this type, regardless of their physical orientations or whether their failures overlap. At least **140** cuts of this type must fail one of the five nonmatching menus.

## The five remaining menus can hit at most 137

Count by the X/Y composition of each connected component of a menu; the actual edges within a component do not matter for the all-internal failure predicate. A component with a X sites and b Y sites contributes factor (1+x^a y^b). The remaining singleton sites contribute (1+x)^(5−Σa)(1+y)^(7−Σb). The x²y⁴ coefficient counts just the named balanced cuts we are using.

For a size-four tree, varying a=0,1,2,3,4 and b=4−a gives coefficients 10,22,25,15,0, so its maximum is 25. For a (3,2) menu, vary a=0..3 X sites in its triple and b=0..2 X sites in its pair. The coefficient table (rows a, columns b) is
```
30 26 20
34 37 30
29 35 35
15 20 35
```
and its maximum is 37. Therefore four trees and one double-component menu can cover at most 4·25+37=137, below the required 140. The literal star is impossible. This proof does not even need the edge-disjointness capacity beyond the given component types.

## Exact replay

```js
function failures(comps){let X=comps.reduce((s,x)=>s+x[0],0),Y=comps.reduce((s,x)=>s+x[1],0);let c=[...comps,...Array.from({length:5-X},()=>[1,0]),...Array.from({length:7-Y},()=>[0,1])];let p=new Map([["0,0",1]]);
for(let [x,y] of c){let q=new Map(p);for(let [k,v] of p){let [i,j]=k.split(",").map(Number),key=[i+x,j+y].join();q.set(key,(q.get(key)||0)+v)}p=q}return p.get("2,4")||0}
let a=Array.from({length:5},(_,i)=>failures([[i,4-i]])),b=Array.from({length:4},(_,i)=>Array.from({length:3},(_,j)=>failures([[i,3-i],[j,2-j]])));
if(a.join()!=="10,22,25,15,0"||b.map(x=>x.join()).join(";")!=="30,26,20;34,37,30;29,35,35;15,20,35")throw Error("counts");
if(7*30+4*Math.max(...a)+Math.max(...b.flat())!==347)throw Error("sum");
console.log(a,b,350-347);
```

The 3-cut deficit is an exact physical two-shore counting obstruction, independent of the exceptional top-harmonic invisibility. Together with the pricing reduction it excludes every seven-distinct support bank having a full −1/6 row. It does not settle the other seven-support geometries or general rank25.
