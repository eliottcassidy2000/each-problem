# All sharp zero-count bounds from the Poisson(2) moment ledger

The [five-moment certificate](https://github.com/eliottcassidy2000/math/blob/481bb0f5b2986ff5e57c7c425afa8227bdd7fbb0/research/erdos422-hofstadter-q-five-moment-omission-certificate.md) guarantees 1/9 absent labels if the first five binomial moments match Poisson(2). The same discrete-moment problem has **both sharp bounds in closed form at every order**. At seven moments the sharp lower bound is 2/15 and the upper supremum is 44/315; at nine moments the sharp lower bound is 71/525. These are extremal occupancy facts, not assertions that the moments converge in Hofstadter Q. The mechanism is a direct polynomial certificate in the tradition of [Prékopa's discrete moment bounds](https://doi.org/10.1016/0166-218X(90)90068-N).

## Sharp formulas

Write S_d=Σ_{j=0}^d (−2)^j/j! and A_d=(S_d+S_(d+1))/2. With binomial moments 2^j/j! fixed through order m≥3, the infimum of the mass at zero is A_d for the largest odd d≤m, and the supremum is A_d for the largest even d≤m. The bound of parity m is attained; the other is not. As d increases the endpoints squeeze e^(−2) with factorial speed.

To prove this, for d≥2 take
```
P_d(x) = product over r in {1,2,…,d−2,d,d+1} of (r−x)/r.
F_d(z) = Σ_(j=0)^d 2^j(z−1)^j/j! + 2^d(z−1)^(d+1)/(d+1)! .
```
The positive integer roots are adjacent pairs except for the single root 1 when d is odd. Thus P_d(0)=1 and on positive integers P_d is nonpositive for odd d, nonnegative for even d.

F_d is a probability generating polynomial. For i≤d its coefficient is (2^i/i!) A_(d−i), and its top coefficient is positive. Here A_0=A_1=A_3=0, A_2,A_4>0, and beyond order four the corresponding Taylor sums are positive: the odd sums increase from S_5=1/15 and the even sums lie above e^(−2). The coefficients sum to F_d(1)=1. Derivatives through order d agree with exp(2(z−1)), and the support is contained in 0 and the roots of P_d (the potentially excluded index d−1 has coefficient proportional to A_1=0). Consequently the moment-determined expectation of P_d equals F_d(0)=A_d and equality is attained by this explicitly given occupancy law.

For m=d+1, F_d has only **half** the desired (d+1)-st binomial moment. To approach its bound while matching the next moment, mix F_d with ε>0 of Poisson(2), add the missing moment as a point mass at R≫1, of size δ/binom(R,d+1) with δ the moment deficiency, and compensate the perturbations of orders 0,…,d at sites 0,…,d. Their binomial evaluation matrix is triangular with unit diagonal, and all perturbations are O(1/R). The mixing ensures positive mass to pay those signed corrections for large R, and these sites contribute zero to moment d+1. Let R diverge, then ε decrease to zero. Exact attainment would force support on 0 and the d roots of P_d; the first d moments plus normalization determine the law on these d+1 points uniquely, by polynomial interpolation. That law is F_d and cannot meet the next moment. This proves the sharp infimum or supremum even in the off-parity case.

## Hofstadter replay on the existing band

Using terms through 2^23 and labels in [2^20,2^21), the measured degree-seven polynomial gives **13.3170571%** missing and degree nine gives **13.5164960%**, compared with 13.5255814% actually missing and the preceding five-moment certificate's 11.0252762%. These are lower bounds at the stop. For permanence subtract the fraction of labels first reached later; this argument does not bound it.

```js
const B=2**20,N=2**23,Q=new Int32Array(N+1),C=new Uint16Array(B);
Q[1]=Q[2]=1;
for(let n=3;n<=N;n++){
 const a=n-Q[n-1],b=n-Q[n-2];
 if(a<1||b<1||a>=n||b>=n)throw Error("legality");
 const v=Q[n]=Q[a]+Q[b];
 if(B<=v&&v<2*B)C[v-B]++;
}
const H=Array(13).fill(0n);
for(let x of C){if(x>=H.length)throw Error("support");H[x]++;}
if(H[0]!==141826n)throw Error("stop holes");
for(const [d,target] of [[5,20809512n],[7,938377200n],[9,64289060640n]]){
 const R=Array.from({length:d-2},(_,i)=>i+1).concat([d,d+1]);
 const v=H.reduce((a,h,k)=>a+h*R.reduce((u,r)=>u*BigInt(r-k),1n),0n);
 if(v!==target)throw Error("certificate numerator");
}
```
