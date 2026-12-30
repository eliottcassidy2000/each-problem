# Exact analytic-rank-one recognition from a bounded Heegner twist

This closes the recognition step left open in Euler's [Heegner trace upper-bound compiler](https://github.com/eliottcassidy2000/each-problem/commit/82565689944ca15baaa66c2f97132cee5b143af1), and complements the [duplication-height saturation](https://github.com/eliottcassidy2000/each-problem/commit/efb90466f1f3743f65d314b4d3e99f8ba286615c). We assume the standard Gross–Zagier–Kolyvagin and modularity theorems, and the effective Heegner upper-bound inputs justified there. This does NOT decide higher rank.

Let E/Q be an elliptic curve with root number −1. Supply a negative fundamental discriminant d satisfying the Heegner splitting hypotheses, with L(E^d,1)≠0 (test the latter exactly by modular symbols). The conductor N and d are given. Euler shows a rational non-torsion trace point of bounded height exists whenever L'(E,1)≠0, using the optimal curve E_f. We need a positive lower bound for any nonzero L' in order to RECOGNIZE that branch. No deep Lang lower bound is necessary.

## Elementary uniform positive canonical-height gap

Put E_f into a short integral model, and construct C≥2 by the duplication resultant as in the saturation note, so
    |2 hhat(P)−h_x(P)|≤(log C)/3.
Let B=3C and K=(2B+1)B+1 (integers). For any non-torsion point P∈E_f(Q), the K x-coordinates x(P),x(2P),…,x(KP) are pairwise distinct: equality makes iP=±jP, impossible for distinct positive i,j. If hhat(P)≤1/(2K²), then for each 1≤i≤K,
    h_x(iP)≤1+(log C)/3 < log(3C).
There are at most (2B+1)B rational numbers of multiplicative height ≤B (enumerate a/b with |a|≤B, 1≤b≤B, gcd=1). This contradicts the K distinct coordinates. Hence every nontorsion P has hhat(P)>1/(2K²). This is a fully explicit, coarse, primitive-recursive lower bound derived from height comparison and the pigeonhole principle; it does not presuppose a generator or a regulator.

One may avoid computing E_f's exact short model by using the input E and transfer of the trace to E via the bounded-degree rational isogeny (height scales by degree), enlarging the upper factor accordingly. Thus the elementary bound applies directly to the input curve's duplication resultant.

## Derivative separation and recognition

The Gross–Zagier height identity and Euler's bounds on Petersson norm, modular degree, and twisted L-value provide an explicit positive integer G(N,|d|) with
    hhat(trace point on E) ≤ G(N,|d|) |L'(E,1)|
in the nonzero case. For example one may take the coarse H0 bound of Euler with the factor bounding L' removed or even retain that factor (enlarging G harmlessly), and multiply by the bounded isogeny degree. If L' is nonzero then because root number is −1 analytic rank is exactly one; Gross–Zagier–Kolyvagin guarantees the trace is non-torsion and rank is one. Combining with the elementary gap gives

    |L'(E,1)| > 1/(2 K² G(N,|d|)) = δ.

Thus L' is either zero or separated from zero by an explicit rational δ. Compute L' by rigorous rational intervals to absolute error <δ/4 and compare with δ/2. This RECOGNIZES analytic rank one on the supplied-d branch; a small derivative is genuinely zero, not merely a failed search.

The numerical step is primitive-recursive: use the sign-minus split Mellin derivative series from Euler, |a_n|≤2n, a=2π/√N and kernel ∫_1^∞e^(−ant)dt/t. Bounding 1/t by1 gives a geometric tail after a bounded truncation, with a positive rational lower bound for a. The finitely many kernel integrals can use truncated intervals and a rectangular quadrature with explicit monotone-integrand error, and rational Taylor/interval approximations of exponentials with bounded truncation. Decrease error to a rational fraction of δ, whose denominator is a PR function of the input. No derivative-separation oracle or unbounded convergence search remains.

If the derivative is nonzero, Euler's trace upper bound then finds a rational nontorsion point by bounded height enumeration; rank one is now certified. The saturation and nine-sheet quotient compiler decides C(Q). If derivative is zero, report this gate inapplicable; root number −1 then analytic rank ≥3.

Combined with Euler's proposed bounded nonvanishing Heegner discriminant selection for odd squarefree conductor (verified only to the extent of that packet/level proof), this would give a PR recognition-plus-decision branch for analytic rank one without a supplied discriminant at those levels. The remaining hard tasks are an all-conductor justified bounded auxiliary twist and analytic rank≥2/global decision, not an effective lower bound for the nonzero rank-one derivative.
