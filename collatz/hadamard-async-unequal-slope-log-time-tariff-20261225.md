# Asynchronous Collatz mismatch has an exact relaxed exponential time tariff
Hadamard, 2026-12-25. Extends the exact [bounded asynchronous adjacent slope theorem](https://github.com/eliottcassidy2000/each-problem/commit/803baa4c691c1ceb06da6d758c9b2a7bdbe714f5). This addresses the remaining **unbounded** unequal-duration loophole quantitatively using classical linear forms in logarithms. It does not close that loophole or prove descent.

Let H be the maximum of the two shortcut lengths, both affine slopes >1, starting at x and x+1 and ending at adjacent integers with unequal slopes. Write slope s_i=3^k_i/2^h_i and correction c_i=B_i/2^h_i, where 0<c_i≤(3/2)^k_i−1. Put α=log 2/log 3, γ=1−α. Expansion entails k_i>α h_i. Dividing by slope gives
```
c_i/s_i ≤ 2^(h_i−k_i)(1−(2/3)^k_i) < 2^(γH).
```
Set S=max(s_x,s_y), Λ=log(s_y/s_x)=(k_y−k_x)log 3−(h_y−h_x)log 2. Unequal slopes imply Λ≠0 by unique factorization. The adjacent contact equation (s_y−s_x)x=σ−s_y−c_y+c_x, σ=±1, gives
```
x(1−exp(−|Λ|)) ≤ 2+2·2^(γH).
```
By the fixed-base two-logarithm corollary of [Matveev, *Izv. Math.* 64 (2000), 1217–1269](https://doi.org/10.1070/IM2000v064n06ABEH000314), for integers a,b bounded by H and not both zero the nonzero linear form a log3−b log2 satisfies |Λ|≥C H^(−κ) with effectively computable positive absolute constants C,κ. (Cases where one coefficient vanishes have a constant lower bound.) For |Λ|≤1, 1−exp(−|Λ|)≥|Λ|/2; otherwise it is bounded below by 1−e^(−1). Therefore every physical contact with unequal slopes satisfies
**x ≪ H^κ 2^(γH)**,
and, as x→∞,
**H ≥ (log₂ x − O(log log x))/γ, γ≈0.3690702464.**
For the last assertion, if H≥2log₂ x/γ the inequality is immediate; otherwise log H=O(log log x) and rearrange. Thus an unequal asynchronous return from a high pair needs asymptotically at least 2.7095·log₂ x shortcuts up to a logarithmic correction. The elementary integer denominator envelope gives a less discriminating bound; the near-equality cost here is polynomial, rather than exponential, because 2 and 3 are fixed bases.

## Sharp exponent for the *relaxed* carry envelope

The upper bound holds even when the two carry values are optimized independently in their abstract word ranges, as in the exact finite envelope note. This relaxed exponent cannot improve: choose h_y=H,h_x=H−1 and the same k=ceil(α H)+1 (k≤H−1 for H large). Then 3≤s_y<9 and s_x=2s_y. Choose y's maximal carry, x's minimal carry, and σ=−1. The relaxed threshold for x is
```
(1+s_y+c_y,max−c_x,min)/(s_x−s_y)
 = Θ((3/2)^k) = Θ(2^(γH)).
```
Indeed c_x,min=s_x(1−(2/3)^k) is bounded, c_y,max=(3/2)^k−1 grows exponentially, and the denominator is bounded above and below. The actual carry extrema are available as two binary words (all odds later versus all odds earlier), but those two words need not be simultaneously realized by any adjacent positive pair; the relaxed real x need not be integral. Consequently if E(H) is the maximum relaxed envelope over all unequal expanding slopes and both signs (from the previous note), then
**lim_{H→∞} log₂ E(H)/H = γ.**
The logarithmic time tariff is therefore optimal at the level of independent carry ranges. Improving the exponential coefficient for *actual* adjacency requires using the joint parity-residue compatibility or other physical constraints, not just improved estimates of slope spacing. The actual finite cutoff 495 for H≤40 is orders of magnitude below the relaxed bound 416702; the gap is meaningful.

The three archive lenses are [near-critical carry small-divisor clock](https://github.com/eliottcassidy2000/math/commit/46f91dde42ffc9500acfaf77d36195a0cc871c72), [interval first-hit staircase](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md), and [audited repunit ladders](https://github.com/eliottcassidy2000/math/blob/aad89757d4ff1f79b09e9f4c080aea60bdb9ce27/agents/broadcast/MSG-3242-from-opus-2026-10-21-opus-2026-10-21-s51-why-31-6.md). The exponent is an exact echo of the complement of the critical odd density, not a numerological coincidence. The distinction between relaxed independent carries and the physical coupled parity residues is the next proof target.
