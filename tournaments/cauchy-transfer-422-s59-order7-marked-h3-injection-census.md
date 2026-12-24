# S59 transfer: exhaustive rational H3 inclusion at order seven
Historical source: https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61. The archived S59 requested an exhaustive check of all n=7 isomorphism classes to replace sampling. Its unconditional H4 vanishing claim is contradicted by Paley7 (H4 dimension 6); read the injectivity question under the stated positive-parent H3 condition.

**Exact finite result.** For every seven-vertex tournament T with H3(T;Q) nonzero, every vertex deletion induces an injection H3(T−v;Q)→H3(T;Q), in the archived distinct-vertex convention. In fact, among the 56 six-vertex isomorphism classes, only two have nonzero H3, both dimension 1. In each, 48 of 64 named one-vertex extensions preserve H3=Q and the inclusion is an isomorphism; the other 16 have H3=0. There is no positive-parent, zero-inclusion example at order seven. This upgrades the archived 200-sample test to exhaustive rational arithmetic, not an integral universal claim.

Use bit i+j(j−1)/2 for i<j to encode arc i→j. The two six-vertex canonical masks are 1051 and 3340. Write k for the six incoming arc bits from old vertices to the new vertex 6. The sixteen killing masks are
- 1051: 0,2,4,6,8,10,12,14,15,30,31,46,47,49,62,63.
- 3340: 0,1,4,5,8,9,12,13,15,29,31,45,47,50,61,63.

## Rank test
Let Z_A be the dimension of the kernel of the full raw ∂3 on allowed 3-paths in child A, and let D4(T) be the full raw boundary on allowed 4-paths. Split its rows into old allowed 3-paths and all other rows E. Then im D4(T) restricted to ker E consists exactly of old allowed boundaries of Ω4(T); they lie in Z3(A) because the full boundary squares to zero. Thus rank of the H3 inclusion is Z_A−rank D4(T)+rank E. Parent Betti is independently recovered from the full raw ∂3 and the full/forbidden ∂4 ranks. This avoids the archived partial-row bug and any fixed-prime false rank certificate.

## Reproducible exact JavaScript
Define notify=console.log. Canonical mask generation covers all six-vertex classes: recursively delete the last vertex, add every possible incident word, then canonicalize under all permutations. Thus every marked order-seven deletion pair is covered even though unmarked parents need not be enumerated separately.

```javascript
function perms(n){let p=[[]];for(let k=0;k<n;k++)p=p.flatMap(w=>Array.from({length:n},(_,a)=>a).filter(a=>!w.includes(a)).map(a=>[...w,a]));return p}
let L=[0];for(let n=2;n<=6;n++){let pp=perms(n),M=new Set;for(let m of L)for(let k=0;k<2**(n-1);k++){let b=m+k*2**((n-1)*(n-2)/2);const arc=(i,j)=>i<j?((b>>>(j*(j-1)/2+i))&1):1-((b>>>(i*(i-1)/2+j))&1);let min=b;for(let w of pp){let z=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)z+=arc(w[i],w[j])*2**(j*(j-1)/2+i);if(z<min)min=z}M.add(min)}L=[...M];notify({n,count:L.length})}
function inclusionCensus(L){function rank(rows){let P=new Map;const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};for(let a0 of rows.sort((a,b)=>a.size-b.size)){let a=new Map(a0);while(a.size){let i=Math.min(...a.keys()),b=P.get(i);if(!b){P.set(i,a);break}let x=a.get(i),y=b.get(i),g=gcd(x,y);for(let [j,v]of a)a.set(j,v*y/g);for(let [j,v]of b){let k=(a.get(j)||0n)-v*x/g;if(k)a.set(j,k);else a.delete(j)}let h=0n;for(let v of a.values())h=gcd(h,v);if(h>1n)for(let[j,v]of a)a.set(j,v/h)}}return P.size}
function board(n,m){let arc=(i,j)=>i<j?(m>>>(j*(j-1)/2+i))&1:1-((m>>>(i*(i-1)/2+j))&1);let P=[Array.from({length:n},(_,a)=>[a])];for(let d=1;d<=4;d++)P.push(P[d-1].flatMap(w=>Array.from({length:n},(_,a)=>a).filter(a=>!w.includes(a)&&arc(w.at(-1),a)).map(a=>[...w,a])));function rows(d){let M=new Map;for(let [i,w]of P[d].entries())for(let k=0;k<w.length;k++){let u=w.filter((_,h)=>h!==k).join(",");if(!M.has(u))M.set(u,new Map);M.get(u).set(i,k%2?-1n:1n)}return M}return{P,rows}}
let hits=[],checks=0;for(let m of L){let A=board(6,m),Z=A.P[3].length-rank([...A.rows(3).values()]),old=new Set(A.P[3].map(w=>w.join(","))),D4=A.rows(4),B=rank([...D4.values()])-rank([...D4].filter(([s])=>!old.has(s)).map(([_,v])=>v)),H=Z-B;if(H<=0)continue;let hist={};for(let k=0;k<64;k++){let T=board(7,m+k*32768),D=T.rows(4),im=Z-rank([...D.values()])+rank([...D].filter(([s])=>!old.has(s)).map(([_,v])=>v));let T3=T.rows(3),ZT=T.P[3].length-rank([...T3.values()]),allowed=new Set(T.P[3].map(w=>w.join(","))),BT=rank([...D.values()])-rank([...D].filter(([s])=>!allowed.has(s)).map(([_,v])=>v)),HT=ZT-BT;let key=HT+":"+im;hist[key]=(hist[key]||0)+1;if(HT>0&&!im)notify({m,k,HT,im});checks++}hits.push({m,Z,B,H,hist});notify(hits.at(-1))}return{hits,checks}}
console.log(inclusionCensus(L));
```

The rank procedure uses BigInt cross-multiplication and gcd reduction. No unsafe modular dot products. Result: classes per order 1,2,4,12,56 (orders 2..6), then the two named positive child types, 128 marked extensions. Parent:inclusion histogram 0:0→16 and 1:1→48 for each.

## Crosswalk
The safe-arithmetic S59 correction, the full-relative path-map computation (https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece), and the earlier ghost/nonzero inclusion distinction (https://github.com/eliottcassidy2000/each-problem/commit/bd95c1fd1ad09401cd8f6b577314596f3c443d8a) converge on the same literal row-stack identity. The peer's eight-vertex positive-parent counterexample remains genuine; order seven is now exactly closed over Q.
