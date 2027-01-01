# S112: exact dyadic valuation of Cayley–Delannoy weights

Status: elementary proof for all positive integer indices; independent exact arithmetic replay. This is an arithmetic invariant, not a Hamilton extremal or prime-exit theorem.

Source: the actual archived [Cayley–Delannoy manuscript](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/03-artifacts/drafts/cayley-delannoy-tournaments-v2.tex), and S112 handoff. Its weights are
`g_k(m) = [x^k] ((1+x)/(1-x))^m / 2`, k,m >= 1 (division is on the coefficient).

## Theorem
Writing v=v_2, exactly
- if k is odd, v(g_k(m))=v(m);
- if k is even and m odd, v(g_k(m))=0;
- if both are even, v(g_k(m))=2v(m)+v(k)-1.

### Proof
Put Q=(1+x)/(1-x). Expanding Q^u=(1+2x/(1-x))^u gives
h_u(k)=g_k(u)/u = sum_{j=1}^u (2^{j-1}/j) binom(u-1,j-1) binom(k-1,j-1).
All terms are 2-adically integral. Moreover h_u is 1-Lipschitz on positive integer k: for nonnegative d, Vandermonde and i binom(d,i)=d binom(d-1,i-1) give
v(binom(k+d-1,j-1)-binom(k-1,j-1)) >= v(d)-floor(log2(j-1)).
For every j>=2, j-1-v(j)>=floor(log2(j-1)). This holds directly for j=2,...,6; for j>=7 it follows from floor(log2 j)+floor(log2(j-1))<=j-1 (check 7; for j>=8 use 2floor(log2 j)<=j-1). Thus the coefficient supplies the possible loss. Swap k and k+d for negative d. The first term is 1, the second (u-1)(k-1), and all terms j>=3 are even. If either u or k is odd, h is odd, proving the first two cases.

For m=2u write G=(Q^u-1)/2 and G_o its odd part. Q(-x)=Q(x)^{-1}, so Q^u-Q^{-u}=4G_o. Squaring yields Q^{2u}+Q^{-2u}-2=16G_o^2. Comparing even nonconstant coefficients gives
g_{2l}(2u)=4u^2 B_l,
B_l=sum_{j=0}^{l-1} a_j a_{l-1-j}, a_j=h_u(2j+1).
Each a_j is odd and a_{j+2^r}=a_j mod 2^{r+1} by the Lipschitz property.
Write l=2^s t with t odd. Reduction of j and l-1-j modulo 2^s shows B_l=t B_{2^s} mod 2^{s+1}. For s>=1, reflection symmetry pairs the summands of B_{2^s}; its first half differs from B_{2^{s-1}} only by shifting the second index by 2^{s-1}. Hence B_{2^s}=2 B_{2^{s-1}} mod 2^{s+1}. Since B_1=a_0^2 is odd, induction gives v(B_l)=s. This proves the final case.

In particular g_{2l}(2u)/(4u^2 l) is a 2-adic unit. The earlier prefix-gcd rail loses this pointwise extra precision when it already includes k=1.

## Exact replay (JavaScript)
```js
function v(a){let n=0;while(a%2n===0n){a/=2n;n++}return n}
let checked=0;
for(let m=1;m<=100;m++){
  let a=[1n];
  for(let k=1;k<=100;k++){
    let s=0n;
    for(let j=k-1;j>=0;j-=2)s+=a[j];
    let num=2n*BigInt(m)*s;
    if(num%BigInt(k))throw Error("nonintegral");
    a[k]=num/BigInt(k);
    let target=k%2?v(BigInt(m)):m%2?0:2*v(BigInt(m))+v(BigInt(k))-1;
    if(v(a[k]/2n)!==target)throw Error([m,k]);
    checked++;
  }
}
console.log(checked); // 10000
```
The recurrence follows by differentiating Q^m: (1-x^2)(Q^m)'=2m Q^m.
The symmetry k g_k(m)=m g_m(k) provides a consistency check.

Archive connections: [prefix gcd](https://github.com/eliottcassidy2000/math/commit/62fc4ff30ba48b81211b9990c240fbe7f269c94b), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The key difference from Johnson-slice real noise tariffs is that the precision loss here is exact, integral and parity-dependent, not a norm estimate.
