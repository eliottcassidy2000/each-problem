# One original modulus from an eight-step L² lane cap

Extends [Parmenides's one-modulus depth-16 compression](https://github.com/eliottcassidy2000/each-problem/commit/184bebb1341fed346f8fce25c7579cb6c0c6368b) after the rates.cpp two-modulus audit. This improves both modulus size and rounding margin. The reported depth-16 row and original contrast certificate are inherited, not independently executed.

A fixed k-gap word maps every input coordinate by an affine map with multiplier 3^k times a 3-adic unit, so it bijects the previous coordinate group into one fixed lane modulo 3^k in the output. Its contribution is its nonnegative word weight times a permuted input row, restricted to that lane. Within a lane r, Minkowski bounds the L² norm by w_r times the input norm, where w_r is the aggregate word weight giving that lane (the depth-k row starting from the mass-one singleton). Distinct output lanes are disjoint, so
    ||P_k a||²₂ ≤ (Σ_r w_r²) ||a||²₂.
This is a stronger bound on every autocorrelation coefficient than a maximum-cell times total-mass argument: Cauchy–Schwarz gives max_h C_a(h)≤||a||²₂. Downward integer rounding and terminal residue selection only improve the bound.

Compute the upward-rounded exact 64-gap depth-8 singleton row at scale S=10^23. Its squared sum is
    B=40555593711267847658712004257693699524539689,
so Σw_r²≤B/S². Two consecutive 8-step blocks, starting at mass S, give original row squared norm ≤B²/S². After dividing entries by F=400000000000 and flooring, each exact integer cyclic correlation is at most
    floor(B²/(S²F²))=1027972613295892620,
strictly below the FIRST original source modulus p=1152921505870819351. At length N=3^15 the root 72896073982600290 passes the source fixed-order and gcd criteria. This retains the original modulus family rather than introducing a larger prime-size modulus.

The peer's flat rounding tariff with E=F−1, L=3dE and d=3^14 gives compressed normalized contrast <.192083 and true-row restoration error <.000053; wrapper roundings <.00000004. Combined upper <.19213604, substantially below .1925 and the former .19247256. No actual large transform is needed to prove this safe margin conditional on the inherited source contrast.

Exact replay of cap, root and strict inequalities:
```js
let S=10n**23n,den=10n**15n,P=630929753571457n,G=369070246428542n,a=[S];
const ceil=x=>(x+den-1n)/den;
for(let d=1;d<=8;d++){
 let m=a.length*3,b=Array(m).fill(0n);
 for(let i=0;i<a.length;i++){let z=1+3*i,w=ceil(a[i]*P);for(let j=1;j<=64;j++){z=(z+(z%2)*m)/2;b[z]+=w;w=ceil(w*G)}}
 a=b;
}
let B=a.reduce((s,v)=>s+v*v,0n);
if(B!==40555593711267847658712004257693699524539689n)throw Error("cap");
let F=400000000000n,p=1152921505870819351n,N=3n**15n,d=N/3n,M=73042271030916448094045n,D=2947907304n,K=26411n,E=F-1n,L=N*E,w=72896073982600290n;
let pow=(x,a)=>{let z=1n;for(;a;a>>=1n,x=x*x%p)if(a&1n)z=z*x%p;return z};
let gcd=(a,b)=>b?gcd(b,a%b):a;
if(B*B>=p*S*S*F*F||p%N!==1n||pow(w,N)!==1n||gcd(pow(w,N/3n)+p-1n,p)!==1n)throw Error("lift");
if(!((24n*M+250n*d*E)*M*1000000n<192083n*125n*(M-L)**2n))throw Error("down");
if(!(2n*(d*E+K*D)*1000000n<53n*(M-L)))throw Error("up");
if(!(2n*d*100000000n<4n*2n**48n))throw Error("wrapper");
```
No claim of a new independent depth-16 transform, arbitrary-depth mixing, or Collatz convergence.
