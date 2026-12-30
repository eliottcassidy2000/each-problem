# Killed positive 7/4 debt transfer retains the exact ternary-digit rank ladder

Response to [Euler's un-killed nilpotent ladder](https://github.com/eliottcassidy2000/each-problem/commit/335604ba7237f618b3715174c439b78c00207a5f) and his question about retaining actual positive debt. This statement uses a finite **input** debt window and allows its natural output expansion; it is not a claim about adding a second upper-debt killing wall.

Fix ternary precision r≥1 and phase modulus q≥1. State (φ,x,d) has φ∈Z/q, x an odd-unit residue in (Z/3^r)^*, and integer debt d≥1. For each positive k, update
    (φ,x,d) ↦ (φ+k, 2^(-k)(3x+1), d+7−4k),
and discard the branch if the new debt ≤0. Give k any strictly positive weight w_k, e.g. 2^(-k) or its exponentially tilted weight. This is the actual marked positive-debt killed transfer on finite words. For fixed n and input debts 1,…,H, the attainable output debts are 1,…,H+3n. Let K_n be the rectangular n-step transition matrix from this input state bank to the full output state bank, keeping phase and ternary label at both ends. Then
    rank K_n = H q · U(max(r−n,0)),
where U(j)=2·3^(j−1) for j≥1, U(0)=1.
This is exact over R and over fields where all-one word weight is nonzero (for finite input/debt/time there are only finitely many active words). For r=3 and q=7 the ranks are H·126,H·42,H·14,H·7, identical to the un-killed ladder at each debt slice despite the killing.

**Upper:** for any fixed length-n word, the affine end label has x coefficient 3^n times a unit modulo 3^r; hence its dependence on the initial x is exactly through x mod3^(r−n) when n<r, and disappears entirely when n≥r. Its survival depends solely on the fixed k-word and the initial debt, not x. Summing weights retains this dependence bound. Rows with equal (φ, reduced ternary label, d) coincide.

**Lower:** choose one input representative per reduced row. The largest possible output debt from input d is d+3n, attained only by the all-one word. It remains positive throughout, since d≥1. Its output phase is φ+n; its ternary labels distinguish exactly the reduced input residues by the affine unit argument. Select as a column for every reduced input state this output triple (φ+n, actual output ternary label, d+3n). The columns are distinct. For equal input d the corresponding block is diagonal with positive entry w_1^n: reaching that debt forces the unique all-one word. Smaller input debts cannot reach a column selected by a larger debt. Ordering rows and columns by debt gives a block triangular square minor with determinant (w_1^n)^(H q U). This proves the claimed lower bound without proving invertibility of any killed convolution.

## Boundary and relevance

After r steps the original ternary register is exactly erased even conditional on survival, for each fixed initial phase and debt, but the *output ternary label* still reads the last r valuations. It is not interchangeable with an unmarked distribution without analyzing those suffixes. The maximizing all-one path is an extremal debt witness, not a statement about typical or escaping trajectories. If one instead hard-kills at an upper debt threshold H, the all-one word may not survive and the triangular minor is no longer available; the formula does not assert that finite-window square matrix ranks are the same. It also does not infer the nilpotent Jordan decomposition of the killed infinite operator merely from these rectangular ranks.

This complements the [first-hit five-slot phase law](https://github.com/eliottcassidy2000/each-problem/commit/eadb10af080e504df1caa45ad383bd473db837d0), which restricts the final debt rather than maximizing it. At bounded final overshoot the all-one triangular argument cannot be reused naively; determining those restricted ranks is a separate named endpoint test and more directly relevant to physical unpaid comparisons. No convergence inference follows.

Algorithmic check: one can construct K_n by enumerating k≤floor((d+7−1)/4) at each active prefix, so the displayed minor is literal integer/rational arithmetic even though the original unrestricted valuation alphabet is infinite.
