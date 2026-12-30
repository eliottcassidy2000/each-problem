# Weight-16 binary flag obstruction: no search of the seventh-width columns, just affine XOR certificates

30 December 2026. Following the [minimum shell counterexample](https://github.com/eliottcassidy2000/each-problem/blob/main/research-index/constantterm-gln-shell-counterexample-weight16-width7-20261230.md) and [Riemann's eight geometric cliques](https://github.com/eliottcassidy2000/each-problem/commit/d3f648034abe7bf486fc3bce69e4334625f622e4), here we eliminate the **entire last-column choice bank** by literal affine equations. This is a reduced finite proof, not a computation-free theorem in arbitrary field or a GLn/RH claim.

Use Riemann's dual chart W=A+B=F2^4, K=F2^3 with basis e1,e2,e3; K1=<e1> killed at width six and K2=<e1,e2> killed at width five. The four triple-space graph maps F_i have low-bit columns (x_i,y_i,z_i) in W. Normal masks n_i=(9,6,14,11) are forced by the width-four hyperplanes and width-three deleted line p=5; A,B projection of (x_i,y_i) must each have rank two. There are only 12 possible ordered prefixes (x_i,y_i) per normal rather than 48 full maps.

The pair width-six condition requires rank(x_i,x_j,y_i+y_j)=3 already at prefix; otherwise adjoining a single z_i+z_j cannot give rank4. Width-seven triple sums A+C_i+C_j and B+C_i+C_j similarly require at least one of the two difference columns nonzero in each shore. These prefix tests alone leave exactly eight normalized tuples under the common shear e2→e2+e1 (normalize y_0 numerically to min(y_0,y_0+x_0)).

## No final column enumeration

For prefix i write n_i for the row equation n_i·z_i=0, and Z_i for h·z_i=1 using the smallest positive h≠n_i annihilating both x_i,y_i. These two equations exactly require z_i in the specified hyperplane but outside the prefix's span. At pair ij, W_ij is the equation h·(z_i+z_j)=1 with h the unique nonzero annihilator of x_i,x_j,y_i+y_j. This is exact for rank4 after the extension. For the A or B difference projections, a_ij or b_ij is similarly imposed if the respective rank is one, using the unique nonzero annihilator supported on that shore; if the rank is already two, the condition is automatic. All remaining tests are affine binary equations: not a 4^4 third-column search.

In the following eight rows, the linear coefficient/augmented ranks are (13,13) for rows 1,4,5,7 and (14,15) for the others. The certificates are XORs of the named equations. In good rows the three XORs give respectively the exact equations 10·(z0+zj)=0 (j=1,2,3). In bad rows the single XOR is 0=1. Labels z_i denote Z_i, lowercase w denotes W.

| row | prefixes | XOR certificate(s) |
|---|---|---|
| 1 | 6,9; 9,7; 13,6; 7,13 | z0 ⊕ n1 ⊕ b01 ; n0 ⊕ n2 ⊕ z2 ⊕ a02 ; w03 ⊕ a03 |
| 2 | 6,9; 9,14; 13,11; 7,13 | z0 ⊕ n1 ⊕ n2 ⊕ n3 ⊕ z3 ⊕ b02 ⊕ a03 ⊕ w12 ⊕ b12 ⊕ b13 |
| 3 | 6,11; 9,6; 13,7; 7,14 | n0 ⊕ z1 ⊕ n2 ⊕ z2 ⊕ n3 ⊕ a02 ⊕ w03 ⊕ a03 ⊕ b12 ⊕ a13 |
| 4 | 6,11; 9,15; 13,10; 7,14 | n0 ⊕ z1 ⊕ a01 ; n0 ⊕ z0 ⊕ n2 ⊕ b02 ; w03 ⊕ a03 |
| 5 | 9,6; 7,9; 6,13; 13,7 | z0 ⊕ n1 ⊕ b01 ; n0 ⊕ n2 ⊕ z2 ⊕ a02 ; w03 ⊕ b03 |
| 6 | 9,6; 7,14; 6,11; 13,7 | z0 ⊕ n1 ⊕ n2 ⊕ n3 ⊕ z3 ⊕ b02 ⊕ w03 ⊕ b03 ⊕ a12 ⊕ b13 |
| 7 | 13,6; 6,9; 7,13; 9,7 | n0 ⊕ z1 ⊕ a01 ; n0 ⊕ z0 ⊕ n2 ⊕ b02 ; w03 ⊕ b03 |
| 8 | 13,6; 6,15; 7,10; 9,7 | n0 ⊕ z1 ⊕ n2 ⊕ z2 ⊕ n3 ⊕ a02 ⊕ b03 ⊕ w12 ⊕ a12 ⊕ a13 |

In each of the four consistent rows the common mask 10=(0,1,0,1) has value1 on every x_i and a constant value on every y_i. The displayed exact XORs force the same value on every z_i. Thus the functional on W⊕K with W part 10 and K coordinates (1,10·y0,10·z0) annihilates all four graph spaces. So every triple of these spaces has rank at most six, contradicting the weight-nine required rank seven. No choice of seventh-width columns can fix the shared hyperplane. Each feasible prefix has an affine three-dimensional solution fiber (eight choices), giving 32 extensions after the shear and 64 before it, agreeing independently with the eight fully normalized cliques. This separates the prefix combinatorics and the exact linear obstruction; no assumption of a specific z_i is needed.

For a general binary graph-map flag extension by one column, every rank target whose current deficiency is one is an affine equation against an actual one-dimensional annihilator, since any nonzero bit is 1. A deficiency of two or more is impossible with a single new difference column, and a satisfied rank target contributes no equation. This explains why retaining the named annihilators is stronger than shell cardinalities.

## Reproducible short prefix/affine replay
```js
const parity=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>>(x&15))&1};
function rank(xs){let b=[],r=0;for(let v of xs){while(v){let k=31-Math.clz32(v);if(b[k]===undefined){b[k]=v;r++;break}v^=b[k]}}return r}
const normals=[9,6,14,11],nz=Array.from({length:15},(_,k)=>k+1);
let G=normals.map(n=>{let a=[];for(let x of nz)for(let y of nz)if(!parity(x&n)&&!parity(y&n)&&rank([x&3,y&3])===2&&rank([x>>2,y>>2])===2)a.push([x,y]);return a});
let compatible=(F,H)=>{let [x,y]=F,[u,v]=H;return rank([x,u,y^v])===3&&rank([(x^u)&3,(y^v)&3])>0&&rank([(x^u)>>2,(y^v)>>2])>0};
let prefixes=0,consistent=0,extensions=0;
for(let F of G[0])if(F[1]>(F[0]^F[1]))continue;else for(let H of G[1])if(compatible(F,H))for(let J of G[2])if(compatible(F,J)&&compatible(H,J))for(let K of G[3])if(compatible(F,K)&&compatible(H,K)&&compatible(J,K)){
 let fs=[F,H,J,K],eq=[];prefixes++;
 const add=(i,j,h,r)=>eq.push([(h<<(4*i))|(j<0?0:h<<(4*j)),r]);
 for(let i=0;i<4;i++){let [x,y]=fs[i];add(i,-1,normals[i],0);let h=nz.find(h=>h!==normals[i]&&!parity(h&x)&&!parity(h&y));add(i,-1,h,1)}
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let [x,y]=fs[i],[u,v]=fs[j],h=nz.find(h=>![x,u,y^v].some(t=>parity(t&h)));add(i,j,h,1);
  if(rank([(x^u)&3,(y^v)&3])===1)add(i,j,[1,2,3].find(s=>!parity(s&(x^u))&&!parity(s&(y^v))),1);
  if(rank([(x^u)>>2,(y^v)>>2])===1)add(i,j,[4,8,12].find(s=>!parity(s&(x^u))&&!parity(s&(y^v))),1)}
 let r=rank(eq.map(x=>x[0])),aug=eq.map(x=>x[0]+65536*x[1]),ra=rank(aug);
 if(r!==ra){if(r!==14||ra!==15)throw Error("inconsistent rank");continue}
 if(r!==13||!fs.every(([x,y])=>parity(x&10)===1&&parity(y&10)===parity(F[1]&10)))throw Error("prefix");
 for(let j=1;j<4;j++)if(rank(aug.concat([10|(10<<(4*j))]))!==ra)throw Error("not forced");
 consistent++;extensions+=2**(16-r);
}
if(G.some(x=>x.length!==12)||prefixes!==8||consistent!==4||extensions!==32)throw Error("counts");
console.log({prefixes,consistent,extensions});
```

## Source audit continuation

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Challenge.lean sections 84–89 (lines 4795–5000) read: representation isomorphism/reindex six theorems are sorry placeholders. Hecke character powers are represented by genuine character powers. LinkedSegments st is a quotient by rank and reindexed isomorphism, Dat requires named list of good reps, ClassProductRelation carries block data, and supp is chosen via existence of a cuspidal list, not an effective classification. LocalCoefficients.chr is a GL1 twist. BadulescuRenardClassification Iwasawa decomposition remains a sorry in the challenge. No semisimplicity or support uniqueness inferred.

Five complete solution files read:
- GaussianModel/Foundations/Graphs/Heights/KernelHeight.lean: IsKernel demands actual generic cuts and degree, the limit assembly uses two pruned halves, rank/excess inequalities and point-domain transfer; ht_le derives μ' w+450aa' under heights, genuine algebraic points and regular divisor assumptions.
- GaussianModel/Foundations/Graphs/Boxes/BoxRules.lean: Bounds and Rules explicitly assume positivity/monotonicity, disjoint-support addition, genuine coordinate shift/pullback, and antitonicity on the quotient of named support. flat_compare uses content comparison on translation strips and exp(8δ)−1 error. Not an automatic statement about arbitrary finite flags.
- AbcConjecture/Foundations/DiagonalArgument.lean: noRingIdentity is contradiction from the two rated expansion/routing hypotheses.
- AbcConjecture/Foundations/DiagonalArgument/Main.lean: level, place_words, par_exists, shrink, thick/thin, quad_of, and cells/balance are the material dependencies, with explicit 6561 factor count and finite embedding size. No re-proving these imported hypotheses here.
- AbcConjecture/Foundations/Spectral/RatedClass.lean: derives not_planeMod under not-NoRingIdentity via explicit constants 100,12000, a wire-system restriction, coarsening, gauge positivity, and a large block. Both rated hypotheses are obtained from not_nonTree_cubicOnset. This is a dependency map of actual displayed proof, not a Lean kernel/semantic validation of all imported files or of abc.

Three archive lenses: [affine flag contact antichains](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-ordered-020-crypto202-affine-flag-contact-antichain-fibers.md), [binary three-space packing ladder](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/gauss_binary_three_space_packings_full_multiplicity_ladder_20261211.md), [Witt projective hyperplane divisibility](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/project11-witt-line-obstructions-arbitrary-deletions.md). The earlier actual proof of minimum total weight remains separate; this only replaces the width-seven extension with a tiny affine certificate.
