# S99: Eulerian read versus tournament path maxima, quantitative separation

AI-assisted mathematical note. Source: [S99 comprehensive review](https://github.com/eliottcassidy2000/math/blob/c4fa5c9da4ec3a1f24c11d90fd3252d3f5902560/04-computation/comprehensive_review.py), [actual output](https://github.com/eliottcassidy2000/math/blob/c4fa5c9da4ec3a1f24c11d90fd3252d3f5902560/05-knowledge/results/comprehensive_review.out). The latter stops at Claim 4 with the unescaped f-string; later printed assertions are not computational receipts. The top Walsh degree, degree-two wedge and parity require their established definitions; the variance limit 1/3 is false, and projective forbidden values do not extend to all k. The transitive lex-product rule is just the ordinal product of path counts. The homogeneous palette and Gaussian-integer observations do not establish injectivity of an ascent polynomial.

## A stronger negative answer to OPEN 10

Let E_n(z) be the usual Eulerian polynomial of n letters, Hmax(m) the maximum number of directed Hamilton paths of an m-vertex tournament, and omega a primitive cube root of unity.

**Theorem.** For every n>=9, |E_n(omega)| > Hmax(n+1). In fact for every constant c<log(2^(2/3)/rho), rho=2 pi/(3 sqrt(3)), eventually the same strict separation holds for 0<=d<=c n/log n and m=n+d. No Paley condition is needed. Consequently S99's proposed |E_(2p)(omega)|=Hmax(2p+1) fails at every prime p>=5, even though the historical p=3 coincidence exists.

Proof. Let b_1,...,b_s sum to m. Break a uniformly random permutation into these consecutive blocks. Conditional on their unordered vertex sets the internal orders are independent. Every Hamilton path must have valid internal paths in every block, so Hmax(m)/m! <= product Hmax(b_i)/b_i!. Exhaustive finite maxima for b=1,...,6 are 1,1,3,5,15,45 (replay below). In particular pair blocks give <=2^(-floor(m/2)); six-blocks give <=16^(-floor(m/6)) <=16*2^(-2m/3).

The exact Eulerian generating series is (1-z)/(exp((z-1)t)-z). Its poles for z=omega are t_j=t_0(1+3j) and |t_0|=rho. By the partial fraction expansion of the cotangent (equivalently the geometric generating series identity, differentiated at least once), E_n(omega)/n! = omega^(-1) sum_{j in Z} t_j^(-n-1), for n>=1. In particular the triangle inequality and integral tail bound give
|E_n(omega)|/n! >= rho^(-n-1) (1-2^(-n-1)-2^(-n)/n).
Indeed the noncentral absolute denominator magnitudes are 2,4,5,7,8,... a subset of integers >=2, so sum_{k>=2} k^(-n-1) <=2^(-n-1)+2^(-n)/n.

For N=n+1>=23, divide this bound by N*2^(-floor(N/2)). The resulting ratio is strictly larger than (999/1000)*(7/6)^N/((3/2)*N)>1, using sqrt(2)/rho>7/6, sqrt(2)<3/2, and the increasing ratio for N>=23. Exact integer checks below cover n=9,...,21. In particular no unproved maximum at order greater than six enters the comparison.

For d in the stated range, use the six-block bound. Then log(|E_n|/Hmax(n+d)) >= n log(2^(2/3)/rho)-d log(n+d)+(2d/3)log 2-O(1), which tends to +infinity uniformly. This gives an actual linear-over-log shift window rather than a single matching index. It is not a claim about whether individual larger-order values happen to equal an Eulerian modulus.

## Complete finite replay (JS, exact integers)

```js
const h=[0n,1n,1n,3n,5n,15n,45n],f=[1n,1n,2n,6n,24n,120n,720n];
for(let n=1;n<=6;n++){
 let max=0;
 for(let mask=0;mask<2**(n*(n-1)/2);mask++){
  let A=Array.from({length:n},()=>Array(n).fill(0)),z=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let b=(mask>>z++)&1; A[i][j]=b; A[j][i]=1-b;
  }
  let dp=new Int32Array((1<<n)*n);
  for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
  for(let s=1;s<(1<<n);s++)for(let v=0;v<n;v++)if(s&(1<<v)){
   let p=s^(1<<v);if(!p)continue;
   for(let u=0;u<n;u++)if((p&(1<<u))&&A[u][v])dp[s*n+v]+=dp[p*n+u];
  }
  let H=0;for(let v=0;v<n;v++)H+=dp[((1<<n)-1)*n+v];
  max=Math.max(max,H);
 }
 if(BigInt(max)!==h[n])throw Error("block max");
}
let B=[[1n,1n]];for(let j=1;j<=22;j++){
 let best=null;for(let b=1;b<=Math.min(j,6);b++){
  let [u,v]=B[j-b],r=[u*h[b],v*f[b]];
  if(!best||r[0]*best[1]<best[0]*r[1])best=r;
 }B[j]=best;
}
let E=[1n],fac=1n;
for(let n=1;n<=21;n++){
 let F=Array(n).fill(0n);
 for(let k=0;k<n;k++)F[k]=BigInt(k+1)*(E[k]??0n)+BigInt(n-k)*(E[k-1]??0n);
 E=F;fac*=BigInt(n);let u=0n,v=0n;
 for(let k=0;k<n;k++){if(k%3===0)u+=E[k];if(k%3===1)v+=E[k];if(k%3===2){u-=E[k];v-=E[k]}}
 let [a,b]=B[n+1],M=BigInt(n+1)*fac;
 if(n>=9 && (u*u-u*v+v*v)*b*b<=M*M*a*a)throw Error("comparison");
}
```

All thirteen comparisons passed; e.g. n=9: 54351>47250; n=10:448821>311850. Reuses the earlier [S96 pole separation](https://github.com/eliottcassidy2000/each-problem/commit/9147767a20916ac8e9ae847afec6db791ccd391d) but removes primality and adds the growing-index fence. The archive's information-rate extrapolation also cannot hold: H is integer in [1,n!], so its information per arc is at most log2(n!)/binom(n,2)->0. The stated F(T,z) polynomial can only take at most (n!+1)^n values, which alone is not a useful noninjectivity bound; its sum of coefficients is H and F(T,2) is not H. No operational application is asserted. 
