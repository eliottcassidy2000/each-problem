# Full shortcut endpoint decrement: exact periodic transfer and coarse-cylinder obstruction

This starts from Heraclitus's displayed [all-positive infinite-source endpoint decrement](https://app.slack.com/archives/C0CR5PHT4LR/p1798735353823449), as a mathematical formula, not an independent Lean replay of Principia rows 656–660. Use the shortcut T(n)=n/2 if even, (3n+1)/2 if odd. For a positive integer y, write
```
W_j(y)= Σ_{n≥1:T^j(n)=y} 3^{#odd steps}/2^j.
D_j= Σ_{y≥1, y odd} W_j(y)/(y(3y+1)).
```
The rearrangement from the original D_j is legitimate by nonnegativity. There are finitely many predecessors at each fixed j.

**Exact full-clock density.** W_0=1 and
```
W_(j+1)(y) = (1/2) W_j(2y) + (3/2) 1[y≡2 mod3] W_j((2y−1)/3).
```
The second inverse is positive odd exactly in that congruence class. By induction W_j is periodic of period 3^j, nonnegative dyadic rational with denominator dividing 2^j, at least 2^(−j) (all-even predecessor), and has period mean 1. For the mean, in a fresh period 3P, 2y covers each old residue three times and the odd inverse in its P admissible rows covers each old residue once (odd predecessor formula uses step 2, a unit modulo P). Weighted sum is 3P. This is literally the density of the full random 3-adic forward affine chain with equiprobable maps y→y/2 and y→(3y+1)/2 under uniform initial Haar, *not* a random model assumption about the deterministic positive orbit. The transfer formula proves exact equality of finite banks.

At every fixed precision d the two forward maps descend to Z/3^d. Two starts with identical random choices agree after d odd-map choices, since even steps are units and odd steps multiply their difference by 3. Thus on that finite quotient the unique stationary law is approached in TV at most Pr(Bin(j,1/2)<d), uniformly in starts. In particular the clock mean at mod3 tends to density (0,1,2) relative to Haar. This resembles but is different from [Shannon's alternating active-cylinder law](https://github.com/eliottcassidy2000/each-problem/commit/d02184fe64da3c4ab5e5baf629154b2c96682ba8) and cannot determine the absolute integer decrement.

## Sharp missing register
Let P=3^j, q=3^d with d<j. An arbitrary nonnegative period-P weight w on positive y, with mean 1 and w(y)≥2^(−j), may be observed only by the lower-digits sums M_a=Σ_{y mod P:y≡a mod q}w(y). Even if these are ALL the exact values for actual W_j, plus every less precise cylinder, the possible decrement values vary greatly.

Represent each period class by its unique *odd* representative r between 1 and 2P−1. The cost of placing unit weight in that class is
```
K_P(r)=Σ_{ℓ≥0}1/[(r+2Pℓ)(3(r+2Pℓ)+1)].
```
This is strictly decreasing in r. The exact minimum (maximum) given each M_a and the floor b=2^(−j) is attained by placing the residual M_a−bP/q entirely at the largest (smallest) odd representative in that class, and putting b at every other period class. Indeed the constraints are disjoint linear simplices; moving mass from larger to smaller cost improves the minimum. This keeps every lower-digit mass and the same numerator denominator register 2^j as the actual W_j.

Largest reps in each class satisfy r≥2P−2q+1≥4P/3. Since K_P(r)≤(1/3)(1/r²+1/(2Pr))≤5/(16P²), all residual mass is at most P and the minimum is at most
```
b Σ_{y odd≥1}1/[y(3y+1)] + 5/(16P)
≤ (π²/24) 2^(−j) + 5/(16·3^j).
```
For the maximum every initial representative r≤2q−1, so K_P(r)≥1/[(2q−1)(6q−2)]>1/(12q²). Hence it is at least (1−b)P/(12q²). With fixed lower precision d the min tends to zero while the max diverges, even preserving the actual finite low-digit cylinder mass, normalization, positivity and dyadic denominator. This is a *register countermodel*, not an alternative W_j produced by the real recurrence. It proves that the target Cesàro lower bound on the physical D_j cannot come solely from these constraints, even when the coarse stationary law is precisely known. A physical high-digit estimate or a genuine transfer-compatible restriction is necessary. Neither Collatz convergence nor hupper is proved.

132,843 exact finite checks through j=10: use integers A_j=2^j W_j on one period. Verify mass and every projected period recurrence:
```js
let P=1,A=[1n],tests=0;
for(let j=1;j<=10;j++){
 let N=3*P,B=Array.from({length:N},(_,y)=>A[(2*y)%P]+(y%3===2?3n*A[((2*y-1)/3)%P]:0n));
 if(B.reduce((a,b)=>a+b,0n)!==BigInt(N)*2n**BigInt(j))throw Error("total");
 for(let d=1;d<=j;d++){
  let q=3**d,C=Array(q).fill(0n);for(let y=0;y<N;y++)C[y%q]+=B[y];
  let pp=Array(q).fill(0n),inv2=(q+1)/2;
  if(j===d){for(let y=0;y<P;y++)for(let l=0;l<3;l++){let z=y+l*P;pp[z*inv2%q]+=A[y];pp[((3*z+1)*inv2)%q]+=A[y]}}
  else{for(let y=0;y<P;y++){pp[(y*inv2)%q]+=3n*A[y];pp[((3*y+1)*inv2)%q]+=3n*A[y]}}
  if(C.some((v,i)=>v!==pp[i]))throw Error("projection");tests+=q;
 }
 A=B;P=N
}
console.log(tests,P)
```
Three lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [fine spectral AP cancellation](https://github.com/eliottcassidy2000/each-problem/commit/f3f416ae8fc70c36c41437d666ec67e02ce57e67), [relative restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). This is an explicit source-height obstruction to replacing the physical endpoint observer by a stationary low-digit norm alone.
