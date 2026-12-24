# The odd-Betti seesaw under ordered composition
Archive pass kind-pasteur:2026-03-09:s45. [Historical Boolean-Betti and seesaw conjectures](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md).

For a tournament with ordered SCCs T_i, let B_i(z)=Σ_(j≥1) β_j(T_i) z^(j+1) over a chosen field. Each nonempty SCC is weakly connected, so there is no reduced degree-zero term. The [GLMY join rule](https://www.math.uni-bielefeld.de/~grigor/summary.pdf#page=9) gives Σ_(j≥1) β_j(T)z^(j+1)=∏_i B_i(z). This exactly separates reducible from strong cases, in the regular path complex. A singleton or any path-acyclic factor kills all reduced homology.

Since each nonzero factor starts in degree 2 and its degree-2 coefficient is either 0 or 1 by the S50 proof, the first possible Betti entry when there are k SCCs satisfies β_(2k−1)=∏_i β₁(T_i), hence is Boolean. If all β₁(T_i)=1 then the first two offsets above this bottom degree are
`β_(2k) = Σ_i β₂(T_i),`
`β_(2k+1) = Σ_i β₃(T_i) + Σ_(i<j) β₂(T_i) β₂(T_j).`
For k=2 the full formula for β₅, allowing zero β₁ factors, is β₁(T₁)β₃(T₂)+β₂(T₁)β₂(T₂)+β₃(T₁)β₁(T₂).

Thus the archived adjacent-odd seesaw propagates through any ordered join in its *first two odd degrees*, provided both β₂=0 in each strong factor and local β₁β₃=0 are proved there. Conversely any strong counterexample with β₁=β₃=1 immediately produces reducible higher-degree counterexamples: joining k copies gives β_(2k−1)=1 and β_(2k+1)≥k. The same mechanism distinguishes the statements “first nonzero odd degree is Boolean” and “every odd degree is Boolean.” No measured correlation is needed for this implication. For the universal conjecture the decisive search is therefore on strong factors and should use regular words; apparent β₄ at Paley(7) from the old cutoff is not evidence for the regular complex, as the exact boundary replay showed.

At the chain level the historical Ω₂ formula refinements stay valid: |A₂|=binom(n,3)+2t₃, and the number of forbidden shortcut coordinates is exactly the number of directed arcs on a cyclic triangle, by reversing the shortcut. Thus dim Ω₂=binom(n,3)+2t₃−e_cyc over every coefficient field. It uses support incidence, not only t₃, consistently with the product formula retaining which SCC supplied the first nonzero degree.
