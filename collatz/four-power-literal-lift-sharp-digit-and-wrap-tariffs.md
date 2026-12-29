# Sharp digit weight and a forced cyclic-wrap bill for the four-power block

Let L_R=(3^R−1)/2, D={1,2,4,8}, and I_R=[L_R,4L_R] minus multiples of 3. For x in I_R let W_R(x) be the least sum of log₂(d_i) over its literal expansions x=Σ 3^i d_i, i=0,…,R−1, with d_i in D. Then

**max W_R = floor((5R−3)/2) for R≥5.** The first four maxima are 2,4,6,8.

This refines the literal [one-block interval](https://github.com/eliottcassidy2000/each-problem/blob/8757af075dd76858e78efaadc63a61883fdeb710/collatz/shannon-logarithmic-q-shore-one-block.md). Digit weight is not the actual cumulative halving cost.

## Upper bound

Use a legal low digit leaving a quotient in I_(R−1). For residue 1 use 1 or 4. For x=3k+2 use 2 whenever k is a unit, and otherwise use 8. The filled-interval induction ensures all these choices stay in the interval. In the 8 case k is divisible by 3, so k−2≡1 mod 3: the next digit has weight at most 2. Thus either the low digit costs ≤2, or a two-digit block costs ≤5, leaving an eligible suffix. With M_R=max W_R this proves M_R≤max(2+M_(R−1),5+M_(R−2)) for R≥3. The finite values for R=1,…,4 follow from the exact recurrence below. Using R=3,4 as bases gives the stated large-R upper bound.

## Unique hard integers and actual cyclic tariff within the fixed lift

Use digits alternating 8,4 (starting with 8 for odd R, 4 for even R), followed by a final 2, written from low to high. They give x_R=(3^(R+1)−5)/2 for odd R, and (3^(R+1)−7)/2 for even R, by summing the geometric series. These are in I_R for R≥5. The expansion is unique **even without the intermediate interval restrictions**. Replacing an 8 by 2 adds 2 to the remaining quotient, which formerly started with 4. Replacing a 4 by 1 adds 1 to the remaining quotient, which formerly started with 8 or 2. Both alternatives therefore leave a multiple of 3 with at least one digit still to read, impossible. The final single digit is forced. The unique weight is floor((5R−3)/2).

In the q-only backward chart, let P=ord_q(2)>3, e_i=log₂ d_i, e_(−1)=0. Each least positive step is [e_(i−1)−e_i]_P⁺, and summing telescopes to P times the number of weak increases minus e_(R−1). This integer's unique tape has floor(R/2) weak increases and ends at exponent 1, so its exact q-only bill is **P floor(R/2)−1**. This is a lower and upper bound for this fixed literal representative inside the four-power chart only. In particular, for q coprime to 6 with q≡x_R mod 3 and x_R/2<q≤(3L_R+1)/2, it is the sole eligible representative in I_R: x_R−q is a multiple of 3, x_R−2q<0, and x_R+q>4L_R. There are other digit sums outside the certified interval, so this does not bound unrestricted modular steering, or certify that the ternary guards can be achieved at that cost; it is not a Collatz descent claim.

## Exact reproducible finite check (JavaScript)

```js
let m=[0], checks=0, out=[];
for(let r=1;r<=11;r++){
  const z=Array(3*(m.length-1)+9).fill(Infinity);
  for(let x=0;x<m.length;x++) if(isFinite(m[x]))
    [1,2,4,8].forEach((d,e)=>z[3*x+d]=Math.min(z[3*x+d],m[x]+e));
  m=z;
  const L=(3**r-1)/2;
  let w=0;
  for(let x=L;x<=4*L;x++) if(x%3){w=Math.max(w,m[x]);checks++;}
  out.push(w);
  if(r>=5&&w!==Math.floor((5*r-3)/2)) throw Error();
}
console.log(checks,out); // 265719; 2,4,6,8,11,13,16,18,21,23,26
```
