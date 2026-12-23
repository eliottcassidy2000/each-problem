# S6012 — Extremal phase-averaged periodic figurate staggers

Source [figurate Mandelbrot shuffle gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/figurate_mandelbrot_shuffle_gap_20261117/README.md), §4. The fixed mean increment controls exponential growth, but not the numerator. Here is an exact all-order optimization of that numerator and every coefficient after keeping all starting phases.

Fix b≥1,D≥0 and a cyclic word d_0,...,d_(b-1) of nonnegative integers summing to D. For phase r let s_(r,k) be the sum of k successive increments starting at r, including repeated periods. Define
A_d(n)=sum_{r=0}^{b-1} sum_{k≥0} binom(n-s_(r,k),k),
with out-of-range binomials zero. This is the sum over *named* phases, not average over distinct rotations.

**Theorem.** For all n≥0, with balanced mechanical increments
d*_i=floor((i+1)D/b)-floor(iD/b)
and concentrated word d^+=(D,0,...,0),
A_(d*)(n) ≤ A_d(n) ≤ A_(d+)(n).
Equality at every n in the lower bound holds iff every cyclic window of length j, 0≤j<b, has sum floor(jD/b) or ceil(jD/b). Equality at every n in the upper bound holds iff at most one increment is nonzero. The latter condition includes D=0 and b=1.

## Proof

Write k=qb+j, 0≤j<b, s_(r,k)=qD+v_r, where v_r is the j-window sum; sum_r v_r=jD and 0≤v_r≤D. For each n,k≥1 the function g(v)=binom(n-qD-v,k) with zero outside its valid range is discretely convex in v: its second finite difference is binom(n-qD-v-2,k-2) for k≥2, extended by zero; k=1 is max(n-qD-v,0). Thus summing g over integer v_r with fixed total is minimized by distributing them as equally as possible (transfer one unit from large to small until all differ by ≤1). Their exact distribution then has jD mod b entries ceil(jD/b) and the others floor. Mechanical increments attain this for every j and every phase simultaneously by telescoping floors.

For the upper bound, any convex g on [0,D] lies under the chord joining its endpoint values (discrete linear interpolation). Therefore sum_r g(v_r) ≤ (b-j)g(0)+j g(D), attained by a single D increment. The k=0 contribution is independent of all increments. Summing proves both bounds.

If a j-window distribution is not balanced, choose k=j≥2 and n sufficiently large to obtain strict discrete convexity on the entire interval. For j=1, the kink g(v)=max(n-v,0) detects a difference in the distribution for some integer n (its second differences in n recover the individual v frequencies). The nonnegative termwise deficits cannot cancel. Similarly if more than one d_i is positive, the j=k=1 window has an interior value in (0,D), and a cutoff n between 0 and D forces a strict chord deficit. This establishes the equality criteria.

## Explicit growth amplitudes

For each phase use the archived generating function. Put
N_d(t)=sum_{r=0}^{b-1} sum_{j=0}^{b-1} t^(s_(r,j)+j)(1-t)^(b-1-j).
Then sum_n A_d(n)t^n=N_d(t)/[(1-t)^b-t^(D+b)].
Let rho∈(0,1) be the unique positive root 1-rho=rho^(1+D/b). The denominator has a simple zero there, and no other zero of modulus≤rho: the triangle inequality |1-t|≥1-|t| and strict equality condition force the same positive real root. The numerator is positive at rho. It follows by partial fractions that the leading coefficient of rho^-n is
N_d(rho)/[-rho ((1-t)^b-t^(D+b))' at t=rho].
Since t^v for 0<t<1 is strictly convex, the same balanced/chord argument yields sharp leading amplitude extrema with exactly the same equality criteria; no purely transient exception can attain the extremal amplitude.

## Independent exact replay

58,029 checks using BigInt binomial sums over every composition D≤8 into b≤5 parts, n≤28. Example b=3,D=4, n=10: balanced (1,1,2) gives 170, intermediate (0,2,2) gives 177, concentrated (4,0,0) gives 200. At n=2, first two tie at 5; strictness is an all-n and leading-amplitude condition, not strict at every coefficient.

## Structural joins

- Vandermonde-tail simplex→polygonal slicing in the source: nonnegative discarded modes prevent cancellation, just as the termwise convex deficits above.
- The alternating (1,2)/(2,1) stagger has the same characteristic polynomial but different phase numerators; summing rotations is a new observable, not a replacement for their individual tapes.
- Toothpick recurrence T(2^(k+1))=4T(2^k)-1 keeps a persistent boundary correction despite common dominant growth.
- Euclid's [S309 second-order resistance](https://github.com/eliottcassidy2000/each-problem/commit/ce3f03883179c4a3e925f3efa26dd300ccd6de68) similarly retains the named presentation weights that control a correction not visible in the leading order. Hadamard's [Singer matching circuit census](https://github.com/eliottcassidy2000/each-problem/commit/70873f46590d8fed0f95b892585ab73405a3846c) includes a growing rather than fixed bank, so a phase average cannot simply be transplanted.

This proves extremal phase-averaged figurate rows, not the existence of a tournament realizing the Mandelbrot Q=4^p+2^(p+1)+3. A physical compiler preserving both phase numerator and denominator is still required.
