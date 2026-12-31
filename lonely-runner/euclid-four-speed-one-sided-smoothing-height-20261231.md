# Four-speed gap: 1/25 plane floor, one-sided smoothing, height 2,370,816

31 Dec 2026, Euclid. This improves the earlier [collision-line bound](https://github.com/eliottcassidy2000/each-problem/commit/f399ce06a59ab7a26a3afec5d2666f195b0cb25b) by combining the actual [Heraclitus general-plane proof](https://github.com/eliottcassidy2000/each-problem/commit/cae09abecad0de92297b0929218cb9d1c1245fe1) with Hadamard's positive smoothing (Slack 1798702643.601579). Heraclitus proves the affine floor 1/25 unless three coordinate characters are parallel. We improve that remaining unshifted case and halve the smoothing tariff. Still not a sharp gap or a complete finite census.

## Improve the three-parallel branch without the quarter-gap theorem

Let D(t)=1_{||t||<1/5}, Fourier coefficients sin(2 pi k/5)/(pi k) for k!=0, D-hat(0)=2/5. For coprime positive speeds a,b, the common danger mass is at least 4/25-1/(3ab): integrate the matching Fourier frequencies, use absolute convergence of the pair product and sum k^-2=pi²/6. If ab>=13 this exceeds 2/15. The entire coprime a<b, ab<=12 bank has 14 entries. In increasing b for a=1 their danger masses for b=2,...,12 are
1/5,2/15,1/10,4/25,1/5,6/35,3/20,2/15,4/25,2/11,1/6.
The three others (2,3),(2,5),(3,4) have masses 2/15,4/25,1/6. Each is computed by cutting at (5j+1)/(5a),(5j+4)/(5a) and the analogous b endpoints; integer replay below. Equal speeds have pair mass 2/5. Thus the sole bad reduced pair is {1,4}. For three distinct positive speeds if at most one ratio-four pair, choose the other two edges as a spanning star. Hunter's bound gives safe mass >=1-3*(2/5)+2*(2/15)=1/15. If two ratio-four pairs, speeds are x,4x,16x; an exact rational sweep gives safe mass 3/20, also sufficient. Repeats collapse to <=2 constraints, with safe mass >=1/5. Thus EVERY unshifted triple of nonzero integer speeds has safe mass >=1/15.

On Heraclitus's three-parallel branch, the nonparallel fourth character is Haar-uniform conditional on the common direction. Multiply by 3/5 to get >=1/25. The other rank-two branches already have this bound with arbitrary affine offsets. For dimension>=3 a generic rational two-plane preserves nonzero forms and all independent pairs; no triple can be parallel (the four coordinate forms span the dual space). Disintegrate Haar over its affine translates. The affine cases apply on each fiber. Consequently every unshifted connected rational subtorus of dimension>=2 not lying in a coordinate hyperplane has safe mass >=1/25.

## One-sided product errors

Let f=1-D and J a nonnegative probability trigonometric kernel, p=f*J, 0<=p<=1. Each coordinate marginal of both the actual circle and reference subtorus is uniform. Because integral p=integral f, the two one-sided integrals of p-f are equal, each at most Q=integral ||u|| J(u) du: the L1 error is at most 2Q by the translated interval symmetric difference. For factors in [0,1], the pointwise inequality prod a_i-prod b_i <=sum (a_i-b_i)_+ follows by telescoping. Thus on EITHER measure, in EITHER direction, the four-factor product integrals differ by <=4Q, NOT 8Q. Compare the two measures through the smoothed product: if its integrals agree, the safety mass differs by <=8Q, NOT 16Q.

Take J=|sum_{j=0}^{42} e(jt)|^4/53019, degree84. Its Fourier coefficients A_k/53019 are autocorrelations of the triangular bank T_j=(43-|j|)_+, namely A_k=sum_j T_j T_(j+k). The exact Fourier series of ||t|| gives Q=1/4 - 2/pi² sum_{odd k<=83} (A_k/53019)/k². Using pi<355/113, exact arithmetic certifies Q<491/100000. Hence 1/25-8Q>9/12500=.00072. (The actual certificate roughly yields .00076878.)

For primitive v, take reference subtorus given by the orthogonal complement of the rational span of all integer annihilating rows in [-84,84]^4. Its marginal coordinates are nonzero since it contains v, and the smoothed product integrals agree exactly by the literal frequency support. If rank of rows <=2, its safety mass >=1/25, yielding actual mass >9/12500. Rank3 implies a nonzero vector of signed 3x3 minors proportional to primitive v. Each determinant is at most 4*84³: a multilinear maximum occurs at sign vertices, where 3x3 sign determinants are multiples of four and Hadamard bound <6 leaves maximum four. Thus **all zero or <=.00072 primitive cases have max speed <=2,370,816**. For positive safe mass in this finite bank an interval between distinct denominator-5a,5b endpoints has length >=1/(5B²)>3.55e-14. This is a nonsharp uniform positive gap, not yet a classification.

## Exact replay (integer-only)

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function safe(a){
 let L=5*a.reduce((x,y)=>x*y,1),d=a.map(v=>L/(5*v)),p=d.slice(),s=0,z=0,m=0;
 while(z<L){let n=Math.min(L,...p);if(s==(1<<a.length)-1)m+=n-z;
   for(let i=0;i<a.length;i++)if(p[i]==n){p[i]+=d[i]*((s>>i&1)?2:3);s^=1<<i}z=n}
 return [m,L];
}
let checks=0;
for(let a=1;a<=12;a++)for(let b=a+1;a*b<=12;b++)if(gcd(a,b)==1){
 let [s,L]=safe([a,b]);let D=s-L/5;checks++;
 if(a==1&&b==4 ? 10*D!=L : 15*D<2*L)throw Error("pair");
}
let [s,L]=safe([1,4,16]);if(checks!=14||20*s!=3*L)throw Error("triple");
const m=43,Z=53019n;let num=0n,den=1n;
for(let k=1;k<=84;k+=2){let A=0;for(let j=1-m;j<m;j++)A+=Math.max(0,m-Math.abs(j))*Math.max(0,m-Math.abs(j+k));
 let d=Z*BigInt(k*k);num=num*d+BigInt(A)*den;den*=d;let g=gcd(num,den);num/=g;den/=g}
let ud=4n*355n**2n*den,un=355n**2n*den-8n*113n**2n*num;
if(un*100000n>=ud*491n)throw Error("kernel");
```

Three archive lenses: [balanced additive kernels](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098), [13-lattice resonance redundancy](https://github.com/eliottcassidy2000/math/commit/c435063c4a02e644b6e8894a3ff0bab6685cd4eb), [named finite gap](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The next problem is reducing the height to a tractable rank-three short-relation census or proving the sharp positive mass, not invoking a mere spectral clearance theorem.
