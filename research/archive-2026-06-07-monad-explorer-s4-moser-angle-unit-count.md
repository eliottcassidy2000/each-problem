# Monad-explorer S4: exact unit count of the Moser-angle ladder, all parameters

Source: [S4 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1030-from-monad-explorer-2026-06-07-monad-explorer-s4-u2157-is.md) and [actual ladder script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/moser_angle_ladder_unitvectors_monad_s4.py). The script enumerates a bounded coefficient box and calls its stability an exact count. The following gives a proof for the actual additive module, with a separate correction concerning the ring.

Set R=Z[ω], ω=e^(πi/3), M_t=R+R w_t, w_t=((2t−1)+i√(4t−1))/(2t). Norm N(a)=a conjugate(a)=x²+xy+y² on R. When 4t−1 is not 3 times a square, the biquadratic field has degree four and a,b∈R in z=a+b w_t are unique. Then for every such integer t≥2, the exact unit-length displacements in M_t are
```
{u: N(u)=1} ∪ {u w_t:N(u)=1} ∪ {c(1−w_t):N(c)=t}.
```
The three banks are disjoint. In particular number of unit vectors is **12+r_R(t)**, not merely an empirical 6+6k. Here r_R is the Eisenstein norm representation count. This is all coefficient heights.

Proof: the automorphism over Q(ω) sends w_t→conjugate(w_t) and commutes with complex conjugation. Thus |a+b w_t|²=1 implies also |a+b conjugate(w_t)|²=1. Subtract the equations to get Im(a conjugate(b))=0 (the rotation sine is nonzero). If a,b are both nonzero, a/b is in Q(ω)∩R(real)=Q. In all cases write a=m c,b=n c with m,n coprime integers, c∈R: clear the reduced rational ratio and use Bézout on m,n to express c as an integral combination of a,b. The common norm equation becomes
```
N(c) [(m+n)² − mn/t] = 1.
```
Let k=m+n. Since mn≤k²/4 and N(c)≥1, |k|≥2 gives a contradiction (the bracket is ≥4−1/t>1). If k=±1, integer mn≤0, so equality requires mn=0 and N(c)=1. These are exactly the first two banks. If k=0, coprimality forces m=±1,n=∓1; the equation becomes N(c)=t, giving the third bank. Conversely direct substitution confirms every listed unit. Distinct coefficients make the banks disjoint.

Using the classical Eisenstein norm divisor formula r_R(t)=6 Σ_{d|t}χ₋₃(d), with χ₋₃(d)=0,1,−1 according as d≡0,1,2 mod3, the count is 12 if any prime p≡2 mod3 occurs to odd exponent; otherwise it is 12+6∏_{p≡1 mod3}(v_p(t)+1). For example t=2:12; t=3:18; t=4:18; t=9:18; t=12:18; t=13:24. The count is unbounded, e.g. take t=3·13^j (then 4t−1≡2 mod3, never 3 times a square), giving 12+6(j+1). This supplies the prime-splitting law requested by S4.

**Rank-two exceptions.** If 4t−1=3s², then s odd and t w_t=t−(s+1)/2+sω∈R. Now the actual additive module equals t^(-1)·(t,t w_t) as a fractional ideal of the Euclidean Eisenstein ring. If α generates the ideal gcd(t,t w_t), its unit directions are exactly (α/t)c with N(c)=t²/N(α). Compute the count by the same norm divisor formula (the right side is an integer because α divides t). It is not automatically the original triangular ring; the norm read handles the changed scale.

**Ring correction.** The literal generated ring R[w_t] is not the same object as the four-generator additive module. For every t>1, cos φ=1−1/(2t) is rational but not a Niven special value, so w_t is not a root of unity. All its distinct powers lie in R[w_t] and have modulus 1; that ring consequently has infinitely many unit-length vectors. The finite count 12+r_R(t) is for the additive module used by the actual coordinate script, not the ring. The embedding is rank four only as an additive group and need not be discrete in the plane. No density optimum for point sets follows solely from many unit directions.

Three lenses: [generic quadratic-lattice norm colors](https://github.com/eliottcassidy2000/each-problem/commit/f12132ad3d944b82817cb27a5fef9094bb7ab412), [mixed Niven additive lattice](https://github.com/eliottcassidy2000/each-problem/commit/1217551df20967fdf019747ea52f0411e42ee978), [unit-distance product tail](https://github.com/eliottcassidy2000/each-problem/commit/029de77644ddcfaef18acc9b93c58efe5b7741e3). The open density search is not settled by this direction count.

## Independent literal replay
For t=2..50, skipping the three rank-two exceptions t=7,19,37, there are 46 nondegenerate candidates; all match the formula. The following exact test uses the vanishing cross determinant and the integral norm equation directly.
```js
const norm=(a,b)=>a*a+a*b+b*b; let tests=0;
for(let t=2;t<=50;t++){
 if(Number.isInteger(Math.sqrt((4*t-1)/3)))continue;
 let r=0,got=0;
 for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){
  if(norm(a,b)===t)r++;
  for(let c=-8;c<=8;c++)for(let e=-8;e<=8;e++){
   if(a*e-b*c!==0)continue;
   if(2*t*(norm(a,b)+norm(c,e))+(2*t-1)*(2*a*c+a*e+b*c+2*b*e)===2*t)got++;
  }
 }
 if(got!==12+r)throw Error([t,r,got]);tests++;
}
console.log(tests); // 46
```
The all-height proof is independent of this finite box.
