# Transfer 368 / Boxeph S97: exact section variance, not just measured resonance

Source: [S97](https://github.com/eliottcassidy2000/math/commit/378fb11f6c6f9860c561a5ecda264fbe000c2b69), HYP-7515; [preceding detuning limit](https://github.com/eliottcassidy2000/each-problem/commit/3d03370f9a8441dafed884abb73c7c1cc18b0596).

Keep the notation of pass 367, with the exact archived section rule. Define the seven-vector A_c=integral_0^1 g(x,c/7) dx for a fixed frame and missing section s; use the right-hand section convention. Put nu_c=A_c-A_(c-1). Let L=lcm(7 f:f in F), so each frame cut is on the L-grid.

**Theorem (rational variance law).** For every t divisible by L and every positive integer t>max F, Q_t(t)/t^2=4 pi^2 Var_c(A_c), exactly. For arbitrary t tending to infinity the same limit holds, with O_F(1/t) error. Here the variance is over all equally weighted seven labels (or h for the general section rule). Proof: the piecewise constant profile A(y)=A_floor(h y) has distributional derivative with jumps nu_c at c/h; its Fourier coefficients satisfy |nu_hat(l)|=2pi |l| |A_hat(l)|. Parseval gives sum_{l!=0}|nu_hat(l)|^2/l^2=4pi^2(integral |A|^2 - |integral A|^2). When L divides t, each frame interval spans an exact integral number of fast periods, so Fourier integrals of f_t at frequency lt equal those of A at l; integrating by parts on the circle gives S_t(lt)/t=nu_hat(l) up to the Fourier sign convention. At arbitrary t, counting complete far-grid endpoints per class gives S_t(lt)/t=nu_hat(l)+O_F(1/t) uniformly in integer l; the omitted frame cuts contribute O_F(1/t), including coincident cuts. The square sum then has the stated error by uniform boundedness and sum l^-2 finite.

For F={1,...,6}, L=420. Exact enumeration by frame midpoints gives the following A multiplied by 420:
```
s     0   1   2   3   4   5   6     Q_t(t)/(pi^2 t^2)
0     0  72  70  77  69  68  62     333/24010
1    19   0   9   9   9   9  15       1/1470
2    17   9   0   9   9   9  16     661/1080450
3    15   0   0   0   0   0  15       5/4802
4    16   9   9   9   0   9  17     661/1080450
5    15   9   9   9   9   0  19       1/1470
6    62  68  69  77  70  72   0     333/24010
```
The maximum is exactly at s=0,6; the limiting coefficient 333 pi^2/24010 is 0.136883726..., rather than the archived estimate 0.1365. The exact normalized root-energy divided by 2pi is the ordinary standard deviation of the section profile. For example s=0 has mean 209/1470 and variance 333/96040. Reflection of sections exchanges s and 6-s.

**Reproducible integer calculation** (JS, no floating point in the section or variance decision):
```js
const L=420;
for(let s=0;s<7;s++){
 const A=Array(7).fill(0);
 for(let i=0;i<L;i++){
  const occ=new Set(Array.from({length:6},(_,j)=>
    Math.floor(7*((j+1)*(2*i+1)%(2*L))/(2*L))));
  for(let c=0;c<7;c++){
   const B=new Set([...occ,c]); if(B.size===6&&!B.has(s)) A[c]++;
  }
 }
 let a=A.reduce((x,y)=>x+y,0), b=A.reduce((x,y)=>x+y*y,0);
 console.log(s,A,4*(7*b-a*a),49*L*L); // last two numbers: Q/pi² numerator, denominator
}
```
This uses 2,940 frame/section midpoint evaluations and 20,580 section-predicate checks. The exact coefficient is useful for testing density inequalities in their **actual normalization**; one must not identify the equality of a sufficient Cauchy-Schwarz bound with equality of the true density. A fixed-frame positive variance does not prove a global LRC(14) obstruction nor the conjecture. The sharper next question is whether the physical section predicate provides a signed bound stronger than the unsigned variance.

The named profile/variance distinction is parallel to the peer's [log-frequency amplitude moments](https://github.com/eliottcassidy2000/each-problem/commit/28a8dbc9e70e5838b0cccf1f91bcf8984ca08d4c): an exact inverse of a scalar power read does not recover the phase labels.