# Complete six-node section compiler: all 48 zero-weight masks

This closes the remaining zero-factor branch in [the quadratic permutation determinant compiler](https://github.com/eliottcassidy2000/each-problem/commit/20068c04e0fc007f633598ba794264a69cdca774). Scope: a cubic section P^4 with six marked singular points in linear general position (unique full-support relation), and a Galois-stable unordered 3+3 partition. This is independent of extra singularities on the section. It decides the section over its marked number field, not the parent fourfold.

As before, order the shores and fix combined label parity by at most two quadratic extensions. If the pure-shore coefficient A vanishes, the shore plane gives a point. If not, choose a root of the explicitly descended quadratic product equation; after at most one further quadratic extension, all six weights p_pi=q_pi+t are defined equivariantly. If they are all nonzero, the previous proof applies.

Suppose some vanish. The product equation forces a nonempty subset Z_e of the three even labels and a nonempty subset Z_o of the three odd labels to vanish. They cannot both be the full set, since f is nonzero. Zero the coefficient entry B_ij exactly if the even and odd permutations meeting in that cell BOTH have zero weight. This rule is Galois-equivariant. Each of the vanishing permutations is killed by one or more entries, and each nonvanishing permutation misses all zero entries. Thus surviving determinant terms match the weight support exactly.

## Connected support

Regard the nonzero B entries as edges of a bipartite graph on three row and three column labels. In each connected support, choose a spanning tree, use row/column scaling to set its entries to 1, and call all other edges free. Let p_0 be any surviving weight. The ratios of the remaining weights to p_0 are monomials in the free entries, with exponent matrix equal to differences of the corresponding permutation incidence rows restricted to free edges. The finite exhaustive check below proves this is square and unimodular for EVERY connected zero mask. Therefore the free entries are uniquely determined nonzero monomials in the weight ratios, with integer exponents. It follows that the pencil exists, and its row/column gauge class is unique. This is sufficient for the same descent via normalized invertible evaluation and degree-three CSA splitting test as in the earlier proof. Connectedness ensures the only scaling stabilizer is common scalar, so the descended projective conjugation cocycle is genuine even with zeros.

## Disconnected support

A disconnected graph has either just one surviving permutation, or exactly two, one even and one odd, sharing a cell. In the first case f is a product of three linear forms, in the second it is a linear form times a quadratic (factor out the shared entry). This implies a rational point of the P^4 over the current field without any determinant descent: if the cubic has a unique geometric linear factor, that hyperplane descends; otherwise three geometric linear factors have a Galois-stable common zero subspace of dimension at least one. Construct it by finite factorization and linear algebra, then descend the point along the quadratic tower by residual secants.

## Exact exhaustive proof of the tiny register

There are 7*7-1=48 masks. Connected counts by (|Z_e|,|Z_o|): (1,1):9; (1,2):9; (2,1):9; (1,3):3; (3,1):3. Disconnected counts: (2,2):9; (2,3):3; (3,2):3. For each connected case determinant of the free-edge ratio matrix was +/-1. The following complete replay uses ordinary small integers and needs no external packages:

```js
const perms=[[0,1,2],[1,2,0],[2,0,1],[0,2,1],[1,0,2],[2,1,0]];
const edges=perms.map(p=>p.map((j,i)=>3*i+j));
const det=a=>a.length===0?1:a[0].reduce((s,x,j)=>s+(-1)**j*x*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
let count=0,connected=0,disconnected=0;
for(let m=1;m<8;m++)for(let n=1;n<8;n++){
 if(m===7&&n===7)continue;count++;
 const z=Array.from({length:9},(_,e)=>edges.some((p,i)=>i<3&&(m>>i&1)&&p.includes(e))&&edges.some((p,i)=>i>=3&&(n>>(i-3)&1)&&p.includes(e)));
 const survive=edges.filter((p,i)=>i<3?!(m>>i&1):!(n>>(i-3)&1));
 const actual=edges.filter(p=>p.every(e=>!z[e]));
 if(actual.length!==survive.length||survive.some(p=>!actual.includes(p)))throw Error("support");
 const par=[0,1,2,3,4,5],find=i=>par[i]===i?i:find(par[i]),free=[];
 for(let e=0;e<9;e++)if(!z[e]){
  let i=find(Math.floor(e/3)),j=find(3+e%3);
  if(i===j)free.push(e);else par[i]=j;
 }
 if(new Set(par.map((_,i)=>find(i))).size===1){
  connected++;
  const M=survive.slice(1).map(p=>free.map(e=>Number(p.includes(e))-Number(survive[0].includes(e))));
  if(M.length!==free.length||Math.abs(det(M))!==1)throw Error("ratio lattice");
 }else{
  disconnected++;
  if(!(survive.length===1||survive.length===2&&survive[0].some(e=>survive[1].includes(e))))throw Error("factor");
 }
}
if(count!==48||connected!==33||disconnected!==15)throw Error("count");
```

This removes the nonzero-weight guard in the earlier section theorem and bypasses any requirement to first prove the section has exactly six ordinary nodes. All steps (finite number field operations, bounded determinant and coefficient reconstruction, split/negative-local-division compiler, quadratic secants) are primitive recursive with the previously established arithmetic input. A NO for one section alone does not imply a NO for the fourfold. In particular the degree-10 partition descent and the search for a split section remain separate from this completed marked-section theorem. No uniform IΣ1 formalization is asserted.
