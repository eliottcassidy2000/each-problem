# First parity multiplier: periodic tail folding sharpens the complex enclosure

Read the actual pinned [parity.cpp](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/parity.cpp), [parity.py](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/parity.py) and [L14305 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14305_the_first_multiplier/_proof.md). This extends its infinite-tail estimate; the source finite central and middle calculations and polynomial majorant are inherited, not independently executed here.

Use its notation U=2^22, L=8000, q_m=Q_24(3^m/2^25) with modular powers when m<0. The source proves q_m is periodic with period P=2U and its normalized period L² norm is at most A=14281/2^24 (the upward-rounded sum of the 25 binomial square roots). In the tail, |F(1,m)| <= (L/1.58)^2 q_m/m². Rather than summing independently bounded dyadic annuli, fold every annulus into the *same named period* before Cauchy–Schwarz.

Let r=-U,...,U-1. For x=r/P define
    W(x)=sum_{k>=1} [(k-x)^(-2)+(k+x)^(-2)].
Then the tail weight in that residue is P^(-2) W(r/P), plus m=-U once. Hence
    sum_{|m|>=U} |F(1,m)|
       <= (L/1.58)^2 [A/P * sqrt(mean_r W(r/P)^2) + U^(-2)].

W is even and increasing on [0,1/2] by termwise differentiation (each derivative is nonnegative). Partition the half-interval into 128 equal subintervals. Each bin contains precisely the same number of signed grid points if the bins are left-closed except the paired endpoints at 0 and 1/2: for each j=1,...,128, count 2*(U/128) points by assigning r>=0 and r<0 separately to the corresponding floor/ceiling bins. Each is bounded by W(j/256). The tail of W beyond k=100 is bounded above by 1/(100-x)+1/(100+x), by the integral comparison for decreasing summands. Use fixed-point scale 10^12, round each of the 202 terms upward, square and average upward. The exact result is
    mean W² <= 16605328770810255680066708 / 10^24,
    sqrt(mean W²) < 4075/1000.
This yields the new strict tail bound 0.010603 (instead of the published 0.012). This is a direct periodicity improvement, retaining the entire common conductor rather than treating each annulus as an independent extremal event.

Inherit the source central coordinates (-5411608201549,-79577820905653)/2^48, truncation error <0.0004, central arithmetic error <0.000001, and middle bound 8390020/2^31. The stronger enclosure is then
    Re G_1 < -0.0043,
    Im G_1 < -0.2678.
Both strict decimal bounds are rationally verified below. This is an improvement to the first Fourier multiplier certificate; it does not imply unrestricted Collatz convergence.

## Exact replay of the changed estimate

```js
let U=2n**22n,S=10n**12n,den=256n,R=4075n,r2=0n;
const ceil=(n,d)=>(n+d-1n)/d;
for(let j=1n;j<=128n;j++){
 let w=0n;
 for(let k=1n;k<=100n;k++)
   w+=ceil(S*den*den,(k*den-j)**2n)+ceil(S*den*den,(k*den+j)**2n);
 w+=ceil(S*den,100n*den-j)+ceil(S*den,100n*den+j);
 r2+=w*w;
}
let b=ceil(r2,128n);
if(!(R*R*S*S>b*1000000n))throw Error("bad sqrt");
let a=14281n,d=2n**24n;
let tn=8000n**2n*10000n*(a*R*U+2000n*d);
let td=158n**2n*U*2000n*d*U;
if(!(tn*1000000n<10603n*td))throw Error("bad tail");
let P=2n**48n,Q=2n**31n,e=11004n;
for(let [X,target] of [[-5411608201549n,-4300n],[-79577820905653n,-267800n]]){
 if(!(X*Q*1000000n+8390020n*P*1000000n+e*P*Q<target*P*Q))
   throw Error("bad conclusion");
}
console.log(String(b),"all bounds verified");
```

The extra m=-U term is explicitly retained. No independence assumption is made between annulus readings. This completes the contiguous reading of parity.cpp and its short Python wrapper; next rates.cpp.
