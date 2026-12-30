# Physical Collatz source coverage: exact quadratic defect at small source fraction

This applies the [sharp inverse gain tail](https://github.com/eliottcassidy2000/proven-conjectures/commit/5a499fecd0cd26936d8f0b6843ecf57239b1973d) to an actual integer source-target population. The needed all-time transfer is Weaver, [The first meeting with a smaller Collatz orbit](https://rstation.ai/problems/collatz/papers/178/v1), §2 (named external theorem, not independently re-proved). No assumption of eventual convergence.

For the shortcut T let u(q) be the least positive start whose trajectory ever visits q, allowing time zero. For 0≤ε≤1 define the physical coverage function
    F_Y(ε) = #(q in [1,Y]: u(q)≤ε Y)/Y.
It counts targets reached by some start from the initial ε fraction of the height range, at unrestricted visiting time and with no cap on intermediate heights.

**Theorem.** As Y→∞, uniformly for ε∈[0,1],
    F_Y(ε) → F(ε) = ∫ min(1,εG(v)) dπ(v).
In particular F is increasing, concave, with right derivative at zero m=∫G. Its tangent defect has exact small-ε order
    c ε² ≤ mε−F(ε) ≤ ε²       (0<ε≤1).
The sharp gain-tail theorem therefore gives a nonzero quadratic coverage deficit; it does not determine its coefficient.

## Finite clock and all-time transfer
Restrict incoming words to reverse shortcut length≤J and write u_J,G_J for the finite minima and gains. On each residue class modulo 3^J, for sufficiently large target q the least ancestor is affine q/G_J−c_J (minimize slope first, then intercept). The cutoff u_J(q)≤εY takes the target up to min(Y, G_J εY+G_J c_J), up to the finitely many initial exceptions. On each class the progression count has bounded rounding error, uniformly over ε. Summing the fixed number of classes shows uniform convergence to ∫min(1,εG_J)dπ at fixed J.

If the finite and true cutoff tests differ, then u(q)≤ε Y≤Y and the first visit from this least source to q occurs after J. Every vertex along that path is ≥u(q), since a smaller intermediate vertex would itself be a smaller source. Hence the missed-long-arrival bound in Weaver §2 applies with these targets and sources both through Y. The limsup normalized error is O(ρ^J), independent of ε. Meanwhile G_J↑G almost everywhere, and
  sup_(ε∈[0,1]) |min(1,εG)−min(1,εG_J)| ≤ min(1,G−G_J)
tends to zero in mean by bounded convergence (G finite almost surely). Let J→∞ after Y→∞. This proves uniformity rather than simply fixed-ε convergence.

## Tangent defect and the remaining constant
For t≥1 put ̅F_G(t)=π(G>t). Layer cake yields
    mε−F(ε)=ε∫_(1/ε)^∞ ̅F_G(t) dt.
The sharp tail bounds c/t² ≤ ̅F_G(t) ≤ 1/t² therefore imply the claimed exact quadratic scale (and finite m). The same algebra gives:
    lim_(t→∞) t² ̅F_G(t)=C
if and only if
    lim_(ε↓0) (mε−F(ε))/ε²=C.
Forward direction follows by integrating the asymptotic; conversely let R(t)=∫_t^∞ ̅F_G≈C/t. For any a>1,
    [R(t)−R(at)]/((a−1)t) ≤ ̅F_G(t)
    ≤ [R(t/a)−R(t)]/(t−t/a).
Multiplying by t² bounds liminf and limsup by C/a and Ca; let a↓1. This provides an observable discrete-to-continuous definition of the still-unknown tail coefficient, without assuming it exists.

For illustration only, insert the owner's proposed epsilon≈0.00306086045: ε²≈9.368866694·10^-6. The cited paper's enclosure m∈[1.562910513896,1.632124257924] gives F(ε) between about .00477448 and .00499571 (rough outward bounds). The absolute tangent defect is ≤9.37·10^-6 and at least an absolute positive constant times ε². This is an epsilon-scale calibration in the actual Collatz source-target population, not a proof of Hardy's circle conjecture or of a special transcendental identity.

The existence of a sparse nontrivial component is compatible with this entire law. In particular uniformity in fixed source fraction does not imply pointwise meeting for every seed, nor uniform control at ε=1/Y. The latter shrinking-source regime must not be inferred from the two-limit density theorem.
