# Trivalent trees: a four-leaf robust marking ceiling and independent comb extensions

Pinned GLn reading: [Graphs/Heights/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Graphs/Heights/Defs.lean) SHA a819f03031a074dda3404fe78af1b3887b52d3dc and [SpanSheaves.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Graphs/Heights/SpanSheaves.lean) SHA 58c1327f749727f06a7947434c7037fd8fe558c1, both fully read. CutsOut quantifies all disjoint-copy sequences; low shift multiplies exp by 1/m. The shift and pullback conclusions have distinct ordered arguments. SpanSheaves separately prunes two alphabet halves, bounds their joint rank by a two-copy argument, and height uses the reversed span. The following is a finite model of a stronger named projection condition, not a proof of an arithmetic CutsOut or Lean/RH claim.

## 1. Robust marking ceiling

For a bond-2 trivalent tree over F₂, call a tensor with one nonzero covector selected at EACH leaf **fully robust** if contracting any subset of leaves by their fixed covectors gives a tensor saturating every cut of the pruned tree on the remaining leaves; include the nonzero scalar when all leaves are contracted. Pruning means remove those leaves and suppress degree-two vertices/prune empty branches. Equivalently a cut's minimum is the minimum over assignments of the omitted leaf sides, since dangling components can be assigned their neighbor's side without increasing the cut.

**Theorem.** Fully robust marking is possible for n=3 and n=4, and impossible for every trivalent tree with n>=5, regardless of the local tensor assignments. This is NOT a failure of simultaneous unprojected cut saturation itself.

Proof. Choose local bases so fixed covectors are e0; thus projected coefficients are literally zero-bit slices. T_∅=1. Apply on each leaf the invertible row operation row1←row1+T_{i}row0; it fixes e0, sets the singleton coefficient to zero, and preserves all projection ranks. Write t_{ijk} for the normalized coefficient with these three bits 1, all others 0. For any pair, all other leaves projected, the 2×2 matrix must have rank2. It has top-left 1 and offdiagonal 0, hence every pair coefficient is1.

Take any four leaves a,b,c,d with induced quartet split ab|cd. In the four-leaf slice the flattened ab|cd rank is exactly2; ac|bd and ad|bc rank4. Its rows (ordered 00,01,10,11) are

    [1,0,0,1]
    [0,1,1,t_bcd]
    [0,1,1,t_acd]
    [1,t_abd,t_abc,T_abcd].

Rank2 forces t_bcd=t_acd=u, t_abd=t_abc=v, T_abcd=1+uv. The two other rank conditions force u≠v: direct elimination, or check the four possibilities u,v=00,01,10,11 giving cross ranks (2,2),(4,4),(4,4),(2,2) respectively. Thus the two triple coefficients on each side of a quartet's interior edge agree and the two sides differ.

For any internal vertex w, each triple with median w chooses one leaf in each of its three branches. Vary one of those leaves, keeping the other two. The quartet containing both alternatives has those alternatives in the same branch, so the preceding equality shows the triple coefficient stays unchanged. Hence there is a well-defined bit t(w) at each internal vertex. For any two distinct internal vertices w,z, take one leaf from each of the two branches off the w–z path at w and one from each of the two off-path branches at z. The resulting quartet has medians w,z and the opposite-side rule says t(w)≠t(z). This is impossible for three internal vertices: every pair would need opposite bits. A trivalent tree with n leaves has n−2 internal vertices. Done.

Positive n=3: even-parity tensor, all covectors e0. Pair projections I, singleton projections nonzero, all-zero coefficient1. Positive n=4: use the displayed normal form with u=0,v=1. The ab|cd rank2 realizes a factorization into two trivalent bond2 tensors; the other cuts rank4, and all pair/one/all projections have full required rank. Hence bound sharp. The obstruction needs the entire fixed covector bank simultaneously; it does not contradict one-leaf good covectors.

## 2. Infinite multi-frontier positive family

Extend the [peer's I,U graft](https://app.slack.com/archives/C0CR5PHT4LR/p1798648293896419) with U=E01, and [our six-leaf branching witness](https://github.com/eliottcassidy2000/each-problem/commit/d864757256f2b4f155429e587b3313fc1fa8b690). Keep a SET of designated leaves with fixed covectors and the invariant that contracting any subset of ONLY designated leaves gives a saturated tensor on the pruned tree. If the designated port is a, project it to its known good M0 slice, using a basis change at a if necessary. Replace it by an I,U cherry. For every projected subset of the other designated leaves, the M0 slice has the smaller of the two old cut ranks by the pruning characterization. Therefore the split-cherry block [[M0,M1],[0,M0]] attains 2 min(old ranks); same-side cuts inherit saturation. This proves saturation for the graft under every partial projection of existing other marks.

Keep only ONE new leaf as designated, with e0 on first new leaf. Projecting it recovers the old tensor exactly, since the I,U slices in row0 are (1,0),(0,1); the remaining new leaf takes over the old undropped port. Consequently the invariant holds also for partial projections including this new mark. Choose either marked frontier to extend at each round. Starting from the fully robust 3- or 4-leaf examples, this gives independently extendable comb arms on 3 or 4 frontier ports, arbitrary vector of lengths, all cuts simultaneously saturated over F₂. The number of designated frontiers is preserved, not increased; the theorem above explains the danger of demanding one robust mark at EVERY new leaf.

## 3. A natural alternating tensor assignment already fails on eight leaves

Test local tensor T000=T011=T101=T110=1, T111=t, all other entries0, alternate t=0,1 across adjacent internal vertices. This is tempting since correct for an isolated pair of trivalent junctions. Exhaustive tree-shape augmentation through ten leaves gives success counts 1/1,1/1,1/1,2/2,2/2,3/4,5/6,7/11 at n=3,...,10 for the convention root first internal index and t(root)=0. The first failure has eight leaves, internal core two adjacent degree-three branching centers (each attaches two cherries) and balanced cut of mincut 4 but rank12<16. This is a finite rejection of that alternating rule, not an impossibility of all-cut saturation on the topology. Exact replay below.

```js

function rank(M){let b=[],r=0;for(let x of M)while(x){let k=31-Math.clz32(x);if(b[k]===undefined){b[k]=x;r++;break}x^=b[k]}return r}
function flatten(T,n,m){let a=[],b=[];for(let i=0;i<n;i++)((m>>i)&1?a:b).push(i);if(b.length>a.length)return flatten(T,n,((1<<n)-1)^m);let R=Array(1<<a.length).fill(0);for(let j=0;j<1<<n;j++)if(T[j]){let r=a.reduce((s,k,i)=>s|(((j>>k)&1)<<i),0),c=b.reduce((s,k,i)=>s|(((j>>k)&1)<<i),0);R[r]|=1<<c}return rank(R)}
function canon(G){function r(i,p){return "("+G[i].filter(j=>j!==p).map(j=>r(j,i)).sort().join("")+")"}return G.map((_,i)=>r(i,-1)).sort()[0]}
function grow(G,i,j){let R=G.map(a=>a.slice()),l=R.length,h=l+1;R[i]=R[i].map(a=>a===j?h:a);R[j]=R[j].map(a=>a===i?h:a);R.push([h],[i,j,l]);return R}
function analyze(G){let n=G.filter(a=>a.length===1).length,leaves=G.map((a,i)=>a.length===1?i:-1).filter(i=>i>=0),ix=new Map(leaves.map((i,k)=>[i,k])),root=G.findIndex(a=>a.length===3),C=[];function col(i,p,t){C[i]=t;for(let j of G[i])if(j!==p)col(j,i,t^1)}col(root,-1,0);
function val(i,p,x){if(ix.has(i))return [+(x>>ix.get(i)&1===0),0];} // unused
function msg(i,p,word){if(ix.has(i)){let bit=word>>ix.get(i)&1;return [1-bit,bit]}let ch=G[i].filter(j=>j!==p).map(j=>msg(j,i,word)),out=[0,0];for(let s=0;s<2;s++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)if((s+a+b)%2===0||(s+a+b===3&&C[i]))out[s]^=ch[0][a]*ch[1][b];return out}
let T=Array.from({length:1<<n},(_,w)=>{let ch=G[root].map(j=>msg(j,root,w)),v=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)if((a+b+c)%2===0||(a+b+c===3&&C[root]))v^=ch[0][a]*ch[1][b]*ch[2][c];return v});
function cut(i,p,m){if(ix.has(i)){let s=m>>ix.get(i)&1;return [s,1-s]}let ch=G[i].filter(j=>j!==p).map(j=>cut(j,i,m)),out=[0,0];for(let s=0;s<2;s++)out[s]=ch.reduce((r,d)=>r+Math.min(d[0]+s,d[1]+1-s),0);if(p!==-1)return [Math.min(out[0],out[1]+1),Math.min(out[0]+1,out[1])];return out}
for(let m=1;m<(1<<n)-1;m++)if(m&1){let v=Math.min(...cut(root,-1,m)),r=flatten(T,n,m);if(r!==2**v)return {m,v,r,G,T}}return null}
let curr=[[[3],[3],[3],[0,1,2]]],out=[];for(let n=3;n<=10;n++){let bad=[],good=[];for(let G of curr){let t=analyze(G);if(t)bad.push(t);else good.push(G)}out.push({n,total:curr.length,fail:bad.length,first:bad[0]&&{G:bad[0].G,cut:bad[0].m,v:bad[0].v,r:bad[0].r}});let next=new Map();for(let G of curr)for(let i=0;i<G.length;i++)for(let j of G[i])if(i<j){let R=grow(G,i,j);next.set(canon(R),R)}curr=[...next.values()]}return out;

```

The replay tests actual cut ranks and graph cuts, not just local tensor preferences. Three linked archive lenses: [the marked seam 64-tiling chart](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md), [joint projection defects](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049), [signed binary orientation loss](https://github.com/eliottcassidy2000/math/commit/d3bdf6b199af6cb10721580952b0e425edb7df3a). These motivate the named quartet mark but do not establish the arithmetic source's all-sequence hypotheses.
