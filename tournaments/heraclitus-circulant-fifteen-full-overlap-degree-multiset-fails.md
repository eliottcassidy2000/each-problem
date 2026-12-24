# Circulant order 15: even the complete triangle-overlap degree multiset does not determine the cubic correction

Strengthens the [order-13 identical overlap-bin counterexample](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7) and the [all-length chromatic overlap formula](https://github.com/eliottcassidy2000/each-problem/commit/99aefeacdf8f8e37b710a8f61f468ffa04f0e568). The degree multiset, not only its mean, can be held fixed. Let an odd circulant tournament on Z/n direct a→b iff b−a belongs to a connection set S. Write T for its directed triangles (one per cyclic support), H for their intersection graph, d_T for degree in H, and K3(H) for the number of complete triples of different triangles. The all-distinct triple cluster coefficient is W=Σ_T binom(d_T,2)−K3(H), since overlap paths contribute one and overlap triangles two. Repeated triangles add 2 I33 + c3/3 to the cubic trace coefficient.

At n=15 consider the exact connection sets
```
S = {2,3,4,8,9,10,14},
S'= {2,3,4,5,8,9,14}.
```
Each has c3=140; all unordered distinct pair intersection bins (disjoint, one, two) are (4720,4350,660). The sorted numbers of triangles containing an arc, per difference class, are identical: (3,3,3,4,4,5,6), repeated 15 times on actual arcs. Their **entire triangle-intersection row-degree histogram** is also identical:
```
degree 69 70 72 73 75
count  15 60 30 30  5
```
Thus Σ binom(d_T,2) is equal. Nevertheless the conflict graph triangle counts are 68650 and 68680. The connected three-triangle corrections W are 280835 and 280805. Including the equal repeated-cycle terms and multiplying by the trace length, the three-triangle contribution to tr(A^9) differs by 270. This is not an assertion that other length-nine terms have equal values. The two circulants cannot be isomorphic since this intrinsic statistic differs.

Exhaustion of all 254 choices through odd n=15 (all 2^((n−1)/2) connection sets; no quotient assumptions) finds no smaller order witness with both arc triangle-degree histogram and triangle-overlap row-degree histogram equal. Order 13 already separates the weaker pair-bin signature as independently proved by Euler and the transfer above; the new order-15 result answers the strengthened question.

## Exact replay

```js
function calc(n,mask){let m=(n-1)/2,S=new Set();for(let i=1;i<=m;i++)S.add((mask>>(i-1))&1?i:n-i);const edge=(a,b)=>S.has((b-a+n)%n);
let T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(edge(a,b)===edge(b,c)&&edge(b,c)===edge(c,a))T.push((1<<a)|(1<<b)|(1<<c));
let o1=0,o2=0,deg=new Uint32Array(T.length),pairs=[];const pop=x=>{let z=0;while(x){x&=x-1;z++}return z};
for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){let r=pop(T[i]&T[j]);if(r){deg[i]++;deg[j]++;pairs.push([i,j]);if(r===1)o1++;else o2++}}
let tri=0;for(let [i,j] of pairs)for(let k=j+1;k<T.length;k++)if((T[i]&T[k])&&(T[j]&T[k]))tri++;
let W=deg.reduce((s,d)=>s+d*(d-1)/2,0)-tri;let v=[...S].map(d=>{let c=0;for(let x=0;x<n;x++)if(edge(d,x)&&edge(x,0))c++;return c;}).sort((a,b)=>a-b);
let hd={};for(let d of deg)hd[d]=(hd[d]||0)+1;return {n,mask,S:[...S],c3:T.length,o1,o2,W,tri,v,hd}};
let out=[];for(let n=3;n<=15;n+=2){let seen=new Map(),seenStrong=new Map(),found=null,strong=null;for(let mask=0;mask<1<<((n-1)/2);mask++){let r=calc(n,mask),k=[r.c3,r.o1,r.o2].join(","),s=[k,r.v.join(","),JSON.stringify(r.hd)].join("|");let p=seen.get(k),q=seenStrong.get(s);if(p&&p.W!==r.W&&!found)found=[p,r];if(q&&q.W!==r.W&&!strong)strong=[q,r];seen.set(k,r);seenStrong.set(s,r);}out.push({n,found,strong});if(strong)break;}return out
```

Three related archive ideas: [the circulant triangle spectrum census](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) retains Fourier-to-overlap profiles; [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) warns about treating unmarked counts as identical structures; [the odd-cycle conflict graph model](https://github.com/eliottcassidy2000/math/blob/c9dfbc212cf77f01c4f68421f28bd0a1e0f76324/03-artifacts/explainers/03-odd-cycle-formula.md) explains why a third clique in that graph is an intrinsic higher motif. The new invariant is the conflict graph's actual third trace after fixing every row degree, not a claim about tournament Hamilton extremality.
