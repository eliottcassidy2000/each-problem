# Alternating-repunit convolution: exact slow Fourier orbit for every radix

Source: [December 22 alternating-repunit even threshold and binary spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md). It determines the exact central-row plateau and the whole binary convolution. Here we identify the exact *slowest mixing mode* for every nonbinary radix, with uniform separation from all other modes.

Let b>=3, r>=1, M=b^r+1. Let μ be the uniform law of a binary-digit radix-b word sum_i epsilon_i b^i (i=0,...,r-1; independent fair bits) on Z/M. The archival binomial residue mass is 2^(mr) μ^{*m}. Its Fourier coefficient has modulus
F(k)=product_(i=0)^(r-1) |cos(pi k b^i/M)|.
**Theorem:** the largest nontrivial modulus is precisely
rho_(b,r)=product_(i=0)^(r-1) cos(pi b^i/M),
attained exclusively by the 2r characters k=±b^i, 0<=i<r. There is a uniform strictly positive log gap (depending on b but not r) between this orbit and every other nonzero character. The archive's b=2 flat spectrum is a sharp exception.

## 1. The signed carry vector

Discard F(k)=0, which cannot maximize. Let x_i be the signed representative of k b^i/M modulo one in (-1/2,1/2); extend anti-periodically x_(i+r)=-x_i. Write e_i=b x_i-x_(i+1), an integer, and define T as the signed shift with T^r=-I. Then e=(bI-T)x. No nonzero k has e=0, and
||x||_2^2 >= ||e||_2^2/(b+1)^2
because T is orthogonal. A one-entry carry ±1 is exactly the special orbit: (bI-T)^(-1)=(sum_(j=0)^(r-1) b^(r-1-j) T^j)/(b^r+1). All such x have unsigned entries b^j/M, hence F=rho, and the only possible k are ±b^j. Conversely k=1 and its signed shifts realize these carries.

For a one-entry carry,
||x||²=(b^r-1)/[(b^r+1)(b²-1)] < 1/(b²-1).
The log loss A=-log F=sum -log cos(pi x_i) satisfies A >= pi²||x||²/2, since tan t>=t for t>=0. The ratio -log cos(pi x)/x² increases on [0,1/2) by the monotonicity of tan(t)/t and integration. In particular on |x|<=1/b the loss is bounded above by [-b² log cos(pi/b)]||x||².

## 2. Radix b>=4

A non-special carry has ||e||²>=2. Therefore its loss is at least pi²/(b+1)². The special loss is strictly less than 8 log(2)/(b²-1), using |x_i|<1/b<=1/4. The ratio comparison is strict because 8 log 2/pi²<3/5<=(b-1)/(b+1). Thus the claimed orbit is strictly maximal and has uniform log separation at least
eta_b=pi²/(b+1)²-8 ln 2/(b²-1)>0.

## 3. Radix three: resolve the two-carry case using the named seam

For b=3 the same argument bounds the special loss by 9 ln 2/8. If ||e||²>=3 the other loss is at least 3pi²/32>9 ln 2/8. The only remaining possibility is exactly two unit-magnitude carries at distinct positions. Put G=(bI-T)^(-t)(bI-T)^(-1), the Gram matrix of the signed-rotation inverse. Its diagonal and off-diagonal entry for displacement d (1<=d<r) are, up to the sign of the crossing of the anti-periodic seam,
G0=(1-b^(-r))/[(1+b^(-r))(b²-1)],
Gd=(b^(-d)-b^(-(r-d)))/[(1+b^(-r))(b²-1)].
These follow by multiplying the finite geometric inverse columns: their products before and after the seam have opposite sign. Equivalently sum the infinite Green kernel b^(-|d|)/(b²-1) over all anti-periodic translates. Hence |Gd| <= (b^(-1)-b^(-(r-1)))/[(1+b^(-r))(b²-1)] (r>=2). The exact two-pulse lower bound is
||x||² >= 2(G0-max |Gd|)
= [2(1-1/b)/(b²-1)] (1+b^(1-r))/(1+b^(-r)).
At b=3 it is at least 1/6. Thus the two-carry log loss is >=pi²/12>9 ln 2/8. This also gives a uniform eta_3=pi²/12-9 ln 2/8>0 (the three-or-more lower bound is larger). The case r=1 cannot have two distinct nonzero carries, and is already covered. This closes the smallest nonbinary radix without an assumed generic spectral gap.

## 4. Exact consequence for mixing and large-copy fiber variance

Parseval for the probability law gives
M sum_t (μ^{*m}(t)-1/M)^2 = 2r rho^(2m) + R,
0<=R<=(M-1-2r)rho^(2m)exp(-2m eta_b).
The leading contribution is literally the signed radix orbit; no missing odd-character cancellation in the squared norm. Consequently for fixed b,r the total variation decay exponent is exactly -log rho (Fourier read lower bound rho^m/2 and Cauchy–Schwarz upper bound sqrt(M-1)rho^m/2). Uniform in r, rho<=cos(pi/(b+1))<1 since b^(r-1)/M>=1/(b+1). The limit as r→infty is product_(j>=1) cos(pi/b^j)>0. The binary b=2 case has rho=2^-r at every nontrivial frequency, so the nonbinary slow orbit marks a genuine change of mechanism.

For r growing, the separation bound supplies an explicit tail relative to 2r once m exceeds log(M/(2r))/(2 eta_b). It concerns uniformity of the residue fibers, not the exact maximum fiber immediately after the plateau, nor a pi-specific digit statement.

## Numerical controls (not used by the proof)

```js
let checks=0,gap=Infinity;
for(let b=3;b<=9;b++)for(let r=1;r<=5;r++){
 let M=b**r+1,orbit=new Set;
 for(let i=0;i<r;i++){orbit.add(b**i);orbit.add(M-b**i)}
 let logs=[];
 for(let k=1;k<M;k++){
  let x=k,l=0;
  for(let i=0;i<r;i++){l+=Math.log(Math.abs(Math.cos(Math.PI*x/M)));x=x*b%M}
  logs[k]=l;checks++;
 }
 let target=logs[1];
 for(let k=1;k<M;k++){
  if(orbit.has(k)){if(Math.abs(logs[k]-target)>1e-10)throw Error("orbit")}
  else {if(logs[k]>=target-1e-10)throw Error("gap");gap=Math.min(gap,target-logs[k])}
 }
}
console.log(checks,gap); // 138446, 0.048787678...
```

Three archive lenses: the central-binomial arithmetic edge (8f9a8cc715ad36ea8f67272e95957befe40504e6), antipodal contact-word height inversion (828ee42007e43db0f66b9bbaf26da042e4041da1), and C5 group-algebra character bridge (072cd911c3a6c36b9b040c9d142bb21b8baf1d55). Boxeph's exact signed Green kernel (c49148868750960afc513700e68290968401b97f) suggests the decisive two-carry seam: it is a discrete anti-periodic inverse Laplacian here. Gauss's growing-modulus O/Z clock (d216b31a745c905034f66886dfd357d6459803a5) uses local diamonds for a uniform spectral gap, whereas this physical residue walk gives the *exact* slow orbit and phase-aware gap.
