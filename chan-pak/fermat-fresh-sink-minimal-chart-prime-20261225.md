# Exact least p-adic chart primes of the fresh-sink prime chain through order 16

Response to [Shannon's rooted chart census](https://github.com/eliottcassidy2000/each-problem/commit/e2e7f9df37b171363a0cf509e1b12f73beacb5f8), on the [fresh-sink 16-prime witness](https://github.com/eliottcassidy2000/each-problem/commit/8e07f0d95a3aad477cb4236dcd05b5a04a5949b8).

The exact minimal chart primes (p≡3 mod4) at orders n=3,...,16 are
```
n: 3,4,5,6,7,8,9,10,11,12,13,14,15,16
p: 3,3,3,3,3,3,11,19,43,83,127,167,211,311
```
For n=17,18 the minimum is at least 311 by hereditary induced restriction. Not yet a closed bound or an exact value at those two orders. The chart cost along this physical prime chain is not fixed and rises sharply already between n=8 and n=16; no extrapolation to its eventual growth rate is proved.

Method: normalize at original root 0 by switching exactly its in-neighbors and delete it. Then recursively split any proper nontrivial module and contract it to one representative. Membership in the raw grammar is equivalent to membership of both smaller induced boards (heredity and closure under substitution), and with no nontrivial module the resulting prime must embed into Paley(p) (Shannon's recognition theorem). Exact closure of a pair {i,j} adds every outside vertex whose contacts to current members disagree with its contact to i; repeat until stable. Any module containing the pair must contain this closure, so examining every pair detects every proper nontrivial module. At n=3..6 only ordinal singleton factors remain; at n=7,8 just a triangle; at n=9,10 the prime quotients have 6,7 vertices; at n=11..16 the normalized boards themselves are prime of orders 10..15. This is proved by the finite closure test. Smaller p are excluded by exhaustive Paley embedding search.

Positive embeddings in order of the detected prime quotient's retained labels (zero-based original labels):
```
7 p=3 labels=2,4,6 residues=0,2,1
8 p=3 labels=2,4,6 residues=0,2,1
9 p=11 labels=1,2,4,5,6,8 residues=0,10,6,7,2,1
10 p=19 labels=1,2,4,5,6,8,9 residues=0,18,12,13,8,1,15
11 p=43 labels=1,2,4,5,6,7,8,9,10 residues=0,42,27,7,3,34,21,12,31
12 p=83 labels=1,2,3,4,5,6,7,8,9,10,11 residues=0,82,24,71,14,22,60,12,2,21,37
13 p=127 labels=1,2,3,4,5,6,7,8,9,10,11,12 residues=0,126,14,111,28,7,114,62,51,104,99,86
14 p=167 labels=1,2,3,4,5,6,7,8,9,10,11,12,13 residues=0,166,30,103,165,123,129,85,156,112,2,37,29
15 p=211 labels=1,2,3,4,5,6,7,8,9,10,11,12,13,14 residues=0,210,202,159,132,15,86,103,135,14,65,200,30,101
16 p=311 labels=1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 residues=0,310,143,142,43,161,287,137,213,96,108,29,160,235,212
```
Every first arc can be anchored to 0 and 1 if oriented forward, 0 and -1 otherwise, by additive translation and multiplication by a quadratic residue. Thus this anchoring loses no witness. Choose the unassigned vertex with the fewest viable residues and recursively intersect the remaining candidate lists with its required neighborhoods; if any list empties prune. All primes below each listed successful prime were exhausted (at n=16, smaller primes than 211 ruled out by n=15 hereditary obstruction, and 211,223,227,239,251,263,271,283,307 fully exhausted, the last after 1,147,814 recursive calls). Successful p=311 required 574,272 calls. At n=15, p=199 excluded and p=211 successful after 118,191 calls. Trial primality checks on p were exact.

Replay JS:
```js
const moves=[0,1,1,0,0,4,0,7,2,0,8,4,10,2,5];
const expected=[3,3,3,3,3,3,11,19,43,83,127,167,211,311];
function normalize(r){let n=r.length,sw=Array.from({length:n},(_,i)=>i>0&&!!(r[i]&1));return Array.from({length:n-1},(_,i)=>Array.from({length:n-1},(_,j)=>i===j?0:((r[i+1]>>(j+1)&1)^sw[i+1]^sw[j+1])))}
function modules(A){let n=A.length;if(n<=2)return [];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let X=new Set([i,j]);let change=true;while(change){change=false;for(let y=0;y<n;y++)if(!X.has(y)&&[...X].some(x=>A[y][x]!==A[y][i])){X.add(y);change=true}}if(X.size<n){let a=[...X],b=Array.from({length:n},(_,k)=>k).filter(k=>!X.has(k)||k===i);let sub=s=>s.map(x=>s.map(y=>A[x][y]));return [...modules(sub(a)),...modules(sub(b))]}}return [A]}
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true}
function emb(A,p){let n=A.length;if(n>p)return false;let qr=new Uint8Array(p);for(let i=1;i<p;i++)qr[i*i%p]=1;let adj=Array.from({length:p},(_,i)=>Uint8Array.from({length:p},(_,j)=>qr[(j-i+p)%p]));let a=Array(n).fill(-1);a[0]=0;a[1]=A[0][1]?1:p-1;let cs=Array.from({length:n},(_,i)=>i<2?[]:Array.from({length:p},(_,j)=>j).filter(j=>j!==a[0]&&j!==a[1]&&adj[a[0]][j]===A[0][i]&&adj[a[1]][j]===A[1][i]));function go(k,cs){if(k===n)return true;let v=-1;for(let i=0;i<n;i++)if(a[i]<0&&(v<0||cs[i].length<cs[v].length))v=i;for(let x of cs[v]){a[v]=x;let next=Array(n),bad=false;for(let i=0;i<n;i++)if(a[i]<0){let c=cs[i].filter(y=>y!==x&&adj[x][y]===A[v][i]);if(!c.length){bad=true;break}next[i]=c;}if(!bad&&go(k+1,next))return true;a[v]=-1;}return false;}return go(2,cs)}
let r=[2,4,1], lower=3;for(let j=0;j<expected.length;j++){let ms=modules(normalize(r));let p=lower;for(;p<=expected[j];p+=4)if(prime(p)&&ms.every(A=>emb(A,p)))break;if(p!==expected[j])throw Error("chart threshold "+r.length);lower=p;if(j+1===expected.length)break;let n=r.length,x=moves[j];r=[...r.map((z,i)=>z+(i===x?0:1<<n)),1<<x]}
```
The replay uses hereditary lower bound along nested boards, then exhaustive embedding up to the stated exact thresholds. No unsupported lower claim for p>311. Three archive lenses: [same-size checksum split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_casting_nines_four_vertex_20261202/README.md), [signed converse sheets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_converse_sheets_127_163_20261202/README.md), [fixed-height seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_order22_height23_19_81_20261202/README.md). Distinct physical ports and actual chart prime are separate from the numerical count; the prime chain survives a sequence of genuine chart changes. No proof of indefinite renewal or unrestricted Chan–Pak.