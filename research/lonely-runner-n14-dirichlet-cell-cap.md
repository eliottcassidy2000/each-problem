# An exact Dirichlet-cell estimate reduces the N14 seven-tail cap to 78,000

Let G be the six strict-good intervals for the actual speeds 1,…,6 in (0,1/2). Use the [checked resonance floor](https://github.com/eliottcassidy2000/each-problem/commit/e19c8739b5dbf4d57d9fc914422a4ef9ddbfbfcb): |G|=8/35, and the fiber overlap averaged over G is at least 23/29400 for any primitive positive (a,b) and integral phase speed d. The previous [smoothed Fourier comparison](https://github.com/eliottcassidy2000/each-problem/commit/82e46050a3e137a94d99d84fd27882738f68338f) gave a first exterior cap of 2·10^14. The following literal-cell argument gives **78,000**, without a Fourier truncation or an asymptotic passage. It is not a full seven-tail census.

## A literal-cell lower bound

Write δ=1/14, u<v for two exterior speeds and B(w)={t: ||wt||≤δ}. Choose coprime positive a,b with d=au−bv, and put ρ=|d|/u<δ. Let h_(a,b)(s) be the Haar fiber overlap for a x−b y=s modulo one, as in the resonance-floor note. Then

    |G ∩ B(u) ∩ B(v)| ≥ ∫_G h_(a,b)(dt) dt − 2ρ|G| − 6b/(7u).

Indeed split each of the six intervals from its left endpoint into full cells of length b/u plus one remainder. On a full cell [t₀,t₀+b/u] hold the slow phase s₀=dt₀ fixed by replacing y=vt with

    y_f=vt₀+(a/b)u(t−t₀),    x=ut.

The frozen chart traverses exactly one closed primitive circle in the fiber. If d≥0, then y_f−y=(d/b)(t−t₀) lies in [0,ρ]. Thus the fixed strip x∈[−δ,δ], y_f∈[−δ+ρ,δ] is sufficient for actual overlap throughout the cell, with coordinates taken modulo one. The fiber for s=dt transports into the frozen fiber by adding (s−s₀)/b to y. The symmetrically eroded strip |y|≤δ−ρ therefore transports into the sufficient fixed strip for every t in the cell. Haar measure is preserved, and the y marginal on either fiber is uniform, so erosion costs at most 2ρ in normalized mass. For d<0 reflect the y inequalities. Integrate the resulting bound over all full cells. On a remainder the missed fiber mass is at most 1/7 times its length, by the same uniform marginal. Summing all six remainders proves the inequality.

## Effective cutoff

Dirichlet's pigeonhole estimate chooses 1≤b≤207 and an integer a with |a−bv/u|≤1/208, and primitiveness follows after dividing out gcd(a,b). Positivity holds since v/u>1. Thus ρ≤1/208<δ. The following three bounds suffice for u≥78,000:

* b≤6, |d|≤52: use the checked floor 23/29400 and the actual loss 2·52|G|/u.
* b≤6, |d|≥53: integrating whole periods of h(dt) across the six intervals gives floor (|G|−6/53)/49, since the fiber mean is 1/49. The smooth-cell loss is at most 2|G|/208.
* 7≤b≤207: the checked pointwise fiber floor floor(b/7)/(7b) applies; integrate it and use loss 2|G|/208.

In each case the resulting pair overlap is strictly >6/u, as checked by the following rational inequalities (213 checks, also replayed using integer cross multiplication).

    from fractions import Fraction as F
    G = F(8,35)
    for b in range(1,208):
        c = 6 + F(6*b,7)
        if b <= 6:
            assert 78000*F(23,29400) > c + 104*G
            assert 78000*((G-F(6,53))/49 - 2*G/208) > c
        else:
            assert 78000*(G*(b//7)/(7*b) - 2*G/208) > c

Finally, if seven exterior speeds all have minimum u≥78,000, their total bad mass on G is at most |G|+6/u, by the period remainder estimate on each component. Choosing the two least speeds in the proved pair overlap subtracts strictly more than 6/u from the union bound. Hence they do not cover G. After a first exterior below the cap, the earlier six-tail recursion applies, but its cost remains to be bounded.

The [radial band-filter atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/radial-band-filter) supplies the named carrier idea. Unlike the [least-speed Fourier cluster theorem](https://github.com/eliottcassidy2000/each-problem/commit/ff41f68a4f544413065109c4861f261e6ef0d40e), this improvement uses the actual core intervals and rational comparison of individual pairs. Three archive lenses: [independent indices on the sparse-return ladder](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0) separate the fixed register from the surviving choices; [apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465) motivates counting the physical cell as well as its model image; [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) suggests charging the small-resonance and large-resonance regimes at their own scales.
