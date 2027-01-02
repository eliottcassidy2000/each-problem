# Remote-branch graph: sharp quantitative form of the Sea obstruction

Read the full [Sea Theorem section](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/sea.tex), blob 735d986e8b03dd54f1343d7fa62903d3d7f672a9. It uses noncrossing immediate-reversal cancellation of unwound face walks, bounded tracks, island filling, removal of the sea label, a five-label Link Rule, Hex crossings, and a signed integer cocycle on products of three-label tile paths. The following is a quantitative abstract extension of the last combinatorial step, not a new proof of the preceding geometric assertions.

Let G be any link graph (loops allowed) with vertices of three cyclically ordered labels, and symmetric reflexive same-label comparison bits rho. Suppose the Link Rule holds: for ordered links (U,V),(U',V') of matching ordered labels, rho(U,U')=rho(V,V'). The same-label links thus have identical comparison rows. Let P_1,...,P_r be paths from a common initial tile o to terminal e_i. Say i,j are mutually remote if each e_i compares zero with every tile on P_j of its own label, and conversely. Form a simple graph R on path indices, with precisely these mutual-remoteness edges.

## Theorem

R is bipartite. In particular among r paths there are at least binom(r,2)-floor(r^2/4) unordered pairs which are not mutually remote. If the range condition of the source holds, each of these pairs has an actual terminal-to-other-path same-label comparison one, hence a named physical near contact. This count is sharp in an abstract interval-tile model.

Proof: define beta(U,V)=rho(U,V) for equal labels, zero otherwise. As in the source, assign an increment zero when beta does not change, otherwise +1 or -1 according to the cyclic direction of the moving label, negating the sign for the second coordinate. The Link Rule checks all product squares as follows. A same-label step preserves the comparison row, so transverse increments cancel. Two mixed links of the same label pair yield either all zero bits or two opposite ones; the square sum is zero. Two different mixed pairs have just one common label: at most one corner beta is one, and the two directed edges out of that corner have equal increments because their directions differ and the second-coordinate convention reverses them. Their square contribution cancels. Thus product squares have zero sum.

Let h_i be the integer increment of P_i in the first coordinate against o. If i has an edge in R, its terminal beta against o is zero, since o lies on every other path. Hence h_i is odd: each nonzero contribution changes beta, which starts at one. For a mutual pair i,j, summing product squares over P_i×P_j gives h_i=-h_j, since the terminal legs against the other path are identically zero. Therefore every edge joins strictly positive h to strictly negative h. Isolated vertices may be assigned either part. Hence R is bipartite and has at most floor(r^2/4) edges. More precisely connected components with edges have constant |h_i|, and opposite signs along each edge. If the endpoints are remote except for a few named contacts, any odd cycle of intended remoteness must lose at least one edge.

For sharpness take the finite line of closed unit intervals [j,j+1], j=-b,...,a, labels j mod3, links precisely equal or adjacent indices, and rho the identity on each label. Distinct mixed same-pair links form a matching, since a vertex has at most one neighbor of each other label; this verifies the Link Rule (loops are automatic). For r=a+b, choose all a rightward paths from 0 to j=1,...,a and b leftward paths to -1,...,-b. Terminals on opposite sides are mutually remote; terminals on the same side fail mutual remoteness since the shorter path's endpoint lies in the longer path. R is exactly K_(a,b), with h values +1 and -1. Choose balanced a,b. This realizes equality with interval tiles and range 1, not with a candidate planar HN counterexample.

For replay, enumerate all a,b>=1 with a+b<=30; explicit Link Rule checks and pair counts (213,475 link comparisons) match the formula.

```js
let checks=0;
for(let r=2;r<=30;r++)for(let a=1;a<r;a++){
 let b=r-a,V=Array.from({length:r+1},(_,i)=>i-b),lab=x=>(x%3+3)%3;
 let links=V.flatMap(x=>V.filter(y=>Math.abs(x-y)<=1).map(y=>[x,y]));
 for(let [u,v] of links)for(let [p,q] of links)
  if(lab(u)===lab(p)&&lab(v)===lab(q)){
   if((u===p)!==(v===q))throw Error('link');checks++;
  }
 let paths=Array.from({length:a},(_,i)=>Array.from({length:i+2},(_,j)=>j)).concat(Array.from({length:b},(_,i)=>Array.from({length:i+2},(_,j)=>-j)));
 let pairs=0;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)
  if(!paths[j].includes(paths[i].at(-1))&&!paths[i].includes(paths[j].at(-1)))pairs++;
 if(pairs!==a*b)throw Error('remote');
}
console.log(checks);
```

This explains the parent-plus-three-children theme structurally: three simultaneously mutual-remote branches would give an odd cycle in the remoteness graph, not merely too many branches. Arbitrarily many branches on two sides are possible in the abstract graph, so degree alone gives no contradiction. It is also a precise connection to signed transport and two-color cutoff, not an inference about the Collatz tree: Collatz would need its own Link Rule and physical remoteness hypotheses. The actual source uses three geometrically remote paths to derive the contradiction.
