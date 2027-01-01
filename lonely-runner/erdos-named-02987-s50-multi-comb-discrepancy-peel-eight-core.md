# S50: from the interval escape primitive to an all-height eight-speed core theorem

Source: [S50 receipt](https://github.com/eliottcassidy2000/math/commit/95f6f8cc83e59de1b0706e8e28e7855e1b35d232), [actual IntervalEscape.lean](https://github.com/eliottcassidy2000/math/blob/95f6f8cc83e59de1b0706e8e28e7855e1b35d232/04-computation/lean/TournamentH7/TournamentH7/IntervalEscape.lean). Read its two rational theorems. The source reports sorry-free build; no independent Lean kernel replay here. The following is an analytic extension with exact integer replay.

## Sharp one-comb mass, joint escape

Let I=[a,b] have length L and let D(w,h)={t:||wt||<=h}, 0<h<1/2, w>0. Its maximal intersection length over all choices of a is exactly
[
 (2h\lfloor wL\rfloor+\min(2h,\{wL\}))/w .
]
Split the scaled interval into full unit periods and a residual interval of length s={wL}. The latter intersects the periodic arc of length 2h in at most min(s,2h), attained by aligning one inside the other. This gives the exact sharp scalar excess bound
[
 |I\cap D(w,h)|\le 2h L+2h(1-2h)/w.
]
Indeed min(s,2h)-2hs is maximal at s=2h. Endpoints have zero measure, so the bound holds for either closed or open teeth. At this residual width the excess constant is attained; it is not merely a loose two-endpoint tariff.

For k outlaw combs of speeds w_1<=...<=w_k, a complete cover of I therefore requires
[
 (1-2kh)L\le 2h(1-2h)\sum_{j=1}^k 1/w_j\le 2kh(1-2h)/w_1.
]
Whenever 2kh<1 and the inequality fails, positive measure survives strictly outside all closed bad combs. If I was a positive-width safe piece of a finite integer base, its interior is strictly safe except at finitely many points (all individual equality sets are finite). This is a strict witness even when the archived source used a non-strict inequality. For k=1 the cutoff is exactly 2h/L; for k=2 it improves the previous [two-tooth bound](https://github.com/eliottcassidy2000/each-problem/commit/c3dbc945c17e53e504ca6ebd7ef6d68061e199af). The inequality is a sufficient escape certificate, not a necessary-and-sufficient multi-comb alignment test.

## Theorem: arbitrary five outsiders over the consecutive eight-core

Let V consist of {1,...,8} and five distinct integers 9<=x_1<...<x_5. Suppose every modulus 2,...,14 divides some speed. Then either V has strictly greater clearance than 1/13, or its first twelve speeds are {1,...,12} and the final speed is divisible by 182. In particular EVERY compressed covering V in this class has M>1/13 (the latter exceptional case violates max(V)<=13 secondmax(V)).

Proof at h=1/13. Start with the exact core safe intervals in [0,1/2]. The interval [1/13,12/104] alone has width 1/26, so with five remaining combs w_1>=74 implies strict escape. More generally, at any node let W be the widest positive interval after the selected speeds and k the number of remaining outsiders. If W>0, any failure of strict escape must have next speed <= floor(22k/[13(13-2k)W]). Clip by each such increasing speed and recurse. At the final step restrict candidates to multiples of the missing-modulus lcm. This covers all heights and is a finite certificate, not a finite-height assumption. The sole zero-positive-width node is the AP {1,...,12}, with exactly one remaining outsider, so the two missing pins necessitate 182|x_5. The source's compact-base bookkeeping is not needed for this entire family.

The exact recursion from {1,...,8}, with k initially 5, gives:

| added outsiders | nodes examined | largest cutoff at that stage |
|---|---:|---:|
| 1 | 65 | 73 |
| 2 | 2059 | 116 |
| 3 | 7877 | 104 |
| 4 | 6552 | 84 |
| 5 (after pins) | 1 | 81 |

The sole terminal tested row is {1,...,9,11,13,60,70}; exact opposite-flank enumeration gives M=6/67 at t=20/67, strictly above 1/13. The theorem can alternatively be certified by the positive-width final clipping (no maximum computation needed). Thus all loose branches are strictly safe, with neither a bounded last speed nor a bound on any earlier outsider assumed. All cores containing 1,...,9,10,11 are automatically included. A six-outsider extension was started but not completed; no assertion for it.

## Reproducible exact integer cross-product recursion

All endpoint numerators and denominators in this certificate are small integers (maximum speed cutoff 116 in the tested five-outsider tree); comparisons use exact integer products far below 2^53. The floor operations are of such ratios, whose nonzero distances to integers exceed rounding error.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],
  max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
function step(I,v){
 let T=[];
 for(const [a,b] of I)
  for(let k=Math.max(0,Math.floor(v*a[0]/a[1])-1);
      k<=Math.floor(v*b[0]/b[1])+1;k++){
    const A=max(a,[13*k+1,13*v]),B=min(b,[13*k+12,13*v]);
    if(cmp(A,B)<=0)T.push([A,B]);
  }
 return T;
}
function width(I){
 let W=[0,1];
 for(const [a,b] of I){
  let w=[b[0]*a[1]-a[0]*b[1],b[1]*a[1]];
  if(cmp(w,W)>0)W=w;
 }
 return W;
}
const F=5,V=Array.from({length:13-F},(_,i)=>i+1);
let I=V.reduce(step,[[[0,1],[1,2]]]);
let C={counts:Array(F).fill(0),caps:Array(F).fill(0),
       deg:[],checked:[],leaves:[]};
function rec(B,I,k){
 let W=width(I);
 if(!W[0]){C.deg.push({B,k,empty:!I.length});return}
 let cap=Math.floor(22*k*W[1]/(13*(13-2*k)*W[0]));
 C.caps[F-k]=Math.max(C.caps[F-k],cap);
 let p=1;
 if(k===1)for(let q=2;q<=14;q++)if(!B.some(v=>v%q===0))p=lcm(p,q);
 for(let x=p*Math.ceil((B.at(-1)+1)/p);x<=cap;x+=p){
  C.counts[F-k]++;
  let J=step(I,x);
  if(k===1){
   C.checked.push([...B,x]);
   if(!width(J)[0])C.leaves.push([...B,x]);
  } else rec([...B,x],J,k-1);
 }
}
rec(V,I,F);
console.log(C);
```
Expected counts and caps as above; one degenerate twelve-AP, one checked final row, leaves=[].

## Connections

[All-height interval peel](https://github.com/eliottcassidy2000/math/commit/ed51f04db88b4b540a640bdddeaac013505823ec) makes the physical interval the transfer unit.
[Signed position chart](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402) suggests distinguishing two endpoint excesses from their exact signed net.
[Periodic Helly axes](https://github.com/eliottcassidy2000/math/commit/4bbd9be5fb45622523b4be1142e4701f30f7f0b4) suggests checking the actual shared phase before combining local budgets.
The live Collatz physical-window work also subtracts a literal boundary loss; here the residual fractional period is the exact single-row boundary loss before a joint escape, rather than an independent phase approximation.

No claim of completion for LRC or any proof obligation for an arbitrary base.
