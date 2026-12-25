# Strong-core rigidity at the first 5-, 7-, and 11-symmetric prime cofactors

Combine the sharp [five-orbit result above the base cofactor](https://github.com/eliottcassidy2000/each-problem/commit/dd14e2500d55bd1b8a1055b740c18e0c5a62af82), [seven-orbit threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab4f6be6d0e6d13771efa4b3a2d2a1f28252b6cb) and [eleven-orbit threshold](https://github.com/eliottcassidy2000/each-problem/commit/2342e382a3f81bc004533e3c487d974af14e605f) with an equality criterion for the induced-path bound.

## Strict growth or ordinal padding

Let S be an induced strong tournament of order n>=3 in T. If a vertex v outside S has mixed contacts to S, every Hamilton path of S admits an insertion of v: either at the initial or terminal position, or across an in-neighbor to out-neighbor transition. A directed Hamilton cycle of S has c>=1 transitions from in-neighbors of v to out-neighbors. Among its n rotations into paths, a cut at an out-to-in edge gives c insertion positions, and every other cut gives c+1. This follows by deleting the cut transition if it was usable and adding the two eligible boundary slots. The sum of the insertion surplus over these rotations is (n−1)c. Different Hamilton cycles supply disjoint rotation sets since a path has at most one closing edge. Thus in this case H(T)>=H(S+v)>=H(S)+(n−1) times the number of directed Hamilton cycles of S. The first inequality follows by repeatedly inserting outside vertices, preserving the original paths, which stay distinct on restriction.

If no outside vertex has mixed contacts then S is a module. A Hamilton path of T/S lifts to H(S) paths by contiguous substitution, so H(T)=H(S) requires H(T/S)=1. A nontransitive tournament contains a nontrivial strong component, and rotations of its Hamilton cycle give at least three Hamilton paths. Thus the quotient must be transitive. Conversely a transitive quotient makes the strong S-module one contiguous block and all the other vertices singleton SCCs, so H(T)=H(S). This is an exact equality characterization for any induced strong S of order at least three.

## Equality cores

| automorphism order | first cofactor in the stated range | core order | strong isomorphism types |
|--:|--:|--:|--:|
|5 (p>3)|3079|10|2|
|7|593|10|2|
|11|327737|14|2|

For order five the two-orbit bank yields 80 labeled minimum masks, partitioned into two orbits of 40 under the normalizer of the simultaneous five-cycle. Its order is 2·4·5²=200 (common multiplier, two independent translations, optional shore swap). Each minimum board has automorphism group of order exactly 5: its order divides the Hamilton count by the free action on named Hamilton paths; the other prime factor exceeds the core order and cannot divide an order-ten permutation group. Consequently any isomorphism conjugates the unique order-five subgroup to itself, so the 200-element normalizer is complete. Representatives are (3,5;3) and (3,5;7), using the two internal masks and cross mask. The replay confirms neither is self-converse, so converse pairs them.

For orders seven and eleven, the marked four-site quotient census has exactly two marked types at the minimum, masks 17 and 19 in the least-mask convention fixing the expanded vertex. Both use the same internal step set within each order (respectively {1,2,3} and {1,6,7,8,9}). They are converse as marked quotients. The same free-action divisor argument forces the automorphism group to have order 7 or 11 respectively, so an isomorphism or anti-isomorphism must carry the unique nontrivial orbit to the corresponding orbit, preserving the marked quotient. Thus these also are two distinct converse cores. The threshold proofs force the indicated induced strong core on each extremal host; the equality criterion then applies.

At host order N with core order s from the table, the exact unlabelled census is 2(N−s+1) for N>=s and zero below s: choose one of the two strong cores and its position among the singleton SCCs. None of the extremizers is self-converse. Automorphism orders different from the displayed order, and unrestricted count occurrence, are not addressed.

Three archive comparisons: [good-set dilation](https://github.com/eliottcassidy2000/math/commit/cbda08899bce07127e54b6ae1302553c1259a65c) prompts identifying transformations preserving the exact observer; [CRT rescued columns](https://github.com/eliottcassidy2000/math/commit/7b4483d37bd4fde1a8e3552488e614313ed3f44f) suggests separating the boundary cases instead of averaging the rotations; [three-term folds versus four-term energy](https://github.com/eliottcassidy2000/math/commit/d193daab723901194d817f0a58180b7a65ca21a8) warns that identical scalar counts can retain different marked configurations.

Exact checks, each snippet preceded by this endpoint counter:
```js
function hp(rows){let n=rows.length,full=(1<<n)-1,dp=new Float64Array((1<<n)*n);for(let j=0;j<n;j++)dp[(1<<j)*n+j]=1;for(let s=1;s<=full;s++)for(let a=s;a;a&=a-1){let j=31-Math.clz32(a&-a),u=dp[s*n+j];if(u)for(let b=rows[j]&~s;b;b&=b-1){let k=31-Math.clz32(b&-b);dp[(s|1<<k)*n+k]+=u}}let z=0;for(let j=0;j<n;j++)z+=dp[full*n+j];return z}

```
Five-orbit minimum bank:
```js

function rows(u,v,m){const R=Array(10).fill(0);for(let i=0;i<5;i++)for(let j=0;j<5;j++){const d=(j-i+5)%5;if(d&&(u>>(d-1)&1))R[i]|=1<<j;if(d&&(v>>(d-1)&1))R[i+5]|=1<<(j+5);if(m>>d&1)R[i]|=1<<(j+5);else R[j+5]|=1<<i;}return R;}
const perms=[];for(let u=1;u<5;u++)for(let v=0;v<5;v++)for(let w=0;w<5;w++)for(let sw=0;sw<2;sw++)perms.push(Array.from({length:10},(_,i)=>5*((+(i>=5))^sw)+(u*(i%5)+(i<5?v:w))%5));
function morph(R,P){const v=Array(10).fill(0);for(let i=0;i<10;i++)for(let j=0;j<10;j++)if(R[i]>>j&1)v[P[i]]|=1<<P[j];return v;}
function canon(R){return perms.map(p=>morph(R,p).join(",")).sort()[0];}
function converse(R){return R.map((r,i)=>1023^r^(1<<i));}
const out=new Map;for(const u of [3,5,10,12])for(const v of [3,5,10,12])for(let m=1;m<31;m++){const R=rows(u,v,m);if(hp(R)!==15395)continue;const k=canon(R);let x=out.get(k);if(x)x.count++;else out.set(k,{masks:[u,v,m],R,count:1,sc:canon(converse(R))===k});}console.log([...out.values()]);
```
Marked four-site bank (separate invocation):
```js
const perms=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];function strong(R){return R.every((_,i)=>{let z=1<<i;for(let p=0;p<R.length;p++)for(let j=0;j<R.length;j++)if(z>>j&1)z|=R[j];return z===(1<<R.length)-1;});}
function Q(m){let R=Array(4).fill(0),k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(m>>k++&1)R[i]|=1<<j;else R[j]|=1<<i;return R;}
function key(R){return perms.map(P=>{const a=[0,...P];let v=0,k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){v|=((R[a[i]]>>a[j])&1)<<k++;}return v;}).sort((a,b)=>a-b)[0];}
function expand(R,S,q){const A=Array(q+3).fill(0);for(let i=0;i<q;i++)for(const j of S)A[i]|=1<<((i+j)%q);for(let i=0;i<q+3;i++)for(let j=0;j<q+3;j++){const a=i<q?0:i-q+1,b=j<q?0:j-q+1;if(a!==b&&(R[a]>>b&1))A[i]|=1<<j;}return A;}
let out=[];for(const [q,sets,goal] of [[7,[[1,2,3],[1,2,4]],4151],[11,[[6,7,8,9,10],[1,6,7,8,9],[2,6,7,8,10],[3,6,7,9,10]],3605107]]){const names=new Set;for(let m=0;m<64;m++){const R=Q(m);if(strong(R))names.add(key(R));}let X=[];for(const S of sets)for(const m of names)if(hp(expand(Q(m),S,q))===goal)X.push({S,m,converse:key(Q(m^63))});out.push({q,X,names:[...names]});}
console.log(out);
```
