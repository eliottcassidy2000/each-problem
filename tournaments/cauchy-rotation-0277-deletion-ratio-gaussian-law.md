# Rotation 277 — S18g: random deletion ratio has a sharp n^(-3/2) Gaussian law

Pinned [S18g](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d) proves the OCF deletion ratio identity and refutes its minimization characterization at order seven. We obtain a stronger stochastic characterization of the ratio, not a deterministic maximizer theorem. Previous session 276 independently verified the corrected regular SC hereditary order-nine sector.

Let T be a uniform labeled tournament on n vertices, H the actual Hamilton path count, μ_n=n!/2^(n−1). Put X=H(T)/μ_n, Y=(1/n)Σ_v H(T−v)/μ_(n−1), and R=Σ_v H(T−v)/H(T)=2Y/X. Then

  n^(3/2)(R−2) → Normal(0,8) in distribution.

This quantifies the random fluctuation scale rather than only the archive's weighted uncovered expectation. No assertion about extremes follows.

## Fourier calculation, exact all n

Use independent signs s_uv=±1, s_vu=−s_uv. A normalized oriented Hamilton path indicator is the product (1+s_uv) over its consecutive arcs. Averaging over all n! vertex orders gives X. A squarefree Fourier monomial can occur only when its edges form a disjoint union of simple paths. For an r-edge component its two possible orientations have signs differing by (−1)^r. Therefore only even-edge components survive. If the forest has k=2r edges and c nonempty components, its coefficient up to orientation sign is 2^c/(n)_k, since contraction leaves n−k blocks. There are (n)_(k+c) binom(r−1,c−1)/(2^c c!) such labeled forests: order the positive half-lengths, place the named vertices, then divide by component order and component reversal.

For the deletion average Y the same monomial survives exactly n−k−c choices of vertex, with coefficient 2^c/(n−1)_k on each surviving normalized board. Thus its Y coefficient = its X coefficient times (n−k−c)/(n−k); includes zero when a forest spans all vertices. Consequently, with

  a_(r,c) = 2^c binom(r−1,c−1) binom(n−2r,c)/(n)_(2r),

where 1≤c≤r and 2r+c≤n,

  Var X = Σ a_(r,c),
  E(Y−X)^2 = Σ a_(r,c)[c/(n−2r)]²,
  E[(X−1)(X−Y)] = Σ a_(r,c)c/(n−2r).

Exact finite replay of all 33,864 labeled orientations at n=3..6 matches these three quantities. This is the marked slot deletion correction: the actual named path forest uses k+c vertices, not just k edges. The missing c is precisely the information discarded by a raw length register.

## Sharp asymptotic

The degree-two sector r=c=1 contributes 2(n−2)/(n(n−1)) to Var X and 2/[n(n−1)(n−2)] to E(Y−X)^2. Higher terms give O(n^−2) and O(n^−4), respectively. Indeed for k≤n/2, sum over c using binom(r−1,c−1)≤2^r, 2^c≤2^r, binom(n−2r,c)≤n^c and (n)_(2r)≥(n/2)^(2r), bounding the r-sector by r(16/n)^r. The deletion multiplier is at most 2r/n. For k>n/2, the count of path subsets is ≤binom(n−1,k), and 2^c≤2^(k/2); dividing by (n)_k gives an exponentially negligible factorial tail, the deletion multiplier ≤1. Thus X→1 in L².

Write S_v=Σ_{u≠v}s_vu. The quadratic part of X is −Σ_v(S_v²−(n−1))/[n(n−1)], because a path through a center reads the negative product of its two outward signs. The quadratic part of Y−X is consequently +Σ_v(S_v²−(n−1))/[n(n−1)(n−2)], with remaining L² norm O(n^−2). This gives the sharp stochastic expansion

  R−2 = 2Σ_v(S_v²−(n−1))/[n(n−1)(n−2)] + o_p(n^−3/2).

The asymptotic Gaussian is genuinely about the actual tournament score-square fluctuation, not independent scores.

## Elementary moment proof of normality

Let W=Σ_v Σ_{u<w, u,w≠v} s_vu s_vw. Then Σ_v(S_v²−(n−1))=2W. Its variance is N=n binom(n−1,2) by independence of distinct unordered-pair monomials. In the t-th moment expansion, form a multigraph whose vertices are the underlying unordered edge variables, and whose edges are each wedge monomial. A nonzero expectation requires even degree at each variable. Every connected component with l wedge factors has at most l different edge variables. These original edges form a connected graph on the actual tournament vertices (adjacent variables in the multigraph represent adjacent arcs), so they use at most l+1 original vertices. Each component has l≥2. For l≥3, l+1 < 3l/2; hence all such terms have O(n^floor(3t/2−1/2)) labelings up to a t-dependent constant, negligible after normalization. The maximal contribution is from two-factor components repeating a single wedge, with their actual triples pairwise disjoint; overlaps reduce the number of labelings. Their sign product is +1 and their count is asymptotic to (t−1)!! N^(t/2) for even t. Odd moments tend to zero. This is the standard Gaussian moment sequence and determines its law, proving W/√N→N(0,1). Slutsky with X→1 and the L² remainder now gives the claimed variance 8.

Three historical roots: THM-026 uncovered moment, T113 failed variational principle, T105 score regularity. Peer bridge: paired actual endpoint transfer and the named-J path expansion show why matching unlabeled scalar moments can miss the deletion factor. The prior S18g false path-deletion sum identity is not used: a deleted path can have multiple parent insertions, as rotation276 explicitly prices.

## Replay (small exact finite second moments)
```js
function paley(p){let n=p-1,Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);return Array.from({length:n},(_,i)=>{let a=0;for(let j=0;j<n;j++)if(Q.has((j-i+p)%p))a|=1<<j;return a})}function hpath(A){let n=A.length,F=(1<<n)-1,dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<=F;S++)for(let i=0;i<n;i++){let v=dp[S*n+i];if(!v)continue;for(let m=A[i]&~S;m;m&=m-1){let j=31-Math.clz32(m&-m);dp[(S|1<<j)*n+j]+=v}}return dp.slice(F*n).reduce((a,b)=>a+b,0)}function orbits(p){let n=p-1,Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);let A=paley(p),h=hpath(A),seen=new Set(),list=[];for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(A[i-1]>>(j-1)&1&&!seen.has(i+","+j)){for(let a of Q)seen.add((a*i%p)+","+(a*j%p));let B=A.slice();B[i-1]^=1<<(j-1);B[j-1]^=1<<(i-1);list.push([i,j,hpath(B)-h])}return {p,h,list}}function census(n){let fact=k=>{let a=1;for(let i=2;i<=k;i++)a*=i;return a},mu=fact(n)/2**(n-1),mv=fact(n-1)/2**(n-2),e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);let N=2**e.length,ss=0,dd=0,co=0;for(let k=0;k<N;k++){let A=Array(n).fill(0);e.forEach(([i,j],l)=>{if(k>>l&1)A[i]|=1<<j;else A[j]|=1<<i});let x=hpath(A)/mu,y=0;for(let v=0;v<n;v++){let C=[];for(let i=0;i<n;i++)if(i!==v)C.push((A[i]&((1<<v)-1))|((A[i]>>(v+1))<<v));y+=hpath(C)/(n*mv)}ss+=(x-1)**2;dd+=(y-x)**2;co+=(x-1)*(x-y)}function ch(n,k){if(k<0||k>n)return 0;return fact(n)/fact(k)/fact(n-k)}let V=0,D=0,C=0;for(let r=1;2*r<n;r++)for(let c=1;c<=r&&2*r+c<=n;c++){let a=2**c*ch(r-1,c-1)*ch(n-2*r,c)*fact(n-2*r)/fact(n);V+=a;D+=a*(c/(n-2*r))**2;C+=a*c/(n-2*r)}return {n,N,V,D,C,empV:ss/N,empD:dd/N,empC:co/N}}
for(let n=3;n<=6;n++)console.log(census(n));
```
