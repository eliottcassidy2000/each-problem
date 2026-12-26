# The self-converse doubling retains a hidden four-triangle distinction

Apply the [self-converse Joukowski doubling](https://github.com/eliottcassidy2000/each-problem/commit/7907412e0dfec721a84bb8bf9ab6c9a3dedc8300) to the [nine-vertex regular cospectral pair](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613). The two doubled skew spectra agree exactly by the Joukowski characteristic-polynomial identity. All scores match in the marked lanes, and both skew lattices are unimodular. Yet the full Hamilton counts are 116311002445 versus 116302638605, a gap 8363840.

The directed triangle pack coefficients d_0,...,d_6 agree through d_3, namely 1,240,16184,354656. They first differ at d_4: 2245200 versus 2244928, gap 272. The tails are (2733536,140488) and (2732480,139488). This is the triangle-only polynomial, not a statement about the first difference of the full odd-cycle polynomial. Its length-12 packing term certifies hidden disjointness not visible from skew spectra, scores or the first three triangle-packing coefficients.

The replay builds physical lanes 2i,2i+1. A DP over physical masks computes d_k by adding one named triangle and dividing by k, which is exact since each packing has k possibilities for its last triangle. A separate DP counts Hamilton paths. Numbers are exact integers in JS for these two inputs: every intermediate path count is bounded by the factorial of the subset size, ≤18!<2^53, and all triangle packing counts are bounded by the number of unordered partitions on 18 vertices into triples. Each numerator before division has only an additional factor ≤6.

This makes [S20's informal sector comparison](https://github.com/eliottcassidy2000/math/commit/0122f009b1252dfe0c203671b382728d7b611476) concrete: the spectral lane read and the physical conflict register are genuinely different. No asserted graph-complexity transition follows from that archived analogy. Other lenses: [the shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) tracks coefficient onset and [support versus arc-space completion](https://github.com/eliottcassidy2000/math/blob/392599aca4f58d26deef0d23b1f54cdb1ee073af/05-knowledge/results/singular_support_arc_spaces_classical_freeness_20261018.md) distinguishes the support model from its linear observer.

```js
function report(F){let n=F.length*2,A=new Int32Array(n),N=1<<n,D=new Float64Array(N*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){let a=i>>1,b=j>>1;if(a===b?i%2===0&&j%2===1:(i%2===j%2)?F[a]>>b&1:F[b]>>a&1)A[i]|=1<<j}
let c3=[],h=0;for(let i=0;i<n;i++){D[(1<<i)*n+i]=1;for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(((A[i]>>j)&(A[j]>>k)&(A[k]>>i)&1)||((A[i]>>k)&(A[k]>>j)&(A[j]>>i)&1))c3.push((1<<i)|(1<<j)|(1<<k))}

for(let m=1;m<N;m++)for(let b=m;b;b&=b-1){let i=31-Math.clz32(b&-b),z=D[m*n+i];if(z)for(let c=A[i]&~m;c;c&=c-1){let v=c&-c;D[(m|v)*n+31-Math.clz32(v)]+=z}}for(let i=0;i<n;i++)h+=D[(N-1)*n+i];let p=[1],Dprev=new Float64Array(N);Dprev[0]=1;for(let k=1;k<=6;k++){let dp=new Float64Array(N);for(let m=0;m<N;m++)if(Dprev[m])for(const c of c3)if(!(m&c))dp[m|c]+=Dprev[m];for(let m=0;m<N;m++){if(dp[m]%k)throw Error('division');dp[m]/=k;}Dprev=dp;p.push(dp.reduce((a,b)=>a+b));}return [h,p]}
const F=[[156,105,58,480,202,337,389,294,23],[154,108,57,480,202,337,389,294,23]], expected=[[116311002445,[1,240,16184,354656,2245200,2733536,140488]],[116302638605,[1,240,16184,354656,2244928,2732480,139488]]];
if(JSON.stringify(F.map(report))!==JSON.stringify(expected))throw Error('replay');
```
