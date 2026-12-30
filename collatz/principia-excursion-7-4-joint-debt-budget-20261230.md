# Principia excursion tail and the 7/4 Collatz credit: exact joint moment and first-crossing budget

**Source first.** The [Principia Collatz Campaign v2, revision 3cb98a97e88251b7b290135ff993662ae8d0a11d](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) (30 Dec 2026) explicitly retains both open obligations: exclusion of nontrivial positive cycles and of unbounded positive orbits. I downloaded its verified ledger and inspected declarations in the exported `ATGExcursionTail.lean` and `ATGExcursionTree.lean` records. In particular `children_tail` bounds the finite sum of all children from date H onward using a remainder of a geometric-linear majorant, with r=29β/30<1. `Kernel.charge` assumes a contracting child moment, a separate last/overflow moment, the actual one-step charge inequality, positive ticks, and a finite time cutoff. These are scoped Lean results, not a solution of the open obligations. The dataset exporter itself has not rebuilt the Lean code at this revision.

The following is an independent mathematical bridge. It introduces a **separate** exponential debt weight, rather than identifying Principia's time weight with our archive's credit parameter.

## 1. The two clocks

Write the shortcut iteration T(n)=n/2 for even n and (3n+1)/2 for odd n. Let O_t be the number of odd steps in the first t shortcuts. Set R_t=3^{O_t}/2^t (the multiplicative slope, not the actual affine iterated value), and D_t=7 O_t−4t. At the completion of m accelerated odd steps, t=K_m, the cumulative number of halvings, so D_t=7m−4K_m. Between accelerated boundaries D_t first increases by 3 and subsequently decreases by 4 on each even step. Thus for odd starts its shortcut supremum differs from the accelerated supremum by at most 3. The archived [minimal-credit theorem](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md) proves that finiteness of this supremum for every positive odd start is equivalent to Collatz.

Under Haar measure on Z_2, each finite shortcut parity word has measure 2^{-t}: the parity map is triangular, bijective from residues mod 2^t to binary t-words. Its finite events therefore also have exact natural density on physical positive integers. This assertion does not make a fixed positive orbit random.

For a debt weight b≥1 and slope exponent s≥0 define
[
  L_b(s)=\tfrac12(b^3(3/2)^s+b^{-4}(1/2)^s).
]
Then E[b^{D_t}R_t^s]=L_b(s)^t exactly. For any time weight λ≥1 with λL_b(s)≤1, the process λ^t b^{D_t}R_t^s is a positive supermartingale on the Haar parity tree.

## 2. Explicit replacement of the excursion date bound

For B≥1, let a high arm at date t mean R_t>B. Then
[
 E[b^{D_t};R_t>B]\le B^{-s}L_b(s)^t.
]
Both arms of an adjacent pair (z,z+1), sampled uniformly mod 2^t, have this marginal law. To retain the physical mark, charge the debt weight on the same high arm; the total of the two marked charges is at most twice this bound. No independence of arms is used. Any further subset of such marked arms, and a multiplicity bounded by 2t+3 per marked arm, preserves the inequality.

Concrete rational certificate: b=21/20, λ'=101/100, s=1/4. Since (3/2)^{1/4}<111/100 and 2^{-1/4}<841/1000,
[
 \frac{101}{200}\left((21/20)^3(111/100)+(20/21)^4(841/1000)\right)<1
]
by integer cross multiplication. Thus put r=100/101. Summing the child multiplicity bound over all marked high dates ≥H gives
[
 2B^{-1/4}r^H\left(\frac{2H+3}{1-r}+\frac{2r}{(1-r)^2}\right).
]
This is a rigorous vanishing tail for the joint **debt-weighted high-slope** marginal with a positive time margin. It is a direct analogue of `ATGExcursionTail.children_tail` for the new charge, not a claim that every actual child in the Principia induction carries this same debt or that the one-step charge inequality has been proved. Any fixed type prefix multiplier may be appended to the bound once its compatibility is verified.

## 3. Sharper first-crossing law

Let τ_B be the first t with R_t>B, B≥1. If λL_b(s)=1 and the tilted parity distribution
[
 p=\frac{\lambda}{2}b^3(3/2)^s,\qquad 1-p=\frac{\lambda}{2}b^{-4}2^{-s}
]
has p>log_3 2, then
[
 (3B/2)^{-s}\le E[\lambda^{\tau_B}b^{D_{\tau_B}};\tau_B<\infty]\le B^{-s}.
]
At a first crossing, B<R_τ≤3B/2. The sum over first-hit words of the product of tilted bit probabilities equals 1, since the tilted log-slope drift is positive. Rewriting each word's original mass in terms of its tilted mass proves both inequalities, including all infinite sums via monotone finite-cylinder sums.

For λ=1 and 1≤b<ρ, choose the strictly positive largest root L_b(s)=1, where ρ>1 is the archived unique positive nontrivial root ρ^7−2ρ^4+1=0. At b=1 this gives s=1; for b>1, L_b(0)<1 and strict convexity yields a unique positive root with positive derivative, precisely the tilted positive drift. At the critical b=ρ, s=0 and p=ρ³/2>log_3 2. Indeed ρ>217/200 (direct polynomial sign and uniqueness), (217/200)³/2>7/11, and log_3 2<7/11 since 2^11<3^7. Hence the critical weighted measure of **first crossing any level B** is exactly one, independent of B. This does not mean the first-crossing date tail cannot decay at fixed B.

With the explicit subcritical parameters above, optional stopping at the first crossing gives E[(101/100)^τ (21/20)^{D_τ};τ<∞]≤B^{-1/4}. Consequently the tail weighted by the child count 2τ+3 is at most
[
 (2H+3)(100/101)^H B^{-1/4}\qquad(H\ge99).
]
The factor follows because (2t+3)(100/101)^t decreases for t≥99. For a paired first crossing select the actual first high arm (either on ties); summing over both single-arm stopping trees gives at most twice this majorant. The mark is crucial: using the other arm's debt would require a joint read and is not covered.

## 4. Exact high-date rate and obstruction at critical debt

For fixed B and α=log_3 2, the distribution reweighted by b^{D_t} is a binomial with p_b=b^7/(1+b^7), multiplied by L_b(0)^t. By the binomial entropy estimate, the t-th root of the total weight of R_t>B is
[
  q_b=\begin{cases}
  \exp(-I(\alpha\|1/2))b^{7\alpha-4},&p_b\le\alpha,\\
  L_b(0),&p_b\ge\alpha,
  \end{cases}
]
where I(a||1/2)=a log(2a)+(1−a)log(2(1−a)). The proof uses an upper binomial Chernoff bound and a single term at the critical binomial count for p_b≤α; for p_b>α the law of large numbers gives limiting tilted probability 1. The two expressions agree at the boundary. Thus the changeover occurs at b=(α/(1−α))^{1/7}≈1.0796113. At b=1, q_b≈0.96590655, slightly sharper than 29/30 used in the source. At b=ρ≈1.08628639, L_b(0)=1 and p_b≈0.640919>α, so the *whole high-date superset* has critical debt-weighted mass tending to 1. A proof charging all its high arms at this critical exponential weight cannot have a summable date budget. This does not prove that the actual much smaller Principia child sets are nonsummable.

## 5. Remaining pointwise step

The two-ended exact first-crossing budget is a positive quantitative interface with the older 7/4 forward-credit inequality. To prove Collatz one still needs a deterministic marked transport showing that every positive-integer counterexample must repeatedly incur a charge whose *actual* unsatisfied debt cannot evade the induction. Small aggregate mass of unrestricted residue words is not that transfer. A single integer is in a dyadic cylinder of mass 2^{-t} at date t, while the proved geometric tails decrease far more slowly. Keep the actual affine offset, first-contact site and source height in the proof.

Three less-obvious repo lenses:
- [Discounted cooling-credit prefix costs](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz_discounted_cooling_credit_unbounded_deficit_20261225.md): a final slope misses intermediate affine costs; this is why both clocks and actual stopping dates are retained.
- [Adaptive root rank and refill credit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/adaptive_credit_potential_20261004.md): a precision refill is not a deterministic size payment.
- [Three-bit critical flow](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_three_bits_critical_flow_20261005.md): the critical debt weight cannot simply replace the subcritical tail charge; the actual signed edge flow remains distinct.

Credit: Principia contributors for their published Lean ledger and original excursion-tail framework, [dataset revision](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) CC BY-SA 4.0. The joint-slope/debt derivation is independent; no claim of a new full Lean replay or a proof of Collatz.
