# Integer Gilbreath antidiagonals: a nonnegative fold ledger and an actual prime collision

This extends the [right-anchored parity strip theorem](https://github.com/eliottcassidy2000/each-problem/commit/92310cef8816bb01fab87e449ebe05ae707f4fe0). The integer result uses the actual absolute-value choices, not their mod-two shadows.

## 1. Exact linear accounting for nonlinear folds

Let a_t(i) be the t-th absolute difference row of a nonnegative tape of length D+1. Put d_j=a_(D−j)(j), and for each interior cell i+t<D write

    q(i,t)=a_t(i+1)+a_(t+1)(i)−a_t(i).

Because a_(t+1)(i)=|a_t(i+1)−a_t(i)|, q is exactly 0 on the nonincreasing-from-left subtraction-free reconstruction a_t(i)=a_t(i+1)+a_(t+1)(i), or twice a_(t+1)(i) on the other reconstruction. More simply q=2(a_t(i+1)−a_t(i))₊. In particular q≥0, and every nonzero q is at least 2. For any integer antidiagonal d≥0, filling backward with sums (q=0) is admissible. Hence with

    M(i,t)=Σ_(h=0)^(D−i−t) binom(D−i−t,h) d_(i+h),

M is the simultaneous sharp upper envelope over all tapes with that right antidiagonal. It attains every maximum on one tape. If d_D>0 the maximizing top tape is positive. Iterating the inhomogeneous recurrence to any target (i₀,t₀) gives the identity

    a_(t₀)(i₀)=M(i₀,t₀)−Σ_(i≥i₀,t≥t₀,i+t<D)
                         binom(i−i₀+t−t₀,t−t₀) q(i,t).

Fix the actual endpoint span S=Σ_i a_0(i) (half the prime endpoint difference in a half-gap model). Summing and using hockey sticks gives

    Σ_j binom(D+1,j)d_j − S = Σ_(i+t<D) binom(i+t+1,t+1) q(i,t).

For the partial span from raw index p through raw index r, use the same identity with the weight

    c_[p,r](i,t) = Σ_(p≤j≤min(r,i)) binom(i−j+t,t).

For example if the total deficit on the left is B, every cell with 2·binom(i+t+1,t+1)>B has q(i,t)=0. The boundary i=0 is cheapest, with unit binomial weight; a small **total** defect is therefore not by itself a strong leading-wall control. For several measured spans let B_ℓ be the deficit of their actual values against the all-sums envelope. Let K(i,t) be the binomial kernel for a target (zero outside its dependence region in the displayed identity). Any real coefficients η_ℓ with Σ η_ℓ c_ℓ(i,t)≤K(i,t) at every allowed fold give the certified bound a_target≤M_target−Σ η_ℓ B_ℓ. Omit forced-zero sites from this comparison. This is just nonnegative linear accounting, not a claim that the resulting relaxation always attains the true integer maximum. Exact reconstruction instead requires the local two-choice constraint and nonnegativity at every cell.

## 2. Actual prime adjacency does not rescue this coarse observer

Here are two exact blocks of five consecutive primes:

    2351891, 2351897, 2351903, 2351941, 2351963
    2800877, 2800883, 2800921, 2800927, 2800949.

Their half-gaps are (3,3,19,11) and (3,19,3,11). Both integer right antidiagonals are (8,8,8,11), both endpoint spans are 72, and every corresponding cell of the full half-gap triangles agrees modulo 16. Nevertheless the left cell at depth two is 16 in the first triangle and 0 in the second. The relevant fold q(0,2) is 0 versus 16. Thus the exact right antidiagonal, the exact endpoint span **length**, and the entire mod-16 triangle do not determine the desired ≤1 predicate on local actual prime blocks. This compares two different absolute starting primes; it is not a collision if the starting prime is given and one is allowed to generate its successors. Neither local target is the left wall of the triangle starting at the prime 2. In particular this is not a counterexample to Gilbreath.

There is an elementary model collision for any even modulus m: take (u+m,u,u,u+m/2) and (u,u+m,u,u+m/2), u≥1. The depth-one rows are (m,0,m/2) and (m,m,m/2), depth two are (m,m/2) and (0,m/2), and depth three is m/2 in both. This preserves the span and full right magnitude antidiagonal; agreement of the entire mod-m array is literal. The displayed prime blocks use the different swap (3,3,19,11)↔(3,19,3,11), with the same observer failure. No prime realizability of the model family at arbitrary m is asserted.

### Exact replay

```javascript
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return r;};
const sum=a=>a.reduce((x,y)=>x+y,0);
const table=a=>{let rows=[a];while(a.length>1){a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));rows.push(a);}return rows;};
const prime=p=>{if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;};
const P=[[2351891,2351897,2351903,2351941,2351963],[2800877,2800883,2800921,2800927,2800949]];
const A=P.map(v=>{
  const z=[];for(let p=v[0];p<=v.at(-1);p++)if(prime(p))z.push(p);
  if(String(z)!==String(v)||v.at(-1)-v[0]!==72)throw Error("not the consecutive block");
  return table(v.slice(1).map((p,i)=>(p-v[i])/2));
});
const anti=R=>R.map(r=>r.at(-1)).reverse();
if(A.some(R=>String(anti(R))!=="8,8,8,11")||String(A.map(R=>R[2][0]))!=="16,0"||
   A[0].flat().some((x,i)=>(x-A[1].flat()[i])%16))throw Error("prime collision");
function check(R){
  const D=R.length-1,d=anti(R),q=[];
  for(let t=0;t<D;t++)for(let i=0;i+t<D;i++){
    const defect=R[t][i+1]+R[t+1][i]-R[t][i];
    if(defect<0||defect%2)throw Error("fold sign");q.push([i,t,defect]);
  }
  let integerSpan=sum(d.map((v,j)=>v*C(D+1,j)))-sum(R[0]);
  if(integerSpan!==sum(q.map(([i,t,e])=>e*C(i+t+1,t+1))))throw Error("span identity");
  for(let t=0;t<=D;t++)for(let i=0;t+i<=D;i++){
    const M=sum(Array.from({length:D-i-t+1},(_,h)=>C(D-i-t,h)*d[i+h]));
    const def=sum(q.filter(([j,u])=>j>=i&&u>=t).map(([j,u,e])=>e*C(j-i+u-t,u-t)));
    if(M-def!==R[t][i])throw Error("target identity");
  }
}
A.forEach(check);
for(let x=0;x<5**5;x++){
  let a=[],n=x;for(let j=0;j<5;j++,n=Math.floor(n/5))a.push(n%5);
  check(table(a));
}
```

Archive lenses: [the paired 16-dilation rail](https://github.com/eliottcassidy2000/math/commit/9f85185c83a102fac427db121c2ef154cab4d662) keeps both path boundaries; [the corrected overlap moment](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) distinguishes shared positions from compatible signs; and [forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce) provide another exact same-observer obstruction. Here measured subspans or additional sign marks, not a larger parity bank or more exit marks counted without heights, are the proposed bridge. The leading-one conjecture remains open.
