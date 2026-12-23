# S260 continuation: exact transitive norm intersection and a full angular exclusion for split-prime switches

Status: two all-order restricted theorems, and a finite exact base through order6. Not a proof of Chan–Pak or quasiperfect existence. Chronological rotation 138/5413. [Pinned S260 norm source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/arithmetic/QUASIPERFECT_NORMS.md).

Use H(A)=y, Q2(A)=number of ordered spanning two-path covers allowing empty blocks, x=Q2−y. The inherited physical construction has H(C3[A,A,1])=x²+2y², with x,y positive odd, x≥ny for n=|A|. We ask when this is also 1+2m². Keep the actual path-cover sidecar, not just an arithmetic norm.

## 1. All transitive modules: exactly the first and third rung

For A=TT_n, y=1 and x=2^n−1. Thus m²=2^(2n−1)−2^n+1. The only positive solutions are n=1,m=1 and n=3,m=5. Check n=1,2,3 directly. For n≥4,
`(2^(n−1)+1)² < m² < (2^n−1)²`.
But m odd and (m−1)(m+1)=2^n(2^(n−1)−1). Exactly one of m−1,m+1 has valuation1; the other has valuation n−1. Consequently m≡±1 mod2^(n−1), and there is no such integer strictly between 2^(n−1)+1 and 2^n−1. Contradiction. This closes S260's explicit all-transitive exponential/Pell intersection question, rather than relying on numeric Pell iterations.

## 2. All split-prime representation switches in a broad angular sector

Let q=a²+2b² be an odd prime, a,b positive integers, D=|a²−2b²|, B=4ab. In Z[sqrt(−2)] use the ratio of a+b sqrt(−2) to its conjugate (or its inverse) to replace one chosen norm-q factor in a representation. The starting element is 1+m sqrt(−2); assume the switch is integral (q divides the norm and the relevant prime element divides it). Signs and conjugation are allowed to make output x,y positive.

The inverse switch is multiplication by (a²−2b² ± 2ab sqrt(−2))/q. Reading its real coordinate gives the necessary equation
`|(a²−2b²)x ± B y|=q`.
In particular x/y≤(B+q/y)/D. D is never zero. For y≥3, this is at most (B+q/3)/D. Hence for EVERY split prime satisfying
`3B+q < 21D`,
all nontransitive physical modules lie at order at most6. (An arbitrary fixed q has a finite n cap; this angular sector gives one uniform small cap.) Transitive modules were completely classified above with no angular restriction.

Exact labeled subset-DP through n6 finds only:
- n1: (x,y,m)=(1,1,1), one board;
- n3: (7,1,5), six boards;
- n3: (9,3,7), two boards.
No other board in orders2,4,5,6 qualifies. Thus in this entire sector the only split-prime switch capable of making a physical norm-shaped target is q=3: for the three norms 3,51,99, only their prime divisors 3,17,11 need consideration. q=17 (a=3,b=2, D=1,B=24) violates the sector condition. q=11 (a=3,b=1) satisfies the sector but |7·9±12·3| is 27 or99, neither11. q=3 satisfies the sector and the inherited norm3 switch realizes all three. In particular the factor11 and factor19 routes are impossible for every tournament, not merely for TT or small boards. The sector includes arbitrary split primes far from the angle a/b=√2. No distribution theorem for those primes is required.

## 3. Odd C3-component count is completely excluded except the bare triangle

Take any ordinal sum of t singleton SCCs and k cyclic-triangle SCCs. Hamilton paths factor. Ordered two-path covers also factor because each of the two labeled paths passes through SCCs in their fixed order, with individual empty slots allowed. Thus y=3^k,Q2=2^t12^k. Put l=t+2k so x=y(2^l−1). The distinguished shape requires
`m²=3^(2k)(2^(2l−1)−2^l)+(3^(2k+1)−1)/2`.
For k odd and l≥3, the first term vanishes mod8 and 3^(2k+1)≡11 mod16. Hence m²≡5 mod8, impossible. For k odd and l<3 only k=1,t=0 is possible, giving m7. For k=0 use §1. For positive even k, the argument does not suffice; an exact integer-square scan k≤60,t≤180 finds no new solutions, but no global claim is made.

## Replay (JS, exact integer DP)

~~~js
for(let n=1;n<=6;n++){
 let M=1<<n, E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let profiles={};
 for(let mask=0;mask<2**E.length;mask++){
  let adj=Array(n).fill(0),h=Array(M).fill(0),dp=Array.from({length:M},()=>Array(n).fill(0));
  E.forEach(([i,j],a)=>{if(mask>>a&1)adj[i]|=1<<j;else adj[j]|=1<<i});
  h[0]=1;for(let i=0;i<n;i++)dp[1<<i][i]=1;
  for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(s>>i&1){
   h[s]+=dp[s][i];for(let j=0;j<n;j++)if(!(s>>j&1)&&(adj[i]>>j&1))dp[s|1<<j][j]+=dp[s][i];
  }
  let y=h[M-1],Q=h.reduce((v,a,i)=>v+a*h[(M-1)^i],0),x=Q-y,m=Math.sqrt((x*x+2*y*y-1)/2);
  if(Number.isInteger(m)){let k=[x,y,m].join(',');profiles[k]=(profiles[k]||0)+1}
 }
 console.log(n,profiles);
}
~~~

All integers through n6 are exact in JS Number (Q2≤(n+1)n!, and squared values below 2^53). The scanned board total is Σ_{n=1}^6 2^binom(n,2)=33867. The shell scan uses BigInt and Newton's integer square root.

## Connections

S260's prime-norm divisibility, the old exponential/Pell fixed-height fence, and the SCC product/ordered-slot Hall compiler now have an exact angular obstruction. The hidden parity of an odd number of C3 blocks imposes a mod8 barrier not visible in the common integer norm. Fermat's S6037 factorial-floor physical relabeling correction ([peer result](https://github.com/eliottcassidy2000/each-problem/commit/74e39b80b4fe2912e30e7d7b785a90da7dacb62c)) similarly preserves actual graph size rather than merely a numerical output; here the cut injection bounds size in terms of the swapped norm coordinates. General q near the balanced angle and even-k SCC modules remain open. The actual diagonal norm family is restricted, not the full Chan–Pak spectrum.
