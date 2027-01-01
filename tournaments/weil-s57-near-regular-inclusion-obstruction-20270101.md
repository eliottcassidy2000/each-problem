# S57: exact near-regular inclusion-failure census and score-preserving counterexamples

Source [opus S57](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) sampled H3 inclusion failures across score shells and reports two failures in the near-regular score string 33334444. This completes that exact shell for every parent with beta3>0 and a positive deletion. Convention: DISTINCT-vertex paths over Q, as in the source, not standard GLMY. The rank-only marked stack method is [transfer 945](https://github.com/eliottcassidy2000/each-problem/commit/8520d7872786e2ca6f09af7ac58ede9d0c7486e8).

Take all 32 positive seven-card classes from [transfer 944](https://github.com/eliottcassidy2000/each-problem/commit/386fc76182d9c5b1a2f7808d2718ab394dfa9c27), extend by all 128 apex masks, canonicalize and retain the near-regular score string. Exactly 56 parent classes have a positive card. Of these 33 have beta3=1, 23 have beta3=0. Every one of the 33 is rigid. Among positive parent/card incidences, 66 marked cards exist: 32 surviving and one killed mark at each of scores 3 and 4. Thus failure fraction 1/33 in either degree among this entire near-regular incidence population (labelled and unlabelled weighted by marks coincide because the parents are rigid). The killed founders are converses:
```
[{"k":40012034,"v":6,"score":4,"converse":40026760,"card":409932,"beta":[0,0,0,1,0,0,0,0]},{"k":40026760,"v":1,"score":3,"converse":40012034,"card":409932,"beta":[0,0,0,1,0,0,0,0]}]
```
Both parents and killed cards have ONLY beta3=1 among reduced Betti groups. Thus source's S54 rescue by consecutive seesaw fails in the strongest local sense: even when both complexes have a single nonzero reduced Betti degree, the one-dimensional inclusion can be ZERO. Relative groups H3 and H4 then both have rank1, directly by LES. The full relative acyclicity HYP-395 condition is false here.

## Same score data and same absolute homology, opposite marked maps
Use canonical code 40012034 deleting vertex 6 for the killed map, and 40018456 deleting vertex 7 for the preserved map. Both marked vertices have score4. Both parents have score string 33334444 and both deleted cards have score string 2233344. Both parents and both cards have precisely reduced beta3=1. However the first relative reduced Betti polynomial is t^3+t^4 and the second is zero. This is a collision on both score multisets, marked degree AND the complete absolute Betti vectors, whereas the relative group detects the difference.

Ordered-joining r copies of the first parent versus r copies of the second, deleting the corresponding mark in the same position block, preserves every one of these comparisons at order8r. Indeed all full or deletion score multisets are shifted by the identical number of sites in subsequent blocks; each card and parent has a single reduced group of dimension1 in degree4r-1 by [943](https://github.com/eliottcassidy2000/each-problem/commit/f9ebf3edfd9e08b5970e0a4a5fa39e8619422352). Naturality under this join makes the first inclusion zero and the second an isomorphism. The first relative Betti polynomial is t^(4r-1)(1+t), the second is zero. If r is odd and one marks the middle block, the deleted vertex has the near-central score 4r (or 4r-1 using the converse), independent of the other blocks. The r>1 parents are ordered sums, not asserted strong or near-regular as entire boards.

## Exact replay
The score-cell canonicalization is complete as explained in 944. Rank i in degree3 is a'_4-t'_4 -(t_5-m_5) using word-length indexing; a' is card allowed count, t total boundary rank, m parent forbidden-plus-marked row rank. This is exactly computed over Q with integer gcd-normalized eliminations.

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

function markedRanks(A,v,maxLen=8){
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rk(cols){let B=new Map();for(let v of cols){v=new Map(v);while(v.size){let p=Math.min(...v.keys()),a=v.get(p),b=B.get(p);if(!b){B.set(p,v);break}let c=b.get(p),g=gcd(a,c);let u=c/g,w=a/g;for(let [k,x] of v)v.set(k,x*u);for(let[k,x]of b)v.set(k,(v.get(k)||0n)-w*x);let h=0n;for(let[k,x]of v){if(!x)v.delete(k);else h=gcd(h,x)}if(h>1n)for(let[k,x]of v)v.set(k,x/h);}}return B.size}
const vs=Array.from({length:A.length},(_,i)=>i),edge=(a,b)=>A[a][b];
let P=[[[]]];for(let p=1;p<=Math.min(vs.length,maxLen);p++){P.push(P[p-1].flatMap(w=>vs.filter(v=>!w.includes(v)&&(!w.length||edge(w[w.length-1],v))).map(v=>[...w,v])))}
P.push([]);let R=[];for(let p=1;p<P.length;p++){let I=new Map(),F=new Map(),all=[],bad=[],mark=[];for(let w of P[p]){let x=new Map(),y=new Map(),z=new Map();for(let j=0;j<w.length;j++){let u=w.filter((_,i)=>i!==j),s=u.join(','),sg=j%2?-1n:1n;if(!I.has(s))I.set(s,I.size);x.set(I.get(s),sg);if(u.includes(v))z.set(I.get(s),sg);if(u.some((v,i)=>i>0&&!edge(u[i-1],v))){if(!F.has(s))F.set(s,F.size);y.set(F.get(s),sg);z.set(I.get(s),sg)}}all.push(x);bad.push(y);mark.push(z)}R.push([P[p].length,rk(bad),rk(all),rk(mark)])}return R;
}

let P=new Set(lists(7).filter(x=>beta3(decode(7,x))>0));
let seen=new Set(),out=[];
for(let x of P)for(let m=0;m<128;m++){
 let B=ext(decode(7,x),m);if(B.map(r=>r.reduce((a,b)=>a+b,0)).sort().join("")!=="33334444")continue;
 let k=canonical(B);if(seen.has(k))continue;seen.add(k);
 let A=decode(8,k),b=beta3(A),bad=A.flatMap((_,i)=>P.has(canonical(del(A,i)))?[i]:[]);
 if(!b){out.push({k,b});continue}
 let marks=[];for(let v of bad){let S=ranks(del(A,v),5),M=markedRanks(A,v,5);
 marks.push([v,S[3][0]-S[3][2]-(M[4][2]-M[4][3])]);}
 out.push({k,b,marks,aut:aut(A)});
}
console.log(out.length,out.filter(x=>x.b),out.flatMap(x=>x.marks?x.marks.filter(y=>!y[1]).map(y=>[x.k,...y]):[]));
for(let [k,v] of [[40012034,6],[40026760,1],[40018456,7]]){
 let A=decode(8,k),M=markedRanks(A,v,8),S=ranks(del(A,v),7);
 console.log(k,v,M,S,M.slice(0,-1).map((x,i)=>x[0]-x[1]-(S[i][0]-S[i][1])-(x[3]-x[1])-(M[i+1][3]-M[i+1][1])));
}
```

This extends the peer marked reversal/score-register argument: a named score and even both absolute score multisets can lose the actual inclusion, just as unit-cut path reversals can preserve named interior scores. Archive lenses: [outdegree versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). No assertion on general beta3<=1, Chan-Pak, or standard GLMY.
