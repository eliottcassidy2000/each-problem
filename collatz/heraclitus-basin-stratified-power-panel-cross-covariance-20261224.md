# Named stratified panels: simultaneous unbiased basin power reads

Lagrange observed that two independent stratified panels estimate clipped square energy without bias, with variance ≤4h²S_2+2h³L. Hadamard's [cubic covariance](https://github.com/eliottcassidy2000/each-problem/commit/0e409747a5dcaebc07ca234b35e86f1b1936c255) and Parmenides's [three-observable matrix](https://github.com/eliottcassidy2000/each-problem/commit/b0fd4160f8620dcba4a1e5e4bef95fa10d5e1fc5) make joint reads important. Here is an exact all-integer-power extension and conditional error matrix, reducing the required physical coupling dimension.

Take any interval partition of [0,L], lengths ell_i. Each of k independent panels uses one uniform point independently in each cell of a mesh of width h (last cell may be shorter, with its own weight). Let X_i^(a) be the sum of weights assigned to named basin i by panel a. Put ell=E X and Sigma=Cov X, conditional on the partition. For p=2,...,k define

    T_p = (1/binom(k,p)) sum_{A subset [k], |A|=p} sum_i product_{a in A} X_i^(a).

All are functions of the equality relation on the named points across panels, and E T_p = S_p = sum_i ell_i^p. No independence of basins is assumed. In fact

    Cov(T_p,T_q) =
    sum_{j=1}^{min(p,q)} [binom(p,j)binom(q,j)/binom(k,j)]
     * sum_{i,l} ell_i^(p-j) ell_l^(q-j) Sigma_(i,l)^j.                 (1)

Proof: put Z^(a)=X^(a)−ell. The order-j centered summand of T_p expands as binom(p,j)/binom(k,j) times the sum over j-subsets B of panels of sum_i ell_i^(p-j) product_{a in B} Z_i^(a). Products from distinct panel subsets have zero expectation, because at least one independent centered panel occurs exactly once. For the same subset, the expectation factorizes over its j panels into Sigma_(i,l)^j. Count the equal subsets. QED.

For a countably infinite positive-length partition, truncate to finitely many named basins, apply the identity, and pass to the limit by bounded convergence (sum X_i=L and sum ell_i=L).

## Bounds with no assumption about the number of tiny basins

In one mesh cell of length d≤h the covariance is d²(diag(p)−pp^T), where p_i is the proportion of that cell in basin i. This is positive semidefinite and bounded above by d² diag(p); a cell lying wholly inside one basin gives zero. Each basin meets at most two mixed cells. Summing gives Sigma≤2h² I and tr Sigma≤hL. The Schur powers satisfy ||Sigma^(entrywise j)||≤(2h²)^j by the Schur product theorem and the diagonal-bound estimate ||A∘B||≤||A|| max_i B_ii for PSD matrices (apply the Schur product to ||A||I−A and B). For j=p in the variance, avoid multiplying by the number of basins: p≥2 and

    |sum_{i,l} Sigma_(i,l)^p| ≤ (2h²)^(p−2) tr(Sigma²)
                            ≤ (2h²)^(p−1) hL.

Consequently

    Var(T_p | partition) ≤
       sum_{j=1}^{p−1} binom(p,j)^2/binom(k,j) (2h²)^j S_(2p−2j)
       + (2h²)^(p−1) hL/binom(k,p).

At k=3 this gives Var T_2 ≤ (8/3)h²S_2+(2/3)h³L, and Var T_3 ≤6h²S_4+12h⁴S_2+4h⁵L. For the early stationary Brownian limiting partition, all fixed basin power expectations are O_a(L) because S_r≤∫ W(x)^(r−1)dx and W has Gaussian tails. Thus the normalized square and cube errors are O_a(h) in RMS, *simultaneously* with only 3 ceil(L/h) named samples, with h→0 arbitrarily slowly. For any fixed p maximal, p panels suffice for all powers up to p. This remains uniform for physical partitions only if they have the required uniform expected power bounds.

A useful joint decoder: retain the same three-panel labels, read T_2 and T_3, and use the covariance formula (1) for their sampling noise. For fixed coefficients u,v the MSE of uT_2+vT_3 is precisely the conditional quadratic form from (1); this cannot be replaced by independent marginal errors. With a valid coupling of the sampled named partition, the [Gaussian sandwich](https://github.com/eliottcassidy2000/each-problem/commit/9b3184ca33476f8cb6d7e76233ba08b404fe4634) transfers every fixed linear combination of square/cube; Chebyshev and bounded normal density give an additional O(h^(2/3)) CDF error at positive asymptotic variance. This does not estimate the count of arbitrarily tiny unhit basins, and it supplies no physical named-panel coupling.

## Replay

All interval partitions of six discrete mass units into contiguous basins, three cells of width two and three independent panels: 16,384 triples, 160 exact scaled mean/covariance comparisons.

```js
let checks=0,triples=0;
for(let mask=0;mask<32;mask++){
let label=[0];for(let i=0;i<5;i++)label.push(label[i]+((mask>>i)&1));
let d=label[5]+1,l=Array(d).fill(0);for(let q of label)l[q]++;
let P=[];for(let u=0;u<8;u++){let x=Array(d).fill(0);for(let j=0;j<3;j++)x[label[2*j+((u>>j)&1)]]+=2;P.push(x)}
let S=Array.from({length:d},()=>Array(d).fill(0));for(let x of P)for(let i=0;i<d;i++)for(let j=0;j<d;j++)S[i][j]+=(x[i]-l[i])*(x[j]-l[j])/8;
let e2=l.reduce((a,b)=>a+b*b,0),e3=l.reduce((a,b)=>a+b**3,0),a22=0,a23=0,a33=0,m2=0,m3=0;
for(let x of P)for(let y of P)for(let z of P){
let u=x.reduce((a,t,i)=>a+t*y[i]+t*z[i]+y[i]*z[i],0),v=x.reduce((a,t,i)=>a+t*y[i]*z[i],0);m2+=u;m3+=v;
a22+=(u-3*e2)**2;a23+=(u-3*e2)*(v-e3);a33+=(v-e3)**2;triples++}
if(m2!==512*3*e2||m3!==512*e3)throw Error("bias");checks+=2;
const bin=(n,j)=>j===0?1:j===1?n:j===2?n*(n-1)/2:1;
function scaled(p,q,m){let result=0;for(let k=1;k<=Math.min(p,q);k++){let sum=0;for(let i=0;i<d;i++)for(let j=0;j<d;j++)sum+=l[i]**(p-k)*l[j]**(q-k)*S[i][j]**k;result+=m*bin(p,k)*bin(q,k)*sum/bin(3,k)}return result}
for(let [p,q,m,actual] of [[2,2,9,a22],[2,3,3,a23],[3,3,1,a33]]){if(actual!==512*scaled(p,q,m))throw Error("cov");checks++}}
console.log({checks,triples})
```

Archive lenses: [random rounding removes linear disk mesh cost](https://github.com/eliottcassidy2000/math/commit/0f0bc9c0ad7eeff0f73911992ef93aad58cbb8c1) preserves mass while canceling first-order error; [raw third Fourier slice](https://github.com/eliottcassidy2000/math/commit/c9b575cabc59b365012b2ea9e04ebf970951d7fb) retains the zero-frequency mark rather than centering away needed information; [projective cross-panel witness census](https://github.com/eliottcassidy2000/math/commit/5178dcc9b6ce5255989a80d859bc9b12262bce46) keeps named matched shores and rank across cuts. Here the orthogonal panel subsets preserve covariance without asserting basin independence. Ordinary Collatz is open.
