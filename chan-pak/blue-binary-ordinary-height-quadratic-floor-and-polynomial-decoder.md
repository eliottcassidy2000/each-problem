# Ordinary Hamilton height of the binary-blue compiler: sharp quadratic floor and exact polynomial decoder

Extend the [complete binary blue realization](https://github.com/eliottcassidy2000/proven-conjectures/commit/1d52e2929755f728dc52e7f16497499dbee06b3b), Euler's [path-box recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1798525990696089), and [two-gate interaction and ordinary-height reversal](https://app.slack.com/archives/C0CR5PHT4LR/p1798526019945079). The blue count is B=1+Σ_(j≥1)2^j g_j; ordinary H is a different observable.

**Theorem.** In the binary compiler with at least one pair,
```
H ≥ 1+(B−1)^2,
H≡1 mod4,
H≡(−1)^(Σg_j) mod3   (j≥1).
```
The quadratic inequality is exact precisely for no active gate, one active gate, or only the pair of gates at positions 1 and2 (arbitrary outer zero padding allowed). Thus H is never divisible by3, and H/B grows unboundedly on unbounded B: the blue spectrum cannot itself serve as an ordinary universal height compiler. The entire path-box polynomial, however, is an injective gate-word code at each fixed order, with an explicit decoder. Scalar H remains a different open injectivity question; exact checks now cover every gate word through 20 pairs.

## 1. Positive operator expansion

Let box polynomial F(q) count decompositions into q named directed-path boxes, empty allowed. The empty board has F=1; on the first pair F=q² regardless of its orientation. For subsequent pair gate g∈{0,1}, Euler's recurrence is
```
F_new(q)=q² F(q)+g q(F(q+1)−F(q−1)).
```
Use x=q², and write T0(P)=xP and K(P)=q(F(q+1)−F(q−1)) in x. On monomials x^r with r≥1,
```
K(x^r)=2 Σ_(k=1..r) binom(2r,2k−1)x^(r−k+1).
```
Thus both operators have nonnegative integer coefficients, strict positivity of K on any nonzero nonconstant polynomial with nonnegative coefficients, and all correction coefficients are multiples of4 (because binom(2r,odd) is even). Every polynomial has no constant, top coefficient1, and degree equal to pair count. H=P(1), so all terms of the expansion in active gate subsets are nonnegative. Outer zero gates preserve H.

At q=1,2, evaluating the one- and two-gate terms recovers Euler's exact values:
```
single i: 4^i
mixed i<j: 2·4^(j−i−1)(9^i−1).
```
For clarity the mixed expression comes from first K(q^(2i)) evaluated at q=2, giving 2(3^(2i)−1), then j−i−1 intervening multiplications by q², then K at q=1 (the q=0 term is zero). Every higher mixed term is strictly positive whenever its gate subset exists.

The mixed term is at least 2^(i+j+1): equivalently (9^i−1)2^(j−3i−2)≥1. It holds with equality at i=1,j=2; for fixed i the minimum is j=i+1, and (9^i−1)≥2^(2i+1), strictly for i≥2. Thus
```
H ≥ 1+Σ_j 4^j g_j + Σ_(i<j) 2^(i+j+1) g_i g_j
  =1+(Σ_j 2^j g_j)^2.
```
Equality holds exactly in the cases stated, from the two-gate equality condition and strict positivity of all higher interactions. This is a sharp all-order lower fence, not monotonicity in binary order (the B=15→17 reversal survives).

Modulo4 the correction vanishes coefficientwise, so H≡1. Modulo3 at q=1 one has F(2)≡F(−1)=F(1) (even polynomial), F(0)=0. Therefore each active gate multiplies H by2≡−1, while a zero gate preserves it. Thus H is 1 or5 mod12, according to active-gate parity.

## 2. Full polynomial decoder

Given the final polynomial P(x) at fixed pair count m, its x coefficient is zero for gate0 and strictly positive for gate1, whenever m≥2: T0 shifts input powers≥1 up by one; K contributes 4r to x from every positive x^r coefficient. Hence the last gate is read exactly. For gate0 divide by x. For gate1 recover input coefficients recursively from top degree down, since T0 adds one to degree and K does not increase degree, making T0+K unit triangular in this shifted basis. Repeat until P=x, the first pair (whose matched winner has no effect on either B or F). This proves all-order word injectivity of the full polynomial. A single integer evaluation F(q) for q²>(2m)! also suffices: coefficients are nonnegative and at most F(1)=H≤(2m)!, so they are literal base-q² digits. This is an exact high-precision read, not injectivity of F(1).

## 3. Exact scalar census extension

Use the triangular box recurrence with BigInt and retain only q up to the needed remaining depth. At m=12,14,16,18,20 respectively the 2^(m−1) heights (2048,8192,32768,131072,524288) are all distinct. Padding outer zeros embeds smaller gate banks, so m=20 covers all orders up to20. No claim beyond that bound.

```js
for(let m of [12,14,16,18,20]){
 let start=Array.from({length:m+1},(_,q)=>BigInt(q*q));
 let seen=new Map(),coll=null,ct=0;
 function dfs(F,n,w){
  if(coll)return;
  if(n===m){
   let h=F[1];if(seen.has(h))coll={h:String(h),a:seen.get(h),b:w};
   else seen.set(h,w);
   ct++;return;
  }
  let z=Array(F.length-1).fill(0n),o=Array(F.length-1).fill(0n);
  for(let q=1;q<z.length;q++){
   z[q]=BigInt(q*q)*F[q];
   o[q]=z[q]+BigInt(q)*(F[q+1]-F[q-1]);
  }
  dfs(z,n+1,w);dfs(o,n+1,w+2**(n-1));
 }
 dfs(start,1,0);console.log(m,ct,coll);
}
```
The first pair's irrelevant gate is not counted twice. The ordinary spectrum is sparse and misses all multiples of3 even though blue B runs through every odd integer. The remaining scalar problem is all-order injectivity or a counterexample, and then the actual size/gap distribution, not whether the polynomial code is invertible.
