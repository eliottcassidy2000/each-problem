# GLn finite flag audit: the weight-16 obstruction has eight small geometric certificates

Pinned source constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. This follows the [shell count and saturation theorem](https://github.com/eliottcassidy2000/each-problem/commit/ac2c745bd8734bacc1340db4ab67437b96e141a4) and the peer's [exact minimum weight-16 counterexample](https://github.com/eliottcassidy2000/each-problem/blob/main/research-index/constantterm-gln-shell-counterexample-weight16-width7-20261230.md). The new argument explains the failure through a small four-color partial-spread chart, without enumerating full flag rows or assuming polynomial divisibility.

## A geometric necessary chart at width seven

Let the two weight-two cells have dual coordinate-image subspaces A,B in V_7^*, and the four weight-three cells C_i. At each smaller width, the corresponding sum projected to V_w^* must have rank min(w,total cell weight). At width four A+B is the whole projected space and A∩B=0, hence identify

    V_7^* = A ⊕ B ⊕ K, dim A=dim B=2, dim K=3,

where K is the kernel of projection to width four. Write 0<K1<K2<K with dimensions 1,2,3 for the kernels to widths six, five, four, respectively. Choose an adapted basis e1,e2,e3 for K.

In the width-four quotient, the kernel line of projection to width three is a vector p with nonzero components in both A and B, since each projects injectively at width three. Independent changes of bases in A,B make p=(1,0,1,0), represented by the bit mask 5. We use bits 0,1 for A, 2,3 for B, 4,5,6 for K.

For each C_i, A+B+C_i has required rank seven. Hence C_i is precisely the graph of a map F_i: K→A+B. Its width-four image must be a hyperplane, because the width-three projection is surjective and its dimension is three. Its unique nonzero binary normal n_i=(α_i,β_i) has α_i,β_i both nonzero: otherwise the sum with A or B would not reach rank four. Also n_i·p=1, since projecting the hyperplane to width three must be surjective. The four C_i images are pairwise distinct, since every C_i+C_j projects surjectively at width four. There are exactly four eligible normals, hence all occur, in chosen order

    n_i = 9, 6, 14, 11.

This is where the four-color count saturates: the geometry has no alternative normal assignment beyond relabeling equal-sized cells.

For width five, A+C_i and B+C_i have rank five. Equivalently both components of F_i on K2 are injective; they each have dimension two. For each normal n_i there are therefore exactly 48 possible F_i, represented by columns x,y,z with x,y,z in ker n_i, rank(x,y,z)=3, rank of both projections of x,y equal two. The 48 count also follows directly: for x,y the A projections form a basis and so do the B projections; their normal values constrain the paired choices; the remaining z must be outside span(x,y) in the 3-space. The explicit table generator below independently counts all options.

## Pair tests force all four C_i into ONE six-dimensional hyperplane

For each graph matrix use physical columns x+16,y+32,z+64 (bitwise union). Put an edge between candidates of different colors exactly when:
1. the six columns of the pair after dropping bit 4 (projection to width six) have rank six;
2. those same six original columns together with A have rank seven;
3. those same six original columns together with B have rank seven.

All are necessary from the named sums at widths six and seven. Therefore a putative full bank selects a four-clique in the resulting 4-partite graph.

A common change of basis of K preserving K1,K2 has eight choices: e1 fixed, e2→e2+εe1, e3→e3+ηe1+θe2. It acts freely on the first graph's 48 maps since each F_i injective, and preserves the three pair tests. Normalize F0 by taking the lexicographically least comma-separated triple of low masks in its orbit. Only six representatives remain.

There are precisely eight normalized four-cliques, with the following complete data (columns in low four bits only; restore the K bits as above). The final column is the shared nonzero annihilator in the full seven-dimensional space.

| F0 | F1 | F2 | F3 | annihilator |
|---|---|---|---|---|
| 6,11,15 | 9,15,1 | 13,10,11 | 7,14,4 | 26 |
| 6,11,15 | 9,15,14 | 13,10,1 | 7,14,4 | 26 |
| 6,15,11 | 9,14,1 | 13,11,10 | 7,10,4 | 26 |
| 6,15,11 | 9,14,15 | 13,11,1 | 7,10,4 | 26 |
| 9,15,11 | 7,14,1 | 6,11,10 | 13,10,4 | 26 |
| 9,15,11 | 7,14,15 | 6,11,1 | 13,10,4 | 26 |
| 13,11,15 | 6,15,1 | 7,10,11 | 9,14,4 | 26 |
| 13,11,15 | 6,15,14 | 7,10,1 | 9,14,4 | 26 |

The other two representatives F0=(11,13,15),(15,6,11) admit no four-clique. Every listed candidate is annihilated by the SAME mask 26 (bits 1,3,4). Equivalently in the normalized chart the e1 coefficient equals the sum of the second A and second B coordinates on every C_i. This is an actual common linear dependence, not simply overlapping forbidden residue counts. Undoing the K gauge preserves the existence of one common hyperplane. Each pair has rank six, hence all triples have rank exactly six instead of seven. Thus there is NO full width-seven flag. The failure is simultaneously on all four three-weight-three sums.

Before normalization there are 64 four-cliques, all rank six in the union. Conversely these graphs genuinely meet all prefix conditions through width six: pick the additional width-two kernel in A+B to be the diagonal plane (through p), so A and B remain injective, while every C_i projects fully at width three and hence width two and one. Single/dual-cell sums are certified at widths 2,3,4,5,6 by the construction; any sum containing A+B+C_i or A+C_i+C_j or B+C_i+C_j has full rank seven by construction, and every triple C_i projects fully to width six because a pair does. This matches the peer's width-six existence without relying on the earlier enumerated prefixes. It is a new reduced certificate, not a computation-free classification of every analogous weighted flag.

## Standalone four-color chart replay

```js
const parity=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>>(x&15))&1};
function rank(xs){let b=[],r=0;for(let v of xs){while(v){let k=31-Math.clz32(v);if(b[k]===undefined){b[k]=v;r++;break}v^=b[k]}}return r}
const normals=[];for(let a=1;a<4;a++)for(let b=1;b<4;b++){let u=a+4*b;if(parity(u&5))normals.push(u)}
const G=normals.map(u=>{let H=[],M=[];for(let v=1;v<16;v++)if(!parity(u&v))H.push(v);
 for(let x of H)for(let y of H)for(let z of H)if(rank([x,y,z])===3&&rank([x&3,y&3])===2&&rank([x>>2,y>>2])===2)M.push([x+16,y+32,z+64]);return M});
function compatible(A,B){let U=A.concat(B);return rank(U.map(x=>(x&15)+(x>>5)*16))===6&&rank(U.concat([1,2]))===7&&rank(U.concat([4,8]))===7}
const adj=G.map((grp,i)=>grp.map(A=>G.map((H,j)=>j>i?H.map((B,k)=>compatible(A,B)?k:-1).filter(k=>k>=0):[])));
let reps=0,cliques=0;
for(let i=0;i<G[0].length;i++){
 const [a,b,c]=G[0][i].map(x=>x&15);
 const min=Array.from({length:8},(_,t)=>[a,b^((t&1)?a:0),c^((t&2)?a:0)^((t&4)?b:0)].join(",")).sort()[0];
 if([a,b,c].join(",")!==min)continue;reps++;
 for(let j of adj[0][i][1])for(let k of adj[0][i][2])if(adj[1][j][2].includes(k))for(let l of adj[0][i][3])if(adj[1][j][3].includes(l)&&adj[2][k][3].includes(l)){
  let V=[G[0][i],G[1][j],G[2][k],G[3][l]];
  if(rank(V.flat())!==6||V.flat().some(x=>parity(26&x)))throw Error("bad clique");
  console.log(V.map(v=>v.map(x=>x&15)));cliques++;
 }
}
if(normals.join()!=="9,6,14,11"||G.some(g=>g.length!==48)||reps!==6||cliques!==8)throw Error("bad count");
```

13,824 pair compatibility tests, six first-color orbit representatives, eight final cliques. The obstruction survives weakening the full flag to these explicitly named pair tests plus one three-cell rank test. It identifies the first width where the purely local geometry fails, not a GLn arithmetic contradiction.

## Source audit continuation (nine new literal files)

All paths below under GaussianModel/Foundations, pinned source commit above. Read full content (counts include terminal line break where present):
- Graphs/Boxes/ThinBoxBounds.lean: IsEven.thin rescales the unit thin estimate; thin_lipschitz adds the excess b·max(a−c,0) plus quadratic budget. IsEven.injective recovers c via iterative multiplication by c/c' and continuity at zero. adj_eq uses that injectivity, not just average equality.
- Graphs/Boxes/BoxSymmetries.lean: Fine-point boxLen monotone limit; Bounds.eventually yields uniform generic Settled points. Additivity uses disjoint supports and the Chinese-remainder split; shifted/pullback laws use genuine point translations, not arbitrary finite profile partitions.
- Graphs/Boxes/LimitFormula.lean (212 lines): product measure-preserving sides transform, density integrand and explicit L1 bounds, countable dense bank extends equality to every profile, small-piece continuity argument followed by formula_of_continuous and L1 approximation. Local formula is conditional on Rules.
- Graphs/Boxes/LimitFunction.lean (135 lines): defines flat density and ell as limUnder; flat_density and Cauchy use explicit exp(8η)−1 bound, then derives IsForm monotonicity and continuity. No unsupported claim of finite discretizations or rate independent of all geometric rules.
- Graphs/Boxes/ChineseRemainder.lean (108 lines): Cuts/Misses require actual generic domain, a regular divisor and a literal shared local valuation. Square.split uses eventual vanishing H1 and excess inequality, not the ordinary elementary CRT alone. boxLen_sup requires additive degree of sup and pure sites.
- Graphs/Boxes/FactorExchange.lean (110 lines): exchange uses copy of disjoint sites, actual sheaf generator ranks, three H1 errors and approaching squares. It is a one-sided limit comparison with support assumptions.
- Graphs/SubspaceDrift.lean (256 lines): countable rational ball/depth data constructs unique continuous local excess; derivatives recover excessAtDepth; translation invariance, monotonicity and convexity of h·modulus; no unconditional arbitrary real slope model.
- Graphs/Boxes/BumpSymmetry.lean (28 lines): derives even form from one level q continuous at identity; adj_bump integrates the adjoint q equality through almost-everywhere continuity. Literal profile symmetry requires the thin modulus hypothesis.
- Graphs/Heights/Main.lean (30 lines) and Graphs/Bump.lean (192 lines): height out estimate derives from two shifted/pulled-back cutsOut kernels and ht_le, with C0 and scaling; Bump's Agreement has actual single maximum at identity, uniform continuity across depths, global lintegral budget and inverse quantile. The level-set proof produces compact supported continuous positive-integral bumps. (Ten source paths in total; nine new dependency files plus Bump.)

No Lean build, dependency axiom closure or independent verification of the entire analytic construction. Next: Graphs/Heights/KernelHeight.lean, Graphs/Boxes/BoxRules.lean, then locate Curve.IsBump.weil and the downstream Weil dependencies. The binary finite rank obstruction neither disproves these characteristic-zero/real-rank rules nor establishes RH.

Archive analogies: [shared-budget Gilbreath spread law](https://github.com/eliottcassidy2000/math/commit/2826d4ed8c50d90eb80557a7895e8a646777a83f) keeps named projective columns; [hidden-length partial-spread cliff](https://github.com/eliottcassidy2000/math/commit/f83eaf137cd4c4ddcefec54772469dd9850d662d) predicts loss from actual annihilator intersections; [four-color four-port trade](https://github.com/eliottcassidy2000/math/commit/9376f1cfad825debf435fc1761bee5cf18483b37) shows why pair compatibility need not imply a joint bank. These are distinct finite mechanisms, not equivalences with Gilbreath or a global shtuka proof.
