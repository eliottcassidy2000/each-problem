# Exact arithmetic-progression observer collars and Farey safe sets (S541)

Transfer 1831: [Oracle S541](https://github.com/eliottcassidy2000/math/commit/d073e6caf382cf937be72fef6c9a02e8988aee27). Independently audited by arithmetic_bridges; 44,738 exact endpoint inequalities checked for orders 3..20 and all AP observer radii. Scope: AP systems and finite maximum certificate, not general Lonely Runner.

## Exact maximum: replace walls/midpoints by active slopes

Let A be the set of positive absolute differences from a marked observer (repetitions do not matter). Its collar is f(t)=min_{a∈A}||at||. A maximum is attained at a rational time j/(a+b) for some a,b∈A, allowing a=b. Indeed f is a continuous piecewise-linear finite lower envelope of tent waves, all slopes nonzero. At a positive maximum there are opposing active slopes +a and −b (the two sides of a single tent apex are allowed). Their affine pieces have integer intercepts, so (a+b)t is integral. This is an exact finite bounded certificate for maximum height; the archive's threshold walls plus chamber midpoints suffice for a threshold test but not for maximizing f.

For the full n-runner AP {0,1,...,n−1} and marked runner k, A={1,2,...,m}, m=max(k,n−1−k). Then the exact maximum equals 1/(m+1). Pigeonhole on 0,t,...,mt gives pair distance ≤1/(m+1), and their differences are exactly multiples a t for a≤m. Equality forces every gap equal since all consecutive gaps must be ≥1/(m+1); hence t=j/(m+1) with gcd(j,m+1)=1, which also attains equality. This gives precisely φ(m+1) maximizing points per period. At n=5 the collar vector is (1/5,1/4,1/3,1/4,1/5), correcting the archive values 7/30,3/10 on interior marks.

## Exact safe-time set at cutoff 1/n

More generally let 1≤m<n and consider speed bank {1,...,m}. Partition [0,1] by the Farey sequence F_m. For consecutive a/b<c/d in F_m, every reduced rational of denominator≤m lies on or outside the cell. The safe set in that cell is exactly
[a/b+1/(nb), c/d−1/(nd)]
if nonempty. The two endpoint speed tests require these inequalities. For any rational p/q<a/b with q≤m, the nonzero integer determinant gives q a/b−p≥1/b, so qt−p≥1/b≥1/n throughout the cell. If p/q=a/b in a nonreduced representation, q is a multiple of b and its distance test is at least the endpoint test. The same argument holds for p/q>c/d, and no denominator≤m rational is strictly inside. Testing all integers p proves sufficiency, not only necessity.

Farey determinant bc−ad=1 implies the interval length is
(n−b−d)/(nbd).
Thus it is nonempty iff b+d≤n, an isolated wall iff b+d=n, positive iff b+d<n. Ordered Farey endpoint denominator pairs are precisely coprime 1≤b,d≤m with b+d>m, once each (including m=1's pair (1,1)). Distinct cells yield disjoint safe components because every Farey endpoint is itself unsafe. The total safe measure is therefore the explicit sum of (n−b−d)/(nbd) over these pairs with b+d<n. At AP endpoints m=n−1 all safe times are isolated, numbering φ(n), as expected.

At a mark one site inside the AP endpoint, m=n−2, only denominator totals n−1 and n survive. Exactly φ(n−1) positive components and φ(n)−2 isolated safe times occur (n≥4), and the safe measure is
[2/(n(n−1))] Σ_{1≤a<n−1, gcd(a,n−1)=1} 1/a.
This uses 1/[a(s−a)]=(1/a+1/(s−a))/s with s=n−1. At n=5, m=3 gives two positive components, two isolated walls, mass 2/15; center m=2 gives mass 2/5. At n=6, m=4 gives four positive components, no isolated walls, mass 5/36. At n=7, m=5 gives two positive components, four isolated walls, mass 2/35. This is a sharp cutoff on the *actual entire safe set*, not sampled maxima.

## Frame shift and actual braid distinction

If every speed including the marked observer is shifted by c, every relative difference is unchanged and so is the whole collar function. This is not a relabeling of the observer and it is not adding c only to runners with a fixed hole. For example with a fixed observer, bank (1,2) has max1/3 but its runner-only shift (2,3) has max2/5 (the finite opposing-slope bank verifies the upper bound, attained at t=1/5).

After a legitimate fixed-radii annular braid lift, full simultaneous angular rotation is a central loop (the circle action homotopy gives commutation with any loop). But one cannot identify quotient by the center with an affine Coxeter/symmetric group merely from speed-shift invariance. For ≥3 strands, a local pure braid sigma_1² has pair linking on only one pair; conjugating by a swap involving a third strand changes the pair-linking labels, so it is not central. Yet the Coxeter quotient imposing sigma_i²=1 kills it. The braid's radial coordinate cannot literally be the distance to a puncture if it vanishes on the original collision clock; see [S540o's actual braid and metric-representative repair](https://github.com/eliottcassidy2000/each-problem/commit/add37b340660f3987babb072ff1344148d920274). The number-theoretic shift is exact and the topological quotient claim needs separate proof.

Archive connections: S540o marked relative vine and ordinary barcode distinction; S539o regular-polygon Fourier rigidity; S535o exact threshold proper interval mesh. The AP closed-wall extremum and interior Farey windows give a concrete family where these structures and natural number cutoffs can be read without simulation.
