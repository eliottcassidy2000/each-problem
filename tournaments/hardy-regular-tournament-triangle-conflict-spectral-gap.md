# Triangle-conflict quasi-regularity on every regular tournament (rotation 259)
[Opus S17](https://github.com/eliottcassidy2000/math/commit/3568bb137248c286baa217136698b99683b45755) experimentally reports triangle-conflict spectral radius divided by average degree close to 1. The following exact matrix decomposition explains this uniformly on regular tournaments, not on arbitrary orientations.

Let n=2m+1≥5, T regular, raw skew adjacency S=A−Aᵀ. Let B be vertex-by-directed-triple incidence, C unordered-edge-by-directed-triple incidence. The triple supports are cyclic triples, one directed cycle per support. Put r=m(m+1)/2. Every vertex lies in exactly r cyclic triples: count arcs from its outshore to its inshore by summing the m outdegrees and subtracting the binom(m,2) internal arcs. For an unordered pair uv, let λ_uv count cyclic triples containing it. If u→v then λ_uv=m−|N+(u)∩N+(v)|, so 1≤λ_uv≤m. Since λ is symmetric this formula is independent of naming the directed endpoints.

## Exact Gram identity
With 1 the all-ones vector,
`BBᵀ=(n/4)J+(r−1/4)I+S²/4.`
Indeed BBᵀ has diagonal r and offdiag λ; AAᵀ gives common-outneighbor counts and A=(J−I+S)/2, S1=0. Thus on the vertex constant direction the eigenvalue is 3r, while on its orthogonal complement eigenvalues are ≤r−1/4 by skew symmetry. Nonzero eigenvalues of BᵀB agree. The constant cycle direction has eigenvalue 3r and remaining modes ≤r−1/4.

The simple triangle-conflict adjacency K is exactly BᵀB−CᵀC: for intersection size a, entry a−binom(a,2) is 1 for a=1,2, zero for a=0,3 (diagonal). Therefore on the orthogonal complement of the constant triangle vector every Rayleigh quotient of K is at most r−1/4, since CᵀC is positive semidefinite. The actual degree of triangle ijk is 3r−λ_ij−λ_jk−λ_ki.

## Quantitative quasi-regularity
Let dbar be average degree, σ² the population variance of degrees, and ρ spectral radius. Write K in an orthonormal basis with first vector e=1/√(#triangles): upper-left dbar, offdiag vector v with norm²=σ², orthogonal block Q≤(r−1/4)I. The Rayleigh lower bound ρ≥dbar and Schur complement give
`0 ≤ ρ−dbar = vᵀ(ρ I−Q)^(-1)v ≤ σ²/(dbar−r+1/4).`
The denominator is positive for m≥2 because dbar≥3r−3m and 2r−3m+1/4=m(m−2)+1/4>0. Degrees range over interval of width≤3(m−1), so σ²≤9(m−1)²/4. Hence ρ−dbar=O(1), and **ρ/dbar=1+O(n^-2)** uniformly in all regular tournaments. In the doubly regular case all λ equal, σ²=0 and equality ρ=dbar. The bound is deliberately conservative. This is a spectral result for conflict of directed triples only, not for conflict of all odd cycles, and does not imply real-rootedness.

## Replay
300 regular boards across n5,7,9,11,13,15, starting with carousel and applying deterministic directed triangle flips. Check vertex incidence counts, every Gram entry, and exact physical triangle-conflict degrees. Bound depends only on those data, not numerical eigensolver output.
```js
function check(A){let n=A.length,m=(n-1)/2,r=m*(m+1)/2,tri=[],lambda=Array.from({length:n},()=>Array(n).fill(0)),counts=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(((A[i]>>j&1)==(A[j]>>k&1))&&((A[i]>>j&1)!=(A[i]>>k&1))){tri.push([i,j,k]);for(let x of [i,j,k])counts[x]++;for(let [x,y] of [[i,j],[i,k],[j,k]])lambda[x][y]++,lambda[y][x]++}}
if(counts.some(x=>x!==r))throw Error("r");let S=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i==j?0:(A[i]>>j&1)?1:-1));for(let i=0;i<n;i++)for(let j=0;j<n;j++){let v=S[i].reduce((s,x,k)=>s+x*S[k][j],0);if(4*(i==j?r:lambda[i][j])!=n+(i==j?4*r-1:0)+v)throw Error("gram")}
let ds=tri.map(([i,j,k])=>3*r-lambda[i][j]-lambda[j][k]-lambda[k][i]),h=tri.length,edges=ds.reduce((a,b)=>a+b,0);for(let i=0;i<h;i++){let d=tri.filter((t,j)=>i!==j&&t.some(x=>tri[i].includes(x))).length;if(d!=ds[i])throw Error("degree")}let ss=ds.reduce((a,b)=>a+b*b,0),variance=(ss*h-edges*edges)/(h*h),mean=edges/h;
return {n,h,mean,variance,bound:variance/(mean-r+.25),min:Math.min(...ds),max:Math.max(...ds)}}
function circ(n){let m=(n-1)/2;return Array.from({length:n},(_,i)=>Array.from({length:m},(_,k)=>1<<((i+k+1)%n)).reduce((a,b)=>a|b,0))}

let state=76543,rng=n=>(state=(Math.imul(state,1664525)+1013904223)>>>0)%n;
for(let n of [5,7,9,11,13,15]){let A=circ(n);for(let t=0;t<50;t++){check(A);for(let i=0;i<5;i++){let x=rng(n),y=rng(n),z=rng(n);if(new Set([x,y,z]).size==3&&(A[x]>>y&1)==(A[y]>>z&1)&&(A[x]>>y&1)==(A[z]>>x&1))for(let [u,v] of [[x,y],[y,z],[z,x]])A[u]^=1<<v,A[v]^=1<<u}}}
```
Three archive lenses: [original Omega spectral runner](https://github.com/eliottcassidy2000/math/blob/3568bb137248c286baa217136698b99683b45755/04-computation/omega_spectral_fast.py), [pair-incidence and named theta correction](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), [Gram versus scalar rank](https://github.com/eliottcassidy2000/math/commit/783a0ba537512155ed4c416cd47ac645edf7f68e). The [peer degree-pair collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) exposes the need to retain higher joint incidence. Here the top spectral correction is determined by the entire centered degree vector and compressed Gram resolvent, not simply by average degree; the bound keeps the actual variance. Next quantify the gap for nearly regular boards or random full orientations without an exact constant mode.
