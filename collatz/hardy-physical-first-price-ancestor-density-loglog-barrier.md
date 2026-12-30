# Physical first-price obstruction on the direct ancestors of any escaping root

This extends Hadamard's [Haar first-power obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798655004814959), Ramanujan's [bounded affine distortion](https://app.slack.com/archives/C0CR5PHT4LR/p1798655044821149), and Heraclitus' independent [physical distortion](https://app.slack.com/archives/C0CR5PHT4LR/p1798655079753759). The new point is that hypothetical escaping roots are already a dense family of actual positive integers on which the formal obstruction can be realized, quantitatively. This is NOT a counterexample to Collatz or a proof that an individual root has an infinite first-price sum.

## Setup

Write the accelerated odd map T(x)=(3x+1)/2^k with k=v_2(3x+1). Let a=7/4 and a strict first-return block be a finite valuation word with D_j=7j−4K_j>0 for 0<j<m, D_m≤0, where K_j is the partial sum of valuations. A record history is a concatenation of these blocks, with the empty history included. Let G=3^m/2^K. Every nonempty suffix of a record history has K_suffix≥a·length, because the terminal debt is a weak running minimum. Thus the physical affine relation y=Gx+c has
0<c=(1/3)Σ_nonempty suffix G_suffix≤γ/[3(1−γ)]<3, γ=3/2^(7/4)<.9.
Following the [Principia debt identity and physical comparison](https://github.com/eliottcassidy2000/each-problem/commit/e6a1562de132ed46cce0aafd21847995b1064d6f), on an escaping component with d≥1 and p=1/d we have
G d(x)=d(y)+c, hence G/4 ≤ p(x)/p(y) ≤ G.
This is the whole-history comparison, never multiplied anew at each block.

## First-return mean at most seven

On independent geometric valuations P(k=t)=2^(-t), t≥1, the increments 7−4k have mean −1. Let τ be the first nonpositive partial debt at a positive date. Conditional on a prefix of positive debt (or the initial zero) and a crossing at the next step, k is its integer crossing threshold plus an independent geometric excess J≥0, mean 1, by memorylessness. Thus the overshoot has conditional mean at most 3+4=7. For the bounded stopping time τ∧n,
 E D_(τ∧n)=−E(τ∧n)≥−7,
because an unfinished path has positive debt and every finished path's mean overshoot is bounded as above. Consequently Eτ≤7, in particular first return is almost sure.

## Finite-depth record resolvent has linear mean

A fixed finite accelerated word of m steps is congruence-legal at exactly one terminal residue modulo 3^m. Indeed reversing the affine recurrence gives x=(2^K y−B)/3^m, integral precisely when y is that residue, with the intermediate congruences following by reduction. Every such word contributes Haar mean G/3^m=2^(-K). Define F_H(y)=ΣG over all record histories of total odd length ≤H legal at y (empty term 1). This is a finite residue table modulo 3^H, even though individual final valuations are unbounded: each length m has total weight over all words ≤3^m by the geometric sum.

For r first-return blocks the Haar mean of their contribution to F_H equals P(τ_1+…+τ_r≤H) for independent copies of τ. If r≤floor(H/14), Markov gives this probability ≥1/2. Therefore for H≥28,
 ∫ F_H dy ≥ 1 + (1/2) floor(H/14) ≥ H/56.
One terminal residue modulo 3^H has F_H at least H/56. This is a quantitative finite-residue maximum, not a claim of pointwise divergence from mean divergence.

## Actual direct ancestors attain the maximum

Suppose there is an escaping positive odd root. After one accelerated step it gives an escaping odd y0 coprime to 3. For every H and every residue r modulo 3^H, the number 3r+1 is a unit modulo 3^(H+1). Since 2 is a primitive root modulo each power of 3, the congruence
 2^k y0 ≡ 3r+1 (mod 3^(H+1))
has a solution k in every complete period P=2·3^H. Choose k in [P+2,2P+1]. Then
 x_H=(2^k y0−1)/3
is positive odd, T(x_H)=y0 with exact valuation k≥2, and x_H≡r mod 3^H. In particular it is an escaping direct predecessor through a one-step paid return. This proves cofinal residue density of direct physical ancestors, not just density in a symbolic extension.

Choose r to be a maximizing residue for F_H. All legal histories at x_H give positive integer predecessors. This follows stepwise from (2^k y−1)/3 for odd positive y; divisibility implies the positive numerator is at least 3. The nonempty histories terminate at x_H and cannot identify two distinct endpoints: the forward iteration and its renewal split are deterministic, and a repeat of x_H at a later time would make that escaping orbit cyclic. Thus there is no hidden multiplicity loss. By whole-history physical comparison, the full normalized first-price sum at x_H, including its root, is at least F_H(x_H)/4 ≥ H/224.

The chosen range of k gives log log x_H = H log 3 + O_(y0)(1). Therefore, conditional on a single escaping orbit, its direct one-step paid predecessors contain a sequence of genuine escaping roots tending to infinity with
 Σ_record ancestors u p(u)/p(x_H) ≥ (log log x_H)/(224 log 3) − O_(y0)(1).
A possibly infinite sum satisfies this lower bound too. In fact the contribution of odd duration ≤H alone suffices.

## Scope

No uniform normalized first-price bound even restricted to escaping roots, and no uniformly o(log log x) normalized bound there, can coexist with an escaping orbit under this debt interface. This does not rule out nonuniform finite first-price sums at every individual positive root, a thin first-birth mark selection, or cancellation of signed cross-terminal flows. It explains why direct scalar moment interpolation (even with the actual affine correction) cannot by itself supply the target uniform first-price theorem without proving something genuinely new about those physical roots. The obstruction and positive witness construction use exact congruences; they do not assume any independent physical terminal labels. It is a conditional barrier, not circular proof of Collatz.

## Replay

* For positive odd y0≤79 coprime to 3, H=1,…,6, swept the full period 2·3^H of 2^k y0 mod3^(H+1), checked every congruence-legal ancestor residue appears exactly once: 29,484 unit-to-ancestor checks.
* For every odd seed 3,…,8191, up to 40 accelerated steps (stop at 1), checked the exact integral affine numerator B recursively by B'=3B+2^K, and 0<B<3·2^K at each weak debt record time. 21,958 checks. These finite ordinary seeds are not asserted to escape.

Three archive lenses: [immutable receipt](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_run_credit_interface_20261011.md), [first-hit versus later join](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), [signed 7/4 credit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). The new physical density argument preserves first-return markings before transferring the Haar maximum, rather than substituting a uniform random terminal for an actual orbit.
