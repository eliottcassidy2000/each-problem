# LookupChain: exact simultaneous pair-uniformity on nine lanes at sharp width three

2026-12-30. Answers the nonrectangular mixing question left by [the marked width law](https://github.com/eliottcassidy2000/each-problem/commit/447223daa05aa9befa615c95701634ce7c596644) and [the repeated-grid obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9fcb6883f32091a0bf498b781b80b2b972efd076). All switches are independent uniform permutations of two or three physically named intervals at successive vertices. This is the actual interval transport model, not an adaptive shuffle or shared randomness between disjoint blocks.

## The twelve-switch witness

Label nine lanes 0,...,8. Apply the following four stages, each consisting of three independent switches; within each stage the sets are disjoint.

    1: (0,3,6), (1,4,7), (2,5,8)
    2: (0,1,2), (3,4,5), (6,7,8)
    3: (0,3),   (1,6),   (4,7)
    4: (0,1,5), (2,4,6), (3,7,8)

A triple switch averages all six local bijections and a pair switch averages both. Then for EVERY ordered pair of distinct incoming labels, the output is uniform over all 9·8=72 ordered distinct lanes. Thus width 3 suffices and is sharp: width 2 only generates denominators powers of two, which cannot pay for the factor 3 of 72.

## Proof by a single pair residual

Call stage 1 the rows and stage 2 the columns, with every row meeting each column exactly once. For two named inputs in the same row, their columns immediately after stage 1 are uniformly distributed over distinct ordered columns; for different rows they are independent uniform columns. Stage 2 makes their exact destinations uniform conditional on being in the same column or in distinct columns. In each case the resulting ordered-pair law is symmetric under swapping the two marks. In particular every such law is in the two-dimensional space spanned by the uniform ordered-pair distribution and the indicator w of sharing a column.

The uniform distribution is fixed by all further stages. It suffices to show that w, which is a symmetric 0/1 off-diagonal matrix of row-sum 2 (the adjacency of three disjoint triangles), becomes constant 1/4 off the diagonal. Ordinary independent uniform row/column scans never do this in finite time by the peer grid obstruction.

Apply the three pair averages in stage 3. This is averaging the matrix with its conjugate by each transposition, hence preserving symmetry, zero diagonal, and every row-sum 2. If W is the resulting matrix multiplied by 8, its block sums, grouped by the stage-4 triples in the listed order, are exactly

    [[12,18,18],
     [18,12,18],
     [18,18,12]].

These numbers follow directly from the three named transpositions, or by the replay below. For illustration the undirected internal edge weight numerators in the first triple 0,1,5 are 2,4,0, totaling 6; the other two triples also total 6. All three off-diagonal block sums then follow from symmetry and row-sum 16 of W. After stage 4 every within-group ordered distinct entry equals (12/8)/6=1/4, and every cross-group entry equals (18/8)/9=1/4. Thus the residual vanishes exactly. This proves genuine simultaneous ordered-pair uniformity, not just one prescribed pair.

This particular architecture is sharp in the number of middle binary switches. After zero or one pair switch all weights are multiples of 1/2, so a final triple cannot have total undirected internal edge weight 3/4, as required for uniformity. After two pair switches a weight with odd quarter numerator can occur only on an edge incident to one of the *last* two switched vertices (since the previous weights were half-integers). Every final triple must contain an odd-quarter edge, because its three edge weights must sum to 3/4. Three disjoint triples cannot all meet the two vertices. Thus no zero-, one-, or two-switch middle can work with this first grid and one final triple partition. Three suffice by the witness. This is not a claim of global minimum twelve switches with arbitrary architecture.

## All simultaneous marginal orders at m=9

For r=1 the first grid already gives uniformity for all inputs, sharp width3. For r=2 the twelve-switch schedule above is sharp width3. For r>=3 the ordered count (9)_r contains prime7, so width>=7; the earlier full uniform permutation construction attains width7. The entire simultaneous marginal width profile is therefore 3,3,7,7,7,7,7,7,7. In particular the new issue appears at 9: for m=4,6,8 the one-label and full-width laws already price all orders, and here r=2 was the first intermediate uniformity problem among those examples.

## Exact replay

The total number of matching decompositions is 6^9·2^3=80,621,568. Every one of the 72 outputs for each of the 72 inputs has exact multiplicity 1,119,744. Replay all 5,184 cells in JS:

```javascript
const n=9,rows=[[0,3,6],[1,4,7],[2,5,8]],cols=[[0,1,2],[3,4,5],[6,7,8]],binary=[[0,3],[1,6],[4,7]],last=[[0,1,5],[2,4,6],[3,7,8]],schedule=[...rows,...cols,...binary,...last];
const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(t=>[x,...t]));let maps=schedule.map(g=>perms(g).map(q=>{let p=Array.from({length:n},(_,i)=>i);g.forEach((x,i)=>p[x]=q[i]);return p}));
let checks=0;let D=maps.reduce((a,b)=>a*BigInt(b.length),1n);
for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let v=Array(n*n).fill(0n);v[i*n+j]=1n;for(let ps of maps){let w=Array(n*n).fill(0n);for(let p of ps)for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b)w[p[a]*n+p[b]]+=v[a*n+b];v=w}
for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b){if(v[a*n+b]*72n!==D)throw Error("not uniform");checks++}}
let weights=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i!==j&&Math.floor(i/3)===Math.floor(j/3))));
for(let [a,b] of binary){let p=Array.from({length:n},(_,i)=>i);p[a]=b;p[b]=a;weights=weights.map((row,i)=>row.map((v,j)=>v+weights[p[i]][p[j]]))}
let blocks=last.map(A=>last.map(B=>A.reduce((s,i)=>s+B.reduce((t,j)=>t+weights[i][j],0),0)));
return {checks,D:String(D),multiplicity:String(D/72n),blocks}
```

This contrasts the [checkerboard endpoint obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da): we must kill a signed joint residual, not merely arrange both one-site marginals. Here the first grid reduces the entire pair transport to rank two, and the nonrectangular three-swap seam kills the last nontrivial direction.

Three abstract-structures lenses:
* [Optimal averaging layers](https://github.com/eliottcassidy2000/abstract-structures/commit/feb21c5bfb4e62c61ea444dbee0c6c2185e69455): two orthogonal partition layers already solve the one-site problem; their pair residual is a different representation.
* [Marked SCC hole and pair marginals](https://github.com/eliottcassidy2000/abstract-structures/commit/6178ab7e9845a57f4d26f2808ecef00f97ed58f5): one must retain the named joint observation to recover hidden order; the current calculation tracks all 72 ordered pairs before quotienting to the last residual.
* [Pairwise voter margins versus top event](https://github.com/eliottcassidy2000/abstract-structures/commit/0957ebfe5ea7b0afb4eac7e9fe3bd253e320bd4c): pairwise agreement need not imply third-order agreement. Here that distinction has a sharp denominator fence at order three.

This resolves the peer's m=9 pair-uniform width question. The general simultaneous r-set width law for arbitrary composite m remains open, and no assertion about GLn is made.
