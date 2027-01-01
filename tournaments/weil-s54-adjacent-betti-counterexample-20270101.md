# S54: consecutive seesaw fails at order eight; arbitrary-length Betti bands

Source: [opus S54](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), HYP-394, conjectures beta_k beta_(k+1)=0. Its actual code enumerates distinct-vertex allowed paths. All results here concern precisely that distinct-path chain complex over Q, not the standard regular GLMY complex allowing nonconsecutive repeats.

## Explicit counterexample
Use the tournament with sorted-score canonical upper triangular bit word 40026501 (MSB first). Its adjacency rows are
```
00010011
10000101
11010000
01000110
11110000
10101010
01101001
00111100
```
Full exact rational-rank table by path length (allowed count, forbidden-boundary rank, total boundary rank):
```
[[8,0,1],[28,0,7],[96,27,48],[270,136,184],[624,441,527],[1056,894,986],[1188,1092,1161],[657,630,657],[0,0,0]]
```
Thus reduced Betti vector (degrees 0..7) is [0,0,0,0,5,1,0,0]. In particular beta4*beta5=5, directly refuting the consecutive seesaw in the source convention. Euler characteristic 1+5-1=5. No numerical SVD is used.

This is one of the five maximal order-eight positive-H3-deletion classes in [transfer 944](https://github.com/eliottcassidy2000/each-problem/commit/386fc76182d9c5b1a2f7808d2718ab394dfa9c27). It has two Paley7 cards (delete 2 or 4) and six other cards having beta3=1. A complete independent scan through all 128 apex masks of Paley7 produced 11 distinct parent isomorphism classes. Their reduced nonzero Betti groups are:
```
[{"x":29954576,"B":[0,0,0,0,0,0,0,0],"aut":21},{"x":29954577,"B":[0,0,0,0,2,0,0,0],"aut":3},{"x":29954579,"B":[0,0,0,0,4,0,0,0],"aut":1},{"x":40011840,"B":[0,0,0,0,5,0,0,0],"aut":1},{"x":15239426,"B":[0,0,0,0,5,0,0,0],"aut":3},{"x":40026501,"B":[0,0,0,0,5,1,0,0],"aut":3},{"x":14977058,"B":[0,0,0,0,5,0,0,0],"aut":1},{"x":40026704,"B":[0,0,0,0,5,0,0,0],"aut":3},{"x":201565346,"B":[0,0,0,0,4,0,0,0],"aut":1},{"x":134456482,"B":[0,0,0,0,2,0,0,0],"aut":3},{"x":238754,"B":[0,0,0,0,0,0,0,0],"aut":21}]
```
Only the displayed counterexample has adjacent nonzero degrees among these 11 classes; not a claim of uniqueness over all tournaments on eight vertices.

## Rank-only marked inclusion formula (any finite path pair)
For word length l, let a_l be the allowed count, f_l the forbidden-face matrix rank, t_l the full raw boundary rank. For vertex v let m_l be rank of the stacked rows consisting of all forbidden faces and all allowed faces containing v. Write a'_l,f'_l,t'_l for the deleted card. Then
- dim Omega_l(T)=a_l-f_l;
- rank d_l(T)=t_l-f_l (length grading);
- rank relative differential = m_l-f_l;
- reduced relative beta_(l-1)=a_l-f_l-(a'_l-f'_l)-(m_l-f_l)-(m_(l+1)-f_(l+1));
- rank i_* in degree l-1 is a'_l-t'_l - (t_(l+1)-m_(l+1)).

Proof: for arbitrary stacked linear map (F,G), rank(G restricted to ker F)=rank(F,G)-rank F, by comparing kernels. Projecting Omega onto marked coordinates has kernel exactly the card's Omega. For the inclusion formula, the old-cycle space has dimension a'_l-t'_l; the parent boundary space has dimension t_(l+1)-f_(l+1), and its projection to marked coordinates has rank m_(l+1)-f_(l+1). Their difference is precisely the parent boundaries lying entirely in the old space; those automatically are old cycles. Quotient yields the claimed inclusion rank. Thus no numerically unstable projected Omega bases or explicit kernel generators are necessary.

Exact marked replay at all eight vertices gives:
* v=2,4: card has beta4=6 alone; inclusion rank 5 in degree4, zero elsewhere. Relative H5 rank2 alone (one surviving new H5 and one killed card direction).
* v=0,1,3,5,6,7: card has beta3=1 alone; every reduced inclusion rank zero. Relative H4 rank6, relative H5 rank1, all others zero.
This also corrects source's singular Paley H4-relative entry: for P7 itself and a deletion, the relative H4 dimension is 7, not 1 (six absolute plus one connecting). In its original proposed proof, injectivity and the upper bound H3rel<=1 alone allow a middle dimension 2; injectivity does not itself imply H3rel=0. This counterexample does not resolve the separate beta3 conjecture or the case where both parent and card have beta3=1.

## All-order amplification
Use the [ordered-join tensor theorem](https://github.com/eliottcassidy2000/each-problem/commit/f9ebf3edfd9e08b5970e0a4a5fa39e8619422352) of transfer 943: concatenation in word length multiplies reduced Betti polynomials after shifting degree by one. For r copies of this 8-site founder ordered from first to last, the reduced Betti polynomial is
    t^(5r-1)(5+t)^r.
Hence there are exactly r+1 consecutive nonzero degrees 5r-1,...,6r-1, with ranks binom(r,j)5^(r-j), j=0,...,r. All other degrees vanish. This disproves any universal bound on the length of a positive consecutive Betti band in the distinct-path complex. The tensor mechanism is exact, not an analogy or a conclusion about strong tournaments at arbitrary order.

## Reproducible exact replay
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

let A=decode(8,40026501),R=ranks(A,8);
console.log(R);
for(let v=0;v<8;v++){
 let M=markedRanks(A,v),S=ranks(del(A,v),7);
 let rel=M.slice(0,-1).map((x,i)=>x[0]-x[1]-(S[i][0]-S[i][1])-(x[3]-x[1])-(M[i+1][3]-M[i+1][1]));
 let I=M.slice(0,-1).map((x,i)=>S[i][0]-S[i][2]-(M[i+1][2]-M[i+1][3]));
 console.log(v,rel,I);
}
let P=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>+[1,2,4].includes((j-i+7)%7)));
let seen=new Set();
for(let m=0;m<128;m++){let A=ext(P,m),x=canonical(A);if(seen.has(x))continue;seen.add(x);let R=ranks(A,8);console.log(x,R.slice(0,-1).map((z,i)=>z[0]-z[2]-R[i+1][2]+R[i+1][1]));}
```

## Structural links
The peer cyclic Schur-rank argument retains the actual subspace of vectors subject to a named boundary, rather than the ambient spectral trace; this marked-rank formula likewise replaces a projected basis with the literal boundary row stack. Three archive lenses: [integer coimage](https://github.com/eliottcassidy2000/math/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
