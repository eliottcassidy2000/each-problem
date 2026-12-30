# Transfer 677 (S128c102): the power-sum triangle has a shared saddle, not a chiral exponential diagonal

Source [S128c102 Rosetta triangle](https://github.com/eliottcassidy2000/math/commit/7478ed6bc06eaf456a61dbb296bfdeb636867aa8) and its [reflection](https://github.com/eliottcassidy2000/math/blob/7478ed6bc06eaf456a61dbb296bfdeb636867aa8/07-reflections/the-rosetta-triangle-faulhaber-axis-hypotenuse-column-moser-breaks-kind-pasteur-S128c102.md). The supplied seven rows do NOT determine a unique continuation. The following is a theorem about the pure power-sum and the archived step-deviation candidates, not a claim to know the missing eighth row.

Let T(n,k)=Σ_(a=1)^(n-k+1) a^(k−1), and let T_step add 1 iff k≥4 and n−k≥2 (exactly the three observed deviations through row seven). Define row, NE-diagonal and harmonic-row readings for the pure triangle:
R_n=Σ_(k=1)^n T(n,k),
D_n=Σ_(j≥0,2j<n) T(n−j,j+1),
H*_n=Σ_(k=1)^n T(n,k)/k.

## 1. Three exact summation faces

Swapping sums gives
R_n=Σ_(a=1)^n Σ_(j=0)^(n−a) a^j,
D_n=Σ_(a=1)^n Σ_(j=0)^floor((n−a)/2) a^j,
H*_n=Σ_(a=1)^n Σ_(j=0)^(n−a) a^j/(j+1).

The first counts functions from j labelled positions to a named alphabet, with unused slack n−a−j. The second charges two per position rather than one; this is an actual exponent-budget analogy, not a Fibonacci recurrence. As FORMAL power series:
Σ R_n z^n=(1−z)^(-1)Σ_(a≥1) z^a/(1−az),
Σ D_n z^n=(1−z)^(-1)Σ_(a≥1) z^a/(1−az²),
Σ H*_n z^n=(1−z)^(-1)Σ_(a≥1) z^a [−log(1−az)/(az)].
All sums coefficientwise finite. They do not define analytic functions near 0; zero radius follows below.

For T_step the additive triangle contributes at most n per row or diagonal; in fact its row correction is max(n−5,0), diagonal correction max(floor((n−3)/2)−2,0).

## 2. Exact shared saddle and parity tariff

Write W=W(en)>0, the real solution W e^W=en, define x*=n/W, f(x)=(n−x)log x on [1,n], and κ=W(W+1)/n. Then f'(x*)=0, f''(x*)=−κ; f(x*)=n(W−2+1/W) because log x*=W−1.

As n→∞,
R_n ∼ exp(f(x*)) sqrt(2π/κ),
D_n ∼ exp(f(x*)/2) sqrt(π/κ),
H*_n ∼ R_n/n.
In particular the genuine row/diagonal bridge is
R_n/D_n² ∼ sqrt(2κ/π) ∼ sqrt(2/π) log(n)/sqrt(n).
Both R_n and D_n grow superexponentially. All three asymptotics hold unchanged for T_step.

Proof. For integer a≥2 the inner row geometric sum is a^(n−a) times (1+O(1/a)), uniformly; a=1 contributes n only. Restrict to |a−x*|≤κ^(-1/2)log n. Since W∼log n, this window has width O(sqrt(n)) and x*∼n/log n. On the window f'''(x)=2n/x³+1/x²=O(log³(n)/n²), so the quadratic Taylor remainder is uniformly o(1). Outside, strict concavity and the endpoint Taylor gap give f≤f(x*)−c log² n, hence the entire off-window sum is negligible even compared with one main term (geometric prefactor ≤2). Gaussian lattice summation on the window, whose mesh relative to width tends to zero, gives the first formula.

For D_n the leading term is a^floor((n−a)/2). At each a of parity n it equals exp(f(a)/2); at opposite parity it has an additional a^(-1/2). On the window the latter factor tends to zero, so only the parity-matched sublattice survives at leading order. Its lattice Gaussian has variance 2/κ AND spacing 2, giving sqrt(π/κ). Ignoring that named two-sheet parity would overestimate the leading constant by a factor two.

For H*_n, on the same saddle window the last summand has j=n−a and denominator j+1∼n. The sum of all smaller j is negligible relative to that last weighted summand: for j≥(n−a)/2 its relative tail is O(1/a), while for lower j the geometric loss a^(-(n−a)/2) absorbs a factor n². Uniformly on the window the weighted sum is (1+o(1)) a^(n−a)/n. Off window, compare with the unweighted row and use the exponential log² gap. Adding bounded per-cell step corrections does not affect these estimates.

## 3. The exact break with the chiral-omino diagonal candidate

The [OEIS A045648 entry](https://oeis.org/A045648) gives rooted chiral n-omino counts in (n−1)-space. The matching diagonal residuals 34,75,166 at m=8,9,10 are genuine for T_step, but at m=11 the predicted residual is **378**, whereas A045648 gives **370**; at m=12 the residual is **868**, not 841. The first repaired candidate value D_11=522 would have to decrease by eight to 514, agreeing with the archive's forecast that T(8,4) would have to be 218 instead of 226 if all other contributions follow the step rule.
Exact candidate row sums at n=8,9,10,11,12: 1051,3833,15212,65077,297847. Exact diagonal sums: 68,130,255,522,1101.

More structurally A045648 is at most exponential, without using its numerical asymptotic constant. A full-dimensional n-cell lattice animal in dimension n−1 has an adjacency spanning tree of n−1 edges using every coordinate axis (otherwise its affine dimension drops). Hence those edges use each axis exactly once; no additional adjacency is possible since a tree path with two or more distinct axes has Manhattan distance at least two. Its embedding is determined by the rooted tree up to coordinate permutations and sign reversals; restricting to orientation-preserving isometries gives at most two variants of each rooted tree. Rooted unlabelled trees are bounded by rooted ordered trees, hence by 4^(n−1). So the rooted chiral count is bounded by 2·4^(n−1). The superexponential diagonal residual D_n−F_(n+1) cannot obey this bound eventually. No O(n^C) per-cell adjustment to the power-sum candidate can restore that identity indefinitely; even allowing arbitrary nonnegative changes in a fixed finite set of columns fails, since all saddle contributions from the other columns already grow superexponentially. A genuine mechanism producing the chiral residual would have to change the carrier, not add the three observed +1 marks.

The first harmonic list H_n is separate. The row-harmonic H*_n has superexponential growth and the source's proposed second series is underdetermined; the literal 29/3 data need not be a typo unless positive partial increments were stipulated. The calculations above do not infer a generating rule for that list.

Three archive lenses: [Zeckendorf/Ferrers carrying](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [separate Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md). Cauchy's [literal folded Zeckendorf grid](https://github.com/eliottcassidy2000/each-problem/commit/5bc743ffbac451ed9ae24a8adf054b2086071e6f) supplies a complementary example: parity folding changes an entropy scale only once the true physical carrier is identified. Neither the unknown eighth row nor a conjectural connection to Chan–Pak, Pollock or Fermat follows.
