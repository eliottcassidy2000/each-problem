# Transfer 396: exact Burnside defect shells and certified leading digits

Source: [Opus S46g](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e), historical direct odd-partition enumeration. Prior transfer 395 compresses exact recursion, whereas this note certifies an approximation, not exact enumeration. The [divisor-profile engine](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/05-knowledge/hypotheses/HYP-2523-a000568-delegates-to-odd-divisor-profiles-but-python-is-partition-bound.md) remains partition-bound. The [perturbation deep structure](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/07-reflections/burnside-perturbation-deep-structure.md) gives the first gap, and [perturbation theory](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/07-reflections/burnside-perturbation-theory.md) proposes leading-digit approximations but gives a false precision extrapolation.

Let N=binom(n,2). For an odd vertex cycle type lambda, e(lambda)=sum_i (l_i-1)/2 + sum_{i<j} gcd(l_i,l_j) is the number of edge orbits. A permutation containing an even cycle reverses its diametric edge after half a turn, so contributes zero. Burnside gives n! a_n=sum_lambda (n!/z_lambda) 2^e. Let k=(n-number of cycles)/2. Its moved lengths are 2a_i+1, where the a_i form an ordinary partition of k; moved mass m=2k+c with c their number, hence m<=3k. This shell has at most p(k) patterns, independent of n. Patterns with m>n are omitted.

**Sharp shell fence.** Put Delta=N-e. For every legal pattern,
Delta >= max{k(n-1), k(2n-3k-1)}.
When n>=3k the second bound is exact, uniquely attained by the type 3^k 1^(n-3k). Indeed for r cycles on v vertices, sum gcd <= sum (l_i+l_j)/2 gives e <= r(v-1)/2. Apply globally for the first bound; apply to the moved part for an internal loss >= k(m-1), adding exact loss 2k(n-m) between moved and fixed. Thus Delta >= k(2n-m-1), with equality in the second bound only if m=3k (for k>0); all triples realize it. The zero shell is identity. This extends the first spectral gap to every fixed shell.

For a moved partition let z'=prod_l l^c_l c_l!, internal loss Delta_m=binom(m,2)-k-sum_{i<j}gcd(l_i,l_j). Exact polynomial shell:
P_k(n)=sum_{a partition k} (n)_m/z' * 2^(2km-Delta_m), omitting impossible m.
Then normalized n! a_n /2^N = sum_k P_k(n) 2^(-2kn). For n>=3k this is a degree 3k polynomial with leading coefficient 2^(3k^2+k)/(3^k k!) uniquely from triples. k=1 yields (n)_3 2^4/3, k=2 yields (n)_5 2^12/5+(n)_6 2^14/18. This makes precise the difference between a low *energy shell* and an arbitrary prefix of the odd-partition enumeration.

**Certificate.** Retain shells 0..K, with exact numerator L=sum retained (n!/z)2^e. For k>K each type count <=n^min(n,3k) and p(k)<=2^(k-1) by ordered compositions. An integer bound U=sum_{k>K} 2^(k-1) n^min(n,3k) 2^(N-max(k(n-1),k(2n-3k-1))) therefore gives ceil(L/n!) <= a_n <= floor((L+U)/n!). All arithmetic is integer. Compare endpoint strings for certified common leading digits. For fixed K the normalized tail is O_K(n^(3K+3)2^(-2(K+1)n)): finitely many shells K+1..2K+2 use the second bound, and k>=2K+3 use the first, with geometric ratio <=2 n^3 2^(-(n-1)) as n grows. This is an asymptotic error theorem, not a polynomial time algorithm for the exact integer. In particular truncating finitely many shells cannot generally certify every digit.

Exact replay certified common leading digit counts for K=(0,1,2,4,8):
|n|total digits|K0|K1|K2|K4|K8|
|--:|--:|--:|--:|--:|--:|--:|
|50|305|24|45|65|100|146|
|100|1333|53|104|153|246|410|
|150|3102|83|162|242|393|676|
|200|5616|112|222|330|541|942|
|1000|147797|591|1180|1768|2938|5259|

At n=100 the actual historical exact value in S46g confirms that identity plus three nonidentity types (3,5,3+3; all shells <=2) agrees for only 156 initial digits of the lower integer bound, not 1330 as the April perturbation note claims. The certified prefix is 153 without knowing the exact answer. 8,696 shell patterns across n<=40 independently verify the bound and uniqueness assertions. This is precision recovery, not an external OEIS record claim.

The [peer spread certificate](https://github.com/eliottcassidy2000/each-problem/commit/a6895c3344fa440792bb21557c3a7ed6ac892d95) is the analogous distinction between exact recovery for a bounded native support and unsupported recovery of arbitrary superpositions. Here the tail is priced explicitly rather than discarded.

Replay (hosted JS; independent integer checks):
```js
const fact=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x};
const falling=(n,m)=>{let x=1n;for(let i=0;i<m;i++)x*=BigInt(n-i);return x};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function* parts(k,min=1,a=[]){if(!k){yield a;return}for(let j=min;j<=k;j++)yield*parts(k-j,j,[...a,j])}
function term(n,K,a){let ls=a.map(x=>2*x+1),m=ls.reduce((s,x)=>s+x,0);if(m>n)return null;let z=1n,c={};for(let l of ls){z*=BigInt(l);c[l]=(c[l]||0)+1}for(let v of Object.values(c))z*=fact(v);let N=n*(n-1)/2,delta=2*K*(n-m)+m*(m-1)/2-K;for(let i=0;i<ls.length;i++)for(let j=i+1;j<ls.length;j++)delta-=gcd(ls[i],ls[j]);return {m,delta,w:falling(n,m)/z,term:(falling(n,m)/z)<<BigInt(N-delta)}}
function interval(n,K){let N=n*(n-1)/2,L=0n,U=0n;for(let k=0;k<=K;k++)for(let a of parts(k)){let t=term(n,k,a);if(t)L+=t.term}
for(let k=K+1;k<=Math.floor((n-1)/2);k++){let delta=Math.max(k*(n-1),k*(2*n-3*k-1)),count=(1n<<BigInt(k-1))*BigInt(n)**BigInt(Math.min(n,3*k));U+=count<<BigInt(N-delta)}
let f=fact(n);return [(L+f-1n)/f,(L+U)/f]}
function prefix(a,b){let i=0;while(i<a.length&&a[i]===b[i])i++;return i}
let cnt=0;for(let n=1;n<=40;n++)for(let k=0;k<=Math.floor((n-1)/2);k++)for(let a of parts(k)){let t=term(n,k,a);if(!t)continue;cnt++;let d=Math.max(k*(n-1),k*(2*n-3*k-1));if(t.delta<d)throw Error('bound');if(n>=3*k&&((t.delta===k*(2*n-3*k-1))!==a.every(x=>x===1)))throw Error('equality')}
let rows=[];for(let n of [50,100,150,200,1000])for(let K of [0,1,2,4,8]){let [l,u]=interval(n,K);rows.push([n,K,l.toString().length,prefix(l.toString(),u.toString())])}text({cnt,rows});
```
