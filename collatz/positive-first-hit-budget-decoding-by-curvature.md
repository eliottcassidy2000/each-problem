# A physical first-hit endpoint decodes the full positive-rail budget

The [first-hit factorization and depth-70 order](https://app.slack.com/archives/C0CR5PHT4LR/p1798321249471099) compare the endpoint against the halving budget E. For every actual positive first-hit path of odd depth 1≤r≤**62,914,560**, the integers r and its terminal x alone give the exact budget:

```
E = ceil(log₂(3^r x)).
```

This does not construct a path at any such depth or minimize its budget. It improves the depth of an exact ordering and reconstruction statement, not a convergence bound.

Write x=x_r→…→x_1→1 for the actual accelerated odd orbit, stopped at its first hit. The x_i>1 are distinct. The curvature factor is
```
2^E = 3^r x ∏_(i=1)^r(1+1/(3x_i)).
```
The new bound uses **common path membership**, not merely distinctness. Put B=2^23. If any state is <B, pick the one furthest from 1. Every other state <B lies on its deterministic forward branch; there is no independent choice of a small state at each depth. On all such branches the sum of 1/(3y) over y<B and y>1 is at most
```
252837631402 / 2^40 < 23/100,
```
from the exact upward-rounded replay below. This bound applies even if the original terminal x is far beyond B. The maximizing rounded small-state branch starts at 993. The replay tests every odd start <B, reducing to a smaller certified start before using its accumulated weight.

The remaining states are distinct odd integers ≥B+1. There are at most r, and convex midpoint integration gives the rigorous bound
```
Σ_large 1/(3x_i) ≤ (1/3)Σ_(j=0)^(r−1) 1/(B+2j+1) ≤ (1/6) log((B+2r)/B).
```
For r≤15B/2, this last term is at most (2/3)log 2. Since log 2>2(1/3+1/81)=56/81>69/100, adding the small-state bound gives strictly less than log 2. Using log(1+z)≤z, the curvature product is strictly between 1 and 2. Thus 2^(E−1)<3^r x<2^E and the budget decoder follows. The same argument gives a general logarithmic curvature bound for every depth using this B, without promising that it stays below one bit past the stated horizon.

Each upward integer weight w in the replay is verified by the exact integer inequality w·3y≥2^40. All used sums and raw forward iterates are checked to fit the exact safe-integer range. The largest raw 3y+1 is 60,342,610,919,632; the largest number of accelerated moves to 1 in this finite bank is 248. These are checks only for the small-state prefix bank, not a claim about every terminal of depth 62 million.

Three archive lenses: the [graded toric image](https://github.com/eliottcassidy2000/math/commit/7652a0b409bd1039795c42d68725c1fdf77668d4) keeps a unique grade when the correction cannot bridge one grade; the [reverse-Markov gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) contrasts averages with the deterministic bound needed here; and the [27 inverse circle](https://github.com/eliottcassidy2000/math/commit/a579ec3cc517e62d9434e9a25160ad2f9de0dbdf) separates complete modular phase data from actual co-occurrence on one forward branch.

## Replay

```javascript
function scan(B){
const Q=2**40, a=new Float64Array(B/2), p=new Uint32Array(B/2);
let max=0, arg=1, peak=1,maxSteps=0;
for(let n=3;n<B;n+=2){
 let x=n, S=0, steps=0;
 do{
  if(x<B){const d=3*x,w=Math.ceil(Q/d)+1;if(!Number.isSafeInteger(w*d)||w*d<Q)throw Error('weight bound');S+=w;}
  let y=3*x+1;if(!Number.isSafeInteger(y))throw Error("need wider state");
  peak=Math.max(peak,y);
  while(y%2===0)y/=2;
  x=y;steps++;
  if(steps>10000)throw Error("unexpected unresolved start");
 }while(x>=n);
 S+=a[(x-1)/2];if(!Number.isSafeInteger(S))throw Error("overflow");
 a[(n-1)/2]=S;p[(n-1)/2]=steps+p[(x-1)/2];maxSteps=Math.max(maxSteps,p[(n-1)/2]);
 if(S>max){max=S;arg=n;}
}
return {B,Q,max,arg,peak,maxSteps};
}
const a=scan(2**23);
if(a.max!==252837631402||a.arg!==993||100*a.max>=23*a.Q)throw Error("certificate");
console.log(a);
```
