# A maximally exposed flipped arc detects spanning odd cycles modulo eight

Source: [March 14 S68](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The reported triangle/pentagon coupling at five vertices is the first instance of an all-order formula.

Let T have u→v, v→R and R→u, with all internal arcs of R unrestricted, |R|=r. This is exactly the arc geometry in which a flip destroys the maximum r directed triangles (up to converse). After flipping u→v the tournament is the ordered join v→R→u, so H'=H(R). A path not using u→v already existed in the flipped tournament. Every path using u→v consists of a directed Hamilton path on a subset S of R, the adjacent pair u,v, and a Hamilton path on R∖S. Empty paths count once. Thus Δ=H−H'=Σ_S H(R[S])H(R[R∖S]).

Using the odd-cycle packing formula, expand both factors and fix the union P of the two packs. If it has j cycles covering q vertices, each cycle chooses its shore independently, all r−q uncovered labels choose theirs independently, and the cycle weights contribute one further factor 2^j. Therefore

    Δ = Σ_{P} 2^(r−q(P)+2j(P)).

For r≥3 all terms vanish modulo eight except a single spanning odd cycle, which contributes four. In even order r this means Δ≡0 (mod 8); in odd order r, Δ≡4 C_r(R) (mod 8), with C_r the number of directed spanning cycles. At r=3 the exact answer is Δ=8 for a transitive residual triangle and 12 for a cyclic one. At r=4 it is 16+8 C_3(R), hence 16,24,32. The order-six observed change ten must therefore come from a nonmaximal triangle flip. An integer version at every power of two retains exactly packs with r−q+2j below the precision: near-spanning small packs, not simply low-degree cycle statistics.

Archive roots: S58 odd-packing pressure, S60 marked derivative, S68 near-diagonal flip coupling. Like Shannon S278's named-endpoint sector expansion, fixing the active support first eliminates the outside allocation exactly. This is a statement about one fully exposed seam, not about arbitrary arc reversals or all Chan–Pak targets.
