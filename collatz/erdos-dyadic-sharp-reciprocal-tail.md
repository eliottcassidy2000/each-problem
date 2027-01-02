# Sharp clipped-reciprocal barrier for the dyadic affine endpoint error

For the shortcut Collatz map, every parity word of length t is realized by exactly one residue modulo 2^t. This follows by induction: holding the first j letters fixed, adding 2^j to the start changes the j-th endpoint by an odd power of 3, hence flips the next parity. Consequently for uniform starts in a complete dyadic bank the affine endpoint offset has the exact law R_0=0, R_{j+1}=A_j R_j+B_j, with fair independent (A,B)=(1/2,0),(3/2,1/2). No asymptotic independence of a physical orbit is used.

For a>=0, b>0, C=a+b define F(x)=1 for x<=a and C/(x+b) otherwise. The tail operator is T F(x)=(F(2x)+F((2x-1)/3))/2 for x>=0, extending F=1 at negative arguments.

**Theorem.** TF<=F everywhere iff b>3/2 and a>=1/(2b-3). The minimum possible C in this family is 3/2+sqrt(2), achieved at b=(3+sqrt(2))/2 and a=1/sqrt(2).

Proof. Below a there is nothing to prove. Let d=(3a+1)/2. For x>=d both branches are unclipped (and 2x>=a). Dividing out C and clearing positive denominators gives
2(2x+b)(2x+3b-1) - (x+b)(8x+6b-1)
= (2b-3)x-b.
For large x this cannot be nonnegative if b<=3/2. For b>3/2 its minimum on [d,infinity) is at d. The condition is exactly a>=1/(2b-3). On [a,d] the odd branch is clipped at 1; clearing denominators gives the concave quadratic
C(3x+b)-(x+b)(2x+b).
At a it equals a(a+b)>=0 and at d the inequality is exactly the preceding unclipped inequality. Hence it is nonnegative everywhere on the interval. This proves necessity and sufficiency. Minimizing b+1/(2b-3) over b>3/2 is elementary (set u=2b-3, apply AM-GM to u/2+1/u).

In particular P(R_t>x)<=F(x) for every t by monotone induction. The rational choice b=11/5, a=5/7 yields F(x)=min(1,102/(35x+77)) for x>=0, coefficient 102/35. The exact minimizing choice yields
E sqrt(R_t) <= sqrt(a)+(C/sqrt(b))(pi/2-arctan sqrt(a/b)) < 2.912
by integrating the tail of sqrt(R_t). The rational choice gives <2.914. These are upper bounds, not claims of optimal moments. A useful hostile test: b=3/2, a=2/3, C=13/6 does NOT dominate TF. At x=2, TF=104/165>13/21=F.

The computed reciprocal class optimum is not the best conceivable tail: T^j F is a decreasing sequence of valid uniform barriers. Indeed R_t is stochastically increasing in t, by monotonicity of T applied to the zero law. For any j, t, T^j F dominates the tail of R_t (if t>=j apply T^j to the induction bound at t-j, and otherwise use monotonicity of the R_t laws). The finite sequence preserves exactly the clipped thresholds. It does not imply a lower bound on a particular named common-hit fiber or a deterministic descent.

Exact finite replay (Node/JS): through t=16, check all left limits at positive support jumps above a=5/7 using integer inequalities. Output 74197 tests.
```js
let nums=[0], checks=0;
for(let t=1;t<=16;t++){
  const d=2**t;
  nums=nums.flatMap(x=>[x,3*x+d/2]).sort((a,b)=>a-b);
  for(let i=0;i<nums.length;i++){
    if(i>0&&nums[i]===nums[i-1])continue;
    const n=nums[i]; if(7*n<=5*d)continue;
    if(BigInt(nums.length-i)*BigInt(35*n+77*d)>102n*BigInt(d)*BigInt(d))
      throw Error("barrier");
    checks++;
  }
}
console.log(checks);
```

Context: [Principia's public Collatz campaign](https://huggingface.co/datasets/principia-math/collatz-campaign) motivates the uniform endpoint-error question. The argument here is independent elementary mathematics, not a replay of its Lean files. Archive mechanisms: [clipped Pascal rank supersolution](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/littlewood-gilbreath-sharp-total-near-range-all-depths.md), [moving quadratic sign cutoff](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/skolem-moving-quadratic-sign-cutoff-without-multiplying-guards.md), [affine carry interface](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/experiments/collatz_carry_interfaces_20261004.py). The 7/4 same-address problem still requires retaining the actual integer and its marked fiber; an averaged tail cannot provide a uniform lower fiber mass or settle Collatz.
