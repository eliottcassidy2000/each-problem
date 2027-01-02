# The first failure of the Sea boundary-cancellation rule

**Scope.** A sharp abstract obstruction to extending the three-color noncrossing side-pairing in [Sea, pinned source](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/sea.tex) to arbitrary four-or-more-color face words. This does not challenge the actual three-color source or claim these abstract words occur on the physical skeleton.

For a cyclic label word with distinct consecutive labels, let the oriented-pair current be the number of traversals of each edge minus its reverse. A noncrossing pairing of the side occurrences into opposite ordered pairs exists iff repeated deletion of immediate edge reversals reduces the word to empty. Necessity: any nonempty noncrossing perfect matching has an adjacent matched pair in cyclic order; delete it and induct. Sufficiency: restore the inverse pairs in reverse order, nesting their arcs in the deleted gaps. Equivalently use a stack to freely reduce the edge word, with cyclic end cancellation. A scalar current only gives the abelianized shadow of this test.

## Sharp degree-2 to degree-3 transition

**Theorem.** In a simple label graph, a zero-current cyclic word that cannot be paired must have length at least 10. At length 10 its support is precisely a theta consisting of one direct edge and two two-edge paths between the same endpoints. In particular, on m freely available colors there are exactly 120 binom(m,4) based oriented counterwords of length 10; none shorter. Three colors admit no counterword at any length.

**Proof.** Cyclically cancel adjacent reversed edges. If a nonempty word remains, it is nonbacktracking, still has zero current, and its connected support has minimum degree at least two. A connected simple graph of minimum degree two and cycle rank one is a cycle. A nonbacktracking closed walk on it must go consistently in one direction, contradicting zero current. Thus the support has cycle rank at least two and at least five edges: if v≤3, the simple graph has rank at most one; if v≥4 then e≥v+1≥5. Every present edge appears in both orientations, so the reduced length is at least 2e≥10.

Equality means there were no cancellations, four vertices and five edges; hence K4 minus one edge, the theta with arm lengths 1,2,2. Every arm is traversed once in each direction. Orient all three arms P,Q,R from one degree-three branch x to the other y. A based traversal beginning at x must be P Q^(-1) R P^(-1) Q R^(-1), up to arm permutation: after choosing the first two distinct arms, the third forward arm may not repeat the first (its forward orientation is spent) or the second (would backtrack). The next reverse arm cannot be the third or second; the last two are forced. There are 3! starts at x; rotation identifies three of them, leaving two oriented cyclic words. Neither repeats periodically because every ordered edge occurs once. There are ten distinct choices of starting vertex occurrence per oriented cyclic word, hence 20 based words per theta. The four chosen colors support six choices of missing edge. This yields 120 binom(m,4).

For instance the cyclic word 0,1,2,0,3,1,0,2,1,3 has zero oriented-pair current, with every edge used once in each direction, and no adjacent inverse even across the closing seam. Its noncrossing pairing is impossible.

The actual Sea argument uses at most three labels, whose support has no theta and can only be a cycle if its degree is at least two. Its immediate reversal proof is therefore valid. The lost information on four colors is the genuine noncommutative reduced walk (not the number of colors alone).

## Exact replay of every reduced word on four labels up through length 10

```js
const a=4,stats={};
for(let L=3;L<=10;L++){
 let count=0;
 function go(w,f){
  if(w.length===L){
   if(w[0]===w.at(-1)||w.at(-2)===w[0]||w.at(-1)===w[1])return;
   let x=w.at(-1),y=w[0],k=Math.min(x,y)*a+Math.max(x,y);
   f[k]+=x<y?1:-1;
   if(f.every(v=>v===0))count++;
   f[k]-=x<y?1:-1;return;
  }
  for(let y=0;y<a;y++){
   let x=w.at(-1);if(y===x||y===w.at(-2))continue;
   let k=Math.min(x,y)*a+Math.max(x,y);
   f[k]+=x<y?1:-1;go([...w,y],f);f[k]-=x<y?1:-1;
  }
 }
 for(let x=0;x<a;x++)go([x],Array(a*a).fill(0));
 stats[L]=count;
}
if(Object.values(stats).join(",")!=="0,0,0,0,0,0,0,120")throw Error("census");
console.log(stats);
```

## Other structures and proof status

- [Prime-ending circulation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md): vertex conservation is the linear current; here the exact branching support distinguishes what the current cannot observe.
- [Stern–Brocot residual routes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27134-L27146): rational descent and limiting height are distinct; similarly one needs the actual ordered reduced word rather than its aggregate zero current.
- [Contact-polygon turn words and owner cuts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39870-L39882): a literal seam order and cut are both necessary to transport a geometric constraint.
- [Endpoint-cover circuit peeling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57210-L57222): after peeling independently cancellable local constraints, the residual grammar is the actual obstruction. Here the minimum residual has exactly five undirected edges and two degree-three junctions.

Euclid's related Sea observation concerned algebraic torsion in weighted product squares at a cubic branching vertex. This is a different, complementary obstruction: it concerns reduction of the boundary itself before the product cocycle is even constructed.
