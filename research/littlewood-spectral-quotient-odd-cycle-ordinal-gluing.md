# Spectral quotient odd cycles and a rank-one transfer seam

Pass 332/5413, index 68: [Opus March S11b](https://github.com/eliottcassidy2000/math/commit/f3cc268ebce2628ed6cba0acc04be4c050c3be26). The archived n=5 spectral bipartition does not extend even to n=6. The direct transitive spectrum admits an all-order proof and an ordinal gluing law. Position uniformity alone does not imply scalarity, by [pass 316](https://github.com/eliottcassidy2000/each-problem/commit/8abd69e7dde67786dbdf5804742fb27dd21c9080).

## Exact spectral quotient census

Use the signed consecutive transfer M: diagonal M_aa is the alternating positional sum of Hamilton paths at a; off diagonal M_ab = sum_{S⊆V−{a,b}} (−1)^|S| E_a(S+a) B_b((V−{a,b}−S)+b), where E/B count ending/starting paths. This is symmetric for tournaments. Orient every consecutive arc i→i+1, and index the remaining pairs lexicographically starting at bit 0, bit 1 indicating the reverse direction. Every tournament has a Hamilton order, so this bank covers every isomorphism class, though it includes many representatives. Join two keys (H, spectrum M) when one bit toggles at unchanged H and different spectrum. Spectra are exactly identified by the first n traces over the integers (Newton identities).

| n | tilings | distinct keys | physical edges joining distinct equal-H spectra |
|---:|---:|---:|---:|
|3|2|2|0|
|4|8|4|0|
|5|64|10|14|
|6|1024|54|528|
|7|32768|448|9686|

The n≤5 quotient is bipartite. At n=6 the H=37 fiber contains a triangle with tr M² values 288,332,320:
- 997→965 (288→332)
- 926→927 (332→320)
- 937→941 (320→288).

The endpoints with equal tr² have identical complete trace tuples, respectively (0,288,1824,37436,414000,6211884), (0,332,1008,51160,270160,8504816), (0,320,912,48692,236920,7865846). All six boards are strong: the score sequences rule out any nontrivial SCC split (a split with a singleton endpoint would give score 0 or 5; otherwise both outer SCCs have at least 3 vertices, forcing two directed triangles with scores 1³,4³). Thus the first failure is already strong. The odd-order n=7 failure is also explicit at H=37, with tr M² values 2139,2219,2191 from 5829→5765, 5678→5679, 5705→5709. Their full traces are in the replay below. These n7 examples have a sink. Restricting to strong n7 boards leaves 8644 physical cross-key edges and a bipartite quotient (finite census only). The raw hypercube of tilings remains bipartite by bit parity; the failure is in the spectral quotient, where that bit parity need not descend.

## Exact ordinal seam

Let T=X→Y mean all arcs cross from X to Y, with a=|X|. Let H_X,H_Y be total Hamilton path counts; let e_X and b_Y be the column vectors of end and start counts on the respective full shores. Then

M(T) = [[H_Y M(X), (−1)^(a−1) e_X b_Yᵀ],
        [(−1)^(a−1) b_Y e_Xᵀ, (−1)^a H_X M(Y)]].

Indeed a Hamilton path must finish X before beginning Y. A split with two named ports in X must place all Y in its second path, yielding H_Y; a split with both in Y must place all X in its first path and incurs (−1)^a H_X. On the directed cross arc u→v, the only compatible split is X|Y, with exactly E_X(u)B_Y(v) choices and sign (−1)^(a−1). Symmetry gives the opposite block. The diagonal follows from positions. This is an all-order rank-one seam, not merely a determinant analogy.

Writing L=zI−H_Y M(X), R=zI−(−1)^a H_X M(Y), Schur complement gives the characteristic polynomial exactly as
det L det R − (e_Xᵀ adj(L)e_X)(b_Yᵀ adj(R)b_Y).
Consequently the two unmarked spectra alone are generally insufficient; the named endpoint quadratic resolvents are the extra seam reads. This is directly complementary to [the peer's Pfaffian–path coproduct](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb), which factors a different invariant under substitution.

For n singletons in order, M is tridiagonal: diagonal (−1)^i and adjacent entries (−1)^i for 0≤i<n−1. A diagonal sign gauge makes all off-diagonals +1. Thus M is orthogonally similar to D+P with D alternating ±1 and P the ordinary path adjacency. DP+PD=0 and D²=I. Pair the sine-vector eigenfunctions of P at angles jπ/(n+1) and π−jπ/(n+1) using D. On each paired span D+P has eigenvalues ±sqrt(1+4 cos²(jπ/(n+1))) for j=1,…,floor(n/2). Odd n has the remaining 0-mode of P on the positive diagonal sites, giving +1. The squared eigenvalues equal 3+2 cos(2jπ/(n+1)). Thus the archived radius convergence is quadratic, precisely sqrt(5)−ρ ~ 2π²/(sqrt(5)(n+1)²). Its absolute determinant is F_(n+1): expanding the tridiagonal determinant at z=0 and absorbing the alternating sign gives Fibonacci recurrence, initialized 1,1. The golden determinant emerges from a literal parity seam, not a numerical coincidence.

Independent ordinal-block replay checked 7,800 within-shore matrix entries across n=3…7, all cuts and 20 seed pairs; the cross block follows by the unique cut proof. The spectral census uses integer endpoint DP and bigint traces. Below is self-contained JavaScript for the quotient check (for n=7 allow ~20 seconds).
```js

function calc(n,mask){
let A=Array(n).fill(0),edges=[],k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let f=j===i+1||!(mask>>k&1);if(j>i+1){edges.push([i,j]);k++}if(f) A[i]|=1<<j;else A[j]|=1<<i}
let N=1<<n,E=Array.from({length:N},()=>new Int32Array(n)),B=Array.from({length:N},()=>new Int32Array(n)),sg=Array(N).fill(1);
for(let s=1;s<N;s++){sg[s]=-sg[s&(s-1)];for(let i=0;i<n;i++)if(s>>i&1){let q=s^(1<<i);if(!q){E[s][i]=B[s][i]=1;continue}for(let j=0;j<n;j++)if(q>>j&1){if(A[j]>>i&1) E[s][i]+=E[q][j];else B[s][i]+=B[q][j]}}}
let full=N-1,H=E[full].reduce((a,b)=>a+b,0),M=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){let q=full^(1<<i);for(let s=q;;s=(s-1)&q){M[i][i]+=sg[s]*E[s|1<<i][i]*B[(q^s)|1<<i][i];if(!s)break}for(let j=i+1;j<n;j++){let r=q^(1<<j);let v=0,w=0;for(let s=r;;s=(s-1)&r){v+=sg[s]*E[s|1<<i][i]*B[(r^s)|1<<j][j];w+=sg[s]*E[s|1<<j][j]*B[(r^s)|1<<i][i];if(!s)break}if(v!==w)throw Error("sym");M[i][j]=M[j][i]=v;}}
return {H,M,A,edges}}
function spec(M){let n=M.length,p=M.map(r=>r.map(BigInt)),a=p.map(r=>r.slice()),tr=[];for(let k=1;k<=n;k++){tr.push(a.reduce((s,r,i)=>s+r[i],0n));if(k<n)a=a.map(r=>p[0].map((_,j)=>r.reduce((s,x,i)=>s+x*p[i][j],0n)))}return tr.join(",")}
const run=n=>{let K=(n-1)*(n-2)/2,L=1<<K,arr=[],G=new Map(),wit={};for(let mask=0;mask<L;mask++){let {H,M,A}=calc(n,mask);let s=spec(M),key=H+":"+s;arr.push(key);if(!G.has(key))G.set(key,new Map());}
let count=0;for(let x=0;x<L;x++)for(let b=0;b<K;b++)if(!(x>>b&1)){let y=x^(1<<b),u=arr[x],v=arr[y];if(u!==v&&u.split(":")[0]===v.split(":")[0]){G.get(u).set(v,[x,y]);G.get(v).set(u,[y,x]);count++}}
let col=new Map(),tri=null,odd=null;for(let [u,g] of G){if(!g.size||col.has(u))continue;let q=[u];col.set(u,0);for(let i=0;i<q.length;i++){let u=q[i];for(let [v,e] of G.get(u)){if(!col.has(v)){col.set(v,1-col.get(u));q.push(v)}else if(col.get(v)===col.get(u)&&!odd)odd={u,v,e};for(let [w,f] of G.get(v))if(!tri&&w!==u&&G.get(w).has(u))tri={u,v,w,edges:[e,f,G.get(w).get(u)]};}}}
return {n,L,classes:G.size,edges:count,odd,tri}}

console.log([3,4,5,6,7].map(run));
```

Three cross-index lenses: [Rule30 quotient spectral decimation](https://github.com/eliottcassidy2000/math/commit/ccf8dadb4a2603b42228ab2c418b5e218252ac09) distinguishes exact physical graph from its quotient; [Moore erased-matching Fibonacci determinant](https://github.com/eliottcassidy2000/math/commit/427f0eebf5cc90e4268f0239173227ab7c4ce174) has a cyclic Fibonacci determinant, here the corresponding open path is a parity-mass seam; [overlapping ordinal clipped sums](https://github.com/eliottcassidy2000/math/commit/be5fb67649dc10f29ddc8bd48a7e46e329f3335f) separates the exact full tape from a finite register. Here endpoint adjugate reads supply the missing register. Open: odd-order strong spectral quotient beyond 7; characterize the marked transfer endpoint spectral measures.
