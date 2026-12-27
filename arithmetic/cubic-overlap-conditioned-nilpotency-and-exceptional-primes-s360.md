# S360: conditional nilpotency strata and the finite exceptional-prime process

Historical source [Fermat S360](https://github.com/eliottcassidy2000/math/commit/c6ba6d6ef82825f0088da474f29d11cfe9e58008) proves independent marked Dickman limits over expanding primitive CRT banks. Keep its notation E, v, c=min(E,v−1), two marks and split primes. At a fixed prime each mark has tail probability 1/((p+1)p^(h−1)) for valuation ≥h, h≤E. Use one infinite independent product of these local variables to couple the finite banks exactly.

## Conditioning on low nilpotency

Fix 2≤K≤c, so K is strictly below the generic active nilpotency index c+1. Write J=ceil(E/(K−1))≥2. At any active prime the local kernel exponent is n=min(E,(v−1)h) and its nilpotency index is 1+ceil(n/h). Because v−1≥K, this index is at most K iff h≥J. In that event n=E. The zero ideal has nilpotency index one.

The exact probability that the whole kernel has nilpotency index at most K is therefore

    P_K(y)=∏ (p−1+2p^(1−J))/(p+1),

with the product over split primes up to y. The ratio to the no-torsion probability is

    ∏ [1+2p^(1−J)/(p−1)],

which converges to a finite constant >1 since J≥2. Thus P_K(y) is asymptotic to a positive constant over log y (by the source Mertens calculation), although the conditioned additive order no longer has a Dickman scale.

Conditional on this event, the primes remain independent, and the two possible mark probabilities are each

    p^(1−J)/(p−1+2p^(1−J)).

Every active prime contributes its entire p^E, on exactly one mark. These conditional finite laws are projectively consistent. Their infinite product has almost surely only finitely many active primes, since the probabilities are summable. In particular the conditioned pair (D_+,D_−) converges as an ordinary discrete pair of coprime positive integers, not just after logarithmic rescaling. Its conditional probability at no torsion is the reciprocal of the preceding convergent Euler ratio and lies strictly between 0 and 1. For each mark its positive θ-moment is finite precisely for θ<(J−1)/E: the log Euler product behaves as a constant multiple of Σ p^(Eθ−J). At or above the threshold that sum diverges over split primes.

For E=2,K=2 (the square-zero conditioning), the no-torsion conditional mass through p≤200000 is approximately 0.9291382. For E=3,K=2 it is 0.9917884; E=4,K=2 gives 0.9989328. These are finite Euler-product evaluations, not claimed infinite precision.

## The unconditioned exceptional correction

Subtract the typical active-prime weight c log p at every mark, and define the excess C_±(y)=Σ (min(E,(v−1)h)−c)log p on that mark. It is identically zero when E≤v−1. Otherwise d=v−1<E, and only h≥2 contributes. Borel–Cantelli makes the excess eventually constant almost surely in the product coupling; in L¹ convergence follows from Σ log(p)/p². Its limiting vector is **independent of the limiting marked Dickman vector in the joint weak limit**. Indeed, approximate the excess by its finite low-prime truncation with error probability tending to zero uniformly in y. Delete those finitely many primes from the normalized log sums (an error tending to zero), apply their unchanged S360 limit and independence from the fixed low-prime variables, then send the low-prime cutoff to infinity. This is limiting independence, not finite-bank independence of exclusion marks.

The nonnegative exponential moment of an individual excess is finite precisely for
    θ < 1/min(d,E−d).
For a valuation h≥2 the increment is Δ(h)=min(E,dh)−d and its occurrence has order p^(−h), including truncation at h=E. The convergence criterion is θΔ(h)<h−1 for every positive increment. The tightest ratio occurs at h=2: Δ(h)/(h−1)≤min(d,E−d), equality there. At the threshold the h=2 terms alone produce a divergent split-prime harmonic sum. Thus the correction has a sharp moment barrier despite being almost surely eventually constant. The same criterion applies separately to the two positive arguments of the joint moment.

These are CRT product-law deductions, not deterministic shift-distribution results or a global analytic shtuka comparison. Archive lenses: [width-zero Smith Dickman flow](https://github.com/eliottcassidy2000/math/commit/f690f129e22e3d55f11aac88b66dee1da5241453), [first exposed-cover Dickman loss](https://github.com/eliottcassidy2000/math/commit/9ca5983205e0f4211f4ea3fbba7c34a393136e7b), and [grouped square-reader faults](https://github.com/eliottcassidy2000/math/commit/f9b1571839db9b55a989693fec09ea5e83a61be1).
