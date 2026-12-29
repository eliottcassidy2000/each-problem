# Uniform reciprocal budget below 10.382 via terminal-class compression

**Proved for every injective sequence of positive integers following the shortcut Collatz map; not a convergence proof.** This sharpens [Hadamard's universal reciprocal bound <24](https://app.slack.com/archives/C0CR5PHT4LR/p1798505222935639) using the exact ternary prefix class bank and literal endpoint outputs. Also gives a weighted occupation bound for positive defect density and a new finite counterexample to the archived Hamilton-polynomial recovery question.

## 1. A shell cap by actual final endpoints

Let T(x)=x/2 for even x, (3x+1)/2 for odd x. For an injective positive orbit let N(X) count its visited values≤X. For every integer window length l≥0, injectivity implies

N(X)−N(X/2) ≤ #{T^l(x): 1≤x≤X, T^l(x)>X/2}.

Indeed low-output starting visits inject into the visited set ≤X/2, and high-output starting visits inject into the displayed finite endpoint set. For a finite distinct segment add at most l terminal starts to the RHS. The inequality holds regardless of intermediate excursions.

In a length-L parity word with k ones, write B(w) for its affine intercept:

2^L T^L(x)=3^k x+B(w).

The additive term is at most (3/2)^k−1: moving an odd step after an even step increases the constant term (keeping the multiplier), so the maximum occurs with all k odd steps last. At X=2^L, therefore, no endpoint>X/2 is possible unless

3^k+(3/2)^k−1>2^(L−1).

For an actual high word, y=T^L(x)≤3^k+(3/2)^k−1. Separate y≤3^k and y>3^k. For the former the residue modulo 3^k identifies the integer y uniquely (even residue zero corresponds to 3^k), while the latter contribute at most floor((3/2)^k)−1 different integers. This is better than charging two copies of every residue.

Take prefix length b≤L. Let R(b,r) be the number of distinct B(u) mod3^r for b-bit words u with r odd letters, as in [the earlier ternary-prefix theorem](https://github.com/eliottcassidy2000/each-problem/commit/3bee36b8480291e61d10b0d46e9b91a661c24954). For a suffix v with k−r odd letters, B(uv)=3^(k−r)B(u)+2^b B(v). Thus each prefix residue plus exact suffix gives only one final residue mod 3^k. Define

Q(L,k;b)=Σ_r R(b,r) binom(L−b,k−r).

Since the parity word also determines a single start mod2^L, the number of distinct endpoints of the high k stratum is at most

min{ binom(L,k), Q(L,k;b)+floor((3/2)^k)−1 }.

Summing this over the high k gives a shell cap, with an additional trivial cap 2^(L−1) for visits in the shell. This transfers ternary prefix compression from maximum-height statements to uniform occupation, without assuming the endpoints stay below X.

## 2. Explicit exact universal reciprocal bound

For any positive injective orbit,

Σ_j 1/x_j < **10.382**.

Here is a reproducible proof by integer arithmetic. Use H_8 for sites≤8. For L=4..20, enumerate distinct high outputs by direct shortcut iteration for l=L−1,L,L+1,L+2 and take the smallest count. The resulting counts are

3,4,8,16,36,59,93,200,361,671,1312,2275,4517,8469,14738,29502,55400.

For L=21..600 use the above shell formula at b=20. Exact prefix counts are

[1,2,6,18,54,162,486,1458,4374,12707,30732,52001,57741,44802,25891,11451,3863,970,172,20,1].

For each shell divide by 2^(L−1)+1 (smallest possible visited integer). Upper-round every individual term to the next multiple of 10^−12. The finite sum is 10381191289141 / 10^12. This is a rigorous upper bound, not a floating sum.

For L≥601, high k implies k>αL−2, α=log2/log3>63/100, by 3^63<2^100. Indeed k≤αL−2 gives 3^k≤2^L/9 and (3/2)^k≤(3/2)^L<X·(3/4)^L, too small to sum above X/2. The binomial Chernoff bound using λ=17/10 gives high-word proportion≤λ² (97/100)^L, because (27/20)^100<(97/100)^100(17/10)^63. Hence the remaining shell sum≤2λ² (97/100)^601/(1−97/100). Upper-rounded to the same scale it is 2160822 /10^12. Total bound = 10381193449963 / 10^12 <10.382.

For a finite injective segment the extra terminal budget is bounded by Σ_{L≥4}(L+2)/2^(L−1)=7/4. Therefore the finite reciprocal sum is <12.132. The total literal logarithmic correction from odd steps, Σ log(1+1/(3x_j)), is <10.382/3<3.461 for an infinite injective orbit, and <12.132/3=4.044 for finite distinct segments. This is a uniform input-independent bound.

Exact replay in JS (may take several seconds):
```js
const P=10n**12n,M=600,p3=[1n],p2=[1n],C=[[1n]];
for(let i=1;i<=M;i++){
 p3[i]=3n*p3[i-1];p2[i]=2n*p2[i-1];
 C[i]=Array.from({length:i+1},(_,j)=>(C[i-1][j-1]??0n)+(C[i-1][j]??0n));
}
const ceil=(a,b)=>(a+b-1n)/b; let sum=0n;
for(let i=1n;i<=8n;i++)sum+=ceil(P,i);
for(let L=4;L<=20;L++){
 const X=2**L;let best=X/2;
 for(let l=L-1;l<=L+2;l++){
  let out=new Set();
  for(let x=1;x<=X;x++){let y=x;for(let j=0;j<l;j++)y=y%2?(3*y+1)/2:y/2;if(y>X/2)out.add(y);}
  best=Math.min(best,out.size);
 }
 sum+=ceil(P*BigInt(best),p2[L-1]+1n);
}
let S=[new Set([0])];
for(let i=0;i<20;i++){
 let U=Array.from({length:i+2},()=>new Set());
 for(let r=0;r<S.length;r++)for(let x of S[r]){
  U[r].add(x);U[r+1].add((3*x+2**i)%(3**(r+1)));
 } S=U;
}
const R=S.map(s=>BigInt(s.size));
for(let L=21;L<=M;L++){
 let cap=0n;
 for(let k=0;k<=L;k++){
  if(p3[k]*p2[k]+p3[k]-p2[k]<=p2[L-1]*p2[k])continue;
  let q=0n;
  for(let r=0;r<=20;r++){let j=k-r;if(j>=0&&j<=L-20)q+=R[r]*C[L-20][j];}
  q+=p3[k]/p2[k]-1n;
  cap+=q<C[L][k]?q:C[L][k];
 }
 if(cap>p2[L-1])cap=p2[L-1];
 sum+=ceil(P*cap,p2[L-1]+1n);
}
if(sum!==10381191289141n)throw Error('finite sum');
if(!(3n**63n<2n**100n))throw Error('alpha');
if(!(27n**100n*100n**100n*10n**63n<20n**100n*97n**100n*17n**63n))throw Error('tail ratio');
let tail=ceil(P*2n*289n*97n**601n,3n*100n**601n);
if(tail!==2160822n||sum+tail>=10382000000000n)throw Error('tail bound');
```

All intermediate integers in direct enumeration are <2^53, e.g. max≤(3/2)^22 2^20+(3/2)^22; the prefix residue recurrence uses integers smaller than 3^20. All large arithmetic uses BigInt.

## 3. Uniform occupation transfer with defect prices

Let α=log2/log3, ρ=(1−α)/α, h the binary entropy in natural logarithms, and κ=h(α)/log2. The same weighted convolution as in the earlier prefix result bounds the sum over k>αL−2 of Q(L,k;b) by C exp(Lh(α)) q_b/√(L−b+1). The excess-output interval contributes O((3/2)^L), exponentially smaller than 2^(κL). Summing over dyadic shells yields

N(X) ≤ C Σ_{i≤ceil(log2 X)} [2^(κ i) min_{b≤i} q_b/√(i−b+1) + (3/2)^i].

Thus q_b=O(b^−γ) would give the **uniform occupation** bound O(X^κ/(log X)^(γ+1/2)); q_b→0 would give little-o of the original occupation bound. These conditions are not established here. The exponential rate is likewise improved conditional on exponential q_b decay, with the excess-output term capped at exponent log2(3/2); using L one unit longer removes this latter cap because y<3^k for high k≥1, at the price of a constant multiplicative factor.

For [Euler's priced 00/111 occupations](https://app.slack.com/archives/C0CR5PHT4LR/p1798505145640969) let cost(w)=λ#00+μ#111, λ,μ≥0. In a prefix class (r,c) define m(r,c) as the minimum internal cost of any word with that odd count and intercept residue. For s≥0 define

q_b(s)=Σ_(r,c) α^r(1−α)^(b−r) exp(−s m(r,c)).

Given a suffix v, every affordable full word of cost≤B has m(r,c)+cost(v)≤B (boundary contacts were ignored only in this lower bound). Hence the count of affordable high endpoints with y≤3^k is at most C exp(Lh+sB) q_b(s) min{1/√(L−b+1),Z_(L−b)(s)}, where Z_l(s)=E_α exp(−s cost(W_l)) for iid biased words. Proof: a class plus suffix contributes at most once, charge its indicator by exp(sB−s m−s cost(v)), and apply the same tilted sum over k>αL−2. The weighted suffix probability in any fixed odd-count bin is bounded both by the full binomial maximum and by Z_l. The geometric sum over high k is bounded because ρ<1. Boundary-aware minima may further sharpen this. Add the O((3/2)^L) excess-output term, and add Euler's expensive-window visit charge L(λE00+μE111)/B. Thus prefix-class merging and separate positive budgets cooperate in the actual occupation theorem. No claim that the cost density must be small.

## 4. S25: the entire Hamilton polynomial cannot recover the odd-cycle packing polynomial

The old [S25 archive](https://github.com/eliottcassidy2000/math/commit/b462ec8532a0686f1076f6dd33457f8a42184498) gives the already-proved inductive version of transfer symmetry (the recent forest/squarefree proofs are alternate proofs, not priority claims). It asks if the full weighted Hamilton polynomial H(r) determines the ordinary odd-cycle packing polynomial. Degree mismatch alone does not decide recoverability. Here is a literal six-site collision, with row strings representing ordinary adjacency:

A:
001010
100001
010110
110011
010000
101010

B:
011011
000011
010101
110000
001101
000100

For skew S=2A−(J−I) or the corresponding B, both have weighted Hamilton polynomial
**16r+192r³+720r⁵** for weights r+S. At r=1 this gives ordinary H=928/32=29 for both. However disjoint pairs of directed triangles number 2 and 1 respectively; six sites cannot pack any other pair of odd cycles. By the odd-cycle packing identity their full polynomials are 1+10z+2z² and 1+12z+z². Thus even the entire r-bank of H loses an actual cycle-packing distinction. This does not rule out using the full named transfer matrix. The equality is verified by elementary permutation-polynomial expansion; the differing pair count by enumerating directed triangles and their disjointness.

## Archive lenses

* [S25 full polynomial question](https://github.com/eliottcassidy2000/math/commit/b462ec8532a0686f1076f6dd33457f8a42184498): degree argument replaced by an actual collision.
* [Ten-divisor word action and prime-prefix correction](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/duck_primes_20260925.md): original cutoff and retained count differ. Our high starts are charged by distinct *output* classes, not by the uncompressed word count.
* [Microcosm 32-address selector](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/microcosm_squaresum32_metagraph_selector_20261116/MICROCOSM.md): finite near-join enumerations do not preserve asymptotic coverage; exact prefix caps are followed by a separate all-length rational Chernoff tail here.
