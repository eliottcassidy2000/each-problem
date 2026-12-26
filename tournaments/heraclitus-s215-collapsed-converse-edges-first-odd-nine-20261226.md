# S215: first odd collapsed converse edges at order nine, and every larger odd order strongly

[Archived S215](https://github.com/eliottcassidy2000/math/commit/dfe0d79b23eb0e1da57f437d30ff8b74d5bd8282) gave Collapsed(3,5,7)=0. A collapsed edge is an edge between distinct isomorphism classes T and T^op in the simple single-arc-flip metagraph, which becomes a loop suppressed on quotient by converse. **Exact finite theorem:** Collapsed(9)=6; no odd order below nine has any. For every odd n>=9 a strong tournament witnesses a collapsed edge.

For a permutation pi, follow each orbit of unordered pairs. On each pair choose its orientation bit; the equation A(pi i,pi j)=1−A(i,j) in the directed arc chart determines the successive bits. Closed orbit consistency is a single parity bit; if inconsistent there must be an odd number of failed transitions, otherwise an even number. Exactly one failed transition globally is thus possible iff there is exactly one inconsistent orbit. Choose its failed transition freely, propagate all others, and choose one initial bit independently per orbit. This gives exactly orbit_length*2^number_of_orbits labeled fixtures per permutation.

Partition the vertex set by cycle type. One representative permutation per partition suffices because relabeling conjugates all others. For odd n<=9 the exact admissible types, with counts from this parity rule and exhaustive isomorphism filtering, are below. Isomorphism uses necessary score/neighbor-score signatures to prune a full backtracking bijection check; it does not assume these signatures complete. Converse classes are counted separately and then paired.

|type|self-converse labeled fixtures|non-SC labeled fixtures|distinct non-SC classes|
|---|---:|---:|---:|
|3|6|0|0|
|4+1|16|0|0|
|3+2|24|0|0|
|4+2+1|256|0|0|
|3+2+2|384|0|0|
|8+1|64|64|4|
|6+3|96|288|8|
|4+2+2+1|16384|0|0|
|3+2+2+2|24576|0|0|

At order9 the type (8,1) contributes two pairs, (6,3) four pairs, and the distinct-class lists do not intersect. All other types give no pairs. Thus exactly six collapsed edges. The total count is over isomorphism classes, not marked anti permutations.

## Strong all-order extension

On nine named vertices, upper triangular orientation bits in lexicographic order (1 means smaller vertex points to larger):
```
010001111011100110001000101110000110
```
The permutation (0 1 2)(3 4 5 6 7 8) reverses every arc except {0,2}. Its one-step neighbor-score signatures (outdegree and multiset of out-neighbors' outdegrees) are all nine distinct and have equal sets on T and converse. They force the only possible converse isomorphism [0,2,1,8,7,6,5,4,3]; this fails on six edges, e.g. {3,5}. Direct reachability gives all 9 vertices from each start. Hence strong non-SC T.

Given a strong non-SC T of size n with one-defect anti permutation, add x,y with x→T→y→x. Extend the permutation swapping x and y: all new pairs satisfy anti, so the same defect survives. Strongness holds. x and y have unique scores n and 1, respectively, since every old vertex has old score between 1 and n−2 and gains one. Any anti-isomorphism must swap x,y and therefore restrict to an anti-isomorphism of the old T, impossible. Iterate to every odd n>=9. This is a genuine all-order extension, not a claim about the number or density of collapsed edges in large orders.

## Finite exact replay
```js
let joint=[];function census(type){
const n=type.reduce((a,b)=>a+b,0),pi=[],E=[],id=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=id[j][i]=E.length;E.push([i,j])}
let start=0;for(let c of type){for(let i=0;i<c;i++)pi[start+i]=start+(i+1)%c;start+=c}let seen=new Set(),O=[];for(let e=0;e<E.length;e++)if(!seen.has(e)){let j=e,o=[],par=0;do{seen.add(j);let[a,b]=E[j],f=+(pi[a]<pi[b]);o.push([j,f]);par^=f;j=id[pi[a]][pi[b]]}while(j!==e);O.push({o,par})}
function labels(A){let d=A.map(r=>r.reduce((s,x)=>s+x,0));return A.map((r,i)=>[d[i],...r.flatMap((v,j)=>v?[d[j]]:[]).sort((a,b)=>a-b)].join(","))}
const rev=A=>A.map((_,i)=>A.map(r=>r[i]));
function iso(A,B){let a=labels(A),b=labels(B),P=Array(n).fill(-1),U=Array(n).fill(false),C=a.map(x=>b.flatMap((y,i)=>x===y?[i]:[])),ord=[...Array(n).keys()].sort((i,j)=>C[i].length-C[j].length);
function rec(k){if(k===n)return true;let i=ord[k];for(let j of C[i])if(!U[j]&&ord.slice(0,k).every(t=>A[i][t]===B[j][P[t]])){P[i]=j;U[j]=true;if(rec(k+1))return true;U[j]=false;P[i]=-1}return false}return rec(0)}
let bad=O.filter(x=>x.par);if(bad.length!==1)return null;let classes=[],non=0,sc=0;
for(let defect=0;defect<bad[0].o.length;defect++)for(let m=0;m<2**O.length;m++){let bits=[];O.forEach(({o,par},i)=>{let b=m>>i&1;for(let t=0;t<o.length;t++){let[e,f]=o[t];bits[e]=b;b^=f^(par&&t===defect?1:0)}});let A=Array.from({length:n},()=>Array(n).fill(0));E.forEach(([i,j],e)=>{A[i][j]=bits[e];A[j][i]=1-bits[e]});if(iso(A,rev(A))){sc++;continue}non++;if(!classes.some(B=>iso(A,B)))classes.push(A);if(n===9&&!joint.some(B=>iso(A,B)))joint.push(A)}
return {type,orbits:O.map(x=>[x.o.length,x.par]),sc,non,classes:classes.length,pairs:classes.length/2};} function* parts(n,m=n){if(!n){yield [];return}for(let a=Math.min(n,m);a>=1;a--)for(let b of parts(n-a,a))yield [a,...b]};for(let n of [3,5,7,9])for(let p of parts(n)){let r=census(p);if(r)console.log(r)}
console.log({joint:joint.length,pairs:joint.length/2});
```

Three archive mechanisms: [marked anti-defect Burnside](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/anti_defect_burnside_s20fk.py) motivates orbit parity, but anti and ordinary defect are not interchangeable; [four-letter two-apex grammar](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session191_tournament_growth_20261104/two_apex/TWO_APEX.md) distinguishes intrinsic ports from names; [converse Fourier parity](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/the-converse-parity-of-the-arc-cube-is-the-fkn-dictator-hierarchy-kps.md) explains why even-converse observables can never detect a genuine collapse. Peer [Euler's strong equal-H cube](https://github.com/eliottcassidy2000/each-problem/commit/3d8d5455dfdd1a36adfa8cf5111e647443c42c3a) uses the same intrinsic two-apex passage to retain different boards; here we retain a marked one-defect anti permutation. The two phenomena are distinct.
