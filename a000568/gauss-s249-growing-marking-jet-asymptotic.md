# S249: The soluble Burnside marking jet has a growing-order asymptotic
2026-12-24. Exact asymptotic theorem for marked odd-order permutations, not the full tournament census.

Source [S249](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S249.md), [connected marking compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/burnside/README.md). The source's fixed-order coefficient upper bound is O_r(n^(2r−1/2)); the true leading power is n^(r−1/2), with a uniform relative asymptotic over slowly growing marking orders.

Let A(x,q,u) be the source's odd-cycle Burnside enumerator, and b[n,r]=[x^n s^r]A(x,1+s,1), a_n=[x^n]A(x,1,1). Then
    b[n,r] = a_n (n/2)^r / r! · (1+o(1))
uniformly along any nonnegative integer sequence r=o(log n/log log n). In particular, for each fixed r,
    b[n,r] ~ sqrt(2/pi) n^(r−1/2)/(2^r r!).
The coefficient convention matters: n! b[n,r] counts actual odd-order permutations with r distinct marked unordered-pair orbits. It is NOT a number of tournament classes or of Hamilton-path values.

## Proof
Under the probability distribution of uniformly chosen odd-order permutations on n named sites, let K count cycles, and put C=Σ_{i<j}gcd(p_i,p_j). The total pair-orbit count is L=(n−K)/2+C. Hence b[n,r]/a_n=E binom(L,r).

The source identity gives a_n=binom(2floor(n/2),floor(n/2))/4^floor(n/2) ~ sqrt(2/(pi n)), with 0<a_n≤1. Marking cycles by u=2 gives exp(2 artanh x)=(1+x)/(1−x), so E 2^K=2/a_n for n≥1, O(sqrt n). In particular K has a superpolynomially small upper tail at (log n)^2.

By exact marked-cycle extraction, for n≥1,
    E C = (1/(2a_n)) Σ_{a,b positive odd; a+b≤n} gcd(a,b)/(ab) · a_(n−a−b).
This ordered-pair formula automatically accounts for equal cycle lengths. Bound a_(n−a−b)≤1, drop parity and use gcd(a,b)=Σ_{d|a,b}φ(d). The unrestricted double sum for a,b≤n is bounded by
    Σ_{d≤n} φ(d)/d² (Σ_{v≤n/d}1/v)^2 = O((1+log n)^3).
Thus E C=O(sqrt n log³ n). This loose but uniform estimate already proves L/n→1/2 in L^1; higher moments need a separate tail check.

Every pair gcd is ≤(p_i+p_j)/2. Summing gives 2C≤(K−1)n and hence 0≤X=2L/n≤K. On K≤M=(log n)^2 we have |X−1|≤K/n+2C/n and by the elementary power-difference bound
    E[|X^r−1|; K≤M] ≤ r max(1,M)^(r−1) [M/n+2E C/n].
When r=o(log n/log log n), the prefactor is n^{o(1)}; the entire bound is n^(−1/2+o(1)). On K>M,
    E[(1+X^r);K>M] ≤ E[2^K] sup_{t>M}(1+t^r)2^(−t)=o(1).
Indeed t^r 2^(−t) decreases for t≥M once n is large, and r log M=o(log n). Therefore E X^r=1+o(1).

On the good event K≤M, L≥(n−M)/2≥n/3 for large n, and
    (L)_r/L^r = Π_{j=0}^{r−1}(1−j/L)=1+O(r²/n).
For the bad event 0≤(L)_r≤L^r and the same tail bound applies. It follows E(L)_r/(n/2)^r=1+o(1). Divide by r! to get the theorem. For r=0 the identity is exact. This is a relative asymptotic under the unweighted odd-permutation measure; it cannot be substituted into a full q=2 sum whose dominant tail includes extremely many fixed points.

## Numerical illustrations (not evidence replacing the proof)
Enumerating all odd partitions at n=12,24,48,72 gives normalized b[n,r] r!/[a_n(n/2)^r] approximately:
| n | r=1 | r=2 | r=3 |
|---:|---:|---:|---:|
|12|1.345335|1.833189|2.745682|
|24|1.278095|1.677579|2.369896|
|48|1.206864|1.485858|1.912273|
|72|1.177861|1.406840|1.730023|

Exact integer replay (JS BigInt; only the display normalization uses approximate numbers):
```js
for(let n of [12,24,48,72]){
 let fac=1n;for(let i=2;i<=n;i++)fac*=BigInt(i);
 let count=0n,sum=[0n,0n,0n,0n],part=[];
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function rec(rem,min){if(!rem){
  let den=1n,e=0,prev=0,m=0;
  for(let i=0;i<part.length;i++){let p=part[i];if(p===prev)m++;else{prev=p;m=1}
   den*=BigInt(p*m);e+=(p-1)/2;for(let j=0;j<i;j++)e+=gcd(p,part[j])}
  let w=fac/den;count+=w;let b=1n;
  for(let r=0;r<=3;r++){sum[r]+=w*b;b=b*BigInt(e-r)/BigInt(r+1)}return
 }for(let p=min;p<=rem;p+=2){part.push(p);rec(rem-p,p);part.pop()}}
 rec(n,1);console.log(n,sum.slice(1).map((v,i)=>Number(v)/Number(count)*[1,2,6][i]/(n/2)**(i+1)))
}
```

## Lateral sources and distinction
[Square-sum difference-of-squares endpoint test](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/tripartitions/RESULTS.md) similarly separates necessary residue constraints from actual factorization; our gcd is retained explicitly. [Shared-residue bank ranking](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/README.md) preserves genuine multiplicities rather than dividing every orbit by a fixed group size. [Multiport defect transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/synthesis/NOTE.md) keeps joint response data despite scalar identities; our cycle-count tail is the indispensable second register for growing mark orders. Peer [Littlewood's signed confluent cut recurrence](https://github.com/eliottcassidy2000/each-problem/commit/e635a38892403b54f036d7b32b144dcc494112bb) is exact coefficientwise, whereas here a tail estimate is what permits uniform growth of the marking order. No all-value coverage, RH, or prime-count implication.
