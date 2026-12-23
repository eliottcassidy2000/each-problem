# All-age optimal late transport and the exact age carry

Archive rotation 5873. Input [Vitali late transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_vitali_late_transport_atlas_20261208/README.md), preceded by [sparse Riesz/Gram](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_sparse_samples_and_gram_twists_20261208) and followed by [integer sine clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/integer_sequences_tournament_sine_clocks_20261208/README.md). Prior source minimized total late-crossing mass. Here it minimizes EVERY marked age tail simultaneously, leading to an exact all-power identity and an explicit nonzero gluing term.

## All-age dominance

Let expected receipts be ν([0,t])=ct, c>0, actual receipts μ([0,t]) nondecreasing, locally finite, unbounded. Use any mass-preserving coupling π(da,db) of c da on [0,∞) with μ(db). At time t a lot is pending if a≤t<b; its age is t−a. Write δ(t)=(ct−μ([0,t]))_+.

For every t,s≥0, the pending mass of age at least s obeys

 π{a≤t−s, b>t} ≥ (c(t−s)_+−μ([0,t]))_+.

Indeed the mass before expected time t−s is fixed, and no more than μ([0,t]) can have been serviced by t. The earliest-to-earliest rank matching a(u)=u/c, b(u)=inf{v:μ([0,v])≥u} attains the lower bound simultaneously for all t,s: the pending ranks are precisely μ([0,t])<u≤c(t−s)_+. Its age-tail surface is therefore exactly (δ(t)−cs)_+. Thus it minimizes *any nonnegative time-dependent monotone age penalty*, by integrating layer-cake/Stieltjes tails, not just waiting exposure with one fixed time discount. (At s=0 there is no atom of expected time; endpoint ties are harmless.)

## All-power identity on an arbitrary band

For p≥1 real, A<B, define D_p(A,B)=∫_A^B δ(t)^p dt. At time t, the rank-matched pending ages fill [0,δ(t)/c] with density c. Hence

 D_p(A,B) = c^(p−1) ∫_0^∞ { [(min(b(u),B)−a(u))_+]^p − [(A−a(u))_+]^p }_+ du.       (1)

To prove, integrate p times the pending age to power p−1 first over ranks and then over time by Tonelli. The same computation establishes that the right side with an arbitrary coupling replacing du is at least D_p, even on a clipped band with arbitrarily old arrivals. For p=1 it is precisely the source transport. For p=2 it is a quadratic age receipt, not square of cumulative area. For 0<p<1 formula (1) for the rank coupling still holds, but the optimization claim need not, because instantaneous age^(p−1) now decreases.

A second exact read uses just receipt atoms. On intervals without receipts put δ(t)=(ct−S)_+. Their contribution is ((ch−S)_+^(p+1)−(cl−S)_+^(p+1))/(c(p+1)). Telescoping: D_p equals 1/(c(p+1)) times the endpoint power change plus the sum over receipt events of left power minus right power, with endpoint convention pre/post chosen consistently. This is a positive event-and-boundary board, exact for every order.

## Price of forgetting the marked age at a seam

For a lot already overdue with age x≥0 at a seam, subsequently remains outstanding a further time y≥0. The true power receipt for that part is (x+y)^p−x^p, but restarting age reads only y^p. Loss is (x+y)^p−x^p−y^p, strictly positive if p>1 and x,y>0. At p=2 it equals 2xy exactly, so one mixed tensor contraction across a seam repairs the whole quadratic loss. At integer p the p−1 mixed binomial terms supply the complete repair. This is a continuous unlike [S123's sharp dyadic additive gluing defect](https://github.com/eliottcassidy2000/each-problem/blob/main/ramsey-c5-capacity/s123-sharp-additive-gluing-defect.md), but follows precisely the same principle of pricing rather than ignoring a forgotten boundary register. Unlike the dyadic defect, it is not a uniform nonzero discrete tariff: x and y can both be arbitrarily small.

## Equivalent arithmetic targets, not a new GRH proof

Restrict to the archive's admissible (d,q), c=1/φ(q), μ=weighted actual prime-power receipts. The established source criterion is that for every ε>0 and every fixed admissible pair, D_1(Z,2Z)≪_(d,q,ε) Z^(3/2+ε). For any FIXED p≥1 this is equivalent to the conjectural all-age target D_p(Z,2Z)≪_(d,q,p,ε) Z^(1+p/2+ε) for all ε>0: forward from the GRH explicit formula as used in the archive, backward by Hölder, D_1≤ Z^(1−1/p)D_p^(1/p), then the archived implication. No claim that D_1 alone implies the D_p bound for arbitrary receipt measures. The arithmetic criterion is also equivalent to testing just overdue age past a growing threshold: for each ε>0, integrate (δ(t)−cZ^(1/2+ε))_+ over [Z,2Z] and require O(Z^(3/2+ε)). This is the exact tail surface above that threshold, and the ignored part costs at most cZ^(3/2+ε). Under GRH the tail is eventually zero. These are positive one-sided age costs; they do not substitute finite evidence for the prime-specific bound.

The transport board can be realized as a weighted bipartite directed comparison with expected and actual time addresses; completion to a tournament preserves declared address masks but not an unmarked Hamiltonian count. Its natural tensor (time,rank,age) has a nested section unlike all-purpose cyclic matching; compare [Gauss packet transport](../gauss-circle/hadamard-archive-5863-growing-bank-packet-transport.md), [sharp hidden Riesz spline](hadamard-archive-5872-sharp-hidden-riesz-spline.md) and [antipodal read budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/hadamard-sharp-variance-antipodal.md). The sine-clock neighbor similarly separates marked reads from spectral totals. For GRH the outstanding step is bounding actual prime receipt age tails, rather than constructing a coupling or proving its optimality.

## Reproducibility (exact integer arithmetic)

For all weakly increasing receipt vectors b of length 5 with values 0,...,6, and all 120 assignments of the receipt slots to planned slots j=0,...,4, checked 1,164,240 cutoff/threshold inequalities: for time t=0,...,5 and every s=0,...,t, count j<s whose assigned receipt b>t; the sorted assignment is always minimal. Also 34,650 checks of (1) for all integer 0≤A<B≤5 and p=1,...,5 using continuous unit-density rank slots [j,j+1) at c=1; both sides multiplied by p+1, computed with integer powers. For each step interval [t,t+1], left contribution is (t+1−μ(t))_+^(p+1)−(t−μ(t))_+^(p+1). For a rank slot j with b_j>A, right contribution is f(min(B,b_j)−j)−f(min(B,b_j)−j−1)−f(A−j)+f(A−j−1) where f(z)=z_+^(p+1). Every check passed. The proof is independent of these finite tests.
