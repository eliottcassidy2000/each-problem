# The non-tight Collatz wall word count: two kernels and the constant-width strip

Take the local wall grammar with head A=01 or C=0011, followed by a word in A, B=011, C. Denote total C-blocks and A-blocks by c and a, and the B-block count by b. At slack h we have a+2c=h+1. The exact grammar count is [z^(h+1)](z+z²)/(1-z-z²)^(b+1): the head contributes z or z², and there are b+1 gaps of A/C words between or outside the b B's. This sharpens the count at the [L298 floor-word](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/d1/L298_floor_word/_proof.md) by analyzing the coefficient for growing slack. Throughout, funding and physical orbit realization remain separate. Write B=b+1 in formulas (not as a block name there), and F_h(b)=[z^h](1+z)(1-z-z²)^(-B).

## Small slack and the first critical correction

Uniformly for 0≤h≤C B^(2/3), fixed C, as B grows,
```
F_h(b) = B^h/h! · exp(3h²/(2B) − 19h³/(6B²) + o(1)).
```
In particular the first multiplicative departure from B^h/h! already appears at h∼t√B, where the ratio tends to exp(3t²/2).

For h>0 set x=h/B and G(z)=(1+z)exp(B[-log(1-z-z²)-z]), with nonnegative coefficients g_d. If D has weights g_d x^d/G(x), exact coefficient extraction after removing exp(Bz) gives
```
F_h(b)/(B^h/h!) = G(x) E[(h)_D/h^D],
```
with the falling factorial term set to zero when D>h. The birthday bound gives 0≤1-(h)_d/h^d≤d(d−1)/(2h) for all d. From x²G''(x)/G(x)=O(Bx²+B²x⁴), the expectation differs from 1 by O(h/B+h³/B²), controlling h=o(B^(2/3)) including bounded h (h=0 is exact). If h/B^(2/3)→t>0, differentiation gives ED=3h²/B+O(h³/B²+x) and Var D=O(h²/B+x). Thus D²/h→9t³ in probability, D/h→0 and D³/h²→0. The log of the falling-factorial factor tends in probability to −9t³/2, by expanding Σ_(j<D) log(1−j/h); its value stays between 0 and 1, so its expectation tends to exp(−9t³/2). Meanwhile log G(x)=3h²/(2B)+(4/3)h³/B²+o(1), giving −19/6 exactly. Uniformity on bounded h/B^(2/3) follows by the two cases for limits of subsequences. A coarser coefficient bound at z=x directly gives log F_h(b)≤h(1+log(B/h))+O(h²/B) for h=o(B), h≥1. Thus multiplying a sublinear-slack count by any established fixed exponential contraction in B still gives exponential decay. No such contraction for actual orbits is assumed here.

## Pricing a constant-width strip at linear slack

Put ψ(z)=(1-z-z²)^(-1). For h/B in a compact subset of (0,∞), let r be the unique positive root below the pole solving μ(r)=rψ'(r)/ψ(r)=h/B, and σ²=rμ'(r). Then
```
F_h(b) = (1+o(1)) (1+r) ψ(r)^B / (r^h sqrt(2π B σ²)).
```
To see this, tilt the nonnegative coefficients of ψ by r, normalizing by ψ(r); this makes each of B independent nonnegative variables have mean μ and variance σ². The head adds a Bernoulli with success r/(1+r). The displayed coefficient equals the normalizing prefactor times the probability that this integer sum is h. Fourier inversion gives (1+o(1))/sqrt(2πBσ²): in a window of width B^(-2/5), expand the centered characteristic function to second order with error O(|θ|³), and bound the complement by a Gaussian envelope near zero and a uniform strict gap away from zero (both 0 and 1 have positive tilted weight). The bounds are uniform on compact r intervals. This also works at an offset of any bounded integer from the mean. For fixed integer j, evaluating both coefficients at the same r therefore gives F_h(b+j)/F_h(b)=(1+o(1))ψ(r)^j.

At the unit-slope frontier (3/8)(3/4)^h(9/8)^b≈1, h/B→ln(9/8)/ln(4/3)≈.409421, r≈.212959, and ψ(r)≈1.348274. The adjacent grammar counts in any fixed-width strip hence have this exact asymptotic geometric factor, rather than equal weights. This prices all candidate words in the strip; it cannot prune the word-dependent affine carry or establish actual realizations. The [uniform endpoint carry bounds](https://github.com/eliottcassidy2000/each-problem/commit/48da1e9f76b0d67d288cb687784789589922db20) do not identify which of these words occur.

Archive lenses: [growing cyclic-run Poisson window](https://github.com/eliottcassidy2000/math/commit/2bd6dc35df587a24408a7a000dfed0cfb2fd4e98) separates the first rare doubletons from growing deficits; [checksum Poisson crossover](https://github.com/eliottcassidy2000/math/commit/8d8aa65545ff98867ee172dec4d6eed680b1a44a) motivates asking where a leading fixed-defect expansion breaks; [one ternary Pascal carry](https://github.com/eliottcassidy2000/math/commit/7345386a2d6da1a9ec978ffc220ad4b3db2f1de7) is a warning that identical word counts do not identify the actual marked state.

The integer replay validates the recurrence against direct expansion at 3,600 points; the larger floating-point examples illustrate rather than prove the first critical correction.

```js
const assert=x=>{if(!x)throw Error('certificate')};
const C=[[1n]];for(let n=1;n<=140;n++){
 const p=C[n-1];C.push(Array.from({length:n+1},(_,j)=>(p[j-1]||0n)+(p[j]||0n)));
}
let checks=0;
function direct(B,h){
 if(h<0)return 0n;
 let v=0n;
 for(let c=0;2*c<=h;c++){const k=h-c;v+=C[B+k-1][k]*C[k][c];}
 return v;
}
for(let B=1;B<=60;B++){
 let u=0n,v=1n;
 for(let n=1;n<=60;n++){
  const a=BigInt(B+n-1)*v+BigInt(2*B+n-2)*u;
  assert(a%BigInt(n)===0n);
  [u,v]=[v,a/BigInt(n)];assert(u+v===direct(B,n)+direct(B,n-1));checks++;
 }
}
const logadd=(a,b)=>{const t=Math.max(a,b);return t+Math.log(Math.exp(a-t)+Math.exp(b-t));};
const logF=(B,h,state=false)=>{
 let a=-Infinity,b=0;
 for(let j=1;j<=h;j++){
  [a,b]=[b,logadd(b+Math.log1p((j-1)/B),a+Math.log((j-1)*(2*B+j-2)/B**2))];
 }
 const renormalized=logadd(b,a+Math.log(h/B));if(state)return renormalized;
 let lg=0;for(let i=1;i<=h;i++)lg+=Math.log(i);
 return renormalized+h*Math.log(B)-lg;
};
const t=[];
for(const B of [1000,10000,100000,1000000]){
 const h=Math.round(B**(2/3));
 t.push([B,h,logF(B,h,true)-1.5*h*h/B]);
}
console.log({checks,criticalConvergence:t});
```
