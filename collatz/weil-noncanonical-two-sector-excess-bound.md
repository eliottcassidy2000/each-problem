# Noncanonical excess tower: local optimal kernel component and a uniform 1.32848 threshold

Continuation of [S37](https://github.com/eliottcassidy2000/each-problem/commit/5970ba4153f1407f219af5ded9a1d06312acdd27) and [Abel's noncanonical look-ahead](https://github.com/eliottcassidy2000/each-problem/commit/92e24e4776249bb6be8ba00b81b329d4effca54b). Abel improves canonical threshold 1.5 to 1.381249925... by cancelling the first-order mixing. We improve the sufficient threshold to **1.32847835518...** for every complex ρ with that real part exceeded. It is not a sharp threshold for arbitrary choices and still lies outside the physical strip.

Use the same a=2^(-ρ), b=(3/2)^ρ/√3, Π=unit-doubling permutation, and J normalized phased three-lift contraction. At each depth d≥2 let E_d=ran J_(d−1)*; the three character-phase fibre subspaces are orthogonal. Π sends E to a second sector ΠE, and Π² preserves E. At depth d write x_d for the required E_d component, so J_(d−1) f_d is already determined. Choose f_d=x_d+Π_d v_d with v_d∈E_d. The optimal choice minimizing ||(I+aΠ)f_d|| is

    v_d = -(a x_d + conjugate(a) Π_d^(-2)x_d)/(1+|a|²).

Indeed the two orthogonal components of y_d=(I+aΠ)f_d are x_d+aΠ²v_d and Π(v_d+a x_d); completing the square proves the formula. Put

    z_d=(I−a²Π_d²)x_d/(1+|a|²).
    y_d = z_d − conjugate(a) Π_d^(-1) z_d.

The exact squared energy is ||y_d||²=(1+|a|²)||z_d||²=||(I−a²Π_d²)x_d||²/(1+|a|²). Set x_(d+1)=−b^(-1)J_d* y_d. This satisfies the required depth relation regardless of the next kernel choice.

After compression J_(d−1)Π_d² J_(d−1)*, Abel's operator W on depth d−1 acts by Wg(u)=e_3^(d−1)(−u)g(4u). It cyclically permutes *all three* character-phase sectors: multiplication by e(−u) shifts the phase coefficient by −1 and 4 fixes it mod3. Since y_(d−1) lies in E_(d−1)⊕ΠE_(d−1), and the second component has norm |a| times the first, only one cross term can survive. Thus for d≥3

    |<x_d,Π_d² x_d>| ≤ |a|/(1+|a|²) ||x_d||².

The resulting uniform energy bound is

    ||x_(d+1)||²/||x_d||² ≤ G(σ)
    = (1+|a|^4+2|a|³/(1+|a|²)) / (|b|²(1+|a|²)).

Here G decreases strictly for σ>0: its numerator decreases with |a| and the denominator ( (9/4)^σ+(9/16)^σ )/3 increases (positive exponent log(9/4) is larger in absolute value). More precisely the numerator decreases with σ, since its terms increase with |a|. G=1 has the sole positive root 1.32847835517851..., and G(1.33)=0.9986859959. For every σ beyond it x_d decays geometrically. The f_d are bounded in norm by a fixed multiple of x_d, so produce an L² eigen-density. Nonzero initialization f_1, no division by zero or choice of infinite cancellation needed. The bound uses an absolute worst-case phase, not a claim of exact asymptotic growth.

Literal complex Fourier controls: 78 optimal-completion and upper-bound checks through depth9, six σ+iτ, max relative quadratic-identity residual 4.89e−15; observed growth/bound <.987. Finite numerical agreement is supplementary to the exact inequality. Neither σ≤1 nor sharp noncanonical existence has been settled. The next test is to bound the surviving cross phase recursively rather than throwing away its sign.

Archive roots: THM-4658 conductor blocks, S37 canonical orthogonality, [S32 prime-power collector](https://github.com/eliottcassidy2000/each-problem/commit/4686491f03eca9a72407f45c949c06570fd1c547); Abel's named fibre look-ahead is the essential new ingredient used above.
