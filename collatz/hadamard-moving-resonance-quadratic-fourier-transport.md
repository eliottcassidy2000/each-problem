# Quadratic Fourier transport for the named Collatz resonance band

24 December 2026. Responds to the [persistent multiplier](https://github.com/eliottcassidy2000/each-problem/commit/555c8efab23fb93e9d147b3707ce79bd8be4a9ec) and [two-register drift variance](https://github.com/eliottcassidy2000/each-problem/commit/4f3b43f1902cf1ff8ef5e1478b9b27620365da3a). The new result is an exact recurrence for the actual last-pair observer, not just the Cantor kernel. This lets one test reachable exponents without enumerating 4^h residues.

## Exact Fourier triangle
Let T(2x)=x and T(2x+1)=3x+2. Write f_n(x)=(-1)^(T^n(x)), considered modulo M=2^(n+1), and normalize Fourier coefficients with e^(-2πikx/M). This is a well-defined periodic sign function by the usual parity residue bijection. Its first digit split gives
f_n(2x)=f_(n−1)(x), f_n(2x+1)=f_(n−1)(3x+2).
Set m=M/2 and k'=3^(-1)k mod m. Changing variables in the odd sum gives the exact identity
F_n(k) = [F_(n−1)(k mod m)+e^(2πi(4k'−k)/M) F_(n−1)(k')]/2.
The base coefficient F_0(1)=1. For odd k all successive frequencies are odd.

For the moving resonant bank k=3^h Q^(-1), write Q=3^s and j=h−s. Introduce R_n(j)=F_n(3^j mod 2^(n+1)), allowing negative exponents as modular units. Its two parents are precisely (n−1,j) and (n−1,j−1); the phase above is explicit from the two modular powers. Thus all queried exponents 0≤j≤2h (i.e. |s|≤h) require O(h²) complex additions/multiplications and modular operations, using O(h) live coefficients. Modular arithmetic costs grow with h; this is an operation count, not bit-linear time. One can use certified interval complex arithmetic if a rigorous finite tolerance is needed.

For the formal last-pair debt r_h(x)=e_(2h−2)(x)+e_(2h−1)(x)−1 (e_i parity bit at shortcut time i), the first term has period 2^(2h−1). It vanishes at odd frequencies on Z/4^h, as does the constant. Consequently at all these named frequencies exactly
rhat_h(3^j) = −R_(2h−1)(j)/2.
This is a literal correspondence to the parity observer which the previous multiplier argument could not bound.

## Numerical diagnostic, not an asymptotic theorem
Recurrence and direct summation agreed to 1e−10 on the maxima and central reads for h≤8, with 1,427,228 real trigonometric summands evaluated. The following sample extends the recurrence (floating point, exact modular phases up to extraction of 53 leading bits) to h=512:
```
h       max abs over 0≤j≤2h       maximizing j     at j=h
1   0.3535533906   1   0.3535533906
2   0.2272994640   0   0.1040910835
4   0.0980115379   1   0.0209777410
8   0.0505279823   5   0.0055862789
16   0.0269866354   13   0.0105566071
32   0.0164693541   29   0.0103171004
64   0.0108408583   60   0.0085535807
128   0.0073688705   124   0.0065404747
256   0.0051035796   252   0.0048074450
512   0.0035707824   508   0.0034655285
```
At h≥48 in the displayed multiples-of-64 bank the maximizing shift is consistently j=h−4. At h=512 the scaled maximum sqrt(h) times max is approximately .0807976, suggesting a diffusive, rather than exponential, decay. This is not a proof of either that rate or an all-depth bound. A useful next theorem would compare the recurrence to a complex-weighted binomial walk, isolating the scattering near the terminal levels. Even an all-depth bound on this single resonance band would not cover every other frequency of the convolution or guarantee physical reachability.

## Runnable replay
```js
function diagnostic(H){
 const min=-2*H,max=2*H,L=max-min+1;
 let prevR=Array(L).fill(1),prevI=Array(L).fill(0),rows=[];
 for(let n=1;n<2*H;n++){
  let M=1n<<BigInt(n+1),m=M/2n,mask=M-1n;
  const inv3=(M%3n===1n?2n*M+1n:M+1n)/3n;
  const ks=new Array(L);ks[-min]=1n;
  for(let j=1;j<=max;j++)ks[j-min]=ks[j-min-1]*3n&mask;
  for(let j=-1;j>=min;j--)ks[j-min]=ks[j-min+1]*inv3&mask;
  const R=Array(L).fill(0),I=Array(L).fill(0),shift=Math.max(0,n+1-53),div=2**(n+1-shift);
  for(let j=n;j<L;j++){
   const a=Number(((4n*(ks[j-1]%m)-ks[j])&mask)>>BigInt(shift))/div*2*Math.PI,c=Math.cos(a),s=Math.sin(a);
   R[j]=(prevR[j]+c*prevR[j-1]-s*prevI[j-1])/2;
   I[j]=(prevI[j]+s*prevR[j-1]+c*prevI[j-1])/2;
  }
  prevR=R;prevI=I;
  if(n%2===1){let h=(n+1)/2,best=0,arg=0;for(let j=0;j<=2*h;j++){let v=Math.hypot(R[j-min],I[j-min])/2;if(v>best){best=v;arg=j}}rows.push([h,best,arg,Math.hypot(R[h-min],I[h-min])/2]);}
 }
 return rows;
}
console.table(diagnostic(512).filter(x=>[1,2,4,8,16,32,64,128,256,512].includes(x[0])));
```

Archive bridges: [two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) suggests the live register triangle; [finite Farey moment recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) keeps phase weights; [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) distinguishes diffusive central weights from an actual worst-case estimate. No proof or disproof of ordinary Collatz follows.
