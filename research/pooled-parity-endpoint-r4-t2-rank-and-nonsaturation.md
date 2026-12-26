# Exact pooled-parity block rank 679 at (r,t)=(4,2), and the nonsaturated reduction

Use the [literal exterior-context convention](https://github.com/eliottcassidy2000/each-problem/commit/49da82aafcead4fa4a9e0db281b0f689a10b887b) and the [balanced-cut Fourier decomposition](https://app.slack.com/archives/C0CR5PHT4LR/p1798246426948709). The endpoint matrix at \(r=4,t=2\) has **rank 679**, with 735 columns.

In the full even bank all 8 parity columns for each of 105 matchings are present, and the 35 complementary balanced cuts each contribute the 20-dimensional hook coefficient bank of \(S_4\). The full rank is 700; its 140-dimensional kernel is a direct sum of the 4-dimensional matrix coefficient space of the missing \((2,2)\) representation in each cut. The \(t=2\) restriction drops the column with four odd interior counts for each matching, that is, the column where all **old edge lengths are even**. Therefore the restriction map from the full kernel onto these 105 coordinates is represented (up to harmless normalization) by the following \(105\times140\) matrix \(B\). In a cut, index its shores increasingly, identify its crossing matchings with permutations of four labels, and act on the three pair partitions of these labels. Write \(3I-1\) for the entry obtained by testing whether a particular partition maps to a particular target partition, using the first two partitions for row and column choices. These four coefficients span the standard two-dimensional representation of the induced \(S_3\), hence the \((2,2)\) matrix coefficients. Set an entry to zero for a noncrossing matching. In the omitted coordinate the old edge lengths are all even, so the characters equal one.

For each of the 28 named edges of the eight-site endpoint set, the indicator of matchings containing that edge annihilates \(B\). If the edge crosses a cut, fixing the corresponding assignment leaves a coset of \(S_3\) acting transitively on the three partitions, and the coefficient sums to zero; if not, every term is zero. The rank of these 28 indicators is 21. Indeed a dependence \(a_{ij}\) satisfies zero sums on every matching; compare the three matchings on any four vertices, holding the complement fixed, to get \(a_{ij}+a_{kl}=a_{ik}+a_{jl}=a_{il}+a_{jk}\). Fixing two anchors shows \(a_{ij}=u_i+u_j\), and then the matching sum gives \(\sum u_i=0\). These are precisely the seven independent relations. Thus \(\operatorname{rank}B\le84\); the integer matrix below has rank 84 modulo 101, giving equality over the rationals. The restricted kernel has dimension \(140-84=56\); subtract from 735 to obtain 679.

## Why nonsaturated contexts cannot restore this profile's missing directions

Fix any old degree profile. An exterior coefficient context using an old degree-two vertex, exceeding residual degree at any old vertex, or containing an exterior cycle, vanishes on the whole profile. Otherwise its exterior path components meet the degree-one endpoints only at the ends. Old isolates on these paths act just like extra exterior vertices. Compress each exterior path touching two active endpoints to a join of the same parity and each path touching one endpoint to an arm of the same parity. Orient its traversal from its named endpoint or in the canonical direction: the path sign differs from the chosen standard representative only by a constant depending on that path, not on the old matching. Traversal reversal multiplies both by the same parity sign. Paths meeting no active endpoint contribute a common row factor (or zero if they have odd length). Even Hamilton-Walsh length in each joined component is the sole remaining parity requirement.

At an unattached active endpoint add an even two-edge arm with increasing labels. Its sign is \(+1\) in either direction; thus it changes neither comparison nor viability, even if it changes the canonical start of a completed even path. Replace old isolates on compressed paths by fresh vertices and saturate each original isolate separately with two fresh leaves. This only changes a common nonzero row factor. Result: on this profile each arbitrary exterior row is zero or a scalar multiple of a row in the saturated endpoint bank. In particular every 56-dimensional kernel vector supported on one \(r=4,t=2\) profile annihilates **all** fixed attachment responses in the source model, not just the saturated contexts.

More generally the full row rank is the sum of the saturated endpoint ranks over old degree profiles: the restriction argument gives the upper bound by summing dimensions, and an independent minor in each diagonal profile block gives the lower bound using the degree-grade triangularization. This asserts neither a closed formula for all restricted parity ranks nor an unrestricted Hamilton-count result.

\`\`\`js
const n=8,full=(1<<8)-1;
function match(v){if(!v.length)return [[]];const [a,...r]=v;return r.flatMap((b,j)=>match(r.filter((_,i)=>i!==j)).map(x=>[[a,b],...x]));}
const M=match(Array.from({length:n},(_,i)=>i));
const partitions=[(1<<0)|(1<<1),(1<<0)|(1<<2),(1<<0)|(1<<3)];
const pop=x=>{let z=0;while(x){x&=x-1;z++}return z;};
let A=M.map(()=>[]);
for(let C=1;C<256;C+=2)if(pop(C)===4){
 const L=[],R=[];for(let i=0;i<8;i++)((C>>i&1)?L:R).push(i);
 for(let j=0;j<M.length;j++){
  const m=M[j];if(m.some(([u,v])=>(C>>u&1)===(C>>v&1))){A[j].push(0,0,0,0);continue;}
  const P=[],s=m.reduce((s,[u,v])=>{if(C>>u&1){P[L.indexOf(u)]=R.indexOf(v);return s;}P[L.indexOf(v)]=R.indexOf(u);return -s;},1);
  for(let a=0;a<2;a++)for(let b=0;b<2;b++){
   const q=P.reduce((r,x,i)=>(partitions[b]>>i&1)?r|1<<x:r,0);
   A[j].push(((q===partitions[a]||q===(15^partitions[a]))?2:-1));
  }
 }
}
function rank(A,p){const M=A.map(r=>r.map(x=>(x+p)%p));const mod=x=>(x%p+p)%p;let t=0;for(let k=0;k<M[0].length;k++){let i=t;while(i<M.length&&!M[i][k])i++;if(i===M.length)continue;[M[t],M[i]]=[M[i],M[t]];const a=M[t][k];for(let i=t+1;i<M.length;i++)if(M[i][k]){let b=M[i][k];for(let j=k;j<M[i].length;j++)M[i][j]=mod(a*M[i][j]-b*M[t][j]);}t++;}return t;}
console.log(A.length,A[0].length,rank(A,101),rank(A,103));
```
