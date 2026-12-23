# S129: exact all-embedding exclusion of the degree-four branch at u(22)

**Result (exact finite proof, not general u(22)=60).** No one of the five published 21-vertex, 57-edge unit-distance graphs admits a faithful degree-four extension in the plane, in *any* embedding, including non-Moser-ring embeddings. Consequently a 61-edge configuration on 22 vertices must have minimum degree five. The 56-edge core + degree-five branch remains open.

## Source and distinction
Chronology codex:2026-06-23:S129, [session report](https://github.com/eliottcassidy2000/math/commit/b10754df), [checkpoint](https://github.com/eliottcassidy2000/math/commit/a4a138071ca1b41c8271e0e08386d43f5a2ab1a2). [AMP arXiv:2412.11914v2](https://arxiv.org/abs/2412.11914) proves u(21)=57 and enumerates the five maximal graphs; [their ancillary graph6 file](https://arxiv.org/src/2412.11914v2/anc/graph6.txt), final five lines, matches the inputs below. The prior THM-440 census covered a Moser-ring family, not all possible embeddings. S129 showed all five graph cores endpoint-universal; a geometric proof is necessary.

## Certificate
For distinct points i,j sharing two unit-distance neighbors k,l, the two circle intersections satisfy P_i+P_j=P_k+P_l. This uses no assumptions on genericity or lattice. Three common neighbors are impossible. For each graph the rational matrix of all these relations has rank 16; the 21×5 chart C in the replay has rank 5, satisfies all relations and row sums 1. Thus in any real embedding P_i = sum C_ih X_h. Translate X_4 to the origin (indices zero based); write v_i as the first four chart entries. All squared distances become (v_i-v_j)^T G (v_i-v_j) for a symmetric 4×4 Gram matrix G of rank ≤2.

Choose any four neighbors S (5985 per core). If two already share two common neighbors, no new center exists. Otherwise at least one pair shares exactly one existing neighbor, as verified exhaustively; the new center must be c=v_i+v_j-v_k in the same chart. If c equals an existing chart point, impossible. Every other such center mark must coincide physically: impose its squared difference from c zero. Add the four unit constraints, plus all 57 old edges. These are *linear* over the rationals in the ten entries of G. Reject inconsistent linear systems. If a forced squared distance is zero between distinct labels, or one between a nonedge, reject by faithful embedding; a fifth neighbor also contradicts the required faithful degree-four extension.

Sequential exclusion counts (three preliminary filters, forced distance, final rank-two polynomial):
| core | common-neighbor cap | chart collision | inconsistent linear | forced distance | final rank |
|--:|--:|--:|--:|--:|--:|
|1|5886|15|70|14|0|
|2|5849|26|100|10|0|
|3|5847|16|114|4|4|
|4|5830|47|103|5|0|
|5|5801|28|147|8|1|

All 29,925 named extensions are covered. Last candidates (zero-based):
core 3 {0,2,4,15}, {0,2,5,16}, {0,4,11,15}, {0,5,10,16}; core 5 {0,6,8,13}. For each, the linear constraints imply exactly the displayed parametric 4G chart in the replay. Its marked 2×2 block is [[4,2],[2,4]], nonsingular with det=12. Rank ≤2 implies the 2×2 Schur complement vanishes. The three entries give quadratics in free variables. For each of the first four candidates, multiplying these three quadratics by every monomial in the two variables of degree ≤2 produces a 15-column Macaulay matrix with rank 15 over Q. Thus 1 lies in their ideal. For the final candidate the univariate quadratic span contains 1 already at degree 2. There is no solution even over C to these necessary rank constraints. The arithmetic below uses BigInt fraction-free elimination and validates the charts, every parameter equation, all ranks and the exhaustive partition; no numerical nonexistence inference.

For any hypothetical 61-edge 22-point set, average degree 122/22<6 and deleting a minimum-degree vertex gives at most 57 edges, so δ=4 or 5. The above excludes δ=4 in all embeddings. Nothing here excludes δ=5; that requires enumeration or a certificate over 56-edge cores. Do not move this note to proven-conjectures.

## Historical joins and peer
* [THM-493 resonant product / u(28) rhombus](https://github.com/eliottcassidy2000/math/commit/830f6889539e4e992530d90ea358d2c99bb64fd7): the generic product and the resonant extra unit edges share a lift; the present certificate keeps every possible lift, not a single resonant angle.
* [Rank-two observer ellipse, three active registers](https://github.com/eliottcassidy2000/math/commit/2edd08f0ed52b3511d038f04b3ee059f0f445044): rank-two Gram data compress into a two-dimensional physical basis. Here the marked invertible block gives three exact Schur constraints rather than an optimization.
* [Frobenius Gram / integral projector distinction](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249): a formal compatible linear Gram chart is not a realizable low-rank lift. Five explicit counterexamples to the sufficiency of linear consistency make that distinction concrete.
* Peer [S5898 named swap / projective collineation repair](https://github.com/eliottcassidy2000/each-problem/commit/63ff21019c3dc4098239bd36505d3a46129c09fc): knowing named local overlaps can force a global geometric map; here a common-neighbor pair fixes the entire new center, with rank as the compatibility condition. 
* Abstract-structures marked lattice and rooted size change are the organizing entries; the operation is a one-vertex affine lift, then a rank obstruction, not Hamiltonian path counting.

## Exact replay
Copy this code to a .js file and run Node. Actual replay returned the table above, with final Macaulay ranks 15,15,15,15,3.

```javascript
console.log((()=>{
// Node.js, no dependencies. Integer row elimination; no floating-point tests.
const codes=["Tsc@IGC@GD?R?S?Wd@A_CK@HG@VM??PRKOUZ","TCKx?D?OI?OMCBSA_L?ApA_gEA\\EG?PBSCPV","TCTWACAG@@CDKC?e?QgQA@OMOq]F??OUcCEj","TCS`?H??XIZ?K_Co`CG@JO[?EOSCpGOTSCE\\","T??_`OhSCSYA@I?c?OyWBEa@c?SIU?Aa[?el"]
const charts=[[[1,1,1,-1,-1],[0,1,1,-1,0],[1,0,1,0,-1],[1,1,0,-1,0],[1,1,0,0,-1],[-1,-1,1,1,1],[0,-1,1,1,0],[-1,0,1,0,1],[-1,-1,0,2,1],[-1,-1,0,1,2],[0,-1,0,2,0],[0,-1,0,1,1],[-1,0,0,0,2],[-1,0,0,1,1],[1,0,0,1,-1],[0,1,0,-1,1],[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],[[0,-1,1,0,1],[1,-1,-1,1,1],[-1,1,1,0,0],[-1,1,-1,1,1],[-1,1,0,1,0],[-1,1,0,0,1],[0,1,1,0,-1],[1,0,1,0,-1],[1,-1,0,1,0],[1,-1,0,0,1],[1,0,-1,1,0],[1,-1,1,0,0],[0,1,-1,1,0],[0,0,-1,1,1],[1,0,0,1,-1],[1,0,0,0,0],[0,1,0,1,-1],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],[[-1,2,1,-1,0],[-1,1,2,-1,0],[1,-1,-2,2,1],[-1,1,0,0,1],[-1,1,1,0,0],[-1,1,1,-1,1],[1,0,1,0,-1],[0,1,2,-1,-1],[1,-1,0,1,0],[1,0,-1,1,0],[1,-1,-1,2,0],[1,-1,-1,1,1],[0,0,-1,1,1],[1,0,0,1,-1],[1,0,0,0,0],[0,1,1,0,-1],[0,1,1,-1,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],[[1,-1,-1,1,1],[1,1,-1,1,-1],[-1,-1,1,0,2],[1,-1,-1,2,0],[1,0,-1,2,-1],[-1,0,1,-1,2],[0,-1,1,0,1],[-1,1,1,-1,1],[1,1,0,0,-1],[0,1,1,-1,0],[-1,0,1,0,1],[1,0,-1,1,0],[0,-1,0,1,1],[1,-1,0,1,0],[1,0,0,1,-1],[1,0,0,0,0],[0,1,0,0,0],[0,0,1,-1,1],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],[[0,-1,1,1,0],[1,0,-1,1,0],[-1,2,1,-1,0],[1,-2,-1,2,1],[-1,0,1,0,1],[0,1,1,-1,0],[1,-2,0,1,1],[-1,1,1,0,0],[-1,1,1,-1,1],[1,-1,-1,2,0],[0,-1,1,0,1],[1,-1,-1,1,1],[0,0,1,-1,1],[1,-1,0,1,0],[1,-1,0,0,1],[1,0,0,0,0],[0,-1,0,1,1],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]]
const bank=[{"k":2,"S":[0,2,4,15],"G":[[4,0,0],[10,-10,8],[10,6,0],[18,-4,8],[0,-8,8],[0,4,0],[0,0,4],[4,0,0],[2,0,0],[4,0,0]]},{"k":2,"S":[0,2,5,16],"G":[[4,0,0],[-11,-6,6],[-11,10,-2],[-24,4,4],[0,-8,8],[0,4,0],[0,0,4],[4,0,0],[2,0,0],[4,0,0]]},{"k":2,"S":[0,4,11,15],"G":[[4,0,0],[3,-8,7],[3,8,-1],[4,0,6],[0,-8,8],[0,4,0],[0,0,4],[4,0,0],[2,0,0],[4,0,0]]},{"k":2,"S":[0,5,10,16],"G":[[4,0,0],[-4,-8,7],[-4,8,-1],[-10,0,6],[0,-8,8],[0,4,0],[0,0,4],[4,0,0],[2,0,0],[4,0,0]]},{"k":4,"S":[0,6,8,13],"G":[[0,8,0],[0,4,0],[-1,10,0],[-5,2,0],[4,0,0],[4,8,0],[2,0,0],[0,8,0],[0,4,0],[4,0,0]]}]
function assert(x){if(!x)throw Error("certificate failed")}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function prim(r){let d=r.reduce((g,x)=>gcd(g,x),0n);return d?r.map(x=>x/d):r}
function red(r,B){r=prim(r.map(BigInt));for(const [j,b] of B)if(r[j]){let w=r[j],v=b[j];r=prim(r.map((x,k)=>v*x-w*b[k]))}return r}
function basis(A){let B=[];for(let row of A){let r=red(row,B),j=r.findIndex(x=>x!==0n);if(j>=0){let i=B.findIndex(([k])=>k>j);B.splice(i<0?B.length:i,0,[j,r])}}return B}
const implied=(r,B)=>red(r,B).every(x=>!x)
const sub=(a,b)=>a.map((x,i)=>x-b[i])
function decode(code){let bits=[...code.slice(1)].flatMap(c=>Array.from({length:6},(_,i)=>((c.charCodeAt(0)-63)>>(5-i))&1)),a=Array.from({length:21},()=>Array(21).fill(0)),p=0;for(let j=1;j<21;j++)for(let i=0;i<j;i++)a[i][j]=a[j][i]=bits[p++];return a}
function q(z,val){let t=[];for(let i=0;i<4;i++)for(let j=i;j<4;j++)t.push(z[i]*z[j]*(i===j?1:2));return [...t,val]}
const pairs=[];for(let i=0;i<4;i++)for(let j=i;j<4;j++)pairs.push([i,j]);
function polyProof(F,k){
  // Verify Schur complement entries after substituting 4G, using an invertible [[4,2],[2,4]] block.
  const M=(i,j)=>F[pairs.findIndex(([r,s])=>r===Math.min(i,j)&&s===Math.max(i,j))];
  const a=k===4?1:2,b=3,oth=[0,1,2,3].filter(i=>i!==a&&i!==b);
  assert(JSON.stringify(M(a,a))==="[4,0,0]"&&JSON.stringify(M(b,b))==="[4,0,0]"&&JSON.stringify(M(a,b))==="[2,0,0]");
  const prod=(u,v)=>[u[0]*v[0],u[1]*v[0]+u[0]*v[1],u[2]*v[0]+u[0]*v[2],u[1]*v[1],u[1]*v[2]+u[2]*v[1],u[2]*v[2]];
  let P=[];for(let i of oth)for(let j of oth)if(i<=j){let u=prod(M(i,a),M(j,a)),v=prod(M(i,b),M(j,b)),w=prod(M(i,a),M(j,b)),z=prod(M(i,b),M(j,a));P.push(u.map((x,h)=>12*(M(i,j)[h]||0)-4*x-4*v[h]+2*w[h]+2*z[h]))}
  let D=k===4?2:4, mons=[];for(let d=D;d>=0;d--)for(let i=d;i>=0;i--)mons.push([i,d-i]);
  let small=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]], rows=[];
  for(let p of P)for(let d=0;d<=D-2;d++)for(let i=0;i<=d;i++){let r=Array(mons.length).fill(0);for(let h=0;h<6;h++){let [a,b]=small[h];r[mons.findIndex(([x,y])=>x===a+i&&y===b+d-i)]=p[h]}rows.push(r)}
  let B=basis(rows);assert(B.some(([j])=>j===mons.length-1));return B.length;
}
let results=[],last=[];for(let k=0;k<5;k++){
 let a=decode(codes[k]),C=charts[k],v=C.map(r=>r.slice(0,4));let N=Array.from({length:21},(_,i)=>Array.from({length:21},(_,j)=>a[i].flatMap((x,h)=>x&&a[j][h]?[h]:[])));
 let rel=[],E=[];for(let i=0;i<21;i++)for(let j=i+1;j<21;j++){let ns=N[i][j];assert(ns.length<=2);if(ns.length===2){let r=Array(21).fill(0);r[i]=r[j]=1;r[ns[0]]=r[ns[1]]=-1;rel.push(r);for(let z=0;z<5;z++)assert(r.reduce((s,t,h)=>s+t*C[h][z],0)===0)}if(a[i][j])E.push(q(sub(v[i],v[j]),1))}
 assert(E.length===57&&basis(rel).length===16&&basis(C).length===5&&C.every(r=>r.reduce((s,x)=>s+x,0)===1));
 let count=Array(6).fill(0);
 for(let i=0;i<21;i++)for(let j=i+1;j<21;j++)for(let l=j+1;l<21;l++)for(let m=l+1;m<21;m++){
   let S=[i,j,l,m], ps=[];for(let x of S)for(let y of S)if(x<y)ps.push([x,y]);if(ps.some(([x,y])=>N[x][y].length>=2)){count[0]++;continue}
   let marks=ps.filter(([x,y])=>N[x][y].length===1).map(([x,y])=>v[x].map((z,h)=>z+v[y][h]-v[N[x][y][0]][h]));assert(marks.length>0);
   let c=marks[0];if(v.some(x=>x.every((z,h)=>z===c[h]))){count[1]++;continue}
   let B=basis([...E,...marks.slice(1).map(x=>q(sub(x,c),0)),...S.map(i=>q(sub(v[i],c),1))]);
   if(B.some(([j])=>j===10)){count[2]++;continue}
   let early=false;
   for(let i=0;i<21;i++){if(implied(q(sub(v[i],c),0),B)||(!S.includes(i)&&implied(q(sub(v[i],c),1),B)))early=true;for(let j=i+1;j<21;j++){if(implied(q(sub(v[i],v[j]),0),B)||(!a[i][j]&&implied(q(sub(v[i],v[j]),1),B)))early=true}}
   if(early){count[3]++;continue}
   let ix=bank.findIndex(t=>t.k===k&&t.S.every((x,h)=>x===S[h]));assert(ix>=0);let F=bank[ix].G,free=ix===4?[8]:[5,6];assert(B.length===10-free.length);
   for(let h=0;h<10;h++){let row=Array(11).fill(0);row[h]=4;for(let j=0;j<free.length;j++)row[free[j]]-=F[h][j+1];row[10]=F[h][0];assert(implied(row,B))}
   last.push([k+1,S,polyProof(F,ix)]);count[4]++;
 }
 results.push(count);
}
assert(last.length===5);return {results,last};
})())
```
