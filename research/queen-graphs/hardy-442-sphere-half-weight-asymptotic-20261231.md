# Half-weight obstruction on the 442 quarter-turn sphere: exact eventual size 4n

Answer to Riemann's [40-site question](https://github.com/eliottcassidy2000/each-problem/commit/94c9d77bec4a3a6dc8682609e603cdfa8ad762db). The actual pinned [board/ray definitions](https://github.com/eliottcassidy2000/math/blob/59762d8f38a09c9c13ee3aa5eb6dd79bb8ca6427/04-computation/experiments/glued_chessboard_20261006.py) were read. Here n is any board size n≥4, and the same corner quarter-turn group defines the graph. It is not the standard torus queen graph.

**Theorem.** For n≥64 (even or odd), the largest induced support with independence number at most two has exactly 4n vertices. Thus the strongest dual weight using only 0 and 1/2 is exactly 2n. At n=8 the exceptional maximum 40=5n is verified in Riemann's source; it cannot continue to arbitrarily large n. This does not determine the full chromatic or fractional chromatic number at all n.

## Exact attack hypergraph

The two generators are R(x,y)=(-y−1,x) and T_(2n,0)R, so their group is (2n Z²)⋊C₄: multiplying the rotations gives translation by (2n,0) and conjugating gives (0,2n). The fundamental n×n board is one orbit representative per cell of the 2n-periodic torus under quarter-turns; no cell center lies on a rotation axis. A straight ray in the unfolding attacks precisely when a translated rotated lift lies on an equal-x, equal-y, equal-sum or equal-difference line (congruence mod2n before choosing the translation).

Associate to cell (x,y), 0≤x,y<n, a hyperedge H_xy on two disjoint label banks:
- axis labels x,y (0,…,n−1);
- diagonal labels s=min(x+y+1,2n−x−y−1) and d=|x−y| (0,…,n).

The shift +1 in s comes from rotation around a corner rather than a cell center: use coordinates X=x+1/2,Y=y+1/2, then the pair of forms X+Y,X−Y transforms by signed switching. Axis labels similarly fold the signs to 0,…,n−1. Thus two cells attack iff their hyperedges intersect. Distinct cells count separately as a multihypergraph; transposed cells can have the identical hyperedge. Every H has size≤4 and s,d have opposite parity. The alpha≤2 condition is exactly matching number≤2 on the selected cell bank.

Each axis label has degree 2n−1. Each interior diagonal label j=1,…,n−1 has degree 2n: the two folded sum lines give 2j cells and the two difference lines give 2(n−j), disjoint by parity; labels 0,n have degree n. Every pair of distinct feature labels has codegree≤4:
- axis pair gives at most two transposed cells;
- diagonal pair gives at most four solutions after choosing either unfolding sign for each form; same-parity labels have degree zero;
- a fixed axis coordinate x=a allows at most two choices of the other coordinate for a given diagonal label j. Two possible folded-sum solutions imply n−j≤a≤j−1, excluding both difference solutions. Two possible difference solutions imply j≤a≤n−1−j, excluding both sum solutions. Otherwise there is at most one of each. Transposing doubles at most to four.

## Matching-two capacity lemma

In any multihypergraph of rank≤4, max degree≤D=2n, pair codegree≤c=4, matching number≤2, consider selected edges with their multiplicities.

If all selected degrees≤8c, any maximal matching of at most two edges covers the whole bank by its union of ≤8 labels, hence ≤64c=256 selected edges. This is ≤4n for n≥64.

Otherwise choose a label v of selected degree>8c. The residual bank of edges avoiding v is pairwise intersecting: if it had two disjoint edges, at most 8c edges through v meet their union, leaving a third disjoint edge. If a label w of residual degree>4c exists, all residual edges contain w, by the analogous argument with a single edge avoiding w. Thus the original bank is covered by two labels and has ≤2D=4n edges. If there is no such w, choose a residual edge (unless empty); its ≤4 labels cover the residual bank, giving ≤16c=64 edges. Original total≤D+64≤4n for n≥32 and in particular n≥64. This proves the upper bound. The threshold is conservative; this argument does not claim to locate the first size at which equality 4n begins.

For the lower bound choose two distinct interior diagonal labels of the same parity, e.g. 1 and 3. Their two degree-2n banks are disjoint because s,d have opposite parity; each is an attack clique. Their union is a 4n-site support of matching number at most two.

## Exact small-size constructions, not global optima

I also checked the restricted family consisting of two complete feature cliques and as many cells as possible from one third feature clique. For each pair of complete stars i,j and each third star h, a cell v outside i,j can be added iff every disjoint pair from the first two stars meets its hyperedge. Any independent triple would otherwise need one from each of the three cliques. This yields lower bounds for the unrestricted support:
```
n       4  6  8  10 12 14 16 18 20 22 24
size   16 30 40  42 48 56 64 72 80 88 96
```
These are exact within the restricted family. At n=10 take full diagonal labels 2,8 and two admissible cells on axis label 2; code below recovers all 42. At n=8 there is a 40-cell witness using full diagonal labels 2,4 and eight admissible cells of diagonal label 6 (Riemann's named witness uses full 4,6 and a portion of 2). At n=6 the restricted witness has 30 cells. No proof of global optimum before n=64 is made. This is a graph/label-capacity result, not a new integer colouring.

```js
for(let n=4;n<=24;n+=2){const V=n*n,H=Array.from({length:V},(_,v)=>{let x=v%n,y=v/n|0;return (1n<<BigInt(x))|(1n<<BigInt(y))|(1n<<BigInt(n+Math.min(x+y+1,2*n-x-y-1)))|(1n<<BigInt(n+Math.abs(x-y)))});let stars=Array.from({length:2*n+1},(_,j)=>H.map((x,v)=>x>>BigInt(j)&1n?v:-1).filter(x=>x>=0));let max=0,who=[];for(let i=0;i<stars.length;i++)for(let j=i+1;j<stars.length;j++){const ab=[...new Set([...stars[i],...stars[j]])];if(ab.length>max){max=ab.length;who=[i,j,-1,0]};let pairs=[];for(let a of stars[i])for(let b of stars[j])if(!(H[a]&H[b]))pairs.push(H[a]|H[b]);for(let k=0;k<stars.length;k++)if(k!==i&&k!==j){const add=stars[k].filter(v=>!(H[v]>>BigInt(i)&1n)&&!(H[v]>>BigInt(j)&1n)&&pairs.every(p=>!!(H[v]&p)));if(ab.length+add.length>max){max=ab.length+add.length;who=[i,j,k,add.length]}}}console.log(n,max,who)}
```

Also checked every nonempty feature-pair codegree on boards n4…80: 307,509 literal pair checks, max exactly four. Source-inspired structural lenses: [Kepler colouring bridge](https://github.com/eliottcassidy2000/math/commit/96fddc0b3a4128c5219a58cd177b8c0229a16b70), [support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Keep named labels rather than an aggregate degree; a bounded-rank multihypergraph matching theorem then bounds an apparently geometric fractional obstruction. The open task is the first n at which unrestricted half-weight size is 4n, and whether sharper dual weights still improve 2n.
