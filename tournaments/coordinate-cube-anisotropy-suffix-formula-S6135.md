# S6135 transfer: closed suffix formula for an anisotropic coordinate cube

2026-12-24. Source [sharp anisotropy threshold](https://github.com/eliottcassidy2000/math/blob/main/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md) gives the four-state ladder reduction for n common complete-coordinate multiplicities a and one exceptional b. Here the entire large-common-factor regime a>=n collapses to a single maximum of suffix sums, and the source's sharp finite controls become all-size equalities.

Let n=m−1, common factor a>=n, exceptional factor b>=1. Write c_k=binom(n,k)a^k. The lower and upper horizontal banks (upward edges ending at common height k) have weights k c_k and b k c_k; the exceptional vertical bank at k has weight b c_k. A selected upward edge earns its weight when tail bit 0 and head bit 1. By the source's support-symmetric reduction it suffices to choose two bits (u_k,v_k) at each k.

Let G be the last-global-parity saving, as defined in the source. Then the exact additional saving is
```
D = max(0, max over j with 1<=j<=n and j=n mod2
              sum_{k=j,j+2,...,n} [(k−b)c_k−(k−1)c_(k−1)]).
```
In particular the source's sharp family b=n−1 has the **exact** optimum gain
```
a^(n−1) max(0,a−n(n−1))
```
for all a>=n. For b=n−2>=1, the exact gain is
```
a^(n−1) max(0,2a−n(n−1)).
```
Thus both thin exceptional regimes have sharp explicit transitions, not merely sufficient local repairs. This concerns the complete-coordinate support observer, not a literal CRT-cycle observer.

## Proof
First fix the upper sheet to its last parity v_k=1 iff k=n mod2. Starting at v_n=1, change bits downward while the lower sheet is held fixed. If v_(k+1)=1, setting v_k=0 gains the outgoing upper weight b(k+1)c_(k+1)=b a(n−k)c_k. It loses at most the incoming upper weight b k c_k plus the vertical reward b c_k. The outgoing gain dominates since a(n−k)>=k+1 for a>=n. If v_(k+1)=0, setting v_k=1 cannot lose any outgoing upper reward and can only improve incoming and vertical reward. Thus an optimizer exists with the asserted upper sheet, regardless of lower bits.

With that choice the vertical reward is b c_k when k=n mod2 and u_k=0; it is zero when k has the opposite parity. Set u_0=0, weakly beneficial. In the lower sheet, if two successive bits are 1, changing the latter to 0 loses no incoming reward, can increase outgoing reward, and cannot lose vertical reward. Repeating from bottom to top gives an optimal choice with no consecutive ones. Relative to the baseline all u_k=0, selecting a 1 at k>=1 now adds
```
w_k = (k−b*[k=n mod2]) c_k.
```
So the lower optimization is the standard maximum-weight independent set on a path, F_0=0 and F_k=max(F_(k−1), F_(k−2)+w_k), with F_(−1)=0.

Whenever k has the unpenalized parity (opposite n), w_k>=max(0,w_(k−1)) since c_k/c_(k−1)=a(n−k+1)/k>=1. Consequently selecting k is always an available optimum at that level: F_k=F_(k−2)+w_k. In particular F_(n−1) is exactly the sum of all unpenalized weights, the lower last-global-parity saving over the all-zero lower baseline.

Write d_k=F_k−F_(k−1). At penalized k=n mod2 the recurrence becomes
```
d_k=max(0,d_(k−2)+w_k−w_(k−1)),
```
starting from d_0=0 if n even and d_(−1)=0 if n odd (take w_0=0). Therefore d_n is exactly the maximal nonnegative suffix sum stated above. The total gain relative to global last parity equals F_n−F_(n−1)=d_n, since the upper and vertical baseline are already fixed. If b>=n−2, every earlier penalized w_k<=0, so only the final term can contribute to a nonnegative suffix optimum; evaluating c_n=a^n and c_(n−1)=n a^(n−1) yields the two formulas.

This gives a canonical one-threshold repair: one can reconstruct an optimum by choosing the final maximizing penalized suffix and the flipped parity from its first index through the top, with the baseline below it (choose the earliest maximizing index if a tie touches a boundary) (ties may allow other optima). The suffix sum formula, not uniqueness of the optimal repair, is the theorem.

## Exact independent four-state replay
1,596 exact BigInt profiles, n=2..20, a in {n,n+1,n+3,2n,5n,n²}, b=1..n+3. Full four-state max-plus DP and the suffix formula agreed. For n=6,a=31,b=5 gain=28,629,151, matching the source's highest sharp control. For n=12,a=12,b=1 gain=27,866,623,818,384.
```js
function bin(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function calc(n,a,b){
 let A=BigInt(a),B=BigInt(b),c=Array.from({length:n+1},(_,k)=>bin(n,k)*A**BigInt(k));
 let h=c.map((x,k)=>BigInt(k)*x),good=0n;
 for(let k=0;k<=n;k++)if(k%2===n%2)good+=B*c[k]+B*h[k];else good+=h[k];
 let dp=[0n,B*c[0],0n,0n];
 for(let k=1;k<=n;k++){
  let nd=Array(4).fill(-1n);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   let x=dp[i];
   if(!(i&2)&&(j&2))x+=h[k];
   if(!(i&1)&&(j&1))x+=B*h[k];
   if(!(j&2)&&(j&1))x+=B*c[k];
   if(x>nd[j])nd[j]=x;
  }
  dp=nd;
 }
 let d=0n;
 for(let k=n%2||2;k<=n;k+=2){
  let z=BigInt(k-b)*c[k]-BigInt(k-1)*c[k-1];
  d=d+z>0n?d+z:0n;
 }
 if(dp.reduce((x,y)=>x>y?x:y)-good!==d)throw Error("suffix formula");
}
for(let n=2;n<=20;n++)for(let a of [n,n+1,n+3,2*n,5*n,n*n])for(let b=1;b<=n+3;b++)calc(n,a,b);
```

## Connections
- [May Boolean cube tiling bucket balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a): the incoming and outgoing capacities are compared at their literal named bank.
- [Blue-sheet reversal](https://github.com/eliottcassidy2000/math/commit/3c9e7ec3d90415ab877d1954b644cd8502611a3c): one fixed sheet is useful only after proving the correct weight dominance.
- [Regular-seed modular construction](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0): each named factor survives the quotient, unlike an unmarked scalar height.
- [The rooted carousel repair kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) similarly keeps clean cuts separate from real local discrepancies. Here the possible first changed level is exactly a suffix-boundary choice.
