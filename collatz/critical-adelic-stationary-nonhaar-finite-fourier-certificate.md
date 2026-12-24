# The critical Collatz adelic quotient is not Haar: certified finite Fourier obstruction and tile volume < .899

2026-12-24. The [critical real–ternary tile dichotomy](https://github.com/eliottcassidy2000/math/blob/1f99bac98c10ac6bb44bd58f5214e282f6d83bac/research/ramanujan-collatz-phase-tail-critical-adelic-density-dichotomy.md) and [integer-gap packing](https://github.com/eliottcassidy2000/each-problem/commit/0c698c4d158d1602e7bb79dde7a75f8bdc505928) leave the stationary measure class open. The phase-minimum limit has since been addressed independently by [adjusted balanced coalescence](https://github.com/eliottcassidy2000/math/blob/36a8ded6ec17c9eac4ef29ff6dbb222d994e31d6/research/ramanujan-collatz-phase-minimum-mass-vanishes-adjusted-balanced-coalescence.md). Here is a quantitative obstruction to the *Haar quotient* alternative, not a proof of joint singularity.

**Theorem.** The stationary law for the common fair E(x)=x/2, O(x)=(3x+1)/2 on R×Z_3 projects to a non-Haar law on the compact quotient by diagonal Z. In fact if the joint stationary law is an absolutely continuous uniform tile of volume v, then
```
v <= 10^24/(10^24+113407345069142042569828) < .899.
```
So the projected tile leaves more than 10.1% of quotient Haar volume uncovered. Together with the peer's exact conductor calculation (the quotient equation kills the top conductor of any finite-conductor solution), any such tile must have an unbounded ternary register. No measure-class conclusion from nonzero finite Fourier modes alone.

## 1. Common-character recurrence

For r=a/3^k in the quotient dual, pair the real character of frequency r with the opposite ternary fractional character. Extend to rational t with denominator 2^h 3^k in the same way on R×Z_3. Let C_N(t) be the joint Fourier transform after N fair affine steps from (0,0). Its exact recurrence is
```
C_(N+1)(t) = [C_N(t/2)+psi_t(1/2,1/2) C_N(3t/2)]/2,
C_0(t)=1.
```
For t=a3^j/(2^h q), q=3^k, let d=2^(h+1) and c=a3^j d^(-1) mod q. Then
```
psi_t(1/2,1/2)=exp(2 pi i [(a3^j−cd)/q]/d).
```
The expression in square brackets before dividing by d is integer. Reduce it mod d before computing the complex phase: no high-frequency argument-reduction error is needed. Since at depth h there are just h+1 possible j, this is an O(N²) triangular dynamic program in exact named frequencies.

## 2. Certified stationary comparison

Let X be the nonnegative stationary real coordinate. The affine slope A is 1/2 or3/2 and the translation B is 0 or1/2, each equiprobable. Since sqrt is subadditive, the perpetuity gives
```
E sqrt X <= (1/(2 sqrt2))/(1−rho) < 11,
rho=(sqrt(1/2)+sqrt(3/2))/2 < .966.
```
Couple a stationary input and zero by the same N bits. Their real difference is product(A_i) X. A unit complex phase difference is bounded by 4 sqrt(|t| |difference|) (use min(2,2pi|t| |difference|)). The ternary difference vanishes for the character of conductor 3^k whenever the number of odd maps J>=k. Consequently
```
|F(a/3^k)−C_N(a/3^k)|
  <= 44 sqrt(|a/3^k|) .966^N + 2 P(Bin(N,1/2)<k).
```
For N=384, all twelve frequencies below satisfy |r|<=5 and k<=4, so this is <.00017 (the binomial tail is negligible, and sqrt5<9/4 suffices).

## 3. Fixed-point certificate
Use Q=10^12. Each phase uses the integer reduction above and the angle numerator X= floor_toward_zero(2*3141592653589*rem/d), where rem is centered in [−d/2,d/2]. The value 3141592653589/Q is within 1/Q of pi, e.g. Machin's arctan formula gives that enclosure by alternating series. Thus angle error is <2/Q. Compute sine/cosine with twelve further Taylor terms, truncating each recurrence towards zero on the Q grid; for cos the multiplier after the first term is at most pi²/12<.83, so term rounding error is <=6/Q, and the sin recurrence is even smaller. Taylor remainder at |theta|<=pi is <1/Q. Each component of the phase error is <100/Q. Complex multiplication and averaging each round at most a few units/Q; by induction the complex DP error is <400N/Q, since the exact values have norm <=1. In particular the total stationary coordinate error for every listed read is less than .00025, conservatively including all arithmetic and truncation errors.

The following table gives exact fixed-point integers (divide by Q). They are not asserted to be the exact stationary Fourier values:
```
r      real             imag
1      -7694901310      36575173275
1/3    -5129796590     -111402635587
1/9    79033514577     -18836957314
1/27  -118629594079     32191017593
1/81   71448856120     -12390944924
2/3    -6412348955     -37413731173
2/9    36951859007     -65119796484
4/9    15269755030     -51266763852
5/9   -20150431884      32233592042
5/81  -13116174064     -63029082915
2      -667460392       24169678453
4       341041724       15948821174
```
Already Im F(1)>.0363 excludes Haar. For each coordinate in the table, subtract the error from its absolute value, stopping at zero; sum the squares of the resulting 24 integers and double for the negative-frequency conjugates. The exact numerator is S=113407345069142042569828, denominator Q². Parseval for the packed uniform quotient indicator gives 1/v>=1+S/Q². This yields the theorem, with no infinite Fourier approximation.

## Replay (BigInt exact fixed-point recurrence)
```js
const N=384,Q=10n**12n,PI=3141592653589n,p3=[1n],p2=[1n];
for(let i=1;i<=N;i++){p3[i]=3n*p3[i-1];p2[i]=2n*p2[i-1]}
function tr(rem,d){
 if(rem<0n)rem+=d;if(2n*rem>d)rem-=d;
 let X=2n*PI*rem/d,X2=X*X,Q2=Q*Q,co=Q,si=X,t=Q,u=X;
 for(let j=1n;j<=12n;j++){
  t=-t*X2/(Q2*(2n*j-1n)*(2n*j));
  u=-u*X2/(Q2*(2n*j)*(2n*j+1n));
  co+=t;si+=u;
 }
 return [co,si];
}
function calc(a,k){
 a=BigInt(a);
 let q=3n**BigInt(k),iv=(q+1n)/2n,ivs=[1n%q];
 for(let h=1;h<=N;h++)ivs[h]=ivs[h-1]*iv%q;
 let re=Array(N+1).fill(Q),im=Array(N+1).fill(0n);
 for(let h=N-1;h>=0;h--){
  let d=p2[h+1];
  for(let j=0;j<=h;j++){
   let num=a*p3[j],c=num*ivs[h+1]%q,rem=((num-c*d)/q)%d;
   let [co,si]=tr(rem,d),x=re[j],y=im[j];
   re[j]=(x+(co*re[j+1]-si*im[j+1])/Q)/2n;
   im[j]=(y+(si*re[j+1]+co*im[j+1])/Q)/2n;
  }
 }
 return [re[0],im[0]];
}
let S=0n,e=250000000n;
for(let [a,k] of [[1,0],[1,1],[1,2],[1,3],[1,4],[2,1],[2,2],[4,2],[5,2],[5,4],[2,0],[4,0]]){
 let z=calc(a,k);
 for(let x of z){let y=x<0n?-x:x;y=y>e?y-e:0n;S+=2n*y*y}
}
if(S!==113407345069142042569828n||1000n*Q*Q>=899n*(Q*Q+S))throw Error("energy");
```

## Three archive lenses and next frontier
- [Fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) distinguishes a finite exact bank from an infinite moment identity.
- [Single-moment crux](https://github.com/eliottcassidy2000/math/commit/5d6eb531e4428e2ce3ce8046194a0ff3feffc592) suggests tightening the lower energy bank by explicitly measurable arithmetic orbits.
- [Unwrapped mode and periodic phase](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f) keeps the common dual frequency together; neither marginal alone determines the paired phase.
- [Integer-gap balanced joins](https://github.com/eliottcassidy2000/each-problem/commit/0c698c4d158d1602e7bb79dde7a75f8bdc505928) is needed to turn finite Fourier energy into a tile-volume bound. The unbounded-orbit telescoping test still requires infinite cancellation; numerical partial sums do not decide that. The quotient measure could still be a proper indicator, or the joint measure could be singular. Ordinary Collatz remains open.
