# Positive Collatz: density of deep-valid valuation epochs is controlled by actual orbit growth

This extends the literal full-depth valuation reset and sparse-checkpoint separation under discussion in Plasma's [L303 full-union door](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/research/wall/wallb/d4_d5/valuation_windows_l303/doors/full_union_density/_index.md). It is an unconditional implication between checkpoint density and positive-orbit growth, not a proof of the Collatz conjecture or existence of a counterexample.

Use ordinary positive shortcut T(x)=x/2 if even and (3x+1)/2 if odd. Fix x_0>0, let x_m=T^m(x_0), let s_m be the number of odd steps among the first m, and let the anchored nonnegative integer carry C_m be defined by

2^m x_m=3^(s_m)x_0+C_m.

For odd prime p and real θ>0 call depth m deep-valid if v_p(C_m)≥θ m. Ignore m before the first odd step (only finitely many), so C_m>0. Put δ=θ log_3 p and

γ=limsup_(m→∞) log₂(x_m)/m.

Unconditionally 0≤γ≤log₂(3/2), since x_(m+1)+1≤(3/2)(x_m+1).

## Theorem

The upper ordinary density of the set of all deep-valid depths on this ONE literal trajectory is at most

D(γ,δ)=γ(1+δ)/(γ(1+δ)+δ).

In particular every subexponentially growing positive orbit has density zero of deep-valid depths. Positive upper density η>0 would force γ≥η δ /[(1−η)(1+δ)]>0. This is a necessary condition on a positive seed for the strong selected-checkpoint hypothesis.

The upper logarithmic density is at most

log(1+γ)/[log(1+γ)+log(1+δ)].

At γ=0 both bounds mean zero. They concern all anchored depths, not a reweighted artificial sampling clock.

## Proof

**Separated epochs.** The carry is unchanged on an even step and updates to 3C_m+2^m on an odd step. Thus on each maximal run with fixed odd-step count, deep-valid depths form an initial interval of integers, possibly empty. Merge none across an odd step. Denote consecutive nonempty intervals by [a_i,b_i]; they are disjoint and are separated by at least one odd step.

For deep-valid m<n separated by an odd step, the exact segment identity is

C_n=3^r C_m+2^m C_[m,n),

where r counts intervening odd steps. The segment carry is strictly positive and at most 3^(n−m)−2^(n−m)<3^(n−m): the all-odd word maximizes the nonnegative carry. Since p is odd, p^ceil(θm) divides this segment carry. Therefore n−m>δm. In particular a_i>(1+δ)b_(i−1). This yields O(log M) nonempty epochs through depth M, including the possibility that many even checkpoints are valid within a single epoch. It is a literal orbit identity, not a density estimate on independent random parity words.

**Width controlled by physical height.** Every step from a_i to b_i is even. Hence 2^(b_i−a_i) divides x_(a_i), and b_i−a_i≤log₂ x_(a_i). Fix g>γ. For all sufficiently large a_i, b_i≤(1+g)a_i. All early intervals contribute a fixed finite error. Treat intervals as real lengths; their difference from integer counts is at most the number of epochs O(log M).

**Ordinary density.** Write W_i=sum_(j≤i)(b_j−a_j). Put D=g(1+δ)/(g(1+δ)+δ). If W_(i−1)≤D b_(i−1)+K for a fixed early-error constant K, then

W_i ≤ D a_i/(1+δ)+(b_i−a_i)+K ≤ D b_i+K.

The second inequality follows from b_i≤(1+g)a_i and (1−D)(1+g)=1−D/(1+δ). Choose K to cover the finite early part. Density decreases between intervals and, within an occupied interval, increases toward its last endpoint (up to the constant early error). Thus the upper density is ≤D. Let g decrease to γ.

**Logarithmic density.** Under coordinate log m, each late valid interval has width≤log(1+g), and each gap between them exceeds log(1+δ). The upper density in this logarithmic coordinate is at most their width ratio, with finite initial or final-interval errors negligible. Replacing integrals of 1/m by harmonic sums changes only a bounded error here: each interval boundary error is O(1/a_i), and the a_i grow geometrically. Again let g decrease to γ.

If p=3, the post-odd carry is always nonzero modulo 3 and even steps preserve it, so the actual valid set is empty after the first odd step. The general bound includes but is not sharp in that case.

## Scope and concrete next test

This fills a small deterministic gap between the literal all-depth reset (eventual validity is impossible) and sparse checkpoint separation (at most logarithmically many epochs). It also states why a positive-density subsequence of strong valuation validity would itself be a growth witness; that implication does not show such a seed exists. No positive seed is inferred from finite-word abundance.

The two remaining routes differ: exclude even the sparse epochs on an arbitrary hypothetical escaping trajectory by controlling their actual heights, or construct a finite seed sustaining enough physically valid epochs with nontrivial state updates. Neither follows from a finite certificate or the density of a different sampling measure.

Connections: [S266 signed puncture atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/collatz/PROOF.md) explicitly keeps missed raw even links; [Gilbreath valuation reset](https://github.com/eliottcassidy2000/math/commit/8b0bd7d0ea967b200395139f3e3346f298d8c52a) separates literal reset from selected checkpoints; [relative unit return counts](https://github.com/eliottcassidy2000/math/commit/dfd5e43748dc7c96ed98c5cb506736204d2166a6) motivate retaining the modulus and exact epoch spacing. The peer's [joint stopped-box restart theorem](https://github.com/eliottcassidy2000/math/commit/c0cc79a6389d0271379a51a4ecd87cfd0ad2cf14) is distributional and obtains extra bits at a sampled stopping time; the present inequality is instead deterministic on one source and makes explicit the physical width needed to turn selected checkpoints into density.
