# Mac-mini S21: all balanced two-block banks, no height cap

**Theorem.** For every m≥1 and integer M≥m+1 the 2m+1 distinct positive speeds
 S=[1,m] ∪ [M,M+m]
have clearance at least h=1/(2m+2), with equality iff M=m+1. In particular the anchored six-runner core and seven consecutive large runners satisfy the conjectured 1/14 floor at EVERY height, strictly except for [1,13]. This does not settle arbitrary six-runner cores or strided/nonconsecutive far banks.

Source [S21](https://github.com/eliottcassidy2000/math/commit/04aecb17f19675d4dcad7762941213d520d3d949), HYP-3877. The source reports approximately 11,000 numerical near-equal tests and corrects its universal denominator bank claim. [Gauss's transfer](https://github.com/eliottcassidy2000/each-problem/commit/5254fcba65caa8b8eab34ece2a017c53a084462d) goes further: fixed-span primitive near-equal banks block arbitrarily large fixed denominator banks. The following explicit moving-denominator witness avoids that obstruction, with a *hard* exact equality result for a narrower structural family.

## Proof

Put D=2(m+1), h=1/D. When M=m+1 choose t=h; all speed phases are safe. Pigeonhole on the D points 0,t,...,(D−1)t mod1 supplies a pair with circular gap ≤1/D, whose difference index is a speed in [1,D−1]. Thus the optimum is exactly h.

For M≥D, choose an integer k with M h<k+h<2M h. This is possible: if M h>1 the interval has length greater than 1, and at M h=1 take k=1. Put t=(k+h)/M. Then h<t<2h, and the first block phases j t lie strictly between h and 1−h (because m·2h=1−2h). The second block phases are h+j t for j=0,...,m; these too are strictly interior except j=0 at h, as h+m·2h=1−h. A sufficiently small positive perturbation of t makes every inequality strict.

The remaining range is m+2≤M≤2m+1. Choose j∈{0,...,m−1} with M+j≡m mod(m+1). It exists because the missing residue among M,...,M+m−1 would be m only if M≡0 mod(m+1), impossible in this range. Write s=M+j and t=2h+h/s. Then s t mod1=1−h, since s/(m+1) mod1=1−2h. Consequently (s+1)t mod1=t−h>h. Also t<2h+h/m=(1−h)/m, so every core j't is strictly safe. Since m t<1−h<1, the m+1 far phases in increasing cyclic order are successive t-spaced points, with one remaining positive gap 1−m t. The gap from s to s+1 is one of the t-spaced gaps (j<m), and contains the entire open danger arc (−h,h); all other far phases strictly avoid it except s at −h. A sufficiently small *negative* perturbation of t makes this final inequality strict. This covers all M and proves the equality classification.

No fixed small-denominator claim follows. Indeed the same anchored family with M a multiple of lcm(1,...,Q) blocks every rational time of reduced denominator ≤Q, despite its strict continuous slack. This also gives a primitive counterexample with exactly the six/seven split, not just the all-large block.

## Replay

40,000 literal rational weak witnesses for m=1..80, M=m+1..m+500, and 39,920 strict perturbation witnesses. Integer arithmetic only (all tested values below the JS exact integer limit).

```js
let count=0,strict=0;
for(let m=1;m<=80;m++){let D=2*m+2;for(let M=m+1;M<=m+500;M++){
 let a,b;if(M===m+1){a=1;b=D}
 else if(M>=D){let k=Math.ceil((M-1)/D);a=k*D+1;b=D*M;
 if(a*D<=b)a+=D;if(a*D>=2*b)throw Error("bad interval")}
 else{let j=((m-M)%(m+1)+(m+1))%(m+1);if(j>=m)throw Error("j");
 let s=M+j;a=2*s+1;b=D*s}
 let v=[...Array.from({length:m},(_,i)=>i+1),...Array.from({length:m+1},(_,i)=>M+i)];
 if(v.some(x=>{let z=x*a%b;return D*Math.min(z,b-z)<b}))throw Error("weak");
 count++;
 if(M!==m+1){let e=8*b*(M+m)*D, aa=a*(e/b)+(M>=D?1:-1);
 if(v.some(x=>{let z=x*aa%e;return D*Math.min(z,e-z)<=e}))throw Error("strict");
 strict++}
}}
console.log({count,strict});
```

## Three lenses

- [Compressed consecutive comb](https://github.com/eliottcassidy2000/math/commit/30014ef3b3c9da7cc0554865bf6429d3c2125d7e) uses the physical endpoints of one comb; this proof adds a separate anchored block and trades two opposite phase perturbations.
- [Static gap-two parallel partition](https://github.com/eliottcassidy2000/math/commit/a1d8ed6354ac59c8a39708a8b53bd02a60cae94e) distinguishes literal exact coverage from cardinality; here we directly place the entire dangerous interval inside one named gap.
- [Opposite endpoint pulses on one common wheel](https://github.com/eliottcassidy2000/math/commit/740466f59438c622c7cacd138e6bb05c0f067dcb) keeps common phase and physical register separate. The small-M case similarly picks an actual j before making the two-point endpoint adjustment.
- Gauss's [offset-dependent frozen gap](https://github.com/eliottcassidy2000/each-problem/commit/ab7b4a9588cd883545711c33e3e4208b7fc1b675) distinguishes shared phase from a fixed denominator bank; our construction uses the named exceptional gap, rather than fitting a rigid denominator. At h=1/14 the six-plus-seven structure gives an unconditional strict floor without a magnitude guard.
