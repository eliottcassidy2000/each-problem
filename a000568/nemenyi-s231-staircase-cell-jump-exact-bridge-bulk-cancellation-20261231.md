# S231 transfer: exact signed staircase-cell mean and superfactorial bulk cancellation

Source [rotated staircase S231](https://github.com/eliottcassidy2000/math/commit/29c3f73c518a7abaced9533eb48a31a018b52d55), both historical messages read, gives no executable census for its geometric per-diagonal jumps. The transitive founder's one-arc reversal at span j-i>=2 does give H=1+2^(j-i-1), but that is not a population statistic. The [S230 rare-black theorem](https://github.com/eliottcassidy2000/each-problem/commit/4e034731f79199982dd1a8e9f26173ba970bfed4) separately establishes uniform blue fraction ->1 in physical staircase words. Here we compute the actual signed Hamilton-path mean jump in that same measure.

Fix the forward Hamilton spine 0->1->...->n-1; other edges fair independent. Let e=(i,j), j>=i+2, and set Δ_e=E[H|e=i->j,spine]-E[H|e=j->i,spine], mu=n!/2^(n-1). Reflection plus converse gives exactly identical signed jump distributions at (i,j) and (n-1-j,n-1-i); not merely approximate v-symmetry. Both H values are odd, so actual differences are even, and their sign/magnitude varies across words.

## Exact bridge-forest formula

The [even-block Walsh identity](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) follows by grouping forced paths of a permutation: a nonzero normalized coefficient requires a disjoint union of path components of even edge length. For d edges and c nontrivial components its magnitude is 2^c/(n)_d, with sign from orienting each component as a path (independent of its reversal because its length is even). On conditioning all spine signs +1 and averaging every other free sign except e, only subsets of spine edges together with e survive. For subsets containing e the + versus - difference multiplies each coefficient by two.

Define F_L(z) for a segment of L spine vertices, counting selected even nontrivial path components with weight 2 per component and z per edge. Isolated unused vertices cost one. Placing the first block yields F_0=1 and
    F_L = F_(L-1)+sum_even d>=2, d<L 2z^d F_(L-d-1).
A special component crossing e uses an interval of a+1 vertices touching i (extend left or right a>=0) and a disjoint interval of b+1 vertices touching j. Length-zero extensions are counted once and the first interval lies entirely left of the second. Its length k=1+a+b must be even. Traversing i->j, the sign is (-1)^(a*1_[i extends right]+b*1_[j extends left]). Delete both intervals, leaving three literal spine segments of lengths L1,L2,L3 (zero allowed). Define the polynomial

    P_(i,j)(z)=sum_over_valid_special_components 2 sign z^k F_L1(z) F_L2(z) F_L3(z).

Then exactly
    Δ_e/mu = 2 sum_d [z^d]P_(i,j)/(n)_d.

It counts every admissible forest uniquely by the component of the marked e. It is a polynomial-time coefficient algorithm using only three residual segment lengths and the two signed attachments, not the full tournament enumeration. In particular higher-dimensional mixed contributions are not invented from a diagonal picture.

## Boundary and first interior layer

Let A=i,B=j-i-1,C=n-1-j. The degree-two coefficient is
    p2=-2(1_[A=0]+1_[C=0]).
Indeed the preceding edge at i and following edge at j agree with the forward crossing; the following edge at i and preceding at j disagree. Thus boundary cells have a negative leading mean, even though a transitive founder reverses to a larger H. Here Δ is forward minus backward.

For an interior cell A,C>=1,
    p2=0,
    p4=2(1_[A<=2]+1_[C<=2]-2*1_[B=1]).
Proof: special length two leaves one remaining 2-edge block. Its four attachment choices contribute
    4(2*1_[B>=3]-1_[A>=3]-1_[C>=3])
by using [z²]F_L=2(L-2)_+ and taking the corresponding one-site differences. Special length four has (a,b)=(3,0),(0,3),(2,1),(1,2). The first two contribute the left/right availability differences; the latter two each cancel except when the middle segment allows two but not three extension steps. Their total is
    2(1_[A>=3]+1_[C>=3]-2*1_[B>=3]+2*1_[B=2]).
Sum gives the claimed formula. This explains the literal gap-two band, not an exponential v-line.

These are genuinely leading mean orders uniformly in the location: boundary Δ/mu=2p2/(n)_2+O(n^-3); interior Δ/mu=2p4/(n)_4+O(n^-5). For justification, for d=2j and special length 2s the remaining j-s edge pairs split into even blocks with at most j-s components; counting lengths by compositions, starts by at most n^(j-s), and weights by at most 2^(j-s) gives |p_(2j)|<=K^j n^(j-1) for an absolute K (including the O(j²) possible attachments). For j<=sqrt(n), (n)_(2j)>=c n^(2j). Sum j>=4 in this range is O(n^-5). Beyond sqrt(n), use the crude subset bound |p_(2j)|<=2^j binom(n-1,2j-1), so each normalized contribution is <=2^j/[n(2j-1)!], with superfactorial tail. Boundary j=2 gives O(n^-3). In the interior p6=O(n), because for special length two the coefficient z^4 of the three F-polynomials is 2(L1+L2+L3)^2+O(n) uniformly: [z^4]F_L=2(L-4)_+ +4binom(L-4,2) with binomial zero when L<6, and [z²]F_L=2(L-2)_+. All four special length-two attachments have the same total L and opposite signed multiplicities, so their quadratic terms cancel. Special length four contributes only O(n) and length six O(1). Thus j=3 in the interior is also O(n^-5).

## Superfactorial bulk cancellation

For ANY integer D>=2, if min(A,B,C)>=D-1 then p_d=0 for d<=D. In particular if the two endpoints are macroscopically separated from each other AND from both boundaries, the normalized signed bias is exp(-Omega(n log n)).

To prove this, use the exact rational formal series
    sum_L F_L(z)t^L = (1-z²t²)/(1-t-z²t²-z²t³).
Let λ(z)=1+O(z²) be the unique formal root of λ³-λ²-z²λ-z²=0 (simple at λ=1,z=0). Factor the denominator as (1-λt)(1+(λ-1)t+(z²/λ)t²). Partial fractions give
    F(t)=K(z)/(1-λt)+(U(z)+V(z)t)/(1+(λ-1)t+(z²/λ)t²),
with K=1+O(z²), U,V=O(z²); these orders follow directly by evaluating at z=0 and comparing coefficients. Each term contributing t^L in the second reciprocal denominator costs at least 2ceil(L/2) powers of z, hence F_L=K λ^L modulo z^(L+1), including L=0.

If k=1+a+b<=D is even, under min(A,B,C)>=D-1 ALL directions for either attachment are legal and each remaining segment length is >=D-k. Thus the product of the three F-polynomials is congruent modulo z^(D-k+1) to K³ λ^(n-k-1), independent of the orientations of the extensions. Since a+b is odd, at least one positive extension is odd. Its two choices of direction supply opposite signs and cancel. This proves every coefficient through D vanishes. Bounding the remaining terms by the crude subset bound above gives
    |Δ_e|/mu <= (2/n) sum_(2j>D) 2^j/(2j-1)!,
uniformly in such a cell. For D at least a positive multiple of n the right-hand side is exp(-Omega(n log n)). There is no assertion that the actual per-word fluctuations vanish, or that the mean length scale determines the variance.

## Independent exact replay

The coefficient formula was checked against a separate weighted subset DP, using arc weights 2 for a forced forward spine, 0 for its reverse, 1 for both directions of other free arcs, and 2/0 for the marked edge. Multiplying the normalized expectation by n! yields exact integer equality. All 120 cells at n=3,...,10 checked:
```json
[{"n":3,"cnt":1,"zero":0},{"n":4,"cnt":3,"zero":0},{"n":5,"cnt":6,"zero":1},{"n":6,"cnt":10,"zero":2},{"n":7,"cnt":15,"zero":1},{"n":8,"cnt":21,"zero":0},{"n":9,"cnt":28,"zero":0},{"n":10,"cnt":36,"zero":0}]
```
The degree-four interior formula was checked separately at all 17,296 cells through n=50; the computation supports the proof but does not replace it.

```js
function F(L,D){let f=Array.from({length:L+1},()=>Array(D+1).fill(0n));f[0][0]=1n;for(let n=1;n<=L;n++){for(let k=0;k<=D;k++){f[n][k]+=f[n-1][k];for(let d=2;d<=Math.min(n-1,k);d+=2)f[n][k]+=2n*f[n-d-1][k-d]}}return f}
function mul(a,b,D){let c=Array(D+1).fill(0n);for(let i=0;i<=D;i++)for(let j=0;i+j<=D;j++)c[i+j]+=a[i]*b[j];return c}
function poly(n,i,j,D=n-1){let f=F(n,D),out=Array(D+1).fill(0n);let opts=(x)=>{let a=[[x,x,0,0]];for(let l=1;l<=D;l++){if(x-l>=0)a.push([x-l,x,l,-1]);if(x+l<n)a.push([x,x+l,l,1])}return a};
 for(let [l1,r1,a,t] of opts(i))for(let [l2,r2,b,u] of opts(j)){let k=1+a+b;if(k>D||k%2||r1>=l2)continue;let sign=((t===1?a:0)+(u===-1?b:0))%2?-1n:1n;let p=mul(mul(f[l1],f[l2-r1-1],D),f[n-1-r2],D);for(let q=0;k+q<=D;q++)out[k+q]+=2n*sign*p[q]}
 return out
}
function val(n,i,j,D){let p=poly(n,i,j,D);return p.map(Number)}

function weighted(n,i,j,sign){let N=1<<n,w=Array.from({length:n},(_,x)=>Array.from({length:n},(_,y)=>x===y?0:x+1===y?2:y+1===x?0:1));w[i][j]=sign?2:0;w[j][i]=sign?0:2;let d=Array.from({length:N},()=>Array(n).fill(0n));for(let v=0;v<n;v++)d[1<<v][v]=1n;for(let s=1;s<N;s++)for(let v=0;v<n;v++)if(d[s][v])for(let u=0;u<n;u++)if(!(s>>u&1)&&w[v][u])d[s|1<<u][u]+=BigInt(w[v][u])*d[s][v];return d[N-1].reduce((a,b)=>a+b,0n)}
function check(n){let fac=[1n];for(let k=1;k<=n;k++)fac[k]=fac[k-1]*BigInt(k);let cnt=0,zero=0;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let p=poly(n,i,j),v=2n*p.reduce((a,c,d)=>a+c*fac[n-d],0n),w=weighted(n,i,j,true)-weighted(n,i,j,false);if(v!==w)throw Error([n,i,j,v.toString(),w.toString()]);cnt++;if(!v)zero++}return {n,cnt,zero}}

console.log(Array.from({length:8},(_,i)=>check(i+3)));
```

Thus the uniform physical signed mean has a sharply local boundary layer and an all-orders canceled bulk, rather than a universal geometric jump. The original transitive arc formula, mean sign, and distribution of actual changes are three separate readings. This does not establish extremal H or Chan–Pak.
