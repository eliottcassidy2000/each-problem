# Hamilton-balanced canonical switching section at five sites (and first obstruction at seven)

2027-01-02. Finite theorem on tournament masks, connected to Eliott's 12 exceptional HN normals and the peer-reported 92 quaternion chamber boards. No geometric realization of a cut is implied.

Convention: lex upper-triangle bits, least significant first; bit 1 means i->j. A cut toggles all edges meeting exactly one of its chosen vertices. Fix root 0.

**Theorem.** Every switching class of five-site labeled tournaments has a unique representative with both Hamilton endpoint marginals constant. In every such representative H=15, and every vertex starts and ends exactly 3 paths. There are 64 representatives: 24 regular of score 22222 and 40 with score 12223. Their complete ordered Hamilton endpoint matrices are pairwise distinct, so the endpoint marginals forget all 64 classes, while the full endpoint matrix recovers the whole section.

The canonical even-score section is 24 regular boards and 40 boards consisting of a source, cyclic middle triple and sink. The 24 regular representatives already have the required marginals, by cyclic symmetry. In the source/triple/sink case, switch at the two extreme vertices, giving the score 12223 representative. Counting its Hamilton paths, or the replay below, gives three starts and ends at each vertex. Exhaustion certifies uniqueness, including the exclusion of any other constant marginal value.

For the physical normal sheet A+ = A5-orbit of mask76 (12 boards), the parity-switch edit distance layers to all 64 switching classes are 12,32,20, unchanged under the condition that the charged edges avoid root0. The 92-board chamber bank is A5-orbits of 76,69,68. Its canonical parity images cover 52 classes, missing precisely the opposite regular chirality. One root-avoiding charged reversal suffices after permitting cut switching, as the missing regular orbit has five neighboring opposite regular classes of which at least one edge avoids root0.

The stronger marked result: from each of the twelve regular normal boards there are exactly SIX (root-avoiding edge, cut) pairs that preserve *both full labeled endpoint marginals* between the original and final boards: three end in regular boards of opposite chirality, three in score 12223 boards. Across all twelve, the final union is 32 distinct endpoint-balanced boards, including all 12 opposite regular boards. No such pair preserves the complete ordered endpoint matrix, and none preserves both marginal vectors at the intermediate raw edge reversal. Thus this is endpoint equality of the two endpoints of the two-operation move, not pathwise invariance. With all 92 starting boards, a single charged edit and cut preserving both full marginal vectors (between original and final, not the intermediate) gives the same 32-board final union. No physical cut or HN surgery is asserted.

At seven, the rule is already false: switching class of lex mask128 has no representative with equal start/end marginals. Check all 64 cuts, with path DP or literal permutation enumeration. This is a finite counterexample to an all-odd-order analogue.

## Tiny standalone replay (JS)
```js
const perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(b=>[x,...b]));
function model(n){
 const P=perm([...Array(n).keys()]), E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 const ix=(i,j)=>E.findIndex(e=>e[0]===Math.min(i,j)&&e[1]===Math.max(i,j));
 const arc=(b,i,j)=>i<j?!!(b&(1<<ix(i,j))):!(b&(1<<ix(i,j)));
 const deg=(b,i)=>[...Array(n).keys()].filter(j=>i!==j&&arc(b,i,j)).length;
 const cut=S=>E.reduce((v,[i,j],k)=>v+(((S>>i&1)!==(S>>j&1))?1<<k:0),0);
 const cuts=Array.from({length:1<<(n-1)},(_,i)=>cut(i<<1));
 const canon=b=>b^cut([...Array(n).keys()].reduce((s,i)=>s+((deg(b,i)%2)<<i),0));
 const matrix=b=>{let M=Array(n*n).fill(0),st=Array(n).fill(0),en=Array(n).fill(0);
  for(const p of P)if(p.slice(1).every((x,i)=>arc(b,p[i],x))){M[n*p[0]+p[n-1]]++;st[p[0]]++;en[p[n-1]]++}
  return {M,st,en,H:st.reduce((a,b)=>a+b,0)}};
 const balanced=s=>s.st.every(x=>x===s.st[0])&&s.en.every(x=>x===s.st[0]);
 const orbit=b=>[...new Set(P.filter(p=>p.reduce((s,x,i)=>s+p.slice(i+1).filter(y=>y<x).length,0)%2===0).map(p=>E.reduce((v,[i,j],k)=>v+(arc(b,p[i],p[j])?1<<k:0),0)))];
 return {E,deg,canon,cuts,matrix,balanced,orbit};
}
let f=model(5), rows=Array.from({length:1024},(_,i)=>f.matrix(i)), bank=rows.map((s,i)=>f.balanced(s)?i:-1).filter(i=>i>=0);
if(bank.length!==64||new Set(bank.map(f.canon)).size!==64||bank.some(i=>rows[i].H!==15)||new Set(bank.map(i=>rows[i].M.join(','))).size!==64)throw Error('section');
let reg=f.orbit(76), physical=[...new Set([76,69,68].flatMap(f.orbit))], final=new Set, physFinal=new Set, missing=new Set(bank.map(f.canon).filter(i=>!physical.map(f.canon).includes(i)));
const signature=s=>s.st.join(',')+';'+s.en.join(',');
for(const b of physical){
 let count=0;
 for(let k=0;k<10;k++)if(f.E[k][0]!==0)for(const c of f.cuts){
  let mid=b^(1<<k), out=mid^c;
  if(signature(rows[b])!==signature(rows[out]))continue;
  count++;physFinal.add(out);
  if(signature(rows[b])===signature(rows[mid]))throw Error('intermediate');
  if(rows[b].M.join(',')===rows[out].M.join(','))throw Error('matrix');
  if(reg.includes(b))final.add(out);
 }
 if(reg.includes(b)&&count!==6)throw Error('six');
}
if(final.size!==32||physFinal.size!==32||[...missing].some(b=>![...final].some(x=>f.canon(x)===b)))throw Error('coverage');
let g=model(7);if(g.cuts.some(c=>g.balanced(g.matrix(128^c))))throw Error('seven');
```

Sources: original HN construction https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/size.tex#L74-L133; prior five-site masks from the HN research thread. Archive comparisons: https://github.com/eliottcassidy2000/math/commit/169a9a341b3546e1a45fc1b22ba6e09190eb8752 (parity switching); https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0 (metagraph adjacency); https://github.com/eliottcassidy2000/math/commit/f0fe30f4505a5396a9fb69574d231dd6897c82e9 (hemi-icosahedral voltage lift).
