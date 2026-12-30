# Central coefficient cannot be priced by unsigned global growth alone

This is an analytic countermodel for a proposed *inference*, not for BSD or the source's arithmetic theorem. It applies to the remaining central-coefficient input in the PR cubic witness route. Recall the actual L-function source [IV, global factorization](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Synthetic-arithmetic-cohomology-IV-L-functions-of-abelian-varieties-December-25-2026/build/main.tex): signed real curvature, locally finite poles, quadratic mass and canonical genus-two factorization; the reported result explicitly leaves general meromorphic continuation and the functional equation open.

## 1. One exact prime clock

Fix a positive integer r. For integer M>=2 let t=1-1/M and put

    F_M(z)=((1-2^{-z})/(1-t*2^{-z}))^r.

On Re z>0 this has a uniquely normalized real log modulus at +infinity. Its Euler-side logarithmic series is

    log F_M(z) = r Σ_{j>=1} (t^j-1) 2^{-jz}/j.

All these Dirichlet coefficients have absolute value at most r/j, independently of M. In any fixed positive half-plane Re z>=a>0 the logarithm and any finite number of derivatives have uniform convergent-series bounds. Indeed on positive Re z>=a the difference of logs is at most a constant times 1/M by |1-t^j|<=j/M. The entire numerator and denominator have uniformly bounded exponential-type growth.

On the whole plane the meromorphic function has zeros at 2πi k/log 2 and poles at (log t+2πi k)/log 2, each of order r. Thus its signed curvature has locally finite support, integral masses ±r, and absolute counts O_r(1+R) on every disk of radius R, uniformly in M and the center. Its signed inverse-square masses at all nonzero points are bounded in any annulus separated from the origin, but their near-central contribution need not be. The *tail* outside radius 1 is uniformly summable even in absolute inverse-square mass.

The central coefficient is exact:

    lim_{z→0} F_M(z)/z^r = (M log 2)^r.

It is unbounded for fixed r, fixed Euler prime, uniformly bounded right half-plane values, and uniformly bounded total curvature counts on all disks. The negative central-neighbor pole at log(t)/log(2) is at distance ≍1/M. Bounding the count of atoms, their total mass, the genus, and the right-hand log values cannot replace a bound on that distance, or a weighted punctured-disk negative-mass bound. Only the latter is relevant to the positive blowup of the central coefficient.

Even exact agreement of a finite prefix of the Euler series is compatible with this failure: replace 2 by a prime p beyond that prefix. The central rank remains r, all coefficient bounds persist as stated, and the central coefficient is (M log p)^r. For fixed p the same uniform-in-M growth statements apply (the counts grow with log p). The factor's Euler local data need not be those of an abelian variety; this example does NOT show that actual arithmetic Euler factors permit arbitrary M.

## 2. Why this matters for the intended proof

The central volume in IV is the regular part at zero. In a disk centered at zero, subtract the r log|z| central atom. The remaining signed Jensen terms have a sign: a negative atom b<0 at 0<|lambda|<R contributes |b| log(R/|lambda|) to the central value relative to the boundary mean. Uniform absolute curvature mass bounds control all annuli outside a specified radius, but do not price the innermost annulus. The model above realizes exactly this missing contribution.

One does not need to obtain an all-plane functional equation to repair this particular inference. An explicit PR cap on the integral of negative punctured mass against log(R/|lambda|), with a PR upper bound for the boundary mean or suitable detecting determinant, would suffice. A PR lower radius for the first negative noncentral atom plus a PR total-variation bound is a stronger sufficient condition. Another sufficient condition, already noted, is full holomorphic completion with a quantitative strip bound and functional equation. Merely citing a finite exceptional set or a qualitative continuation is insufficient.

This is a diagnostic obstruction to the analytic extraction, not a lower bound against every arithmetic proof of the primitive-recursive witness theorem. It leaves the previously established conditional decision compiler unchanged.
