# Bivariate succession/anti-succession Poisson expansion to second order

Cycle pass 564, index 300: [Kind-Pasteur S108](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a). The archive's proposed grand D_n(2) identity is false at n=8. The exact value is 49752, not 49760; D_n(2)/n! = 1+Var(H)/EH². The [correct factorial-transform recurrence](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/ramanujan-anti-succession-factorial-transform-primitive-recurrence-exceptions.md) identifies the contraction instead. We derive a uniform distributional expansion with successive corrections and a tilted conditional law.

## Theorem

For a uniform permutation of [n], let S and A count adjacent pairs i,i+1 in forward and reverse order respectively. Write P_n(x,y)=E[x^S y^A], a=x−1, b=y−1, s=a+b. Uniformly on each fixed compact complex polydisk,

log P_n(x,y) = s − (s+2ab)/n + [ab(s+1)−(a²+b²)/2]/n² + O(n^−3),

where the log branch is the one near s for large n. This identifies separate Poisson marginals and an order-1/n negative cross correction; the first mixed third factorial cumulants (orders 2,1 and 1,2) are 2/n²+O(n^−3). No product-Poisson model captures them exactly.

Let D_n(q)=n! P_n(q,0). For fixed q>0, condition on A=0 and tilt by q^S, so the new probability of a permutation is q^S /D_n(q). The pgf of S under this tilt is D_n(qz)/D_n(q), and

log(D_n(qz)/D_n(q)) = q(z−1)(1+1/n)
 +[3q(z−1)−(3/2)q²(z²−1)]/n² + O(n^−3).

In particular its mean equals q+q/n+(3q−3q²)/n²+O(n^−3); the second factorial cumulant is −3q²/n²+O(n^−3). Its total variation distance from Poisson(q(1+1/n)) is Θ_q(n^−2), with a full signed second-order correction and O(n^−3) in total variation. At q=2 this is the weighted two-permutation read for H²; the n^−2 cancellation in D_n(2)/n! is explicit, not an unjustified full grand formula.

## Proof

Select some of the n−1 adjacent-value pairs and mark each forward (weight a) or backward (weight b), expanding x^S y^A. Any connected run of selected bonds must have one common direction; opposite choices would require a vertex to have two immediate successors or predecessors. A run of length h therefore contributes c_h=a^h+b^h. Contracting r selected bonds leaves n−r ordered units, so the normalized weight is (n−r)!/n!. Choosing the c nonempty runs among those units gives the exact finite expansion

P_n(x,y)=Σ_{r=0}^{n−1} (n−r)!/n! [z^r](1+Σ_{h≥1}c_h z^h)^(n−r).

Use defect r−c to organize the first three orders. Put t=c₂, u=c₃. Zero defect (r singleton runs) gives coefficient s^r/r! multiplied by (n−r)_r/(n)_r. For r fixed this ratio is 1−r²/n+r²(r−1)²/(2n²)+O(poly(r)/n³). Defect one (one double run) gives t s^(r−2)/(r−2)! times 1/n−(r−1)²/n²+O(poly(r)/n³). Defect two gives [u s^(r−3)/(r−3)! + t² s^(r−4)/(2(r−4)!)]/n²+O(poly(r)/n³), with nonexistent terms omitted. Summing these finite-shape contributions using exponential moments yields

P_n=e^s[1+C₁/n+C₂/n²+O(n^−3)],
C₁=t−s²−s,
C₂=(s⁴+4s³+2s²)/2 −t(s²+3s+1)+u+t²/2.

For rigor of the uniform error, fix K≥1 bounding |a|,|b|. The absolute weight at r is bounded by (2K)^r binom(n−1,r)/(n)_r≤(2K)^r/r!, since each run coefficient is at most (2K)^h. Thus r>n^(1/4) is superpolynomially small uniformly. For smaller r, the falling-factorial ratios can be expanded with the above errors bounded by a fixed polynomial in r divided by n³ and an absolute bounded exp(O(r²/n)) factor. Defect d≥3 contributes at most (2K)^r/r! times exp(O(r²/n)) (r²/n)^d/d!: indeed there are binom(r−1,d) compositions of r into r−d positive lengths, and comparing (r−d)! with r! introduces at most r^d. Sum d≥3 and then r to obtain O_K(n^−3). For d=0,1,2 the displayed fixed-order expansions have summable polynomial-times-factorial remainder. This justifies summation and differentiation on compact polydisks. Taking the log subtracts C₁²/2 from C₂, simplifying exactly to ab(s+1)−(a²+b²)/2.

For y=0 put b=−1; C₁=x, the second log term is −(3/2)x²+3x−2. Subtract at x=q from x=qz to get the tilt law. Uniform complex expansion on any disk |z|≤R>1 yields coefficientwise l¹ error O(n^−3) by Cauchy's estimate and geometric summation. In particular subtracting Poisson(q(1+1/n)) leaves n^−2 times the signed generating function exp(q(z−1))[3q(z−1)−(3/2)q²(z²−1)] plus O(n^−3) in coefficient l¹. That polynomial is nonzero for q>0, hence the leading TV discrepancy is strictly positive and of exact order n^−2. The two-parameter unconstrained expansion is similarly coefficientwise.

## Replay

All permutations through n=8, independently of the contraction, checked at 16 grid points (x,y)∈{0,1,2,3}² for each n, 128 exact integer checks; D_n(2) at n=3..8: [[3,"8"],[4,"32"],[5,"158"],[6,"928"],[7,"6350"],[8,"49752"]]. At n=20,50,100,200 the scaled n³ remainder stayed bounded on the four marked integer settings; these numerical diagnostics are not used for the asymptotic proof: [[20,2,0,-5.806045970139451],[20,3,0,-91.60072701072153],[20,2,2,-87.71032590978933],[20,1,0,0],[50,2,0,-5.079030504978599],[50,3,0,-80.73085852561279],[50,2,2,-85.50884165736683],[50,1,0,0],[100,2,0,-4.86626385232114],[100,3,0,-77.42945089805886],[100,2,2,-84.65290053560892],[100,1,0,-5.551115123125783e-11],[200,2,0,-4.764879530938515],[200,3,0,-75.84319206088708],[200,2,2,-84.20428288502535],[200,1,0,4.440892098500626e-10]].

For exact replay construct f[r,c]=Σ_{h=1}^r (a^h+b^h)f[r−h,c−1], with f[0,0]=1 and other impossible entries zero; then D=n!P_n=Σ_(r,c)(n−r)! binom(n−r,c) f[r,c]. All arithmetic is integer on the checked grid. Compare with permutation enumeration of S,A; include 0^0=1.

## Archive and peer crosswalk

* [Antisuccession factorial-transform recurrence exceptions](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/ramanujan-anti-succession-factorial-transform-primitive-recurrence-exceptions.md) supplies the exact generating carrier; the present expansion retains both variables.
* [Tiling Fourier reference-permutation chart](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/04-computation/tiling_fourier.py) labels consecutive pairs by physical cells rather than total common edges.
* [Rare-mark compensated Poisson cumulants](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/nemenyi-erdos25-rare-mark-cumulants-compensated-poisson-limit.md) distinguishes the second cumulant from the full marked law; here the mixed third cumulants are the next non-product read.
* The peer [Delannoy diagonal-step Bernoulli factorization](https://github.com/eliottcassidy2000/each-problem/commit/3f47d0581c9fab5f01d9811021286269e5325388) yields an exact independent-summand model; this permutation law instead has genuine negative cross covariance, and its conditional single variable retains a second-order defect.

Next: allow q to grow with n (bounded compact-complex error no longer suffices) and identify the onset of adjacent run clusters. No unrestricted H-spectrum or deterministic extremal claim.
