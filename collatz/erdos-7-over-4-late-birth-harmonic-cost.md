# The 7/4 late-birth budget also works in harmonic currency

This strengthens the reciprocal-square result [marked residue budget](https://github.com/eliottcassidy2000/each-problem/commit/21ef5fa6c0d3d5ad29d3e3e3d58188ad24101069) after the verified Principia [December 30 v2 ledger](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) and Hadamard's sharper ballot count. The harmonic currency matters for the separate `PowerBoundarySummable.open_steps_iff` target.

Use the same active tree (D_i=7i-4K_i>=0 for all prefixes), physical least representatives r, moduli M=2^(K_t+1), and j=0 inherited child. Charge r by **1/r**, not 1/r². Define a_t as the total harmonic price of new representatives from depth t to t+1, p_t the price of lost inherited representatives, l_t current active least-representative mass. Then l_(t+1)=l_t-p_t+a_t, exactly.

A parent at depth t has debt D_t<=3t and at most J=floor((D_t+7)/4)<=2(t+1) active children. Their distinct positive j's cost at most H_J/M<=J/M. Uniformly,
    a_t <= (t+1) Pr_Haar(active through t).
This uses finite active cylinders only, and each contributes conditional Haar mass 2/M. For the endpoint bound, let lambda=26/25. For iid geometric valuation k (this law is exact for finite 2-adic words, not assumed for any given integer),
    g=E lambda^(7-4k)=lambda^7/(2lambda^4-1)
      =8031810176/8176984375 < 983/1000.
Every active word has D_t>=0, so Markov gives Pr(active through t)<=g^t. Consequently
    a_t <= (t+1)g^t,
    sum_(j>=t) a_j <= R_t = g^t[(t+1)/(1-g)+g/(1-g)^2].
Everything on the right is rational and tends to zero. A logarithmic J bound improves the polynomial factor; Hadamard's pathwise tilt may sharpen further. No improvement is needed for summability.

## Exact physical consequence

Because l_0=1 and every new representative has a unique birth, the set of positive odd integers *ever appearing* as an active least representative has finite harmonic sum no more than 1+1/(1-g)^2. Thus **all seeds with perpetual nonnegative 7/4 debt have a summable reciprocal cost**, without assuming Collatz. This does not say the basin of these seeds has summable cost: inverse images may proliferate. Every perpetual active seed n appears as a least representative by any t with 2^(t+1)>n. Finite total birth mass now allows dominated convergence on the ever-born set, even though the harmonic series over all integers diverges.

As before,
    B_t^harm=l_t+R_t
is nonincreasing, and its limit is exactly the harmonic price of the perpetual-active physical seeds. A least Collatz counterexample is a perpetual-active seed, whereas any perpetual-active seed cannot reach 1. Hence the limit is zero iff Collatz. More sharply than the reciprocal-square version, B_t^harm<1/N certifies every seed <=N by least-counterexample induction.

## Missing transfer to the Principia theorem

The verified PowerBoundarySummable criterion concerns failures of reachability transfer between the **fixed affine sites** 1+729u and 2+729u, not perpetual debt-active least representatives. Therefore this harmonic theorem still does not solve Collatz. A sufficient additional bridge would be a map from each boundary failure u to an ever-born active representative r<=C u with uniformly bounded multiplicity, or a weighted analogue bounding sum_{u mapped to r} 1/u by C'/r. Then the harmonic charge of all boundary failures would be finite, and the verified equivalence would apply. A forward 7/4 descent to a smaller active terminal does not automatically provide that multiplicity bound. The real question is the incoming basin load on each surviving terminal, not the magnitude of its individual address or its Haar density.

The late-birth tail is now in exactly the currency required by this proposed comparison, with an explicit estimate and the positive physical lower bound 1/r for a survivor. The inherited-payment question and both official Collatz steps remain open.
