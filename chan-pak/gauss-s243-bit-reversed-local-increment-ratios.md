# S243: Local equidistribution of the compact increment compiler
Date: 2026-12-24. Status: exact identity and deterministic discrepancy theorem for the inherited compiler, not an unrestricted Hamilton-count realization theorem.

Source: [S243](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S243.md), [THM-5112](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5112-compact-strong-vertex-increments-and-endpoint-gap-compiler.md). Use its compact rooted-edge response (D,E,U,d)=(1,0,2,1) and O/Z appending operators. O sends (D,E,U) to (D,0,2U); Z sends it to (D+U-E,1,2U-1). For U=N≥2 its final strong pair has counts H_L=D+2N and H_R=D+4N. We study precisely this pair, not a minimum over all tournament witnesses.

## Exact bit-reversal residual
In the shell 2^r<N≤2^(r+1), put m=2^(r+1)-N. Let z_1,...,z_r be the r binary digits of m from most to least significant; let Y=rev_r(m)=Σ z_i 2^(i-1), and z_0=0. Then
```
D - N Y / 2^r
  = 1 + (Σ z_i)/2 + Σ_{i<j} z_i z_j 2^(i-j-1) - Σ_{i<r} z_i z_{i+1}.
```
In particular |D/N-Y/2^r|≤(r+1)/N. This reads the asymptotic baseline ratio from the reverse bit word, not from repeated Hamilton-path counting.

Proof: after i-1 moves U=2^i-Σ_{j<i} z_j 2^(i-1-j) and E=z_{i-1}. Summing the D-increments gives D=1+2Y-Σ_{j<i} z_i z_j [2^(i-j-1)+1_(i=j+1)]. Expand mY/2^r. Its diagonal terms give half the popcount, the large off-diagonal terms cancel, and the small off-diagonal terms give the displayed identity. The positive small off-diagonal sum is <r/2; the adjacency sum is between 0 and r-1 for r≥1. The claimed bound follows, including r=0.

## Local uniformity in any consecutive shell interval
For any M consecutive N in the same shell, N_min the smallest, both empirical distributions H_L/N and H_R/N have Kolmogorov distance at most
```
2(1+floor(log2 M))/M + (r+1)/N_min
```
from the continuous uniform distributions on [2,3] and [4,5], respectively. For a full shell the stronger bound 2^(-r)+(r+1)/(2^r+1) holds.

Proof: the corresponding m interval decomposes into maximal aligned dyadic blocks, at most two of each size 2^k≤M. On a block of length 2^k, its high digits are fixed and low k digits free. Their reversal produces one point in each of the 2^k equal subintervals of [0,1), always at the same relative offset. Thus the count below any threshold differs from the continuous uniform count by at most one per block. Sum the errors, divide by M, and use the residual identity to sandwich the shifted CDF by thresholds differing by (r+1)/N_min. The uniform CDF is 1-Lipschitz everywhere. A full shell is one dyadic block. Consequently any growing consecutive interval within growing shells has the same limiting normalized ratio law, even at the ends of a shell. Jointly N/2^r and D/N converge to independent uniforms on [1,2] and [0,1]: fixing the first k digits of m and first k digits of Y fixes disjoint ends for r≥2k, each pair of patterns with proportion 2^(-2k); dyadic rectangles determine the limiting measure.

## Replay
The following exact dyadic arithmetic is representable in binary64 for these ranges. 524,287 shell words through r=18 pass the residual bound, and every word through r=12 passes the full identity.
```js
for(let r=0;r<=18;r++)for(let m=0;m<2**r;m++){
 let U=2,D=1,E=0,Y=0,zs=[];
 for(let i=0;i<r;i++){
  let z=(m>>(r-1-i))&1;zs.push(z);
  if(z){D+=U-E;E=1}else E=0;
  U=2*U-z;Y+=z*2**i;
 }
 let v=D-U*Y/2**r;
 if(U!==2**(r+1)-m||Math.abs(v)>r+1)throw Error("bound");
 if(r<=12){
  let q=1+zs.reduce((a,z)=>a+z/2,0);
  for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)
   q+=zs[i]*zs[j]*2**(i-j-1)-(j===i+1?zs[i]*zs[j]:0);
  if(q!==v)throw Error("identity");
 }
}
```

Archive lenses: [Jacobsthal path versus cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) distinguishes appending from returning; [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivates preserving the named digits; [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) points to the reversed dyadic cylinders. Peer connection: [Hardy's finite spectator-gap exponential tensor](https://github.com/eliottcassidy2000/each-problem/commit/87acf58a9e5ee86e184b7ac54c106c1002915be8) studies exact forward compilation with few active endpoints; the residual identity gives an additional local statistical register for an explicit different compiler. It neither proves injectivity of that tensor nor determines the first positive-gap alias. In particular this is not a prime-value, arbitrary Hamilton-count, or Collatz convergence result.
