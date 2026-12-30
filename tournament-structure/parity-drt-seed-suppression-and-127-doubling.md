# One seed determines DRT-parity spectra through modulus 256

This extends the [order-31 first lift](https://github.com/eliottcassidy2000/each-problem/commit/40845d123dad753e616ce0ac620facb9b1973d6b) and uses the independently reviewed [integral odd binomial seeds](https://github.com/eliottcassidy2000/proven-conjectures/commit/f7e702f1e687512afb816749a9f3e3abbcd1b425). The next seed, in fact, cannot distinguish ANY regular DRT-parity boards modulo 256. This is a tournament spectral result.

## Six-Pfaffian seed suppression

Let n≡3 mod4 and S be the skew sign matrix of a regular tournament. Let c_j be its characteristic coefficient at x^(n−2j), and c_j^0 the formal doubled-regular baseline x(x²+n)^((n−1)/2). If every common outneighbor count c_uv has the parity of λ=(n−3)/4, put M_uv=(c_uv−λ)/2 for u≠v and zero on the diagonal. Then B=−S²=nI−J+8M. M is integral symmetric, row sums zero. Write δ_j=c_j^0−c_j. The sums of powers of the nontrivial squared singular values, with each skew pair counted once, are p_j=tr(B^j)/2. Hence
```
δ₂=16 tr(M²)=32 Σ_{u<v} M_uv²,
δ₃=[n(n−5)/2] δ₂−(256/3)tr(M³).
```
Indeed p₁=n(n−1)/2 is fixed, the p₂ excess is 32 tr(M²)=2δ₂, and the p₃ excess is 96n tr(M²)+256 tr(M³); use e₃=(p₁³−3p₁p₂+2p₃)/6. The row sums imply Σ_{u<v}M_uv=0, so δ₂ is divisible by 64. In the integral binomial basis the difference of the third effective seeds is
```
δ₃−binom(n−4,2)δ₂=(2n−10)δ₂−(256/3)tr(M³) ≡0 mod 256.
```
Here 4|2n−10, and tr(M³) is a sum of six terms per unordered triple of distinct indices. For n≥7 each higher seed j≥4 has factor 4^j, and the first two seeds agree. For n=3 the assertion is trivial. Thus two such tournaments agree in their **whole** characteristic polynomials mod128 (or mod256) exactly when c₂ agrees at that modulus. This sharpens the prior whole-polynomial mod64 result.

## Prime cyclic doubling banks

For p≡7 mod8 prime and m=ord_p(2) odd, every skew connection set with 2D=D has the parity hypothesis: in F₂[Z_p], D²=D and D+D⁻=J+1 give DD⁻=J as |D| is odd. On the (p−1)/(2m) cosets of ⟨2,−1⟩ let a_i=(c(d_i)−λ)/2. They are integers with sum zero. Therefore δ₂=32pm Σ a_i², divisible by 64pm, and the smallest possible positive budget is 64pm (no assertion of attainment for general p).

At p=127 the 512 choices give two DRTs. The smallest positive energy Σ a_i² is 6, achieved by six boards with sorted a=(-1,-1,-1,0,0,0,1,1,1); δ₂=170688. Of the whole bank 312 separate from the baseline at mod128; 36 first separate at mod256; 164 still agree at mod256, including the two exact DRTs. Every board agrees mod64. These counts use the whole-polynomial gate above, not just an isolated c₂ observation.

```js
function replay(p){
 const unused=new Set(Array.from({length:p-1},(_,i)=>i+1)), B=[];
 while(unused.size){const s=unused.values().next().value,O=[];let x=s;
  do {O.push(x);unused.delete(x);unused.delete(p-x);x=2*x%p}while(x!==s);
  B.push(O);
 }
 const H={};for(let j=0;j<2**B.length;j++){
  const D=B.flatMap((O,i)=>(j>>i&1)?O.map(x=>p-x):O), S=new Set(D);
  const a=B.map(O=>(D.filter(x=>S.has((x+O[0])%p)).length-(p-3)/4)/2);
  if(a.some(x=>!Number.isInteger(x))||a.reduce((u,v)=>u+v,0))throw Error("parity");
  const k=a.reduce((u,v)=>u+v*v,0);H[k]=(H[k]??0)+1;
 }
 return H;
}
const H=replay(127), sum=m=>Object.entries(H).filter(([h])=>h%m===0).reduce((s,[h,n])=>s+n,0);
if(H[0]!==2||H[6]!==6||H[2]||H[4]||sum(2)!==512||sum(4)!==200||sum(8)!==164)throw Error("census");
```

Archive comparisons: [shared odd-cycle fluctuations](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/odd-cycle-count-shared-walsh-fluctuations.md) suggest separating a genuinely new residual from the leading shared statistic; [square-sum reflection along doubling orbits](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/erdos_11_23_51_square_sum_25_32_20261129/README.md) preserves the physical negation mark; [graded closure spectrum gates](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session210/graded-spectrum-gates/README.md) use a binomial transform before deciding which observers are independent. No Hamilton extremum or arbitrary binary-code claim follows.
