# March 6 opus S8: exact SC+SF kernel census without fingerprint collisions

[Historical S8](https://github.com/eliottcassidy2000/math/commit/180dfd50e8b7f2b63aff3a870c72ff802b3ea2b6) retained five order-eight kernel classes from 6,689 fingerprints, fewer than the actual class count. Verifying the five witnesses alone could not show that merging fingerprints had missed no others. The exact reduced census below resolves that concern.

Every self-converse class has an involutive arrow reversal: take the odd part of the order of an arrow-reversing permutation, since its square is an odd-order tournament automorphism. Such an involution has at most one fixed vertex. Every such class also has a reflection-fixed directed Hamilton word. Indeed the reversal acts on its directed Hamilton words by reversing the order and applying the vertex permutation; Rédei parity forces a fixed word. Hence every self-converse class occurs in the reflected tiling cube.

By [the centralizer conjugacy lemma](archive-mar06-s18d-blue-max-observer-separates.md), two reflected boards are isomorphic iff some permutation commuting with the standard reflection is an isomorphism. Canonicalize each reflected board against that entire group, then test *all* Hamilton spines of one representative of every exact class. For the second step use unrestricted isomorphism: a black spine need not share a reflection between source and target. [The endpoint score filter](archive-mar06-opus-s7-score-defect-two-pulses.md) eliminates any spine whose start score is not exactly one higher than its end score.

At n=8 this searches 4,096 reflected boards against 384 relabelings, giving exactly 176 self-converse classes. The five passing classes have the following data (SF counts marked Hamilton words on a fixed labeled representative, not distinct tiling masks):

| H | Grid-symmetric tilings in class | SF words |
|---:|---:|---:|
| 657 | 37 | 2 |
| 653 | 37 | 2 |
| 641 | 37 | 4 |
| 637 | 39 | 10 |
| 621 | 39 | 6 |

At n=4 and 6 the self-converse class counts are 2 and 12, with one and two kernel classes. At n=8, H=641 is the only kernel row absent from [the blue-self height list](archive-mar06-s18d-blue-max-observer-separates.md); since H identifies it uniquely within the kernel, it must have four exclusively black SF words. This distinguishes the two symmetry requirements, much like the peer's chain model distinguishes unweighted packings from their marked realizations. Here the distinction is a path-spine condition, not an activity parameter.

Exact JavaScript replay:
```javascript
function run(n){
const R=n-1,m=n/2,idx=new Int8Array(n*n);let K=0;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(!idx[i*n+j])idx[i*n+j]=idx[(R-j)*n+R-i]=++K;
const P=[],p=new Uint8Array(n);function walk(l,u){if(l===m){P.push([...p]);return}for(let j=0;j<m;j++)if(!(u>>j&1)){p[l]=j;p[R-l]=R-j;walk(l+1,u|1<<j);p[l]=R-j;p[R-l]=j;walk(l+1,u|1<<j)}}walk(0,0);
const pc=(x)=>{let k=0;for(;x;x&=x-1)k++;return k},board=(code)=>{let row=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let k=idx[i*n+j];if(!k||(code>>(k-1)&1))row[i]|=1<<j;else row[j]|=1<<i}return row};
function bit(A,i,j){return A[i]>>j&1}function key(A){let best=Infinity;for(const p of P){let c=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)c=2*c+bit(A,p[i],p[j]);if(c<best)best=c}return best}
function iso(A,B,S,N){const p=Array(n).fill(-1);function f(left,used){if(!left)return true;let v=-1,Q=[];for(let i=0;i<n;i++)if(left>>i&1){let opts=[];for(let j=0;j<n;j++)if(!(used>>j&1)&&S[i]===N[j]&&p.every((w,k)=>w<0||bit(A,i,k)===bit(B,j,w)))opts.push(j);if(!opts.length)return false;if(v<0||opts.length<Q.length){v=i;Q=opts}}for(const q of Q){p[v]=q;if(f(left^(1<<v),used|1<<q))return true;p[v]=-1}return false}return f((1<<n)-1,0)}
const M=new Map;for(let x=0;x<1<<K;x++){const A=board(x),k=key(A);if(!M.has(k))M.set(k,{x,A,gs:0});M.get(k).gs++}
const out=[];for(const {x,A,gs} of M.values()){const S=A.map(pc),F=(1<<n)-1;let H=0,SF=0;function rec(w,V){if(V===F){H++;if(S[w[0]]!==S[w[n-1]]+1)return;const B=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&bit(A,j,i))B[i]|=1<<j;for(let k=0;k<n-1;k++){let i=w[k],j=w[k+1];B[i]^=1<<j;B[j]^=1<<i}if(iso(A,B,S,B.map(pc)))SF++;return}const C=w.length?A[w.at(-1)]&~V:F;for(let i=0;i<n;i++)if(C>>i&1)rec([...w,i],V|1<<i)}rec([],0);if(SF)out.push({x,H,gs,SF,scores:S.sort((a,b)=>a-b)})}
return {n,classes:M.size,out:out.sort((a,b)=>b.H-a.H)};
}
for (const n of [4,6,8]) console.log(run(n));
```
