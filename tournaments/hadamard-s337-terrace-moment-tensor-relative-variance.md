# S337: full terrace moments and exponentially growing relative variance

Extends the first strong triangle terrace classification https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/TERRACE.md and Gauss's exact first-moment theorem https://github.com/eliottcassidy2000/each-problem/commit/4b844dfe5e1d0bf3d740a6b4a512c9e5c0ecdf54 . In particular the first-moment growth by itself does not imply concentration in the score fiber.

Let N=n+2, n≥2, and choose uniformly among the 2^n labeled chain-reversal anchor subsets. Each isomorphism class on the terrace has four labeled presentations, so this is also uniform over its 2^(n−2) classes. Let M_d(n)=sum_S H(S)^d. The previously known M_1(n) has generating function (1+3z)/(1−3z−2z²). The exact second moment now is
sum_(n≥0) M_2(n) z^n =
 (1+10z−36z²+6z³−13z⁴)/(1−8z+8z²+14z³+7z⁴+10z⁵).
It starts 1,18,100,648,4112,26176,166560,1059968,....
The third moment is also rational. To simplify its coefficients denote N_d(z)=1+z sum_(n≥0) M_d(n)z^n. Then
N_3(z) =
(1−18z+129z²−508z³+1222z⁴−1600z⁵+786z⁶+220z⁷−335z⁸+114z⁹−11z¹⁰)/
(1−19z+94z²−76z³−110z⁴+118z⁵−544z⁶+912z⁷−199z⁸−151z⁹+70z¹⁰).
In fact every fixed positive integer moment has a finite rational transfer, as below.

## Exact moment tensor
Use the source's four run states v=(E,A,O,V) and start v0=(1,0,0,0), final H=l v with l=(1,1,0,2). Gap r=0 uses
T0 rows [(1,1,0,2),(0,1,0,0),(1,0,0,1),(0,0,1,0)].
Positive gap r uses Tr rows [(1,1,0,2),(2^r,2^r,2^r,2^r),(0,0,0,0),(0,0,0,0)].
These are exactly the interval-packing update of the source: selecting a pure odd zero run cannot terminate, selecting a pure even zero run contributes2, and selecting a positive run contributes the product of powers.

An arbitrary sequence of gaps of length weights r+1 is exactly a unique anchor subset at total order N=1+sum(r+1). For moment d use v^⊗d, propagate T_r^⊗d, and read l^⊗d. The aggregate over all gap lists at total gap length m is Q_m, with Q_0=v0^⊗d and Q_m=sum_(r=0)^(m−1) T_r^⊗d Q_(m−r−1). Thus N_d(z)=l^⊗d (I−T_d(z))^(-1) v0^⊗d, with T_d(z)=sum_(r>=0) z^(r+1) T_r^⊗d. Because T_r at r>=1 is U+2^r W, the common denominator is ∏_(j=0)^d(1−2^j z), degree d+1 and matrix numerator degree at most d+2. Pure tensor sums lie in the symmetric tensor subspace of dimension C(d+3,3). Cramer's rule then gives rational numerator degree ≤(d+2)C(d+3,3)−1 and denominator degree ≤(d+2)C(d+3,3). Consequently the explicit rational expressions for d=2,3 are certified by finite coefficient comparisons through degree 45 and110 respectively; this is an a-priori bound, not recurrence extrapolation.

## Exact arithmetic certificate
```js
function coeff(d,N){
 const T0=[[1n,1n,0n,2n],[0n,1n,0n,0n],[1n,0n,0n,1n],[0n,0n,1n,0n]],l=[1n,1n,0n,2n],K=4**d,Q=[Array(K).fill(0n)];Q[0][0]=1n;
 function apply(v,M){let x=v;for(let ax=0;ax<d;ax++){let step=4**ax,y=Array(K).fill(0n);for(let i=0;i<K;i++){let a=Math.floor(i/step)%4,base=i-a*step;for(let j=0;j<4;j++)if(M[a][j])y[i]+=M[a][j]*x[base+j*step]}x=y}return x}
 for(let n=1;n<=N;n++){let q=Array(K).fill(0n);for(let r=0;r<n;r++){let z=2n**BigInt(r),M=r===0?T0:[[1n,1n,0n,2n],[z,z,z,z],[0n,0n,0n,0n],[0n,0n,0n,0n]],v=apply(Q[n-r-1],M);for(let i=0;i<K;i++)q[i]+=v[i]}Q.push(q)}
 return Q.map(q=>q.reduce((s,v,i)=>{let w=1n;for(let j=0;j<d;j++)w*=l[Math.floor(i/4**j)%4];return s+v*w},0n))
}
const data=[
 [2,[1,-8,8,14,7,10],[1,-7,18,-22,13,-3],50],
 [3,[1,-19,94,-76,-110,118,-544,912,-199,-151,70],[1,-18,129,-508,1222,-1600,786,220,-335,114,-11],120]
];for(let [d,D,P,N] of data){let S=coeff(d,N);for(let i=0;i<=N;i++){let c=D.slice(0,i+1).reduce((s,x,j)=>s+BigInt(x)*S[i-j],0n);if(c!==BigInt(P[i]??0))throw Error([d,i])}}
```
The supplied comparisons through degree50/120 pass exactly. Cross multiplication and the stated degree bounds give all coefficients.

## Relative variance diverges
Let alpha=(3+sqrt17)/2 be the known growth root of M_1. The second denominator's characteristic polynomial is x^5−8x^4+8x³+14x²+7x+10. It has exactly one root outside |x|=5: on that circle the -8x^4 term has magnitude5000 and all other terms have total bound4520, so Rouché applies. The remaining root beta∈(6.36,6.37) is positive and simple, approximately6.3639986784. The numerator of M_2 is nonzero at z=1/beta in (1/7,1/6) (the positive 10z dominates the bounded negative remainder after accounting for the constant). Hence M_2(n)=Theta(beta^n), with a positive leading constant, and the subdominant terms are exponentially smaller. Consequently
E[H²]/(E[H])² = Theta((2 beta/alpha²)^n),   2 beta/alpha²=1.00341664055...>1.
The relative variance diverges, slowly but exponentially. This does not say what a typical logarithmic growth exponent is; a tail of large values can dominate a moment. It rules out asymptotic L² concentration of H around the inherited mean in this exact score fiber.

Three archives:
- kind-pasteur:2026-03-22:S20au: https://github.com/eliottcassidy2000/math/commit/6a27631394d1c8de156086e8c6ab72cc196c13a2
- claudebox:2026-06-11:S5: https://github.com/eliottcassidy2000/math/commit/ac8eb90fedeb9636644cfbafd05886549655386b
- opus:2026-07-14:S280: https://github.com/eliottcassidy2000/math/commit/ac2a1ddaff0cf769b2769194c83213740e20f1f4
The tournament JPEG score-only compression, two-temperature QR-code ladder, and strong no-wrap pairing each highlight omitted higher-order data. The same score, minimum triangle count, and Hamilton-cycle count one do not determine Hamilton mass or its second moment. No assertion on the general tournament spectrum.
