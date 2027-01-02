# S108b: the exact two-order plateau in quadratic Walsh purification

Actual archive [S108b 389-line script/312-line output](https://github.com/eliottcassidy2000/math/commit/a667680ea7a5c2bb949d96dd67de75d79ea17458) observed a dip in the ratio of level-2 energy to total Hamilton variance, but used the false grand shell formula when locating it. The corrected exact answer is a **tie at n=7 and n=8**, not a strict dip at n=8, followed by strictly increasing purification for all larger orders.

Let E_j be the even Walsh shell of degree 2j normalized by the square of the mean, and V=Σ_{j≥1}E_j. From [the corrected shell formula](https://github.com/eliottcassidy2000/each-problem/commit/ae6868410dc1242a6821f74f08ea0e8d4a3d076a),
    E_j=S(n−2j,j)/(n)_(2j),
    S(m,j)=Σ_{c=1}^j 2^c binom(m,c)binom(j−1,c−1).
For n≥3 put R_j=E_j/E_1. Then E_1/V=1/(1+Σ_{j≥2}R_j). For n=3,4 the ratio is 1; it decreases strictly at n=5,6,7, is equal at n=8, then strictly increases for all n≥9. Its sharp minimum over all n≥3 is 120/131. In particular at most 11/131≈8.397% of the total variance is above degree2, for every order.

## Proof beyond the finite bank

The exact j=2 ratio is indeed the one in the source,
    R_2(n)=(1−2/(n−2))²/(n−3).
Write a(n)=(1−2/(n−2))². At n≥32, a(n)≥(14/15)²>4/5, and a(n+1)−a(n)≤4/[(n−2)(n−1)]. Thus
    n²(R_2(n)−R_2(n+1))
      ≥ a(n)n²/[(n−3)(n−2)]−4n²/[(n−2)²(n−1)]
      >4/5−1/6>1/2.
For j=3 and c≤3, the ratio of the individual nonnegative summands in R_3 at n+1 versus n is
    (n−5)²(n−2)/[(n−5−c)(n−1)²].
At n≥13 this is <1: bound c by3 and expand the denominator-minus-numerator difference, which equals 2(n²−14n+21)>0. Hence R_3 strictly decreases on that range.

For j≥4, use the uniform exact shell bound E_j≤(4/n)^j/j!, from S(m,j)≤2^j binom(m+j−1,j), and E_1≥1/n. At N=n+1≥33,
    Σ_{j≥4}R_j(N)≤(256/24)N^(-3)exp(4/N)
      ≤(256/24)N^(-3)/(1−4/N)<13/N³<1/(2n²).
Dropping all of the positive earlier tail thus cannot reverse even the decrease in R_2, and R_3 also decreases. This proves monotonicity for n≥32 without any unchecked asymptotic expansion.

## Exact finite bank

Independent BigInt sums at every n=3,...,32, exact cross multiplications for neighboring ratios. First ratios n=3,...,12:
    1, 1, 18/19, 12/13, 120/131, 120/131, 1008/1097,
    2880/3121, 3265920/3523279, 9072000/9743981.
At n=8, the numerator of V times 8! is 9432 and the E_1 numerator is 8640, whose quotient reduces to 120/131. The earlier n=7 same ratio is exact.

Reproduction:
```js
let f=[1n];for(let n=1;n<=32;n++)f.push(f[n-1]*BigInt(n));
const C=(n,k)=>k<0||k>n?0n:f[n]/f[k]/f[n-k];
let last=null;
for(let n=3;n<=32;n++){
 let v=0n;for(let j=1;2*j<n;j++){let z=0n;
 for(let c=1;c<=j;c++)z+=2n**BigInt(c)*C(n-2*j,c)*C(j-1,c-1);v+=z*f[n-2*j]}
 let a=2n*BigInt(n-2)*f[n-2];
 if(last){let s=a*last[1]-v*last[0];
 if(n===4||n===8?s!==0n:n<8?s>=0n:s<=0n)throw Error(n)}
 last=[a,v];
}
```

The other warning, that log-count variance might persist at constant scale, has been superseded by [the proved second-order log variance](https://github.com/eliottcassidy2000/each-problem/commit/84d059ac5a29700ead8d72c550a3e5850a08720b): Var(log H)=2/n+6/n²+O(n^(-5/2)). Using V=2/n+O(n^(-3)), the ratio Var(log H)/log(1+V)=1+4/n+O(n^(-3/2)) tends to 1, contrary to extrapolating growing finite-n ratios. No global log-variance unimodality theorem is asserted here. No deterministic Hamilton-maximum claim follows from variance-share purification.
