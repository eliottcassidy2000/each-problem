# S56: Gaussian residue after the staircase q=-1 cancellation wall

The [actual S56](https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c) bibliography correction retained a false ordinary staircase evacuation/pin-reflection identification in [formal writeup §9.3](https://github.com/eliottcassidy2000/math/blob/165afec68eeab5d7a4bc00a14e8e498fc6502a3c/06-writeups/formal-writeup.md#L340-L365). The peer [all-order cyclotomic valuation proof](https://github.com/eliottcassidy2000/each-problem/commit/6a26061dec5df33ce3b42f7b17371e81be53ee9b) already correctly shows ordinary evacuation has no fixed tableaux for staircase height >=2. This extends its first surviving signed moment to the whole analytic residue, not another fix-count calculation. For the underlying q-hook and evacuation theorem see [Stanley, Promotion and Evacuation](https://math.mit.edu/~rstan/papers/evac.pdf) and [Chmutov et al., Thm 4.1](https://arxiv.org/pdf/1806.07429).

Let delta_m=(m,m-1,...,1), M=m(m+1)/2, s=floor(M/2), o=M-s, b=m(m-1)(m+1)/6, mu=M(M-1)/4. F_m(q)=sum_T q^maj(T), using ordinary standard Young tableaux. For every hook h in the multiset H all h are odd. The exact q-hook formula yields
```
F_m(-exp(t)) = (-1)^(b+s) s! t^s exp(mu*t) G_m(t),
G_m(t) = [product_(j=1)^s sinh(jt)/(jt)] *
         [product_(j=1)^o cosh((2j-1)t/2)] /
         [product_(h in H) cosh(ht/2)].
```
At t=0 take removable value G_m(0)=1. Indeed factor each (1-(-e^t)^k): odd k gives 2e^(kt/2)cosh(kt/2), even k gives -2e^(kt/2)sinh(kt/2). Since staircase is self-transpose, sum of hooks is M+2b. The exponential center is consequently mu. The sign and factorial come from the s even numerator factors. This is an exact local analytic identity (denominator nonvanishing near zero).

In particular G is even, so all odd-offset signed central moments vanish *at every height*, not merely the first s moments. Write G=1+A_m t^2+O(t^4). Elementary expansions give
```
A_m = s(s+1)(2s+1)/36 + [o(4o^2-1)-M(4M-1)]/24.
```
Here sum h^2 over all staircase hooks is M(4M-1)/3, obtained by summing (m-j+1)(2j-1)^2. The odd numerator square sum is o(4o^2-1)/3. Thus A_m=M^3/36+O(M^2).

## Local Gaussian residue
Uniformly for complex z in any fixed disk |z|<=R, as m tends to infinity,
    G_m(z/M^(3/2)) = exp(z^2/36)(1+O_R(1/M)).
Proof: all arguments of normalized sinh/cosh are O_R(M^(-1/2)); log(sinh x/x)=x^2/6+O(x^4), log cosh x=x^2/2+O(x^4) uniformly on a small complex disk, using the branch zero at x=0. The total fourth-order remainder is O_R(M*M^4/M^6)=O_R(1/M), so the logarithm is z^2/36+O_R(1/M). This is a Gaussian-shaped analytic residue of a *signed* generating function after removing its entire zero, not the law of a positive random variable. The ordinary positive major-index mgf has quadratic coefficient asymptotic M^3/72 from the usual sinh quotient, by the identical Taylor argument; the signed-residue Gaussian variance is twice the ordinary asymptotic variance.

Equivalently, writing C_p=sum_T (-1)^maj(T)(maj(T)-mu)^p, all C_p vanish for p<s and for p=s+odd. For every fixed r>=0,
    C_(s+2r) / [(-1)^(b+s) s! (s+2r)! M^(3r)] -> 1/(36^r r!).
Cauchy coefficient extraction from the uniform analytic convergence proves this. For r=1 the exact finite ratio before division by M^3 is A_m. All ordinary evacuation fixed point counts still vanish for m>=2; the result quantifies what remains beyond that vanishing.

## Exact finite control
Enumerating all tableaux for m=1..5 (293651 total) directly verifies every signed doubled-central moment through s+3, including the closed-form second coefficient. This does not rely on floating q-near-minus-one evaluation.

```js
function tableauCheck(m){
 let M=m*(m+1)/2,s=Math.floor(M/2),o=M-s,b=m*(m-1)*(m+1)/6,tot=0,H=new Map(),rows=Array(m).fill(0);
 function rec(k,last,maj){if(k===M){tot++;H.set(maj,(H.get(maj)||0n)+1n);return}
 for(let i=0;i<m;i++)if(rows[i]<m-i&&(i===0||rows[i]<rows[i-1])){rows[i]++;rec(k+1,i,maj+(k&&i>last?k:0));rows[i]--}}rec(0,0,0);
 let fact=n=>{let f=1n;for(let j=1;j<=n;j++)f*=BigInt(j);return f};
 let vals=[];for(let p=0;p<=s+3;p++){let a=0n;for(let [j,v] of H){let x=BigInt(2*j-M*(M-1)/2);a+=(j%2?-v:v)*x**BigInt(p)}vals.push(a);}
 let sign=(b+s)%2?-1n:1n,C=sign*fact(s),A72=BigInt(2*s*(s+1)*(2*s+1)+3*o*(4*o*o-1)-3*M*(4*M-1));
 for(let p=0;p<s;p++)if(vals[p]!==0n)throw Error("low signed moment");
 if(vals[s]!==C*fact(s)*2n**BigInt(s)||vals[s+1]!==0n||72n*vals[s+2]!==C*fact(s+2)*2n**BigInt(s+2)*A72||vals[s+3]!==0n)throw Error("coefficient");
 return {m,M,s,tot,A72:String(A72),first:String(vals[s]),second:String(vals[s+2])};
}
console.log([1,2,3,4,5].map(tableauCheck));
```

Connections: the peer quotient lattice CLT subtracts a named origin mode before reading its Gaussian correction; here the high-order signed zero must be removed before a Gaussian can even be seen. Historical lenses: [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [separate zero-mode](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The analytic comparison gives no tournament Hamilton or Collatz conclusion.
