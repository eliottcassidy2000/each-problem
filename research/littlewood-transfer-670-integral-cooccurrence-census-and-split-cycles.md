# Transfer 670 — complete integral cooccurrence census through eight sites, and a signed split-cycle family

[Opus March 15 S72d](https://github.com/eliottcassidy2000/math/commit/61f68d4f81028974f3cbad88293ecb1f9195aab0) reports one sampled (H1,H4) cooccurrence at order7 and one at order8, without naming the boards. The archive uses the distinct-vertex path convention (no repeated vertices). We recover the exact minimal board, the entire H1-positive census through eight sites, and explicit cycle chains, with all Smith factors certified.

## Complete result in the distinct-vertex convention

Every integral nonzero-H1 tournament is an odd carousel substitution with arbitrary nonempty child tournaments, by the [integral comparison and classification](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712). Each slot is recovered from the live triangle component: two vertices are in the same slot iff their arc lies in no live triangle. The quotient's arcs with exactly one completing slot determine the oriented cyclic order. Thus the cyclic word of child isomorphism types is unique up to rotation (not reflection). This gives a complete small-order enumeration without enumerating every labeled eight-site board.

We enumerated child tournament isomorphism types of sizes 1..6 by orbit marking under all permutations: 1,1,2,4,12,56 types respectively. Generate all ordered positive size compositions into odd q≥3 slots, fill each slot with its child type, and keep just the lexicographically minimum cyclic rotation. The multiplicity of a cyclic word w on n physical sites is n!/[r(w)·∏_i |Aut child_i|], where r(w) counts rotations fixing the entire word. This is why labeled counts come directly from a small complete orbit bank.

| n | positive classes | only H1=Z (labeled count) | H1 and H4 (labeled) | H1 and H5 (labeled) |
|---:|---:|---:|---:|---:|
| 3 | 1 | 2 | 0 | 0 |
| 4 | 1 | 24 | 0 | 0 |
| 5 | 4 | 304 | 0 | 0 |
| 6 | 10 | 4800 | 0 | 0 |
| 7 | 31 | 102528 | 560 | 0 |
| 8 | 119 | 3401216 | 26880 | 4480 |

Every displayed nonzero group is Z, all other positive-degree groups vanish, and **all these groups are torsion-free**. The sole seven-site multigraded isomorphism class is C3[1,C3,C3]. At eight sites the two H4 classes are C3[1,C3,D4] and its converse (D4 the unique strong four-site tournament, upper-triangle mask 4); the sole H5 class is C3[TT2,C3,C3]. There is no H1-plus-higher witness of smaller order. These statements classify all nonzero-H1 boards through eight, not all topological types of arbitrary rank-zero boards.

The exact seven-site conditional cooccurrence fraction is 560/103088 among H1-positive labels, and the unconditional sampling rate is 560/2^21. The archive's sample of 3,000 fair boards would contain about .801 such cases in expectation. At eight sites the total cooccurrence count is 31360 out of 2^28, about .058 in 500 independent fair samples in expectation; the observed one eight-site violation is possible and is not an exact frequency estimate. Archive seed/mask was not saved, so no assertion that the reported random board was literally our labeling.

## Actual Smith certificates

For each degree, form the raw boundary matrix M_p from all allowed distinct p-paths to all faces (including forbidden faces), and F_p its forbidden-row block. Then Ω_p=ker F_p; D_p=|A_p|−rank F_p and R_p=rank M_p−rank F_p. If every nonzero Smith factor of M_p is 1, its image is saturated in the full face lattice. Since im(∂_p)=im(M_p)∩allowed-face lattice, the actual boundary image is saturated there, hence every homology group is free. Unit Smith factors of F_p ensure kernel base change as well.

For every one of the 166 positive isomorphism types n=3..8, both entire raw matrices reduce with unit pivots to zero residual in every degree. Total 2,180 matrix reductions, maximum intermediate integer magnitude 2. Exact checks use integer row/column operations, not rank-in-one-field. The algorithm greedily chooses a ±1 entry minimizing (col degree−1)(row degree−1), clears its row by subtracting multiples of its column, and then clears its column using the isolated pivot row; remove the pivot row and column. A zero residual certifies the complete Smith diagonal of units and zeros. The 0-dimensional group is Z throughout.

For the 7-site board C3[1,C3,C3] in degree order 0..6:
`
D = [7,21,36,39,18,0,0]
R = [0,6,14,22,17,0,0]
allowed = [7,21,57,123,207,207,99]
rank F p=1..6 = [0,21,84,189,207,99]
rank M p=1..6 = [6,35,106,206,207,99]
`
Thus H4 arises from the *one-dimensional raw kernel* in degree4, and Ω5=0. The earlier [nine-site census](https://github.com/eliottcassidy2000/each-problem/commit/8b22a12cea98fee481eacf8571949bd2213bfcb1) is now preceded by an actual smaller integral founder, not just a numerical witness.

## Explicit cycles and a general signed split chain

Let the outer cycle be C→A→B→C, A and B directed triangle children, C the transitive m-site child in its fixed increasing order c₁,…,c_m. Write U=the sum of the three oriented edges of A and V=the analogous cycle of B, viewed as 1-chains. Concatenation means concatenate the tuples in each term, never identify endpoints.

For m=1, C consists of a singleton c. The 18-term cycle
`z₁ = U V c − c U V`
is an explicit primitive generator of H4: the concatenated paths are all distinct and allowed, and ∂U=∂V=0 makes the two outer deletion terms U V cancel. Ω5=0 by the above rank, while coefficient gcd is 1. Thus the generator is physically a signed split, not an inferred Euler characteristic.

For ANY m≥1 there is a literal nonzero cycle
`
z_m = Σ_(I⊆{1,…,m}) (−1)^(|I|+inv(I,I^c)) C_I U V C_(I^c)
`
in degree m+3, where C_I and C_(I^c) list the indicated sites in increasing order and inv(I,I^c) counts pairs (i∈I,j∈I^c) with j<i. All 9·2^m paths are allowed and pairwise distinct (possibly empty C prefix/suffix). Deletions in U,V cancel by their cycle equations. For a deleted C-site j, the two summands with j assigned to opposite sides have the same remaining tuple; their signs including the deletion index differ by −1. In detail, moving j from suffix to prefix changes shuffle sign by (number of earlier suffix sites)+(number of later prefix sites) and changes |I| by 1. The deletion-index difference is congruent to the same expression without the 1, since U,V together have four vertices. Hence all raw boundary faces cancel, including forbidden ones.

This proves a cycle at every m but does not by itself prove a nonzero class at every m. Verified directly for m=1,2,3: appending the signed chain column to the raw incoming M_(m+4) raises rank over F₂ by exactly one, from 207 to208, 1143 to1144, and 5184 to5185 respectively. For m=2 the augmented matrix reduces entirely by 1144 unit pivots, so the 36-term z₂ represents the primitive generator, not an odd multiple. For m=3 the earlier exact rank comparison also fixes rational H6=1 and incoming rank equal to its binary rank, giving nonzero rational class for the 72-term z₃; no primitive claim at m3 is needed. The all-m nonboundary problem remains open in this note. A long m4 rank attempt was stopped before completion and is not counted.

In standard regular path homology (nonconsecutive repeats allowed), the [integral carousel contraction](https://github.com/eliottcassidy2000/each-problem/commit/bafdfd2482ccb316f54f81a20198fd6b749b7538) instead gives H1=Z and all higher homology zero. Thus these higher classes are strictly convention-sensitive. This does not contradict the standard regular H1 exclusion, nor imply universal H2=0 in arbitrary tournaments.

## Replay

Below is the exact self-contained JavaScript census, including all permutation-orbit, cyclic-order and matrix operations. All entries checked with exact integer arithmetic; no floating rank computation.

```js
function rank(cols){let B=new Map();for(let c of cols){while(c){let k=c&-c;if(B.has(k))c^=B.get(k);else{B.set(k,c);break;}}}return B.size;}
function calc(A,max=A.length-1){let n=A.length,ps=Array.from({length:n},(_,i)=>[i]),D=[n],R=[0],counts=[n];for(let p=1;p<=max+1;p++){let next=ps.flatMap(t=>A[t.at(-1)].map((v,i)=>v&&!t.includes(i)?[...t,i]:null).filter(Boolean));if(!next.length){D.push(0);R.push(0);counts.push(0);break;}let I=new Map(ps.map((t,i)=>[t.join(","),i])),nf=ps.length,M=[],F=[];for(let t of next){let c=0n;for(let i=0;i<t.length;i++){let s=t.filter((_,j)=>i!==j).join(",");if(!I.has(s))I.set(s,I.size);c^=1n<<BigInt(I.get(s));}M.push(c);F.push(c>>BigInt(nf));}let a=rank(F),b=rank(M);D.push(next.length-a);R.push(b-a);counts.push(next.length);ps=next;}return {D,R,counts,H:D.slice(0,-1).map((x,i)=>x-R[i]-R[i+1]),chi:D.reduce((s,x,i)=>s+(i%2?-x:x),0)};}
function carousel(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+((j-i+n)%n>0&&(j-i+n)%n<=(n-1)/2)))}
function inflate(A,fs,types=[]){let slots=[];fs.forEach((t,i)=>{for(let j=0;j<t;j++)slots.push([i,j]);});return slots.map(([i,x])=>slots.map(([j,y])=>i!==j?A[i][j]:(types[i]?types[i][x][y]:+(x<y))));}
function board(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=m>>k++&1;A[j][i]=1-A[i][j]}return A}
function perms(n){let a=[];function rec(p,used){if(p.length===n){a.push(p);return}for(let i=0;i<n;i++)if(!(used>>i&1))rec([...p,i],used|1<<i)}rec([],0);return a}
function types(n){let m=n*(n-1)/2,P=perms(n),seen=new Uint8Array(2**m),res=[];for(let mask=0;mask<2**m;mask++)if(!seen[mask]){let A=board(n,mask),orb=0;for(let p of P){let b=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)b|=A[p[i]][p[j]]<<k++;if(!seen[b]){seen[b]=1;orb++}}res.push({A,mask,orb,n})}return res}
function words(n,q,bank){let out=[];function rec(left,p){if(p.length===q){if(!left){let key=p.map(x=>x.n+":"+x.mask).join("|");if(p.every((_,i)=>key<=p.slice(i).concat(p.slice(0,i)).map(x=>x.n+":"+x.mask).join("|")))out.push(p)}return}for(let b=1;b<=left-(q-p.length-1);b++)for(let t of bank[b])rec(left-b,[...p,t])}rec(n,[]);return out}
function stacks(A,max=Infinity,regular=false){let n=A.length,ps=Array.from({length:n},(_,i)=>[i]),out=[];
for(let p=1;p<=Math.min(max,regular?max:n);p++){let next=ps.flatMap(t=>A[t.at(-1)].map((v,i)=>v&&(regular||!t.includes(i))?[...t,i]:null).filter(Boolean));if(!next.length)break;
let I=new Map(ps.map((t,i)=>[t.join(","),i])),nf=ps.length,M=[],F=[];for(let t of next){let c=[],f=[];for(let i=0;i<t.length;i++){let u=t.filter((_,j)=>i!==j);if(regular&&u.some((x,j)=>j&&u[j-1]===x))continue;let s=u.join(",");if(!I.has(s))I.set(s,I.size);let j=I.get(s),v=i%2?-1:1;c.push([j,v]);if(j>=nf)f.push([j,v]);}M.push(c);F.push(f);}out.push({p,M,F,count:next.length});ps=next;}return out;}
function unitRank(cols){const B=new Map();let max=0;for(let c0 of cols){let c=new Map(c0);while(c.size){let i=Infinity;for(let j of c.keys())if(j<i)i=j;let v=c.get(i);if(!B.has(i)){if(Math.abs(v)!==1)return {r:B.size,complete:false,pivot:v,max};for(let [j,x] of c)c.set(j,x*v);B.set(i,c);break;}for(let [j,x] of B.get(i)){let y=(c.get(j)||0)-v*x;if(y)c.set(j,y);else c.delete(j);max=Math.max(max,Math.abs(y));}}}return {r:B.size,complete:true,max};}
function exactRank(cols){let B=new Map(),max=0,nonunit=0;function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}function norm(c){let g=0;for(let x of c.values()){g=gcd(g,x);if(g===1)break;}if(g>1)for(let [j,x] of c)c.set(j,x/g);}
for(let co of cols){let c=new Map(co);while(c.size){let i=Infinity;for(let j of c.keys())if(j<i)i=j;let v=c.get(i),P=B.get(i);if(!P){norm(c);if(c.get(i)<0)for(let [j,y] of c)c.set(j,-y);if(c.get(i)!==1)nonunit++;B.set(i,c);break;}let pv=P.get(i),g=gcd(pv,v),a=pv/g,b=v/g;if(a!==1)for(let [j,x] of c){let y=x*a;if(!Number.isSafeInteger(y))throw Error("overflow");c.set(j,y);}for(let [j,x] of P){let prod=b*x;if(!Number.isSafeInteger(prod))throw Error('product overflow');let y=(c.get(j)||0)-prod;if(!Number.isSafeInteger(y))throw Error("overflow");if(y)c.set(j,y);else c.delete(j);max=Math.max(max,Math.abs(y));}if(a!==1)norm(c);}}return {r:B.size,max,nonunit};}
function smithUnits(cols){let C=cols.map(c=>new Map(c)),R=new Map();for(let j=0;j<C.length;j++)for(let [i,v] of C[j]){if(!R.has(i))R.set(i,new Set);R.get(i).add(j)}let pivots=0,max=1;for(;;){let best=Infinity,pc=-1,pr=-1;for(let j=0;j<C.length;j++){let c=C[j];if(!c||!c.size)continue;for(let [i,v] of c)if(Math.abs(v)===1){let score=(c.size-1)*(R.get(i).size-1);if(score<best){best=score;pc=j;pr=i;if(!score)break}}if(best===0)break}if(pc<0)break;let p=C[pc],v=p.get(pr);for(let j of [...R.get(pr)])if(j!==pc){let c=C[j],f=c.get(pr)*v;for(let [i,x] of p){let old=c.get(i)||0,y=old-f*x;if(!Number.isSafeInteger(y))throw Error("overflow");if(y){c.set(i,y);R.get(i).add(j)}else if(old){c.delete(i);R.get(i).delete(j)}max=Math.max(max,Math.abs(y));}}for(let i of p.keys())R.get(i).delete(pc);C[pc]=null;pivots++;}let residual=C.reduce((a,c)=>a+(c?c.size:0),0);return {pivots,residual,max};}

let bank=[[]]; for(let n=1;n<=6;n++) bank.push(types(n));
let fact=n=>{let f=1;for(let i=2;i<=n;i++)f*=i;return f};
for(let n=3;n<=8;n++){
 let hist={},total=0,stackCount=0,max=0;
 for(let q=3;q<=n;q+=2) for(let w of words(n,q,bank)){
  let A=inflate(carousel(q),w.map(x=>x.n),w.map(x=>x.A)),D=[n],R=[0];
  let aut=w.reduce((x,t)=>x*fact(t.n)/t.orb,1)*w.filter((_,i)=>w.every((t,j)=>t.n===w[(j+i)%q].n&&t.mask===w[(j+i)%q].mask)).length;
  for(let {p,M,F,count} of stacks(A)){
   let f=smithUnits(F),m=smithUnits(M); stackCount+=2;max=Math.max(max,f.max,m.max);
   if(f.residual||m.residual)throw Error("incomplete unit Smith");
   D.push(count-f.pivots);R.push(m.pivots-f.pivots);
  }
  R.push(0);let H=D.map((v,i)=>v-R[i]-R[i+1]),h=H.map((v,i)=>v?i+":"+v:null).filter(Boolean).join("|");
  if(!hist[h])hist[h]=[0,0];hist[h][0]++;hist[h][1]+=fact(n)/aut;total++;
 }
 console.log({n,total,hist,stackCount,max});
}

```

Three archive lenses: [oriented C3-block shuffle fiber](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md) motivates actual signed split words; [marked carousel integral join split](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/hardy-crypto-note-041-marked-carousel-integral-join-split.md) distinguishes cardinality signs from topology; [Omega palindrome mechanism](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/04-computation/omega_palindrome_mechanism.py) keeps genuine forbidden rows. The peer's [sparse rooted face bank](https://github.com/eliottcassidy2000/math/commit/fd494b4d10381a825b41aa8c425cc8d575719062) preserves the degree-one integral lattice; the present higher class illustrates why no degree-one observer alone distinguishes the two chain conventions.
