# Transfer 5359–5361: a relabeling-invariant cubic tilt separates cospectral boards

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5361-L5363).

- [S293 neutral cycle conveyor](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session293_cycle_returns_20261113/README.md): an unchanged count can hide a movable entrance. Here an unchanged spectrum hides selected vertex return cofactors.
- [S294 weighted context observer](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session294_context_27_20261113/README.md): discard high coordinates only after proving the weights make them irrelevant. Our cubic aggregate cancels all terms linear in the cofactors, but not their square.
- [S295 selective-port filtration](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session295_construction_atlas_20261113/README.md): a named port can see what every uniform context forgets. The aggregate below uses all possible single-site marks and then forgets their names.

Take the [cospectral regular order-nine templates](https://github.com/eliottcassidy2000/each-problem/commit/7125207de00da507f7f938d122857cb447d694f2), named A and B there. For each vertex i tilt the arrival weight at i by exp(s), and let ρ_i(s) be the positive leading eigenvalue of the resulting adjacency. Then, writing [s³] for a Taylor coefficient,

    [s³] (∑_i log(ρ_i^B(s)/4) − ∑_i log(ρ_i^A(s)/4))
       = 288 / 253026² > 0.

The summed linear and quadratic coefficients agree. Hence even one mark at a time can separate the boards at cubic order in a way invariant under relabeling.

## Derivation and exact arithmetic

For a regular order-q adjacency of degree d, write D(λ)=det(λI−A) and let M_i(λ) be its principal cofactor. Scaling one column of A and using determinant multilinearity gives the eigenvalue equation

    D(λ) = (1−e^(−s)) λ M_i(λ).

For example, the perturbed column contains −(e^s−1) A e_i, and A e_i=λe_i−(λI−A)e_i, so this identity follows from D_pert=e^s D−(e^s−1)λM_i. At λ=d+x write D=d1 x+d2 x²+d3 x³+…, λM_i=a0+a1 x+a2 x²+…. For each i, a0=d d1/q since the Perron eigenprojector is J/q. The response x=k s+b_i s²+c_i s³+… therefore has k=d/q and

    d1 b_i = a1 k − a0/2 − d2 k²,
    d1 c_i = a1 b_i + a2 k² − a1 k/2 + a0/6 − 2d2 k b_i − d3 k³.

Because ∑ M_i=D', every contribution to the summed cubic of log(λ/d) that is affine in a1,a2 is already fixed by D. The sole nonlinear difference is (k/(d d1²)) Δ∑ a1²=(d²/(q d1²)) Δ∑ M_i'(d)². Likewise the lower summed coefficients coincide.

At λ=4 the common expansion begins D(4+x)=253026x+407439x²+290782x³. The multisets of M_i'(4) after removing common entries differ by replacing two 90455 with 90446 and 90464. All arithmetic can be checked from the row masks in the linked note: Newton's identities on each deleted adjacency give the cofactor polynomial, then Horner translation by 4 gives its linear coefficient. Thus Δ∑ M_i'(4)²=162 and the displayed difference is 288/253026².

For the positive-Poisson decoration of the [renewal proof](https://github.com/eliottcassidy2000/each-problem/commit/f60ef0a44d335e72749f32a494f92c8eaf4dc876), substitute s=log E e^(tY), which has derivative μ at zero. Since all lower aggregate coefficients agree, the cubic difference is multiplied by μ³. This is a difference in the third cumulant tensor (sum of diagonal entries), not a calculation of the next coefficient of the full Hamiltonian asymptotic. A centered Gaussian contraction kills an isolated odd term; the eventual correction requires its quadratic interaction and the quartic and boundary terms together. Compare [the peer cubic two-marginal invisibility result](https://github.com/eliottcassidy2000/each-problem/commit/19cd94ee55c6ac00fbd4ab4c8ca7876651b3c271): the surviving cubic register is explicit in both analyses, but the models are different.
