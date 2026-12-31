# Transfer 839 — all-order quadratic double-root classification and the true perspective count

Source [opus S15](https://github.com/eliottcassidy2000/math/commit/ef3dceba78e62e82f3705663b4032536eb57b922), actual THM-021, discriminant script and perspective tangent read. The elementary argument extends to every tournament with odd-cycle packing number at most two, independently of order. Its equality is completely characterized. The archive's n8 sampled minimum 9/8 misses actual equality, including a second type of repeated root.

## All-order scope and equality

Let I=1+a x+b x² with b>0 (exact degree two) be the independence polynomial of the conflict graph on literal directed odd cycles. In its complement G, edges mean vertex-disjoint cycles. G is triangle-free because no three-cycle pack exists by hypothesis. Mantel's theorem yields b≤a²/4, so I has two negative real roots. Equality holds iff G is a balanced complete bipartite graph: for each edge uv in a triangle-free graph deg(u)+deg(v)≤a, summing over edges gives sum deg²≤ab; Cauchy gives sum deg²≥4b²/a. Equality implies all degrees a/2 and each edge's two neighborhoods partition the vertices into independent sets of size a/2; every vertex has its full possible degree across. This also gives the real-root proof without separating 3-3 and 3-5 pairs.

**Theorem.** For any tournament of any order whose odd-cycle independence polynomial has degree exactly two, its discriminant is zero iff it has exactly two nonsingleton SCCs, each contains no disjoint pair of odd cycles, and both have the same total number c≥1 of directed odd cycles. Then I=(1+c x)², with double root −1/c.

Proof: each directed cycle lies in one SCC. Each nonsingleton SCC is strong and contains a cyclic triangle. Thus at most two such SCCs when the packing number is two. If there are two, neither has a disjoint pair; the polynomial is (1+c_1 x)(1+c_2 x), and equality is equivalent to c_1=c_2.

If instead there is one nonsingleton SCC, it contains an odd directed cycle meeting every other odd cycle, so the disjointness graph has an isolated vertex. This is incompatible with a balanced complete bipartite graph with b>0. To justify the spanning or near-spanning odd cycle without any additional theorem, start from a directed triangle in a strong tournament (a tournament with no triangle is transitive). Given any directed cycle of length 3≤k<n, if a vertex outside has both incoming and outgoing contacts to it, there is a consecutive pair allowing insertion, making length k+1. Otherwise every outside vertex either dominates the entire cycle (B) or is dominated by it (A). Strong connectivity forces both sides nonempty and an arc a→b with a∈A,b∈B; otherwise there is a nontrivial one-way cut. Replace any single cycle vertex by a,b, keeping its predecessor and successor, to obtain a directed (k+1)-cycle. This constructs all lengths 3..n, including the largest odd length (n or n−1), which must meet every cycle of length≥3. Singleton components carry none. This proves the theorem.

The theorem applies at arbitrary order even though real-rootedness at arbitrary degree is FALSE (transfer799). It does not assert every n≥9 has degree≥3, another misleading line in the source.

## Exact n≤8 census, correcting sampled equality

Exact canonical augmentation and independent literal cycle-count DP (fix minimum vertex, never break at the first cycle) give:
| n | ordinary classes | degree-two classes | discriminant-zero classes | labeled discriminant-zero boards |
|---:|---:|---:|---:|---:|
|6|56|25|1|80|
|7|456|386|3|1680|
|8|6880|6734|7|67200|

All n≤5 have degree≤1. At n6 the only type is C3 ordered with C3. At n7 all three positions of the singleton relative to C3,C3 are allowed. At n8 six orderings of C3,C3 and two singleton SCCs give I=(1+x)², each with automorphism group size 9; the seventh is the ordered sum of two strong four-vertex tournaments, each having exactly two cyclic triangles, giving I=(1+2x)². The strong four-vertex tournament is unique up to isomorphism (also verified by canonical augmentation at order4); its automorphism group is trivial. Thus count 6*8!/9+8!=67200. In particular the sampled 9/8 minimum at n8 is not the actual minimum. The exact type masks and coefficients are emitted by the replay below.

## Corrected perspective identity

A precise literal interpretation of the archive's "number of perspectives" is the number R_n of rooted tournament isomorphism classes on n sites (one marked vertex). Then
```
R_n = sum_(T ordinary order n) #vertex orbits Aut(T)
    = sum_(S ordinary order n−1) #subset orbits Aut(S).
```
The first identity is the definition; the second is a bijection: delete the root, retain the set of its outneighbors on the remainder, considered up to that remainder's automorphisms. Its inverse simply adjoins a new root with the prescribed orientation. Ordinary extension classes forget the root, so R_n has no general identity with a_(n+1).

Exact values R_3=4, R_4=12, R_5=48. On order3, transitive Aut=1 contributes eight subsets, cyclic C3 contributes four, giving R4=12. At order4, transitive and strong four-type have Aut=1, contribute 16 each; the two triangle-plus-singleton orders have C3 acting only on the triangle, contribute eight each, hence R5=48≠a6=56. The earlier matches 4 and12 were coincidences of the rooted/deleted chart, not a recurrence to the next ordinary order.

## Exact independent replay
```js
function count(A){let n=A.length,N=1<<n,all=N-1,pop=new Uint8Array(N),C=new Float64Array(N),H=new Float64Array(N*n);for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);for(let i=0;i<n;i++)H[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let w=H[s*n+i];for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])H[(s|1<<j)*n+j]+=w}let h=0;for(let i=0;i<n;i++)h+=H[all*n+i];
for(let i=0;i<n;i++){let P=new Float64Array(N*n);P[(1<<i)*n+i]=1;for(let s=1<<i;s<N;s+=1<<i)if(s>>i&1)for(let j=i;j<n;j++)if(s>>j&1){let w=P[s*n+j];if(pop[s]>=3&&pop[s]%2&&A[j][i])C[s]+=w;for(let k=i+1;k<n;k++)if(!(s>>k&1)&&A[j][k])P[(s|1<<k)*n+k]+=w}}
let P=Array.from({length:1+Math.floor(n/3)},()=>new Float64Array(N)),bad=0;P[0][0]=1;for(let s=1;s<N;s++){let l=s&-s;for(let j=0;j<P.length;j++)P[j][s]=P[j][s^l];for(let t=s;t;t=(t-1)&s)if((t&l)&&C[t])for(let j=1;j<P.length;j++)P[j][s]+=C[t]*P[j-1][s^t]}let alpha=P.map(v=>v[all]);if(alpha.reduce((v,c,k)=>v+c*2**k,0)!==h)throw Error('OCF');if(n<=5)bad=1+2*C.reduce((a,c)=>a+ +(c>0),0);return {h,alpha,bad}}
function census(n,prev){let edges=[],index=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){index[i][j]=index[j][i]=edges.length;edges.push([i,j])}let bit=(i,j)=>1<<index[i][j],arc=(m,i,j)=>i<j?!(m&bit(i,j)):!!(m&bit(i,j)),score=m=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&arc(m,i,j)?1:0).reduce((a,b)=>a+b,0));function canon(m){let d=score(m),groups=Array.from({length:n},(_,s)=>Array.from({length:n},(_,i)=>i).filter(i=>d[i]===s)),ord=[],used=0,best=Infinity,goal=groups.flatMap(g=>g.map(()=>g));function rec(k,mask){if(mask>=best)return;if(k===n){best=mask;return}for(let v of goal[k])if(!(used>>v&1)){let h=mask;for(let i=0;i<k;i++)if(!arc(m,ord[i],v))h|=bit(i,k);ord[k]=v;used|=1<<v;rec(k+1,h);used^=1<<v;}}rec(0,0);return best}
let classes=new Set();for(let m of prev){let base=0,jj=0;for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++){if(m>>jj&1)base|=bit(i,j);jj++}for(let z=0;z<1<<(n-1);z++){let w=base;for(let i=0;i<n-1;i++)if(z>>i&1)w|=bit(i,n-1);classes.add(canon(w))}}
let zero=[],min=null,degree2=0,labeled=0;for(let m of classes){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&arc(m,i,j)?1:0)),a=count(A).alpha;if(a[2]>0){degree2++;let p=a[1]**2,q=4*a[2];if(!min||p*min[1]<q*min[0])min=[p,q];if(p===q){let d=score(m),order=[],aut=0;function rec(s){let i=order.length;if(i===n){aut++;return}for(let j=0;j<n;j++)if(!(s>>j&1)&&d[i]===d[j]&&order.every((k,l)=>A[i][l]===A[j][k])){order.push(j);rec(s|1<<j);order.pop()}}rec(0);let fact=1;for(let i=2;i<=n;i++)fact*=i;labeled+=fact/aut;zero.push({m,a,aut})}}}return {classes:[...classes],report:{n,num:classes.size,degree2,min,zero,labeled}}}
let prev=[0];for(let n=2;n<=8;n++){let R=census(n,prev);prev=R.classes;console.log(JSON.stringify(R.report))}
```

Three archive lenses: [component sum versus product](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [source-padding moat](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). Hardy's [subgroup-indicator expansion](https://github.com/eliottcassidy2000/each-problem/commit/74b42860698c97013a9e9382046158a9e9c487fe) likewise separates named subgroup types from an unmarked count. Here equal roots distinguish the two cyclic SCC inventories rather than their total vertex count. No unrestricted real-rootedness or Chan–Pak claim.