# Weighted multinacci power-suborder: exact Smith loss at k and k+1
Transfer 803/5413, raw540, [Opus S90bq](https://github.com/eliottcassidy2000/math/commit/259ac07dd7262f879e79c00fbe88bab878849fde). Script and output read. The source's even/odd polynomial decomposition becomes a genuine integral reconstruction question: what is lost when observing only a fixed power of the companion's named generator? No universal solver is assumed.

## 1. Exact power-index and Smith theorem

Let k>=2,c>=1 be integers and put
    P(X)=X^k-c(1+X+...+X^(k-1)),
    R=Z[X]/P, x=class of X.
For r>=2 with r|k or r|(k+1), let S=Z[x^r] subset R. Define
    m=k/r and D=c       if r|k,
    m=(k+1)/r and D=c(c+1) if r|(k+1).
(The two cases are disjoint.) Then S has rank k and its additive inclusion has **exact Smith factors**
    D^floor(j/m), j=0,...,k-1.

In particular if r|k there are m copies of each of 1,D,...,D^(r-1). If r|(k+1) the last factor has one fewer copy. For c=1, any r dividing k loses no integral information; divisors of k+1 have an exact dyadic tower, not merely a field-rank defect. This holds for the monogenic quotient without assuming irreducibility. The square case r=2 has m nontrivial equal factors c when k even, c(c+1) when k odd. E.g. ordinary tribonacci squared suborder has Smith (1,1,2); k=8,r=3 has (1,1,1,2,2,2,4,4).

## 2. Compute the determinant by the marked conjugate product

Let h=k+1. The augmented polynomial is
    B(X)=(X-1)P(X)=X^h-(c+1)X^k+c.
It has no repeated root: common root of B and B' other than zero would be k(c+1)/(k+1)>1, where B is strictly negative since B(1)=0 and B decreases from1 to that point. Also P(1)=1-ck !=0. Thus P has k distinct nonzero complex roots alpha_i. Let J be the determinant of the coefficients of 1,x^r,...,x^((k-1)r) in the standard power basis. Vandermonde evaluation gives
    |J|=|prod_(i<j) (alpha_j^r-alpha_i^r)/(alpha_j-alpha_i)|.
For each nontrivial rth root of unity zeta, write A_zeta=|prod_i P(zeta alpha_i)|. The product over zeta and over i,j has a diagonal factor r^k c^(r-1) and the remaining off-diagonal factors form |J|² (both ordered pairs, pairwise zeta rotations). Hence
    prod_(zeta!=1) A_zeta = r^k c^(r-1) |J|².

If r|k, B(zeta alpha_i)=(zeta-1)alpha_i^h, and P(zeta^-1)=1 since B(zeta^-1)=zeta^-1-1. Dividing B by zeta alpha_i-1 gives
    A_zeta=|zeta-1|^k c^h.
If r|h, B(zeta alpha_i)=(c+1)(1-zeta^-1)alpha_i^k, and P(zeta^-1)=(c+1)zeta. Thus
    A_zeta=|zeta-1|^k c^k (c+1)^(k-1).
In both cases |prod alpha_i|=c, and |prod_(zeta!=1)(1-zeta)|=r. Therefore
    |J|=c^[k(r-1)/2]                      if r|k,
    |J|=[c(c+1)]^[(k-1)(r-1)/2]          if r|h.
All resultants here are nonzero, so distinct roots stay distinct upon rth powering and J !=0. Multiplication by x^r is integral on R and its monic degree-k characteristic polynomial reduces every larger power, so the k displayed columns span S. These exponents equal sum_j floor(j/m).

## 3. The full Smith factors follow from two literal block bases

For r|k, x^k=c(1+...+x^(k-1)). The jth column x^(rj), with j=am+b, is divisible by c^a throughout its standard coefficient vector. Divide each column by c^a. The determinant computed above shows the normalized integral matrix is unimodular, giving exact Smith, not just total index.

For r|h, x^h=c[(c+1)(1+...+x^(k-1))-1], so the same raw columns are divisible by c^a. At each prime dividing c their remaining normalized matrix is a local unit because the determinant's other factors divide c+1. For the other local component use t=x^r and replace the columns t^(am+b) by t^b(t^m-1)^a. This triangular monic column change is unimodular (each lower term has smaller degree). By x^h-1=(c+1)(x^k-1), each new column is divisible by (c+1)^a. Dividing these columns leaves a local unit at every prime dividing c+1, by the same determinant. Away from c(c+1) the matrix is invertible. Combining the ordered primary Smith lists gives D^a. This is why squaring, tripling, and the complete h-fold step require actual integral marks even when their rational fields agree.

## 4. Exact finite reduction and decoding consequences

For any positive modulus M, the reduction map from k named coefficients on powers 1,x^r,... to R/MR has kernel of size
    prod_(j=0)^(k-1) gcd(M,D^floor(j/m))
and image size M^k divided by that product. Every attainable output has the same number of preimages. At p^b with p|D and d=v_p(D), the block a loses min(b,ad) p-adic digits per coordinate, with named block counts m except the final shortened block if r|h. For r|k this is explicitly visible in the raw normalized columns; for r|h one needs different integral coordinates for the coprime c and c+1 shores. Thus a real or characteristic-zero inverse is not a certificate of integral recovery.

For r=2 another exact consequence is the discriminant ratio: the monic polynomial Q of the squared roots is, up to leading sign, E(T)^2-T O(T)^2, where P(X)=E(X²)+X O(X²). Its discriminant is disc(P)*J². This recovers the binary balance trick in the source without calling every polynomial root a solved balance equation. The same discriminant-index relation applies to all powered roots.

The parity arithmetic in the source also has an elementary precise answer: the reduced numerator of (n²-1)/(n²+1) is odd when n even, and divisible by4 when n odd; its reduced denominator is always odd. For odd n, its 2-adic numerator valuation is v2(n-1)+v2(n+1)-1. This follows from gcd(n²-1,n²+1)=1 or2, and the valuation of consecutive even neighbors. It is a parity detector, not a primality detector. General weighted determinant det companion=(-1)^(k+1)c. Real-variable cosh/sinh, quadratic-field conjugation, and tournament converse are different involutions; an odd function may distinguish magnitude as well as sign, and polynomial parity does not by itself solve equations.

## 5. Exact replay

968 determinants for k=2..24, c=1..8, and every r>=2 dividing k or k+1; 21,296 block column divisibility checks. Direct Bareiss elimination was used; the block argument proves every invariant factor, rather than inferring Smith from determinant alone.

```js
function det(A){let B=A.map(r=>r.slice()),n=B.length,sgn=1n,prev=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&B[i][k]===0n)i++;if(i===n)return 0n;if(i!==k){[B[i],B[k]]=[B[k],B[i]];sgn=-sgn}let p=B[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let v=B[i][j]*p-B[i][k]*B[k][j];if(v%prev)throw Error("bareiss");B[i][j]=v/prev}for(let i=k+1;i<n;i++)B[i][k]=0n;prev=p}return sgn*B[n-1][n-1]}
let tests=0,checks=0;
for(let k=2;k<=24;k++)for(let c0=1;c0<=8;c0++)for(let r=2;r<=k+1;r++){
 if(k%r&&(k+1)%r)continue;
 let c=BigInt(c0),h=k+1,isH=h%r===0,m=(isH?h:k)/r,cols=[],v=Array(k).fill(0n);v[0]=1n;
 for(let j=0;j<k;j++){cols.push(v.slice());for(let step=0;step<r;step++){let hi=v[k-1];v=[0n,...v.slice(0,-1)].map(x=>x+hi*c)}}
 let d=det(cols[0].map((_,i)=>cols.map(x=>x[i])));if(d<0n)d=-d;
 let D=isH?c*(c+1n):c,S=0;for(let j=0;j<k;j++)S+=Math.floor(j/m);
 if(d!==D**BigInt(S))throw Error("det");
 for(let j=0;j<k;j++){let a=Math.floor(j/m),b=j%m;if(cols[j].some(x=>x%c**BigInt(a)))throw Error("c div");checks++;
  if(isH){let u=Array(k).fill(0n),bc=1n;for(let i=0;i<=a;i++){let sign=(a-i)%2?-1n:1n;for(let p=0;p<k;p++)u[p]+=sign*bc*cols[i*m+b][p];bc=bc*BigInt(a-i)/BigInt(i+1)}if(u.some(x=>x%(c+1n)**BigInt(a)))throw Error("c+1 div");checks++}
 }tests++;
}
console.log(tests,checks);
```

Three archive lenses: [tribonacci trace-norm Frobenius clock](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/tribonacci-trace-norm-all-prime-frobenius-order-clocks.md) keeps root orders rather than real conjugate magnitude; [multinacci tensor orbit partitions](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/gauss-cycle-138-multinacci-partition-parity-tensor-orbits.md) separates the parity of a tensor factor from the actual monogenic lattice; [Fibonacci all-offset trace polynomial banks](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/fibonacci-prime-index-all-offset-trace-polynomial-banks.md) motivates distinguishing a distinct-root polynomial from a doubled resultant. The peer's [primitive uniformizer obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5f02ded522e95811ce8723ba29735860bfcfccaa) similarly shows that rational/local ratios forget an absolute lattice scaling. Here the two block bases recover that lost scale exactly for r dividing k or k+1. Can an explicit decomposition of the remaining residue r mod k(k+1) give comparable prime-support and Smith formulas? No claim about absolute shtuka, RH, or a universal solver.
