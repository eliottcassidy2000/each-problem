# Partition and cycle shears: two non-C-finite laws at every fixed delay

Pass 593, frozen index 4304, [boxeph S148](https://github.com/eliottcassidy2000/math/commit/e364bf39845edb368b50db197c23126409e1e7c6). Source tested non-C-finiteness only through recurrence order six. We settle all fixed orders, quantify both asymptotic regimes, and separate them from the finite-algebraic-base subset shear.

Fix integer s≥1. Put
$$
 P_s(N)=\sum_{k\ge0}S(N-sk,k),\qquad C_s(N)=\sum_{k\ge0}|s_1(N-sk,k)|,
$$
where S is the Stirling partition number and |s_1| the unsigned Stirling cycle number (zero outside 0≤k≤n). With b=s+1, w=W((N/b)e^{s/b}), u=N/(bw),
$$
 P_s(N)\sim \frac{\exp(N(w-s/b-1+1/w))}{\sqrt{b(w+1)}}.
$$
In contrast, with H_j the harmonic numbers,
$$
 \frac{C_s(N)}{(N-s-1)!}
 =1+\frac{(N-2s-1)!}{(N-s-1)!}H_{N-2s-1}
   +O_s((\log N/N^s)^2).
$$
Hence P_s and C_s both have unbounded N-th-root growth; no constant-coefficient linear recurrence of any finite order is possible, not merely order ≤6. For comparison, subset shear has a finite algebraic-base recurrence by Pascal. The power-sum shear from [pass 592](https://github.com/eliottcassidy2000/each-problem/commit/a5e4fd2f423fb38188e589ff87dab7085335b2e8) has yet a different saddle.

## Partition proof

Count onto maps [n]→[k] and divide by k!. Uniform independent labels miss some value with probability at most k exp(−n/k), so
$$
 (1-k e^{-n/k})\frac{k^n}{k!}\le S(n,k)\le \frac{k^n}{k!}.
$$
At the saddle n=N−sk, Stirling's formula turns the upper bound into exp(g(k))/sqrt(2πk) times (1+O(1/k)), where
g(x)=N log x−b x log x+x. Its derivative is N/x−b log x−s, so g'(u)=0, log u=w−s/b. Then g(u)=N(w−s/b−1+1/w), and g''(u)=−b²w(w+1)/N. With Gaussian width σ=√N/(b√(w(w+1))), use the window |k−u|≤σ log N. On this window n/k=bw−s+o(1); k e^(−n/k)=O(u^(−s))=o(1), so the onto lower bound is asymptotically tight uniformly. Taylor has cubic remainder O_s((log N)^3/√N) by g'''(x)=2N/x³+b/x²; Stirling and the sqrt(k) prefactor are uniform. Concavity and the derivative sign bound all terms outside the window by exp(g(u)−c_s log²N), up to an absolute constant (use k!≥(k/e)^k). There are O(N) such terms. Gaussian mesh summation inside gives exp(g(u)) σ/√u, which is exactly the asserted main term. This proves logarithmic growth N log N−N log log N+O_s(N), so P_s(N)^(1/N)→∞. The subset and partition worlds therefore have structurally distinct information budgets despite their initial matching Fibonacci-like terms.

## Cycle proof

The generating polynomial of unsigned cycle numbers is t(t+1)...(t+n−1). Thus
|s_1(n,k)|=(n−1)! e_(k−1)(1,1/2,...,1/(n−1)).
As e_j≤H_(n−1)^j/j!, and n=N−sk≥N/(s+1) for all contributing k, comparison with the k=1 term (N−s−1)! gives
$$
 \frac{|s_1(N-sk,k)|}{(N-s-1)!}
 \le \frac{(H_N ((s+1)/N)^s)^{k-1}}{(k-1)!}.
$$
For k≥3, the sum is O_s((log N/N^s)^2). The k=2 term is literally the harmonic term in the display, no estimate needed. It is the first nonconstant relative correction; the leading carrier is a single cycle, not a broad saddle. This proves the claim. Factorial growth follows; a C-finite sequence over real or complex constants is bounded by a polynomial times a fixed exponential.

## Finite numerical check (supporting only)

The table gives N, shear and relative ratios to the partition main asymptotic and cycle leading factorial, calculated with log-domain Stirling recursions, not exact large integer counts.

1 100 0.9316158715 1.0539513210
1 500 0.9805300136 1.0137181938
1 1000 0.9889906713 1.0075248280
2 100 0.9835412102 1.0005517311
2 500 0.9970872003 1.0000275154
2 1000 0.9985214449 1.0000075331
3 100 0.9883580201 1.0000059668
3 500 0.9971145506 1.0000000559
3 1000 0.9983794243 1.0000000076
4 100 0.9890834725 1.0000000667
4 500 0.9965742077 1.0000000001
4 1000 0.9980525904 1.0000000000

Reproduce:
```js
function L(a,b){if(a===-Infinity)return b;if(b===-Infinity)return a;return Math.max(a,b)+Math.log1p(Math.exp(-Math.abs(a-b)))}
let ns=[100,500,1000],N=1000,S=4,p=new Float64Array(N+1);
p.fill(-Infinity);p[0]=0;let c=p.slice(),out={};
for(let s=1;s<=S;s++)for(let N of ns)out[s+","+N]=[-Infinity,-Infinity];
for(let n=1;n<=N;n++){for(let k=n;k>=1;k--){p[k]=L(p[k]+Math.log(k),p[k-1]);c[k]=L(n===1?-Infinity:c[k]+Math.log(n-1),c[k-1]);}p[0]=c[0]=-Infinity;for(let s=1;s<=S;s++)for(let N of ns){let k=(N-n)/s;if(k>=1&&Number.isInteger(k)&&k<=n){let a=out[s+","+N];a[0]=L(a[0],p[k]);a[1]=L(a[1],c[k])}}}
let fact=[0];for(let i=1;i<=N;i++)fact[i]=fact[i-1]+Math.log(i);
for(let s=1;s<=S;s++)for(let N of ns){let b=s+1,a=Math.log(N/b)+s/b,w=a;for(let i=0;i<20;i++)w-=(w+Math.log(w)-a)/(1+1/w);let main=N*(w-s/b-1+1/w)-.5*Math.log(b*(w+1));let [p,c]=out[s+","+N];console.log(s,N,Math.exp(p-main),Math.exp(c-fact[N-s-1]))}
```

## Links and scope

The [Hamilton Hopf-Stirling cycle-deficit atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/03ece1b01b3e09c6cd91e831a73900f85cccacfa) uses ordered partition coefficients k! S(n,k) and collapses cycles into named atoms; the k! factor must not be forgotten before comparing shears. The [q-confluence shear catalog](https://github.com/eliottcassidy2000/math/commit/e364bf39845edb368b50db197c23126409e1e7c6), [historical Faulhaber-Proth catalog](https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce), and [triangular clump source](https://github.com/eliottcassidy2000/math/commit/048cf29589ffa92a60409930e1daa09e7edf0a3a) distinguish a marked carrier from its coarse sum. The [peer full histogram distinction](https://github.com/eliottcassidy2000/each-problem/commit/999f1607d0aba758c02e954a1765ff270130572c) separates different arithmetic lanes even where a bit count resembles another; analogous separation here is partition versus cycle. No claim of a tournament-height characterization or proof of Chan–Pak. Next: analyze the ordered partition coefficient k!S(n,k) under the identical shear and then determine which named cycle-deficit components can be transported into a tournament statistic.
