# All precision: the one-mark shadow of the stable wrap group

At modulus 3^s the eventual wrap image **seen by all one-mark Hamilton contexts** has the following additive cyclic factors (omit nonpositive exponents):
```
known even:  3^(s−v₃((2j)!/2)−v₃((j−1)!)),    j≡1 mod 3;
known odd:   3^(s−v₃((2j−1)!)−v₃((j−1)!)),    j≡2 mod 3;
combined sum of both parities: 3^(s−v₃(j!(j−1)!)), j≡2 mod 3.
```
The intersection of the two parity-visible groups consequently has order E_s·O_s/U_s using the three orders above. The sum group is not the number of observable states in the union; that count is E_s+O_s−E_s O_s/U_s. These are polynomial modules, and their algebraic conclusions beyond currently realized precisions need not assert physical coverage.

## The operator on the central-factorial tariff

The [optimal one-mark observer](https://github.com/eliottcassidy2000/each-problem/commit/4eafb7c6778b74fc7a64ec2d6986f74e3f8f0133) is equivalent to the coordinates (r−1)! Δ^r f(0). In the [central-factorial quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798345986497489), write F_j for the monic parity basis, E_j(t)=t²∏_(i=1)^(j−1)(t²−i²) or O_j(t)=t∏_(i=1)^(j−1)(t²−i²), with D_j=F_j(j). The coefficient of F_j is then read modulo 3^(s−κ_j) where κ_j=v₃(D_j(j−1)!). The normalized observation columns are lower triangular with unit diagonal and integral entries, because F_j/D_j is integer-valued and vanishes at 0,…,j−1. The quotient is L-invariant by composition of one-mark substitutions, or by the matrix below.

For the cyclic wrap L, put d_j=deg F_j. Then
```
L F_j = F_(j+1) + (j²+2 d_j)F_j + (j−1)D_j/D_(j−1) · F_(j−1)
```
omitting the last term at j=1. Indeed t²F_j=F_(j+1)+j²F_j. The centered difference term has degree d_j with leading coefficient 2d_j, shares the parity, and vanishes at 0,…,j−2; evaluate at j−1 to determine its remaining coefficient. In each 3-adic layer of the coefficient quotient keep the initial segment where κ_j<s−i, with all coefficients modulo 3. Stable dimensions on those layers give the invariant factors because the Fitting stable-image projection is exact.

Even: the lowering coefficient (j−1)(2j)(2j−1) vanishes mod3. The diagonal j²+4j is a unit only for j≡1, giving the first formula. Odd: the lowering coefficient (j−1)(2j−1)(2j−2) is nonzero only for j≡0, and is then 1. The j≡1 block is zero; the (j≡2,j+1≡0) block has all four entries 1 and stable rank one. A truncated block ending at its first position still has stable rank one. Thus exactly the j≡2 positions supply the odd stable factors.

## Forgetting parity

In the ordinary monic basis f_j=(t)_j the observable coefficient modulus is 3^(s−v₃(j!(j−1)!)), and the exact operator is
```
L f_j=f_(j+2)+(2j+1) f_(j+1)+(j²+2j) f_j+j(j−1)f_(j−1).
```
The t² term gives the top three contributions and the centered difference gives 2j f_j+j(j−1)f_(j−1), as checked by its leading term and value at j−1. Modulo 3 the only nonzero lowering is j≡2, coupling positions (j−1,j). Their diagonal block is [[0,2],[0,2]] because the upward coefficient from j−1 to j is zero. This block has one stable dimension, absent if truncated after only its first position; the other diagonals vanish. This gives the last formula, and exactness of stable image identifies it with the sum of the two visible stable groups.

At modulus 27 the resulting groups have exponents [3], [2], and [3,1], and the intersection has order 3. The general theorem explains the explicitly [invisible even factor at 27](https://github.com/eliottcassidy2000/each-problem/commit/8118e5ad004e3cac61e621cc54948a70b1bf5caa). Compared to the [unobserved stable group](https://github.com/eliottcassidy2000/each-problem/commit/1f402aa31c98cfa8824e2c0bdd7159af030cd045), the visible exponent subtracts exactly v₃((j−1)!) at the matching positions: v₃((6m+2)!/2)=2m+v₃((2m)!), and v₃((6m+3)!)=2m+1+v₃((2m+1)!).

Independent elimination: span the evaluation module by monomials below the first D with 3^s|D!, iterate L to stable cardinality, apply the finite-difference observations and eliminate again. All three elementary-divisor lists agree through s=7.

Three archive lenses: [Euclidean–Newton resonance](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-3170-five-step-prime-resonance-euclidean-newton-holotopy.md) moves the computation to the basis where factorial walls are visible; [maximal-delay forced chain](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/riemann-collatz-maximal-delay-forced-chain-and-18-state-resonance.md) separates a short block recurrence from its actual output; [three-hole pressure periods](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/nemenyi-three-hole-pressure-period-rank.md) distinguishes an individual read from the sum and intersection of observed groups.
