# Cap-free cyclic min-plus rolling Bellman compression

**Scope.** This is an exact finite upper certificate for the average adjusted inverse cost on positive odd Collatz units, and hence for the prepaid finite-forward-site inverse-prefix guarantee. It is not a proof of forward descent. It combines the [one-bit normalized inverse policy](https://github.com/eliottcassidy2000/each-problem/commit/60fe97471ed06a2c921387a57f2c37ec8f0dcd78), [single-cycle block compiler](https://github.com/eliottcassidy2000/each-problem/commit/ab67f378283fcf4410a66d3bd092c1d6fc2d71ed), and [coarse Bellman AG/GA compression](https://github.com/eliottcassidy2000/each-problem/commit/fd7c80ee5347960a09e8868ee93a141aba77d702).

Represent a positive odd unit y by u=2^V(y)y where V(y)=1 if y≡1 mod3 and zero otherwise. Then u≡2 mod3, and the adjusted edge cost is t=d+V(child)−V(y) for genuine halving depth d. For the class-2 normalized input, every literal d with x=(2^d u−1)/3 a unit yields a normalized next state and cost d+V(x). From a class-1 physical input the same move is realized by increasing d by one, so the normalized adjusted cost is unchanged.

With rolling lookahead L, store a function g on N=3^(L−1) coarse addresses z=(u−2)/3 mod N. Define J(u)=min_d [d+V(x)+g((2^V(x)x−2)/3 mod N)], with x the unit inverse child. Its fine domain is u mod Q=3^(L+1). Define the compressed operator Bg(i)=(1/3)sum_{e=0}^2 J(3(i+eN)+2). If Bg≤g+ρ pointwise then choosing the minimizing action in J proves
```
t + E[J(u')] − J(u) ≤ ρ.
```
The fresh highest trit has three equiprobable lifts by the exact affine unread-tail map. This is the exact physical upper potential; if Bg−g also has a lower bound λ then the fine Bellman residual is between λ and ρ. No convergence of a numerical iteration is assumed in the certificate. The minimizing t is bounded (e.g. 4+span(g), since a class-2 input always has a legal d=1 or 3).

## Evaluate the entire token minimum in one cyclic sweep

Let M=3N and Q=3M. On units z mod Q put C(z)=g((x−2)/3) for x=(z−1)/3≡2 mod3, or 1+g(((2x mod M)−2)/3) for x≡1 mod3, infinity otherwise. The auxiliary value H(z)=min_{d≥0}(d+C(2^d z)) obeys H(z)=min(C(z),1+H(2z)); J(z)=1+H(2z) at class-2 z. Choose z=9 argmin(g)+7, so C(z) is the global minimum and H(z)=C(z). Since 2 generates the units mod Q, one traversal z→z/2 gives the exact H and J everywhere. At each class-2 state add J to its coarse-address bucket. The full fine array is never stored. The other scalar carry H is sufficient, and all positive tokens rather than any arbitrary finite cap are covered.

Work O(3^L) integer operations, space two arrays of 3^(L−1) integer entries (one for sums). Relative value iterations may suggest g; the final all-state residual check proves the bound regardless of their convergence.

## Exact integer replay

```javascript
const S=1000000;let old=null;
for(let L=1;L<=14;L++){
 const n=3**(L-1),M=3*n,Q=3*M;
 let g=new Int32Array(n),z=new Int32Array(n);
 if(old)for(let i=0;i<n;i++)g[i]=old[i%old.length];
 let max=0,min=0,iter=0;
 for(iter=1;iter<=180;iter++){
  let m=2147483647,mi=0;
  for(let i=0;i<n;i++)if(g[i]<m){m=g[i];mi=i}
  let y=9*mi+7,H=m;z.fill(0);
  for(let j=0;j<M;j++){
   y=(y+(y&1)*Q)/2;let v=H+S,idx=(y-2)/3;
   if(idx>=2*n)idx-=2*n;else if(idx>=n)idx-=n;
   z[idx]+=v;
   y=(y+(y&1)*Q)/2;H=v+S;
   const x=(y-1)/3,c=x%3;
   if(c===2){const a=g[(x-2)/3];if(a<H)H=a}
   else if(c===1){let q=2*x;if(q>=M)q-=M;const a=S+g[(q-2)/3];if(a<H)H=a}
  }
  if(y!==9*mi+7||H!==m)throw Error("cycle");
  min=2147483647;max=-2147483648;
  for(let i=0;i<n;i++){const d=z[i]-3*g[i];if(d<min)min=d;if(d>max)max=d}
  if(max-min<=6||iter===180)break;
  const off=Math.round(z[0]/3);
  for(let i=0;i<n;i++)g[i]=Math.round(z[i]/3)-off;
 }
 console.log(L,n,iter,min,max);
 old=g;
}
```

Independent integer replay at scale 10^6 produced L=10,11,12,13,14 residual numerators (denominator 3·10^6):
```
10 19683 42 [5454205,5454211]
11 59049 48 [5427805,5427811]
12 177147 51 [5403955,5403961]
13 531441 56 [5382529,5382535]
14 1594323 70 [5362972,5362978]
```
The latter certifies mean adjusted cost ≤1.78765933333334, agreeing with the independently constructed finite-token rolling policy. The smaller stored table and unbounded-token sweep are the new exact checks, not a claim of a better horizon than the larger rolling banks. The coefficient of prepaid credit is (2−ρ)/log₂3. For any fixed margin or a growing sub-Gaussian margin from the finite horizon, the physical proof is the same as the sourced prepaid argument.

The actual trit is still necessary for the arithmetic transition even when all three fine lifts share an optimal action. The compressed potential is a pricing register, not a sufficient state to follow a named integer. Conditional choice entropy, physical transport, and average cost must be kept separate.
