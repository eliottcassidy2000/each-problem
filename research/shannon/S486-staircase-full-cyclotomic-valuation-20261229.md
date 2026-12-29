# S486 / S56: staircase evacuation obstruction and complete cyclotomic valuation

The [S56 archive](https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c) corrected citations but retained an equality between reflection-fixed binary pins and self-evacuating staircase tableaux. The [peer pin-grid audit](https://github.com/eliottcassidy2000/each-problem/commit/b262ec3ef07f0ed7fc1e14c07bd8549cd322a957) found finite failures at n=4,5,6, and the [peer full stabilizer proof](https://github.com/eliottcassidy2000/each-problem/commit/2af32c8ae714b3d461339548781576998239f81e) establishes literal S3×C2 fixed-color counts. The following closes the tableau obstruction at every size and calculates the whole cyclotomic register, not just q=-1.

Let lambda=delta_m=(m,m-1,...,1), M=m(m+1)/2, and F_m(q)=sum_T q^maj(T) over standard Young tableaux of this shape. For the pin chart n, m=n-2. The standard q-hook formula is

    F_m(q)=q^b [M]_q! / product_(j=1)^m [2j-1]_q^(m-j+1),
    b=m(m-1)(m+1)/6,

where [k]_q=1+q+...+q^(k-1). Here every hook is odd. The [q-hook / Stembridge evacuation theorem, Chmutov et al. §4.1, Thm 4.1](https://arxiv.org/pdf/1806.07429) and [Stanley's Promotion and Evacuation, Theorem 3.1](https://math.mit.edu/~rstan/papers/evac.pdf) give the classical fixed-point interpretation at q=-1, up to the conventional sign or monomial normalization.

## First theorem: zero fixed staircases, and sharp signed cancellation order

Every nonempty staircase with m≥2 has no self-evacuating standard tableau. In fact

    ord_(q+1) F_m = floor(M/2),
    lim_(q→-1) F_m(q)/(q+1)^floor(M/2)
        = (-1)^b floor(M/2)!.

Each odd q-integer is 1 at -1; each [2j]_q has a simple root there with first coefficient j. This gives the asymptotic and fixed-point conclusion. A separate geometric proof uses the evacuation/domino correspondence. A staircase of height m≥2 has no removable rim domino (all row lengths are consecutive and strictly decrease), so no standard domino tableau, even when the first singleton is allowed in odd size.

Consequently all signed falling-factorial moments of the major index below degree floor(M/2) vanish, and the signed moment at exactly that order is nonzero. In particular this is not a mere parity balance: a quadratic-in-m number of successive moment probes remains silent. If s=floor(M/2), then sum_T (-1)^maj(T) (maj(T))_s = (-1)^(b+s) (s!)².

## Second theorem: full cyclotomic valuation

For every integer d≥2 and r=m mod d, define h=min(r,d−1−r). Then

    v_(Phi_d) F_m =
      floor(M/d)                 if d is even,
      floor(h(h+1)/(2d))          if d is odd.

The even case has no denominator factors because the hooks are odd. For the odd case, write d=2l+1 and m=ad+r, 0≤r<d. The hook lengths divisible by d are 2j−1 with j=l+1 mod d. Each has multiplicity m−j+1. The first a occurrences contribute

    d a(a+1)/2 + a(r-l) = d a²/2 + a(r+1/2)

to the denominator valuation. There is one extra contribution r-l exactly when r≥l+1. The numerator floor(M/d) is the same common integer plus floor(r(r+1)/(2d)). Subtracting gives floor(r(r+1)/(2d)) if r≤l, and floor((d−1−r)(d−r)/(2d)) otherwise. These combine to the stated reflected remainder rule.

Thus the odd-root multiplicities are truly periodic in staircase height m, invariant under r↔d−1−r. Even roots instead have growth of order M/d. At primitive 3rd, 5th, and 7th roots the polynomial is NEVER zero. The first possible odd cyclotomic zero is a primitive ninth root: precisely m≡4 mod9, with multiplicity one. No promotion fixed-point interpretation at general roots is implied here; the classical evacuation interpretation is only q=-1.

A direct literal hook census checked 1,353,200 pairs (m,d), 1≤m≤200, 2≤d≤M, with exact equality:
```js
for(let m=1;m<=200;m++){
 let M=m*(m+1)/2;
 for(let d=2;d<=M;d++){
  let b=0;for(let j=1;j<=m;j++)if((2*j-1)%d===0)b+=m-j+1;
  let r=m%d,h=Math.min(r,d-1-r);
  let want=d%2===0?Math.floor(M/d):Math.floor(h*(h+1)/(2*d));
  if(Math.floor(M/d)-b!==want)throw Error("hook count");
 }
}
```

## Archive lenses

- [Frustration propagation formula](https://github.com/eliottcassidy2000/math/commit/b8ba82b1602f337a6cfd56c48efa729369de141d) exposes a boundary correction when extending the triangular chart. The present boundary is exact too: the odd cyclotomic valuation is determined only by a reflected remainder and the even valuation by the full area.
- [Pair-good decoy normal fan](https://github.com/eliottcassidy2000/math/commit/e0231951079d85e3283f890323b2ae92b8fa20ba) separates two observers that agree numerically but differ on named support. Here a fixed binary tile count is not an evacuation fixed-point count.
- [Pack-clock sampling lemma](https://github.com/eliottcassidy2000/math/commit/9c7e2446c5a4165b190898796f8204e594513efd) distinguishes a uniform repeated-scale measure from the residual period, as the odd/even cyclotomic valuation distinguishes bulk and remainder.

In particular the archive's pin-grid equality is false for every n≥4, not just a small case. This does not rule out other tableau involutions or a different combinatorial correspondence; it does not count ordinary tournament classes or prove unrestricted Chan–Pak.
