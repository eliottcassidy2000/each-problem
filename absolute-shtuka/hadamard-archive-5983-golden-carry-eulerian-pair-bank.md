# S5983 — The total golden carry is an exact independent ternary bank

Source: [curried golden Euler product and Zeckendorf seed](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/curried_golden_euler_and_zeckendorf_20261209/README.md). The archive proves nearest-neighbor carry covariance -1/12, alternating-run probabilities, and uniform phase limits in growing split-prime norm fibers. This note closes the **entire distribution of the total carry at each finite number of factors, in that uniform-phase model**. The actual carries are not independent; their sum has a unique independent symmetric ternary factorization.

## 1. Round one sum, not each carry separately

Take S_0 and X_1,...,X_r independent uniform on [-1/2,1/2), with X_i the incoming phase. The recursion is S_i=S_(i-1)+X_i-kappa_i, with kappa_i=floor(S_(i-1)+X_i+1/2). Thus

    K_r=sum kappa_i = floor(S_0+sum X_i+1/2).

With n=r+1 independent U_i uniform on [0,1), this is floor(sum U_i-r/2). Put d=ceil(r/2). If r is even, K_r+d=floor(sum U_i); if r is odd, K_r+d=floor(sum U_i+1/2). Therefore the exact probability generating function is

    E z^(K_r+d) = A_n(z)/n!                   r even,
                  B_n(z)/(2^n n!)            r odd,

where A_n and B_n are ordinary and type-B Eulerian polynomials, respectively. Here the identities follow directly by cube volume, so there is no appeal to a descent distribution theorem. By inclusion-exclusion, volume under sum U_i <=x is sum_(j>=0) (-1)^j binom(n,j)(x-j)_+^n/n!. Subtract the two consecutive endpoints of a bin, yielding
    coefficient[z^k] A_n = sum_(j=0)^k (-1)^j binom(n+1,j)(k+1-j)^n;
    coefficient[z^k] B_n = sum_(j=0)^k (-1)^j binom(n+1,j)(2k+1-2j)^n.

Examples:
r=1: (1,6,1)/8.
r=2: (1,4,1)/6.
r=3: (1,76,230,76,1)/384.
r=4: (1,26,66,26,1)/120.
r=5: (1,722,10543,23548,10543,722,1)/46080.
r=6: (1,120,1191,2416,1191,120,1)/5040.

Both tails are nonzero, support exactly -d,...,+d. The two different parity families arise from the half-unit translation in the very first phase, not from a new carry rule.

## 2. Exact independent replacement for the total

Both normalized generating polynomials have 2d simple, negative roots. For completeness, summing the finite-difference formulas yields

    A_n(z)/(1-z)^(n+1)=sum_(j>=0)(j+1)^n z^j,
    B_n(z)/(1-z)^(n+1)=sum_(j>=0)(2j+1)^n z^j.

Differentiation gives the recurrences
    A_(n+1)=(1+n z) A_n+z(1-z) A_n',
    B_(n+1)=(1+(2n+1) z) B_n+2z(1-z) B_n'.

Starting with A_1=1, B_1=1+z, each next polynomial has alternating signs at the previous simple negative roots because z(1-z)<0 there. Its positive constant and positive leading coefficient force one further root between the largest root and zero and one before the smallest root; counting the degree gives strict interlacing and all roots simple negative (the initial constant case is immediate). Reflection of the cube sends K_r to -K_r, so its even-degree polynomial is reciprocal. Its negative roots pair as -t,-1/t; no root at -1 remains because simplicity and even degree would contradict reciprocal pairing.

Each root pair gives a normalized Laurent factor

    [z^-1+(t+t^-1)+z]/[2+t+t^-1]
     = p z^-1+(1-2p)+p z,   p=1/[2+t+t^-1] in (0,1/4).

Hence **K_r in law is the sum of exactly d independent ternary variables**, each taking +/-1 with equal probability p_i and zero otherwise. The unordered list of p_i is unique, since the normalized polynomial and its reciprocal root pairs are unique. The number d is optimal among independent or dependent unit ternary summands, simply by the positive probability of |K_r|=d.

This is a mathematical realization of the old "keep only the information that is needed when it is needed" idea: total signed carry can be made independent in this exact way, but the actual named sequence cannot. Consecutive same-sign nonzero carries are impossible in the source process, whereas the ternary replacement is not that process. For r=1 p=1/8, r=2 p=1/6. For r=3 the two p_i are roots of t²-(5/24)t+1/384=0 (sum from variance 5/12, product from the extreme coefficient). Each is positive and below 1/4.

## 3. A sharper all-order cumulant law, including the first lost statistic

K_r has mass at integer k equal to the density at k of a sum of N=r+2 independent centered uniforms. Indeed rounding the sum of r+1 uniforms integrates over a length-one centered interval, exactly convolution with one more such uniform.

By Poisson summation (the density and its Fourier transform are integrable, and the sampled transform series converges absolutely for N>=3), its characteristic function is

    phi_K(t) = sum_(m in Z) [sin((t+2 pi m)/2)/((t+2 pi m)/2)]^N.

The m=0 term is the characteristic function of the continuous sum. All other terms vanish to order N at t=0, uniformly termwise in a neighborhood of zero. Therefore for every integer j<N, the cumulants exactly agree with the continuous sum, namely zero for odd j, and N B_j/j for even j>=2 (B_j Bernoulli numbers with B_2=1/6, B_4=-1/30). This follows from the expansion log(sinh(t/2)/(t/2)). The source second moment (r+2)/12 is the first member of the hierarchy.

The first discrepancy is explicit:
* N even (r even): the coefficient of t^N in the alias sum is 2 zeta(N)/(2 pi)^N. Conversion from characteristic to moment yields -B_N, using the classical even-zeta identity. The cumulant of the same order changes by the identical amount since all lower cumulants coincide. Thus **kappa_N(K_r)=0** exactly.
* N odd (r odd): the order-N term cancels by reflection. Expand the denominators in the m,-m pair. The coefficient of t^(N+1) is 2N(1-2^-N) zeta(N+1)/(2 pi)^(N+1). The moment and cumulant change equals -N(1-2^-N) B_(N+1). Hence kappa_(N+1)(K_r)=N B_(N+1)[1/(N+1)-(1-2^-N)].

In particular r=1 gives fourth cumulant 1/16; r=2 gives fourth cumulant zero, despite the nondegenerate discrete law. This is an exact alias onset arising from the two-sided gluing of the initial and final phases.

## 4. Finite actual norm fibers: a direct TV bridge

For independent finite seed phases X_i and initial S_0 (i=0,...,r), let D_i be Kolmogorov distance of the centered phase distribution from continuous uniform. Couple each phase independently by its quantile to a centered uniform U_i. Since the reference CDF is linear with slope one on a unit interval, each difference has magnitude <=D_i almost surely (up to irrelevant endpoints). The total difference is <=epsilon=sum D_i. The continuous sum plus 1/2 is uniform modulo one. Rounding can differ only within epsilon of an integer, so

    TV(actual total carry, independent ternary bank) <= min(1,2 sum D_i).

No assumption on independence of the actual **carry** sequence is made. With one fixed split prime's exponent tending to infinity in each independent fiber the source proves D_i->0 by irrational rotation, giving convergence for fixed r. The same estimate applies to growing r when the sum of discrepancies tends to zero. Whole carry transcript TV is bounded by 2 sum_(j=1)^r sum_(i=0)^j D_i by testing all cumulative carries, not just the endpoint. This quantifies precisely what is lost if the total observer replaces the entire sequence.

## 5. Cross-archive dictionary

* [S5982](https://github.com/eliottcassidy2000/each-problem/commit/202237b9f9f3f584edf4bd24c12c08039600b6ee): golden projective cycles at the bad prime need the residual matrix instead of scalar eigenlines. Here one can legally split into reciprocal scalar factors only after selecting the total-carry observer.
* [S5978](https://github.com/eliottcassidy2000/each-problem/commit/c9146dbb4290a30f9ade2ab67eed76efd348bafd): ordered moments can be silent for arbitrarily many levels; here the exact cumulant match has a deterministic first alias order N or N+1. Neither is a theorem about actual Collatz asymptotic randomness.
* [S5980](https://github.com/eliottcassidy2000/each-problem/commit/55b1a162031378437e9b05ce7e4a3b1850eb764d): independent-looking local parent weights require a common named address to compose. The carry sum telescopes the shared addresses explicitly, yielding a genuine independent replacement at the selected observable.
* [Fermat S6102](https://github.com/eliottcassidy2000/each-problem/commit/410e939b177835e1f595a92fcaa31513674a0360): two real apex coordinates driven by the same bits form a zero-area self-affine set, not a product. In contrast, our observed *sum* truly factors, but this does not provide independent control of all physical carries.

Exact replay: 880 coefficient comparisons through r=40 by finite difference and differential recurrence, sums and variances agree. No absolute shtuka, generic tournament factorization, or universal integer representation conclusion is asserted.

```js
const fact=n=>{let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f};
const comb=(n,k)=>k<0||k>n?0n:fact(n)/fact(k)/fact(n-k);
function polys(n,type){
 let a=[1n];
 for(let j=0;j<n;j++){
  let b=Array(a.length+1).fill(0n),m=type==="A"?j:2*j+1,c=type==="A"?1n:2n;
  for(let i=0;i<a.length;i++){b[i]+=(1n+c*BigInt(i))*a[i];b[i+1]+=(BigInt(m)-c*BigInt(i))*a[i]}
  while(b.length>1&&!b.at(-1))b.pop();a=b
 }
 return a
}
let checks=0;
for(let r=1;r<=40;r++){
 let n=r+1,d=Math.ceil(r/2),m=r%2?2:1,a=polys(n,m===1?"A":"B");
 for(let j=0;j<=2*d;j++){
  let val=0n;for(let i=0;i<=j;i++){
   let base=m===1?j+1-i:2*(j-i)+1;if(base>0)val+=(-1n)**BigInt(i)*comb(n+1,i)*BigInt(base)**BigInt(n)
  }
  if(val!==a[j])throw Error("row");checks++
 }
 let den=BigInt(m)**BigInt(n)*fact(n);
 if(a.reduce((s,x)=>s+x,0n)!==den)throw Error("sum");
 if(12n*a.reduce((s,x,i)=>s+x*BigInt(i-d)**2n,0n)!==BigInt(r+2)*den)throw Error("variance")
}
console.log(checks)
```
