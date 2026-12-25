# True low-reserve cooling after the projected Collatz seam

2026-12-25 UTC. Extends [S6144 Zero-Regiment audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-23_zero_regiment_projected_collatz_true_seams/README.md). The source's projected descent is not a proof of ordinary Collatz; actual true orbit joins or drops are still required.

Let n=2^(m+1)q−1, m≥1, q odd; a=3^m q; p=(n−1)/2. The first cooled bad seam has v=v2(a−1)≥2, z=(a−1)/2^v odd, u=(3a−1)/2=1+3·2^(v−1)z. Write S(x)=oddpart(3x+1). When v=2j+1 is odd (j≥1), the first j−1 Syracuse iterations are exact quarterings in the shifted coordinate u−1. The next has
```
S^(j−1)(u)=1+4·3^j z,
S^j(u)=oddpart(3^(j+1)z+1)=(3^(j+1)z+1)/2^w,
w=v2(3^(j+1)z+1)≥1.
```
The final valuation is w+2, not merely two. Fix m,j,w. Substituting z=(3^m q−1)/2^(2j+1), the leading slope of S^j(u) relative to n is
```
α=3^(m+j+1)/2^(m+2j+2+w).
```
If α<1 every sufficiently large q in the class has actual true descent (finite exceptions do not change its density). Conversely α>1 gives no positive-density descent from this particular endpoint; equality is impossible by prime factorization. For fixed m and v, z runs uniformly over odd 2-adic residues, so w≥W has conditional density 2^(1−W); q not divisible by 3 is independent via CRT.

**Local gate density.** Let j0 be least nonnegative j with 3^(m+1+j)<2^(m+2+2j). On v≥2j0+1 the old gate gives true descent for sufficiently large q. For each lower odd reserve v=2j+1, 1≤j<j0, put W_mj=min{w≥1 : 3^(m+j+1)<2^(m+2j+2+w)}. Extra cooling certifies w≥W_mj. These classes are disjoint from the high-reserve gate and each other. Among odd starts conditional m has mass 2^(-m−1), exact v has mass 2^(-v) among odd q. Keeping q not divisible by 3 therefore adds
```
G_m=(2/3) 2^(-m−1) [2^(-2j0) + sum_{j=1}^{j0−1} 2^(-2j−W_mj)].
```
The original elementary gates (immediate descent, good seam smaller join, smaller odd preimage) leave 1/6 of odd starts. Hence the uncovered fraction under this expanded family is ≤1/6−sum G_m. This is an upper asymptotic density of uncovered local gate profiles, NOT a density of actual counterexamples. Each fixed cylinder has at most finitely many small intercept exceptions; use finite m cutoffs and the geometric tail of m rails to justify the limiting bound.

Summing m=1,...,20 gives the exact upper bound
```
7527895604983250624359 / 75557863725914323419136
= 0.09963086876424464... < 1/10
```
among odd starts, i.e. less than 1/20 of all positive starts; the previous source's two high-reserve classes gave 23/192≈0.11979 among odds. With all m the corresponding local bound is ≈0.09963086874366682. First j0 values 1,2,4,5,7,8,9,11. Example m=3,v=3,j=1 closes the entire low-reserve class in limiting density: W=1. At v even the reset instead reaches exponent one and may ascend; not treated here.

Exact sum replay:
```js
let exps=[];
for(let m=1;m<=20;m++){
 let j0=0;while(3n**BigInt(m+1+j0)>=2n**BigInt(m+2+2*j0))j0++;
 exps.push(m+1+2*j0);
 for(let j=1;j<j0;j++){
  let w=1;while(3n**BigInt(m+j+1)>=2n**BigInt(m+2*j+2+w))w++;
  exps.push(m+1+2*j+w)
 }
}
const d=Math.max(...exps),D=3n*2n**BigInt(d);
const numerator=D/6n-2n*exps.reduce((s,k)=>s+2n**BigInt(d-k),0n);
console.log(String(numerator),String(D));
```
Independently replayed the exact odd-reserve endpoint against 513 ordinary Syracuse trajectories with m≤12 and q≤511, all agree. Archive lenses: [affine endpoint-content](https://github.com/eliottcassidy2000/math/commit/77aed30fb60819b4adf7a1e2b8207d2ab4d8e189), [composable descent packets](https://github.com/eliottcassidy2000/math/commit/b5856050379c343303db3e4bea32074ac1c44af8), [curvature reset](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9). The [same-tail physical renewal](https://github.com/eliottcassidy2000/each-problem/commit/a40f75590392fb6063541a94b9a82220ea795727) is a separate overlapping family of smaller joins; combined uncovered density needs actual intersections. Neither convergence nor Turing completeness follows.