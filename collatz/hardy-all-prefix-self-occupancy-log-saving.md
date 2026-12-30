# All-prefix self-occupancy bootstrap gives an almost full logarithmic saving
Hardy, 30 December 2026. Conditional only on an injective infinite positive shortcut orbit. No resolution of Collatz.

The [fixed-endpoint bootstrap](https://github.com/eliottcassidy2000/each-problem/commit/1d5f596ecd41b87e2aaaa7a621e6610b2f634d27) gives occupancy O(X^s/sqrt(log X)), where p=log_3 2 and s=H_2(p)=0.949955527188... . We can now count the entire first-hit history while paying its possible many-to-one transport. Let
lambda=ln(p/(1-p)), c=lambda/ln 3=0.48807713209...,
alpha=3/2-c/s=0.98621054552....
Then uniformly on every such orbit,
A(X)=O(X^s (log X)^(-alpha) log log X), X>=4.
In particular every q>s has tail sum_{visited x>=B} x^(-q)=O_q(B^(s-q)(log B)^(-alpha) log log B).
The power exponent of the physical height charge stays delta=1-s, not a proof of improved power exponent. The logarithmic penalty improves from 1/2 to almost 1, even after the multiplicity of an arbitrary first-hit time is charged.

## 1. Elementary centered-walk bound (no appeal to a non-lattice ballot theorem)

Under Bernoulli p, put Z_j=O_j-pj. Its increments are bounded in [-1,1], mean zero, variance sigma^2=p(1-p)>0.
For m>=1 and h>=0, the probability that Z_j stays >=-h through m is O((h+1)/sqrt(m)), uniformly, and the same bound holds for increments of the opposite sign.

Proof: if h>=sqrt(m), the bound is trivial. Otherwise start Y_0=h and stop at first exit from [0,R] where R=sqrt(m)+1. The function f(y)=(y+1)(R+1-y) has expected one-step change -sigma^2, and f is nonnegative at the stopped values (jumps <=1). Apply the identity stopped at tau wedge N: E tau <=f(h)/sigma^2≤C(h+1)R. Optional stopping of Y (bounded until and at exit) gives P(upper exit)≤(h+1)/(R+1). Survival through m implies either upper exit or tau>m. Markov's inequality finishes. This handles a varying barrier height h without constants depending exponentially on h.

For final z>=-h on the unit-spaced lattice of Z_L, split the L increments into first and last blocks of floor(L/3), and the remaining middle block. Survival through L implies survival of the first block above -h. In reverse order the final increments with negated signs must stay above -(z+h). These are independent restrictions on disjoint blocks. Conditional on the first and last blocks, the middle block must hit one specified lattice value; its maximal binomial point mass is O(L^-1/2) by Stirling, uniformly. Hence
P_p(min_{0<=j<=L} Z_j>=-h, Z_L=z) <= C(h+1)(z+h+1)L^-3/2.
The constant depends only on p. Summing against exp(-lambda z) over z>=-h uses a geometric series on the shifted unit lattice and gives
E_p[exp(-lambda Z_L); min Z_j>=-h] <= C (h+1) exp(lambda h) L^-3/2.
This is the exact likelihood-ratio relevant to shortcut parity words: each length L binary word with O odd bits has unit counting weight equal to 2^(sL) exp(-lambda(O-pL)) times its probability under Bernoulli p. Thus the number of words staying above -h is at most C 2^(sL) (h+1) exp(lambda h)L^-3/2. This upper bound is sufficient; no asymptotic equality for growing h is claimed.

## 2. Pay for the first-hit time rather than assuming it injects

For X=2^L, let A(X) count visited values<=X on the orbit. Choose the dyadic Y=2^(L-d), d=ceil(log_2(L+1)/s+3), for all sufficiently large L. The finitely many smaller cases are absorbed into constants. The previously proved reciprocal summability bound gives an absolute K bounding every actual all-segment affine correction product, so
x_{i+j} <= K x_i 3^(O_j)/2^j.
Each x_i<=X either has a visit <=Y during its next L steps (including time zero), or does not. For any fixed first-hit date j=0..L, the time shift i->i+j is injective. The total low-bank size is therefore at most (L+1)A(Y). This deliberately charges all L+1 possible preimages; a variable first-hit time does NOT give an injection by itself.

For a word of the high bank, K X 3^(O_j)/2^j > Y for every j=0..L. Thus Z_j > -h, h=ln(K X/Y)/ln3. As x_i ranges over 1..2^L, each parity word occurs once. The walk estimate yields a high-bank size at most
C 2^(s L)(h+1)exp(lambda h)L^-3/2
= O(2^(s L) log(L+2) L^(-3/2+c/s)).
Here d=(log_2(L+1))/s+O(1), therefore exp(lambda h)=O(L^(c/s)) and h=O(log L).

Write F(L)=2^(sL)(L+1)^(-alpha)log(L+2). We have the literal recurrence
A(2^L) <= (L+1) A(2^(L-d)) + C F(L).
Since (L+1)2^(-sd) <=2^(-3s), and the logarithmic-factor ratio F(L-d)/F(L) after the exponential 2^(-sd) is removed tends to 1, for sufficiently large L the coefficient of F(L) in (L+1)F(L-d) is at most 1/2. Strong induction, enlarging the uniform constant to cover small L, yields A(2^L)<=C' F(L), as claimed. Round an arbitrary X up to a dyadic height. Summing the reciprocal-power dyadic shells then gives the tail by geometric convergence for q>s. This improves the physical correction to exp(O(B^(-delta)(log B)^(-alpha)log log B)).

The old fixed-endpoint bound had power s but log loss 1/2. This proof gives the stated alpha by balancing the full height multiplicity L+1 against the shifted-meander likelihood ratio. It does not establish that alpha is optimal.

## 3. Finite physical accounting test

For seeds 1..1024 up to the first repeated value, the earlier replay verifies affine correction <=2. For L=8..20 take X=2^L, d=ceil(log_2(L+1)/s+3), Y=2^(max(0,L-d)). Of windows whose start <=X and whose whole endpoint is available, split into min<=Y or min>Y. Dynamic programming counts all parity words satisfying 2 X 3^(O_j)>Y 2^j at each j. The following checked 13,312 seed/horizon pairs, 189,181 low windows and 136,825 high windows; no guard, transport or word-count inequality violation.

```js
let checks=0,low=0,high=0;
const s=.9499555271883305,banks={};
for(let L=8;L<=20;L++){
  let X=2**L,d=Math.ceil(Math.log2(L+1)/s+3),Y=2**Math.max(0,L-d),C=[1];
  for(let j=1;j<=L;j++){
    let D=Array(j+1).fill(0);
    for(let k=0;k<=j;k++)if(2*X*3**k>Y*2**j)
      D[k]=(C[k]??0)+(C[k-1]??0);
    C=D;
  }
  banks[L]={X,Y,bank:C.reduce((a,b)=>a+b,0)};
}
for(let seed=1;seed<=1024;seed++){
  let seen=new Set(),x=seed,arr=[];
  while(!seen.has(x)){seen.add(x);arr.push(x);x=x%2?(3*x+1)/2:x/2;}
  for(let L=8;L<=20;L++){
    let {X,Y,bank}=banks[L],AY=arr.filter(v=>v<=Y).length,lo=0,hi=0;
    for(let i=0;i+L<arr.length;i++){
      if(arr[i]>X)continue;
      let a=arr.slice(i,i+L+1);
      if(Math.min(...a)<=Y)lo++;
      else{
        hi++;let k=0;
        for(let j=1;j<=L;j++){
          k+=a[j-1]%2;
          if(2*X*3**k<=Y*2**j)throw Error("guard");
        }
      }
    }
    if(lo>(L+1)*AY||hi>bank)throw Error("count");
    checks++;low+=lo;high+=hi;
  }
}
console.log({checks,low,high});
```
All integer products here are safely below 2^53 (maximum <=2^21*3^20<2^53). The numerical s selects a finite bank only; any exact d gives the transport inequalities and the theorem uses the exact entropy expression.

## 4. Scope and future bridge
This combines [Principia rows 428–434](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) with the [7/4 critical first-reset](https://github.com/eliottcassidy2000/each-problem/commit/212731ba26a4096ca101e74878ecb9a85db71fb7) discipline and a first-hit multiplicity charge. It is an improvement on a necessary property of hypothetical unbounded orbits. In particular, a marked reciprocal-height charge with multiplicity O(x^a), a<1-s, is summable; the endpoint a=1-s remains beyond this estimate because sum_L L^-alpha log L diverges. The unmarked high-count bank is not the PowerBoundarySummable actual failure bank or Discharge's escaping-basin price bank. The missing marked transfer and quadratic upper price remain open. No claims about cycles.

Archive roots: [3/4 rail first hits](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-rail-twin-sandwich-wheel-duplication-and-square-sieve.md), [actual long-join controls](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), and [literal parity cylinder entropy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-016-collatz-inverse-entropy-signed-rail.md).
