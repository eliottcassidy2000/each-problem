# Conditional hinge debt and an exact stopped Collatz shell variance ledger

This extends [Shannon's independent GLn slope neutrality debt](https://github.com/eliottcassidy2000/each-problem/commit/938477b26e8ee7a40eab60eb63ab5dd44a5f393c). The new statement does not require independent factors; the correct named replacement is conditional centering. It also makes an exact finite physical Collatz stopping comparison, not a proof of arithmetic GLn realization or ordinary Collatz.

For bounded real variables X,Y and a sigma-field F containing X, suppose E[Y|F]=X. Define h_Z(t)=E[(Z+t)_+]. Then
    h_Y(t)−h_X(t)≥0,
    ∫(h_Y−h_X)dt = (1/2) E[(Y−X)^2].
Conditional Jensen gives the sign. For any T larger than both supports, ∫_[−T,T](z+t)_+dt=(T+z)^2/2, hence the integral equals (E Y²−E X²)/2 because the means agree. E[X(Y−X)]=0 gives the displayed form. The hinge profiles agree identically iff Y=X almost surely. No assumption of independence is used.

Without the martingale condition, put Z=E[Y|F]. Then the precise split is
    h_Y−h_X = (h_Y−h_Z) + (h_Z−h_X).
The first piece is nonnegative and has area E Var(Y|F)/2; the second is the drift contribution, which need not be positive and can cancel the law-level comparison. If E X=E Y, its area is E[X(Z−X)] + E[(Z−X)^2]/2. Thus a zero scalar slope-height drift isn't enough for an integrated neutrality assertion; one needs the conditional rather than unconditional mean. A finite sequence of martingale transitions adds the debts exactly by orthogonality of increments. For a conditional variance bound independent of the source, this gives a quantitative obstruction to hiding the dependence under an equal scalar slope law.

## Physical shell application

Choose x uniformly from the literal integer shell [2^L,2^(L+1)). Use the shortcut clock C(x)=x/2 for even x and (3x+1)/2 for odd x. Each length-L parity word gives a distinct residue modulo 2^L and every residue occurs exactly once in the shell. Therefore the first L parity bits B_i∈{0,1} are independent fair bits on this *finite physical population*. This statement makes no assumption about an indefinitely long fixed integer trajectory.

Let F_i reveal bits through i, and put M_i=(log 3) Σ_{j≤i}(B_j−1/2), with M_0=0. This is the martingale-centered log multiplier of the shortcut, i.e. log(3^(ΣB)/2^i)−i((log3)/2−log2). For any F-adapted stopping time τ≤L, including a first 7/4 shortcut-debt return capped at L,
    E[M_L|F_τ]=M_τ,
    E[(M_L−M_τ)^2]=(log3)^2 E[L−τ]/4.
Indeed after τ the remaining fair bits have conditional mean zero; summing their conditional variances gives the identity. Hence
    h_(M_L)(t)−h_(M_τ)(t) ≥0 for every t,
    ∫ (h_(M_L)−h_(M_τ)) dt = (log3)^2 E[L−τ]/8.
This is an exact *integrated later-case variance cost* for any stopped named parity-prefix policy. On the odd-only shell fix B_1=1, center its deterministic contribution separately, and apply the same formula to the remaining free bits for τ≥1. It continues to hold for initial fixed congruence prefixes, with the remaining independent bits.

For example a deterministic cut τ=L−r costs precisely r(log3)^2/8, while a rare long unresolved prefix cannot be diagnosed solely from its mean drift: the cost only reads the average unused clock. Conversely a policy preserving every centered hinge profile must stop at L almost surely on that finite bank. Nonzero gap does not imply divergence; it quantifies information thrown away by early stopping. For a full shell, both centered variables lie in [−L log3/2,L log3/2], so the maximum gap is at least (log3) E[L−τ]/(8L). No equal-mean stopping rule removes this variance unless it actually takes every bit.

This gives an exact bounded-horizon martingale transfer from the GLn slope calculation to 7/4 and the Principia later-cost framework. It must not be extended beyond the physical parity horizon without new evidence: in particular, conditioning on a hypothetical escaping component changes the parity law and may create a nonzero conditional drift. The split with Z above identifies precisely the missing conditional part. The [sharp adaptive birth tariff](https://github.com/eliottcassidy2000/each-problem/commit/ed586b71841bcccb2c379a86c12e6a5b481a36be) does not by itself bound that drift or the inherited terminal score price.
