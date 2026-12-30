# Exact marked flip distance and all minimum repairs of conference blowups

Let a tournament have the four transitive fibers of the double-determinant stratum, of lengths m_i. Use the [bad-four characterization](https://github.com/eliottcassidy2000/each-problem/commit/4123dd59dcb7ac5cf9544f374bf9e1953763acef). The target is switching-equivalent to a transitive tournament, with the original vertex labels retained and ordinary arc flips counted. This is equivalent to killing every bad four-set (switch a marked root to a source; the remaining tournament must have no directed triangle). Switching a whole input presentation does not change arc-flip sets.

The exact distance is k=min_{i<j} m_i m_j, the product of the two smallest lengths. Write H for the graph on the four fibers whose edges attain this minimum. The exact number of marked minimum repair sets is

```
|E(H)| + Σ_i (m_i−1) binom(deg_H(i),2).
```

The first term reverses all arcs across any cheapest interface. The second term chooses a center fiber i, two incident cheapest interfaces ij and il, and a nontrivial cut of the transitive order on i. To order the two sides, switch entire fibers so i is a source in the conference core. The other three fibers form a cyclic triangle. If its arrow is j→l, assign the initial center segment to j and the final segment to l, flipping all arcs from each center vertex to its assigned neighbor fiber. Internal order of i is read in a constant-cross-arc blowup presentation before or after that whole-fiber switch.

## Proof

There are Π_i m_i bad fours, all transversal. A flip between fibers i,j hits (Π_i m_i)/(m_i m_j) of the originally bad fours; an internal flip hits none. Covering gives the lower bound k. Reversing an entire cheapest interface changes the core Pfaffian from ±3 to ±1. The resulting core is switching-transitive, and transitive ordered fibers preserve that property. This gives the distance.

At equality each flip is on a cheapest interface, and every transversal is hit exactly once. Write f_ij(x_i,x_j)∈{0,1} for its flip bit. Then Σ_{i<j} f_ij(x_i,x_j)=1 on the full product. Mixed differences in x_i,x_j show each f_ij is additively separable. A nonconstant binary additively separable matrix depends on just one endpoint: if both summands varied, the range of their sum would have width at least two. Group each nonconstant bit by its sole varying endpoint, and collect the constant bits separately. Each endpoint group now has constant sum, since all other fiber coordinates can be held fixed. Those sums and the constant bits are nonnegative integers adding to one. Thus the repair is either one whole interface, or a single center assigning each vertex exactly one neighboring fiber.

Assume x<x' in the center's transitive order and they are assigned different neighbors j,l. Let k' be the remaining neighbor. In the source normalization, the quartet (x,x',j,k') has Pfaffian s_{jk'}+2 and (x,x',k',l) has Pfaffian s_{k'l}+2. Both must have absolute value one. This forces k'→j and l→k', or equivalently j→l in that cyclic triangle. Thus any two distinct assigned labels occur in their unique arrow order. Three labels are impossible because their arrows cycle. Exactly two labels consequently form the initial and final segments at one cut, with the stated order.

Conversely any such cut creates no bad fours. Transversals take exactly one flip. A quartet with two center vertices and two distinct noncenter fibers has Pfaffian absolute value one: if their labels agree the cross terms cancel, if the two noncenter fibers are the two labels they cancel again, and the cases involving the third fiber are precisely the two order tests above. With three center vertices and one noncenter vertex, the signs to that vertex have at most one change, so the alternating 4-Pfaffian sum is not ±3. A repeated noncenter fiber has two equal outside rows, giving absolute Pfaffian one, and quartets with no center flips are unchanged. This exhausts all quartets.

## Exact replay

```js
const check = (m)=>{const n=m.reduce((a,b)=>a+b),C=[[0,1,1,1],[-1,0,1,-1],[-1,-1,0,1],[-1,1,-1,0]], A=m.flatMap((v,i)=>Array(v).fill(i)), e=[],q=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)e.push([a,b]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)q.push([a,b,c,d]);const S=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>A[a]===A[b]?Math.sign(b-a):C[A[a]][A[b]]));let k=Infinity,count=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)k=Math.min(k,m[i]*m[j]);function rec(i,h){if(h===0){if(q.every(([a,b,c,d])=>Math.abs(S[a][b]*S[c][d]-S[a][c]*S[b][d]+S[a][d]*S[b][c])===1))count++;return;}for(;i<=e.length-h;i++){const[a,b]=e[i];S[a][b]*=-1;rec(i+1,h-1);S[a][b]*=-1;}}rec(0,k);let D=m.map((a,i)=>m.filter((b,j)=>i!==j&&a*b===k).length),formula=D.reduce((a,b)=>a+b,0)/2+D.reduce((s,d,i)=>s+d*(d-1)/2*(m[i]-1),0);return {m,k,count,formula};};
for (const m of [[1,1,1,1],[1,1,1,3],[1,2,2,2],[1,3,3,3],
                 [2,2,2,2],[2,2,3,3],[2,2,2,3]]) {
  const r = check(m);
  if (r.count !== r.formula) throw Error(JSON.stringify(r));
  console.log(r);
}
```

For equal size m the distance is m² and the count is 12m−6. For type (a,a,2a,4a) the distance is a² and the marked minimum repair is unique. This does not classify arc-flip adjacencies between two exceptional boards.
