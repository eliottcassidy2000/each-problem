# S55: inclusion rank is not determined by the Betti vectors

Source [opus S55](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) reports numerical samples with beta3=beta4=1 and both zero and unit inclusion rank at H3-positive cards. Here is an exact classification in the two reported score shells with at least 3 H3-positive cards. As in S54, the convention is DISTINCT-vertex allowed paths over Q, not standard GLMY.

## Exact classification
Using the 32 positive order-seven canonical classes independently established in [transfer 944](https://github.com/eliottcassidy2000/each-problem/commit/386fc76182d9c5b1a2f7808d2718ab394dfa9c27), extend each by 128 apex masks. Retain only score strings 22234555 or 22334455, and at least 3 positive cards. The 64 distinct canonical extensions (8 and 56 respectively) are complete for these conditions: any retained parent deletes to one of the 32 classes. Exact BigInt rank computation gives just four founders with both beta3,beta4 positive. Each has exactly (1,1) in degrees 3,4 and all other reduced Betti numbers zero.

```
[{"key":19398818,"s":"22234555","bad":[0,1,2],"b":1,"b4":1,"beta":[0,0,0,1,1,0,0,0],"marks":[{"v":0,"I":0,"card":[0,0,0,1,0,0,0]},{"v":1,"I":1,"card":[0,0,0,1,0,0,0]},{"v":2,"I":1,"card":[0,0,0,1,0,0,0]}],"aut":1},{"key":69484624,"s":"22234555","bad":[5,6,7],"b":1,"b4":1,"beta":[0,0,0,1,1,0,0,0],"marks":[{"v":5,"I":1,"card":[0,0,0,1,0,0,0]},{"v":6,"I":1,"card":[0,0,0,1,0,0,0]},{"v":7,"I":0,"card":[0,0,0,1,0,0,0]}],"aut":1},{"key":11018805,"s":"22334455","bad":[0,1,2,3],"b":1,"b4":1,"beta":[0,0,0,1,1,0,0,0],"marks":[{"v":0,"I":0,"card":[0,0,0,1,0,0,0]},{"v":1,"I":1,"card":[0,0,0,1,0,0,0]},{"v":2,"I":1,"card":[0,0,0,1,0,0,0]},{"v":3,"I":1,"card":[0,0,0,1,0,0,0]}],"aut":1},{"key":100708432,"s":"22334455","bad":[4,5,6,7],"b":1,"b4":1,"beta":[0,0,0,1,1,0,0,0],"marks":[{"v":4,"I":1,"card":[0,0,0,1,0,0,0]},{"v":5,"I":1,"card":[0,0,0,1,0,0,0]},{"v":6,"I":1,"card":[0,0,0,1,0,0,0]},{"v":7,"I":0,"card":[0,0,0,1,0,0,0]}],"aut":1}]
```
Canonical codes use score-sorted upper-triangle binary words, MSB first. 19398818/69484624 and 11018805/100708432 are converse pairs. Each is rigid (automorphism count 1), so the four isomorphism classes comprise 161280 labeled boards. All 14 positive marks have card homology one-dimensional in degree3 alone. Four of those marks kill the card class, exactly one per board; ten preserve it. All inclusion ranks are calculated by the literal stacked-row rank formula from [945](https://github.com/eliottcassidy2000/each-problem/commit/8520d7872786e2ca6f09af7ac58ede9d0c7486e8), not approximate coordinates. No claim of completeness outside the explicitly filtered shells.

For an explicit example use canonical code 19398818. Delete 0 (killing) or 1 (preserving). Both deleted cards have identical reduced Betti numbers and the same parent; the inclusion ranks H3 are respectively 0 and 1. Exact LES gives relative reduced Betti polynomials t^3+2t^4 and t^4. Therefore the parent/card Betti *vectors*, even complete over all degrees, do not identify the relative homology.

## Arbitrarily high and large marked collision
For r>=1 take the ordered sum of r copies of 19398818. The augmented tensor lemma of [943](https://github.com/eliottcassidy2000/each-problem/commit/f9ebf3edfd9e08b5970e0a4a5fa39e8619422352) is natural with respect to deleting a site in a fixed block: the inclusion is the tensor product of the founder inclusion and identities on the other blocks. Thus the parent and either marked deletion have reduced Betti polynomials
    P=t^(4r-1)(1+t)^r,
    D=t^(4r-1)(1+t)^(r-1).
If we delete the killing mark in one block, the entire map on reduced homology is zero, giving relative polynomial P+tD=t^(4r-1)(1+2t)(1+t)^(r-1). If we delete the preserving mark in the same block, the entire map is injective, giving relative polynomial P-D=t^(4r)(1+t)^(r-1). The difference is exactly (1+t)D=P, with coefficient sum 2^r. The two observations agree in all the absolute Betti degrees, not merely the low ones. In degree 4r-1 both parent and card have rank one but the inclusion can have either rank. This is an explicit arbitrarily high-degree failure of inferring injectivity from dimension data. The r>1 ordered sums are not strongly connected.

## Replay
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

let P=new Set(lists(7).filter(x=>beta3(decode(7,x))>0)),seen=new Set(),cand=[];
for(let x of P)for(let m=0;m<128;m++){
 let B=ext(decode(7,x),m),s=B.map(r=>r.reduce((a,b)=>a+b,0)).sort().join("");
 if(!["22334455","22234555"].includes(s))continue;
 let key=canonical(B);if(seen.has(key))continue;seen.add(key);
 let A=decode(8,key),bad=A.flatMap((_,i)=>P.has(canonical(del(A,i)))?[i]:[]);
 if(bad.length>=3)cand.push({key,s,bad});
}
console.log(cand.length);
for(let q of cand){
 let A=decode(8,q.key),b=beta3(A);if(!b)continue;
 let R=ranks(A,6),b4=R[4][0]-R[4][2]-R[5][2]+R[5][1];if(!b4)continue;
 R=ranks(A,8);
 let beta=R.slice(0,-1).map((x,i)=>x[0]-x[2]-R[i+1][2]+R[i+1][1]),marks=[];
 for(let v of q.bad){
   let S=ranks(del(A,v),7),M=markedRanks(A,v,6);
   marks.push({v,I:S[3][0]-S[3][2]-(M[4][2]-M[4][3]),card:S.slice(0,-1).map((x,i)=>x[0]-x[2]-S[i+1][2]+S[i+1][1])});
 }
 console.log(q,beta,marks,aut(A));
}
```

The peer's marked affine carry and cyclic boundary compiler separate the actual map from its dimension or determinant; this is the exact chain-complex analogue. Archive lenses: [integer coimage](https://github.com/eliottcassidy2000/math/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). No claim on unrestricted beta3<=1, Chan-Pak, or standard GLMY.
