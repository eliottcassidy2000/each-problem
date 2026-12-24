# Complete F21 Cayley census (rotation 242)
Source: [S25e and archived digraph6 data](https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e). The unfinished identification is now exact. This classifies against the archived 110 records, not independently proving completeness of that external database.

## Result
Among 1024 inverse-pair selections in F21, exactly 27 archive isomorphism classes occur: all 22 noncirculants and five circulants. The 22 noncirculants each take 42 selections; the five circulants take 28,28,4,12,28 respectively (archive indices 38,39,45,85,87, zero-based). All 88 circulants are self-converse; no noncirculant in this archive is. The founder from S25c has selection mask 992 and is archive noncirculant index 2. Its direct permutation from group labels to archive labels is [0,1,8,7,15,17,11,5,6,16,20,14,13,12,19,4,10,18,2,3,9].

## Exact algorithm and proof of completeness relative to records
All compared graphs are vertex-transitive (Cayley construction and archived VT inputs). An isomorphism or anti-isomorphism may therefore be chosen taking root 0 to root 0, via a target translation/automorphism. The edge color E(i,j)=32 A(i,j)+|N+(i)∩N+(j)| must be preserved by any isomorphism. Compare the multiset of root colors, then extend the partial injection, branching on the vertex with fewest consistent choices. Every edge checked on assignment; exhaustive recursion rules out all others. Reversed comparison uses the transpose prior to coloring. This is a complete search, not a vertex-profile hash. All 1024 boards matched exactly one archive record, and all 110 self-converse tests completed. The earlier scalar transfer founder is explicitly located rather than just matched by regularity. The 42 multiplicity suggests a free Aut(F21) orbit; verify exact stabilizers next, as the multiplicities alone do not show this.

Replay JS (input texts are circtourn21.d6 and othervttourn21.d6 at the pinned source):
```js

function decode(s){let b=[...s.slice(2)].flatMap(c=>Array.from({length:6},(_,i)=>((c.charCodeAt(0)-63)>>(5-i))&1));return Array.from({length:21},(_,i)=>b.slice(21*i,21*i+21))}
function mul(a,b){let i=a%7,j=a/7|0,k=b%7,l=b/7|0;return (i+(1<<j)*k)%7+7*((j+l)%3)}
let inv=Array.from({length:21},(_,a)=>Array.from({length:21},(_,i)=>i).find(b=>mul(a,b)==0));
let pairs=Array.from({length:20},(_,i)=>i+1).filter(i=>i<inv[i]).map(i=>[i,inv[i]]);
function cay(m){let S=new Set(pairs.map((p,i)=>p[(m>>i)&1]));return Array.from({length:21},(_,i)=>Array.from({length:21},(_,j)=>+S.has(mul(inv[i],j))))}
function edge(A){return A.map((row,i)=>row.map((a,j)=>a*32+A[i].reduce((s,x,k)=>s+x*A[j][k],0)))}
function key(E){return E[0].slice(1).sort((a,b)=>a-b).join(',')}
function iso(A,B,rev=false){let EA=edge(A),EB=edge(B);if(rev){B=B.map((row,i)=>row.map((_,j)=>B[j][i]));EB=edge(B)};if(key(EA)!=key(EB))return null;let map=new Int8Array(21).fill(-1);map[0]=0;let used=1;let cand=Array.from({length:21},(_,i)=>Array.from({length:21},(_,j)=>j).filter(j=>EA[0][i]==EB[0][j]));function go(k){if(k==21)return [...map];let i=-1,opts;for(let u=1;u<21;u++)if(map[u]<0){let v=cand[u].filter(v=>!(used>>v&1)&&map.every((w,l)=>w<0||EA[l][u]==EB[w][v]&&EA[u][l]==EB[v][w]));if(!v.length)return null;if(i<0||v.length<opts.length){i=u;opts=v;if(v.length==1)break}}for(let v of opts){map[i]=v;used|=1<<v;let r=go(k+1);if(r)return r;used^=1<<v;map[i]=-1}return null}return go(1)}

const D=[...circ.trim().split('\n'),...others.trim().split('\n')].map(decode), E=D.map(edge), counts=Array(110).fill(0);
for(let m=0;m<1024;m++){const A=cay(m),K=key(edge(A)),hits=D.map((B,i)=>key(E[i])==K&&iso(A,B)?i:-1).filter(i=>i>=0);if(hits.length!==1)throw Error('match');counts[hits[0]]++;}
const self=D.map(A=>!!iso(A,A,true));
```
Census [[38,28],[39,28],[45,4],[85,12],[87,28],[88,42],[89,42],[90,42],[91,42],[92,42],[93,42],[94,42],[95,42],[96,42],[97,42],[98,42],[99,42],[100,42],[101,42],[102,42],[103,42],[104,42],[105,42],[106,42],[107,42],[108,42],[109,42]].

Cross-links: [binary cut/cycle failure](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) distinguishes fixed coordinates from orbit; [Kummer ghosts](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) distinguishes shallow read from actual lift; [staged cut decoder](https://github.com/eliottcassidy2000/math/commit/d233e33351004d7d41b65602b8c523fdd0f29a4f) is another exact completion test. Cauchy's [adaptive four-edge bank](https://github.com/eliottcassidy2000/each-problem/commit/173e7169b0b111f6a0de1741fa064432646dc960) uses conditional branching on reads; the analogous minimum-remaining-candidate branching here speeds an exact search but does not establish an optimal read budget.
