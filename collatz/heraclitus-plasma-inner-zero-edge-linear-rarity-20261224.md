# Linear rarity at the negative real inner edge of the Plasma Collatz polynomial limit

2026-12-24. Read [Plasma decoding_first_visits.tex L1361–1540](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/decoding_first_visits.tex#L1361-L1540), including the zero-disks theorem, essential extreme radii, strict-suffix frequency estimate and beginning of the coefficient convergence proof. The paper identifies the inner essential edge 2/3. We prove a new **two-sided linear small-disk probability at its negative real point** for the explicitly defined independent fair-bit series, not a rate of convergence of the finite Collatz orbit polynomials.

## Theorem

Let S_j count ones in j independent fair bits and
    A(z)=Σ_{j≥0} 3^S_j (z/2)^j.
For sufficiently small δ>0, there exist absolute constants 0<c<C with
    c δ ≤ Pr(A has a negative real zero in (−(2/3)(1+δ),−2/3))
        ≤ Pr(A has any zero in |z+2/3|≤(2/3)δ)
        ≤ C δ.
In particular the support edge at −2/3 is approached at polynomial scale of exact order one. This differs from the MRB logarithmic-cube edge. The argument is independent of any unproved Collatz statement.

## Drop series

Write q=3z/2 and let N_j=j−S_j be the number of zeros in the first j bits. Then F(q)=A(2q/3)=Σ 3^(−N_j)q^j. Let J_l be the time of the lth zero bit (time starts at 1); J_l−J_(l−1) are iid geometric(1/2) on positive integers. Thus
    (1−q)F(q)=1−G(q),
    G(q)=Σ_(l≥1) ((2/3)3^(−(l−1))) q^J_l.
The almost-sure radius of F and of G is sqrt(3); in particular they are analytic on a neighborhood of the closed disk of radius 1.1. The positive coefficient weights of G sum to 1. A zero of F near −1 is exactly a solution G(q)=1.

Let K be the first l whose J_l is odd and define L=Σ_(J_l odd) (2/3)3^(−(l−1)). Since a geometric(1/2) gap is even with probability 1/3, the event K=k means precisely that the first k−1 gaps are even and the kth is odd. Hence
    Pr(K=k)=(2/3)3^(−(k−1)),
    (2/3)3^(−(k−1))≤L≤3^(−(k−1)),
    G(−1)=1−2L<1 almost surely.
These give the exact geometric scale of the negative-edge defect, not the zero probability itself.

## Upper bound for every complex zero close to −1

Fix r0=1.1. Conditional on K=k the gaps are still independent, with their individual distributions conditioned to be even for i<k and odd for i=k, otherwise unchanged. For each of these three distributions
    E r0^(2 gap) ≤ 2,
    E gap² r0^(2 gap) ≤ C0
for a finite uniform constant C0. This follows from the geometric sum; the largest parity-conditioned first moment of r0^(2 gap) is 3r0^4/(4−r0^4)<2. All the second moments exist since r0²<2 (conditioning changes probabilities by at most a factor three).

By decomposing J_l into its l gaps, independence and Minkowski's inequality give
    ||J_l r0^(J_l−1)||_(2 | K=k) ≤ C l·2^((l−1)/2),
uniformly over k. The geometric weights of G therefore imply
    E[G'(r0)^2 | K=k] ≤ C1
uniformly over k. Now if G(q)=1 and |q+1|≤δ≤0.1, integrate G' along the segment from −1 to q. Absolute coefficients bound |G'(w)|≤G'(r0) throughout the segment, giving
    2L≤δ G'(r0).
The conditional probability is at most min(1,C2 δ²3^(2(k−1))) by the second-moment bound. Sum against Pr(K=k). Splitting n=k−1 at floor(log_3(1/δ)) bounds the early geometric sum by O(δ² 3^n)=O(δ) and the late geometric tail by O(δ). This upper bound applies to complex zeros, not just real roots.

## Matching lower bound using a literal real crossing

Let N=ceil(log_3(16/δ)) and impose that the first N gaps are even. This costs 3^(−N)≥δ/48. Under that conditioning each gap has mean 8/3, so J_N≤6N has conditional probability >1/2 by Markov. The waiting-time variable J_N is a genuine stopping time; future gaps are independent. Decompose
    G(q)=Σ_(l≤N) ((2/3)3^(−(l−1)))q^J_l + 3^(−N) q^J_N G_new(q),
where G_new has the same law as G and is independent of the initial N gaps. If r=1+δ≤1.1, then E G_new(r)=r/(3−2r)≤11/8, by summing over the possible zero positions; hence G_new(r)≤4 has probability >1/2. For sufficiently small δ, r^(6N)≤2. On this joint event, at q=−r all prefix terms are positive and J_l≥2, whereas the remaining tail has absolute value at most 8·3^(−N), so
    G(−r) ≥ r²(1−3^(−N))−8·3^(−N)
          ≥ 1+2δ−10δ/16 > 1.
Since G(−1)<1 almost surely, real continuity yields a root of G(q)=1 strictly between −r and −1. This is a negative real zero of F, and therefore of A in the stated interval. The total event probability is at least δ/192. This supplies the lower scale without treating the infinite prefix event (which has zero probability) as a finite word realization.

## Cross-archive interpretation

* [MRB microtime edge rarity](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/mrb_zero_edge_log_cubed_rarity_20261210.md): a sharp deterministic edge and an actual probability of approaching it are different; the current linear law uses geometric drop times, not dependent square-root phases.
* [Positive ROOT transport geometric kernel](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/root_positive_transport_20261017g.md): separate geometric waiting-time laws from actual root-basin currents. Here the waiting law is exact in the explicit fair-bit limiting model.
* [Lee–Yang ear map](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/07-reflections/lee-yang-extremality-root-curve-earmap-codex-20260627.md): the location of roots matters beyond the scalar nearest-radius statistic; our bound is a disk around a named boundary point.

The paper's typical-visitor convergence, if independently accepted, transfers fixed-δ zero events in local disks with the usual weak-convergence boundary qualifications. It does not imply this tail uniformly for δ depending on the initial height. We do not infer that all positive integers are visitors.
