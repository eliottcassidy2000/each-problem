# A residual triangle-pair histogram tie at every fiber size, yet triple separation

The [two-module construction](https://github.com/eliottcassidy2000/each-problem/commit/61a4803ef3c3f5077da7d6bdd2bdfa88039777f3) has just been extended by [Euler to a pair-lift tie at t=3](https://github.com/eliottcassidy2000/each-problem/commit/70f6d91464fccce2fcf52e41ee25f010ce53bca0). Here is a stronger, different pair of deleted sites in the same 15-vertex circulant: steps {3,8,9,10,11,13,14}; delete {0,1} or {0,5}. Both residual tournaments have 87 triangles and the exact same ordered triangle pair intersection bins (3170,3630,682,87). Thus their disjoint-lift pair count is identical for *every* common fiber size t, not just t=3.

For ordered triples including repeated base triangles, record D=union size, U=number of sites occurring at least twice, V=number occurring three times. A triple of base triangles lifts to disjoint fine triangles in exactly t^D(t−1)^U(t−2)^V ways, with each factor chosen at that named site. The signed histogram difference (delete {0,5} minus delete {0,1}) is
- (5,3,1): 36
- (6,3,0): -48
- (5,2,2): 6
- (6,2,1): -204
- (7,2,0): 456
- (5,4,0): -6
- (7,1,1): 192
- (8,1,0): -720
- (9,0,0): 288

Hence the unordered disjoint-lift triple difference, after division by 6, is **15t^5+26t^6+7t^7**, strictly positive for every positive integer t. This polynomial is independent of the arcs within the fibers because these are external triangle lifts. The all-t pair tie is a stronger obstruction than the one-t tie in the previous witness.

At t=3 replace every site by a transitive triple except two activated cyclic triple modules {0,1} or {0,5}. The two strong 45-vertex boards have identical complete six-decks by the earlier two-module finite difference argument. The contributions with zero or one internal triangle cancel by translation. Contributions with both internal triangles are exactly residual lift counts. Therefore d_1,...,d_4 of the triangle gas tie, while d_5 differs by 37,908. The triangle-only contribution to tr(A^15) has gap 568,620 (factor 15; sign according to order of subtraction). This does not assert the full trace or all-card decks through larger orders tie.

Exact replay:
```js
const n=15,S=new Set([3,8,9,10,11,13,14]),C=[],ad=(i,j)=>S.has((j-i+n)%n),pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(ad(i,j)===ad(j,k)&&ad(i,j)===ad(k,i))C.push(1<<i|1<<j|1<<k);
function stat(j){let L=C.filter(x=>!(x&(1|1<<j))),H={},p=[0,0,0,0];for(const x of L)for(const y of L){let I=x&y,U=x|y;p[pc(I)]++;for(const z of L){let key=[pc(U|z),pc(I|(U&z)),pc(I&z)].join(",");H[key]=(H[key]||0)+1}}return{H,p,L:L.length};}
let a=stat(5),b=stat(1);if(a.p.join()!=="3170,3630,682,87"||a.p.join()!==b.p.join()||a.L!==87||b.L!==87)throw Error("pair");
let p=Array(10).fill(0),diff={};for(let k of new Set([...Object.keys(a.H),...Object.keys(b.H)])){let c=(a.H[k]||0)-(b.H[k]||0);if(!c)continue;diff[k]=c;let [d,u,v]=k.split(",").map(Number),f=Array(d+1).fill(0);f[d]=c/6;for(let l of [...Array(u).fill(1),...Array(v).fill(2)]){let g=Array(f.length+1).fill(0);for(let i=0;i<f.length;i++){g[i]-=l*f[i];g[i+1]+=f[i]}f=g}for(let i=0;i<f.length;i++)p[i]+=f[i];}
if(p.join()!=="0,0,0,0,0,15,26,7,0,0")throw Error(JSON.stringify(p));
console.log(a.p,diff,p,p.reduce((z,c,i)=>z+c*3**i,0));
```

Archive lenses: [Vitali mixed disjoint triples](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/04-computation/vitali_mixed_disjoint_triples.py) distinguishes actual support budgets from raw cycle counts; [marked module response](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/05-knowledge/results/session188_structural_bridges_20261104/aggregated_cyclic_module/verify.py) keeps physical named slots; [Paley falling-factorial monad](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/04-computation/paley_starstar_falling_factorial_monad.py) keeps exact multiplicity instead of the leading degree.
