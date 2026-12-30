# S116m transfer 636 — the complete Chebyshev zero-hit and clock law

Source [S116m](https://github.com/eliottcassidy2000/math/commit/edfcad56b62b57691d62e931eae8f612866be5cd), full script/output inspected. The exact recurrence f(x)=x²−2 is shared, but the Lucas-Lehmer start 4 is NOT the golden L_(3·2^k) sequence: its first update is 14 whereas L_6=18. The two trace units are 2+sqrt(3) and phi⁴=(7+3sqrt(5))/2 for starts 4 and 7. The product correction is F_(2^t)=∏_{j=1}^{t−1}L_(2^j); the earlier false logarithmic equalities come from the shifted index. The first four consecutive dyadic Lucas prime values are not a proof of finiteness of all later prime values or an equivalence to the normed-division-algebra classification.

## All finite-field clocks
Let p be odd prime, f on F_p. Each x=u+u^-1 where u is a nonzero root of U²−xU+1, either in F_p* or in the norm-one group of F_(p²)* (u^p=u^-1). Identify u and u^-1; only u=±1 belong to both cyclic groups. The map satisfies f^j(x)=u^(2^j)+u^(-2^j). For u of order 2^a m with m odd, the exact tail length of x is a and the exact cycle period is

    ord_m^±(2)=min{k>=1:2^k≡1 or −1 mod m},

with period 1 for m=1. Proof: trace equality means the two units coincide up to inversion, so no repeated trace can occur while an even part remains (2^k±1 odd). Once the even part disappears, the displayed odd order condition is exactly return.

The full histogram of (tail,period) is obtained by one state (0,1) for +2, one (1,1) for −2, then for EACH divisor d>2 of p−1 and of p+1, add φ(d)/2 states at (v2(d), ord_(odd part d)^±(2)). The exact fixed field and norm-one shores must both be kept. This is an all-order finite graph count, not a claim that ordinary Collatz has this trace model.

## The exact all-prime-power zero-hit bank
For every odd prime p, every e>=1, and every k>=0, the number of seeds mod p^e whose FIRST zero under f occurs at step k is exactly

    2^k if 2^(k+2) divides p−1 or p+1,
    0 otherwise.

For p: f^k(x)=0 iff u^(2^k) has order four; hence u has exact order 2^(k+2), necessarily in the unique one of the two shores whose order is divisible by four. There are φ(2^(k+2))/2=2^k traces. The earlier iterates cannot be zero. After hitting 0, its orbit is 0,-2,2,2,...; it never again hits 0 at odd p. Therefore any lift hitting mod p^e must hit at this SAME marked time k. The derivative of f^k at such a root is ∏_{j<k}2 f^j(x) and is a unit. Hensel gives one and only one root lift to every p^e. In particular the valuation of f^k(x) on that residue cylinder equals the valuation of x−ξ for its unique p-adic root ξ: polynomial division by x−ξ gives a unit-valued factor throughout the cylinder.

Consequently for every odd modulus N>1 and k>=0, the count is 2^(k ω(N)) if EVERY prime p|N is 1 or −1 mod 2^(k+2), otherwise zero. CRT forces the named first-hit time to agree across all prime factors. The prime-power exponents do not change the count, only the density. If p|N has A_p=max(v2(p−1),v2(p+1)), the last eligible step is min_{p|N} A_p−2. This is an exact zero-hit bound for the finite Chebyshev board only. For p≤300 and p^e≤20,000, e≤3, all 230,316 seed states match the exact zero-height rule; all finite-field preperiod-period histograms also match.

For the two specific starts 4 and 7, if p≠2,3,5 divides any term in BOTH orbits (possibly at different times), their torus shores agree because both orders are divisible by four, requiring (3/p)=(5/p), equivalently (15/p)=1. This is a necessary shared prime filter, not a sufficient prime bank, nor a primality test for the golden sequence. The original Lucas-Lehmer test for Mersenne primes depends on base 4, rather than any seed satisfying the same recurrence.

## Exact Mersenne intersection, independent of prime cutoffs
For an odd x>=3, f(x)+1=(x−1)(x+1). If both factors are powers of two, their difference 2 forces them to be 2 and 4, hence x=3. Thus in the golden dyadic Lucas sequence 3,7,47,2207,... the ONLY Mersenne numbers (prime or composite) are 3 and 7: after the first two every predecessor is odd >3. This is a genuine finite cutoff for one precise arithmetic property, without extrapolating primality.

## Reproduction
```js
const prime=n=>n>1&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(i=>n%i);
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const phi=n=>Array.from({length:n},(_,i)=>i+1).filter(x=>gcd(x,n)===1).length;
function v2(n){let k=0;while(n%2===0){n/=2;k++}return k}
let tests=0;
for(let p=3;p<=300;p+=2)if(prime(p)){
 const hist=new Map(),pred=new Map(),add=(m,k,v)=>m.set(k,(m.get(k)||0)+v);
 for(let x=0;x<p;x++){let y=x,k=0,seen=new Map();
  while(!seen.has(y)){seen.set(y,k++);y=(y*y-2+p)%p}
  add(hist,`${seen.get(y)},${k-seen.get(y)}`,1)}
 add(pred,"0,1",1);add(pred,"1,1",1);
 for(let N of [p-1,p+1])for(let d=3;d<=N;d++)if(N%d===0){
  let a=v2(d),m=d/2**a,k=1,z=2%m;
  if(m!==1)while(z!==1&&z!==m-1){z=2*z%m;k++}
  add(pred,`${a},${k}`,phi(d)/2)}
 if([...hist].some(([k,v])=>pred.get(k)!==v)||hist.size!==pred.size)throw Error("clock");
 for(let e=1;e<=3;e++){let q=p**e;if(q>20000)break;let count=new Map();
  for(let x=0;x<q;x++){let y=x,k=0;
   while(k<=v2(p-1)+v2(p+1)){if(y===0){add(count,k,1);break}
    y=(y*y-2+q)%q;k++}tests++}
  let max=Math.max(v2(p-1),v2(p+1))-2;
  for(let k=0;k<=max;k++)if(count.get(k)!==2**k)throw Error("hit count");
  if(count.size!==max+1)throw Error("hit support");
 }}
```

Three archive lenses: [Cayley prime product equidistribution](https://github.com/eliottcassidy2000/math/commit/015a11d7243863eb482628c21c15136a00dc56c6), [Cayley Fano norm code](https://github.com/eliottcassidy2000/math/commit/0db5580ce367b1b7318b00f42637f0bc907f3349), [cubic integer Galois and Paley clock](https://github.com/eliottcassidy2000/math/commit/11b2d8e8b0507f4986ed5ba9d8c67d5a047d2c67). [Fermat's infinite-rung finite-capacity test](https://github.com/eliottcassidy2000/proven-conjectures/commit/d79e648c88d8b156dcd9f4924c40d72846159c96) retains the same named timing across prime powers. Here first-hit roots are simple all the way through and each prime imposes a sharp dyadic ceiling; the CRT product is valid only at the common timing. The result survives arbitrary odd composite moduli, but it does not prove Collatz, Fermat-prime finiteness, or any unbounded prime hypothesis.
