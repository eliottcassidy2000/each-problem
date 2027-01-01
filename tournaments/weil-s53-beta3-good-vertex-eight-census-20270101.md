# S53: exact order-eight distinct-path H3 deletion census

[Actual S53 source](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) asks whether order 8 has a Paley-like good-vertex-free exception. Answer: no. Every tournament on eight vertices has at least TWO deletions with beta3=0 in the archive's distinct-vertex path complex over Q, and this is sharp. This is not the usual GLMY complex with allowed nonconsecutive repeats.

Exact rational rank enumeration (not modular or floating): 56 six-vertex isomorphism classes, beta3 counts 54:2; 456 seven-vertex classes, counts 424:32. Of the 2,097,152 labeled seven-site boards the count with beta3=1 is 154,560. Six-card positive counts at n7: k=0,1,2,7 have unlabeled counts 421,29,5,1 and labeled counts 1973712,104720,18480,240. This independently confirms the exceptional Paley7 (S52 vector independently replayed in transfer 943).

The following order-8 histogram records the number k of vertex deletions having beta3=1:

|k|unlabeled|labeled|
|---:|---:|---:|
|0|4803|186316160|
|1|766|29917440|
|2|799|32161920|
|3|420|16540160|
|4|81|3212160|
|5|6|166656|
|6|5|120960|
|7|0|0|
|8|0|0|

Totals 6880, 268435456. First moment 158269440 = 8*128*154560. The five sharp classes have canonical codes 14977058,40011840,40026501,15239426,40026704; their bad label sets, respectively, are {0,1,4,5,6,7}, {0,1,2,3,6,7}, {0,1,3,5,6,7}, {1,2,3,5,6,7}, {0,1,3,4,5,6}. All five are near regular with four score-3 and four score-4 vertices, and independent BigInt rank calculation gives beta3(parent)=0 in each. This does not assert the global relative H3<=1 or beta3<=1 for all parents at n8; it establishes the good-vertex limb of S53, sharply, and all low-degree card ranks at n7.

## Proof of completeness and replay
Canonicalize by sorting the score cells and minimizing the binary upper-triangle word (first position most significant) over every permutation inside each cell. Two words coincide iff the tournaments are isomorphic, since score is invariant and the word reconstructs the entire tournament. Every (n+1)-board is obtained by appending one vertex to an n-board, so all extension masks of each canonical representative enumerate all classes inductively. Each class contributes n!/|Aut| labelings; the automorphism recursion checks every score-compatible partial permutation preserving all arcs already assigned. Exact integer column elimination gives rational matrix rank by nonzero rescalings and unimodular rational elimination. For p letters the reduced homology degree p-1 is #allowed_p - rank(total boundary_p) - rank(total boundary_(p+1)) + rank(forbidden boundary_(p+1)). This follows by rank-nullity of full boundary restricted to the forbidden-face kernel. No reliance on the archived numerical tolerance.

Runnable JS:
```js
function canonical(A){let n=A.length,d=A.map(x=>x.reduce((a,b)=>a+b,0));let cells=[...new Set(d)].sort((a,b)=>a-b).map(v=>d.flatMap((x,i)=>x===v?[i]:[]));let p=[],best=Infinity;function perm(j){if(j===cells.length){let x=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)x=x*2+A[p[a]][p[b]];if(x<best)best=x;return}let C=cells[j];function rec(mask){if(mask===(1<<C.length)-1){perm(j+1);return}for(let i=0;i<C.length;i++)if(!(mask>>i&1)){p.push(C[i]);rec(mask|1<<i);p.pop()}}rec(0)}perm(0);return best}function decode(n,x){let A=Array.from({length:n},()=>Array(n).fill(0));for(let a=n-1;a>=0;a--)for(let b=n-1;b>a;b--){A[a][b]=x%2;A[b][a]=1-x%2;x=Math.floor(x/2)}return A}function ext(A,m){let n=A.length,B=A.map((a,i)=>[...a,m>>i&1]);B.push(Array.from({length:n},(_,i)=>1-(m>>i&1)).concat(0));return B}function del(A,i){return A.filter((_,j)=>j!==i).map(r=>r.filter((_,j)=>j!==i))}function lists(n){let L=[0];for(let k=2;k<=n;k++){let S=new Set();for(let a of L){let A=decode(k-1,a);for(let m=0;m<1<<(k-1);m++)S.add(canonical(ext(A,m)))}L=[...S]}return L}
function ranks(A,maxLen=5){
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rk(cols){let B=new Map();for(let v of cols){v=new Map(v);while(v.size){let p=Math.min(...v.keys()),a=v.get(p),b=B.get(p);if(!b){B.set(p,v);break}let c=b.get(p),g=gcd(a,c);let u=c/g,w=a/g;for(let [k,x] of v)v.set(k,x*u);for(let[k,x]of b)v.set(k,(v.get(k)||0n)-w*x);let h=0n;for(let[k,x]of v){if(!x)v.delete(k);else h=gcd(h,x)}if(h>1n)for(let[k,x]of v)v.set(k,x/h);}}return B.size}
const vs=Array.from({length:A.length},(_,i)=>i),edge=(a,b)=>A[a][b];
let P=[[[]]];for(let p=1;p<=Math.min(vs.length,maxLen);p++){P.push(P[p-1].flatMap(w=>vs.filter(v=>!w.includes(v)&&(!w.length||edge(w[w.length-1],v))).map(v=>[...w,v])))}
P.push([]);let R=[];for(let p=1;p<P.length;p++){let I=new Map(),F=new Map(),all=[],bad=[];for(let w of P[p]){let x=new Map(),y=new Map();for(let j=0;j<w.length;j++){let u=w.filter((_,i)=>i!==j),s=u.join(','),sg=j%2?-1n:1n;if(!I.has(s))I.set(s,I.size);x.set(I.get(s),sg);if(u.some((v,i)=>i>0&&!edge(u[i-1],v))){if(!F.has(s))F.set(s,F.size);y.set(F.get(s),sg)}}all.push(x);bad.push(y)}R.push([P[p].length,rk(bad),rk(all)])}return R;
}
function aut(A){let n=A.length,d=A.map(x=>x.reduce((a,b)=>a+b,0)),p=[],count=0;function go(i,m){if(i===n){count++;return}for(let j=0;j<n;j++)if(!(m>>j&1)&&d[j]===d[i]&&p.every((x,k)=>A[k][i]===A[x][j])){p.push(j);go(i+1,m|1<<j);p.pop()}}go(0,0);return count}
function beta3(A){let R=ranks(A);return R[3][0]-R[3][2]-R[4][2]+R[4][1]}
let P6=new Set(lists(6).filter(x=>beta3(decode(6,x))>0)), P7=new Set(lists(7).filter(x=>beta3(decode(7,x))>0));
console.log(P6.size,P7.size);
for(let n of [7,8]){
let P=n===7?P6:P7, H={},G={},M=[];
for(let x of lists(n)){let A=decode(n,x),k=A.reduce((s,_,i)=>s+(P.has(canonical(del(A,i)))?1:0),0);H[k]=(H[k]||0)+1;G[k]=(G[k]||0)+(n===7?5040:40320)/aut(A);if(n===8&&k===6)M.push([x,beta3(A)])}
console.log(H,G,M)
}
```

Alternate shorter certificate for k>=1: only the 32 positive seven-card classes need extensions, 4096 candidates; their distinct canonical extensions number 2077 and give precisely the positive part of the histogram.

## Connection
The marked card count distinguishes the odd Paley exception from even near-regular boards: the peer's doubly regular design has uniform pair occupancy, whereas these five maximal even boards have precisely two missing marks. Historical lenses [score identity](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [named pair registers](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The census is self-contained.
