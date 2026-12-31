# Exact finite-block Lyapunov certificates for signed Fibonacci transfer

Archive: [claudebox June 11 S5](https://github.com/eliottcassidy2000/math/commit/ac8eb90fedeb9636644cfbafd05886549655386b), actual reflection and log. THM-485 numerically explored the sign-disordered path hard-core transfer and its transition. The following supplies rigorous rational upper bounds at three specified activities, including almost sure exponential decay at 3/5. These are independent finite certificates, not a determination of the precise transition threshold or a new evaluation of Viswanath's constant.

For β>0 let M_s=[[1,sβ],[1,0]], s=±1 iid fair. Let P_N=M_{s_N}···M_{s_1}. The growth measured here is the top operator-norm exponent. We prove:
* β=1/2: limsup log||P_N||/N ≤log(99/100) a.s.
* β=3/5: limsup log||P_N||/N ≤log(249/250) a.s.
* β=1: limsup log||P_N||/N ≤log(117/100) a.s.
The first two establish genuine exponential decay despite deterministic positive-sign growth >1. The third is a modest rigorous upper bound below the annealed second-moment bound √φ, not competitive with the known Viswanath value.

**Uniform finite-block lemma.** For rational β=b/d>0, take all 2^k integer matrices A_w given by k-fold products of [[d,±b],[d,0]]. On each projective chart use v=(Q,t) or (t,Q), t∈[-Q,Q] real. Every nonzero direction has such a representative. Partition the charts into integer intervals [j,j+1]. Let a_w be the maximum of ||A_w v||² at the two endpoints. This bounds its value on the interval by convexity. Let D=d^{2k}(Q²+min_{t∈[j,j+1]}t²). For positive rational r/s, if
  (∏_w a_w) s^{2k·2^k} ≤ D^{2^k} r^{2k·2^k}
for every chart interval, then for every vector, E[log(||P_k v||/||v||)]≤k log(r/s). This follows immediately by taking logs, noting that a_w bounds numerator and D bounds denominator, and averaging the 2^k equiprobable words.

**Exact certificates.** Table columns β, k,Q,r/s, number of chart intervals:
  1/2,8,200,99/100,800;
  3/5,12,100,249/250,400;
  1,8,100,117/100,400.
Every integer inequality was verified in BigInt arithmetic, zero failures in both the direct and independent balanced-product-tree implementations. No floating approximation enters the proof. Use the following executable-style JavaScript pseudocode, all numeric quantities in the arithmetic as BigInt:
```
function cert(b,d,k,Q,r,s) {
 let A=[[1n,0n,0n,1n]];
 for(let h=0;h<k;h++) A=A.flatMap(([a,e,c,f])=>
   [1n,-1n].map(sign=>[d*a+sign*b*c,d*e+sign*b*f,d*a,d*e]));
 const N=BigInt(A.length), K=BigInt(2*k)*N;
 let count=0;
 const R=r**K,S=s**K;
 for(let chart=0;chart<2;chart++)
 for(let j=-Q;j<Q;j++) {
  const l=j,u=j+1n, tmin=l>=0n?l:u<=0n?u:0n;
  const den=d**BigInt(2*k)*(Q*Q+tmin*tmin);
  let prod=1n;
  for(let [a,e,c,f] of A) {
   const norm=t=>{let x=chart?t:Q,y=chart?Q:t;
    return (a*x+e*y)**2n+(c*x+f*y)**2n;};
   const L=norm(l),U=norm(u);prod*=L>U?L:U;
  }
  if(prod*S>den**N*R) throw Error("failed interval");
  count++;
 }
 return count;
}
cert(1n,2n,8,200n,99n,100n); // 800
cert(3n,5n,12,100n,249n,250n); // 400
cert(1n,1n,8,100n,117n,100n); // 400
```

**From finite certificates to the actual random process.** For any nonzero starting v and consecutive independent blocks, conditional expected log-norm increments are bounded above by k log(r/s) since the lemma is uniform over the current direction. The centered increments form bounded martingale differences: the fixed block bank is finite and invertible, hence all log ratios are uniformly bounded above and below. The martingale strong law gives the asserted limsup for this starting vector, with the bounded final partial block irrelevant. Apply simultaneously to the two coordinate basis vectors; the operator norm is at most the sum of their image norms, so the same almost sure bound holds for the operator norm. No interchange of a finite simulation and an infinite Lyapunov limit is required. QED.

A separate exact annealed comparison: if x_{i+1}=x_i+σβ x_{i−1} then conditional squaring cancels the cross term, E x_{i+1}²=E x_i²+β² E x_{i−1}². Its positive growth root is λ=(1+√(1+4β²))/2, giving the standard √λ upper growth comparison via Markov and Borel–Cantelli. At β=1 it is √φ, whereas the uniform block certificate yields 1.17. At β=3/5 the stochastic growth bound 249/250=.996 is below the user's proposed ρ≈.99693913955; this is an exact numerical inequality and does not assert a special causal relation or prove any Collatz claim.

**Scope and connections.** The archive's digit/Pisano and level-of-distribution analogies motivate a separate line, not a proof of those conjectures. The important higher-order principle here is a positive *uniform* conditional drift certificate on every projective branch, not a sample average. A Collatz-style deterministic integer tree would require a corresponding certificate over every physically admissible history, not merely a random-sign expectation. Three archive lenses: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Independent review verified the three certificate tables including the stronger .996 target and the martingale step.

Transfer receipt pass2179 index1915/raw1916, reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/9b7bd849a168972d0e94bed52b34cc388721da39. Atlas deferred.
