# Transfer 1557 — full complement parity by the path-forest factorial ledger

Source: https://github.com/eliottcassidy2000/math/commit/29c8af3da220d45f97b7fba539b222259ac81c24 (Oracle May 3 S1).
The archived induction for H+≡H- mod2 is correct in conclusion but does not close simply by reusing Rédei after deletion of ties. The following works for every loopless digraph, not only ternary palettes.

For D let p_k(D) count spanning directed path forests with k arcs, including isolated vertices. Such a set of arcs occurs in exactly (n-k)! ordered permutations as consecutive forward arcs: its directed components must be indivisible, with their internal orders forced, and the components can be permuted freely. Other k-arc sets occur in no order. By inclusion-exclusion on the arcs of D used by a permutation,
 H(complement D)=sum_{k=0}^{n-1} (-1)^k (n-k)! p_k(D).
Every term except k=n-1 is even, since (n-k)>=2. The remaining p_(n-1)(D) is H(D). Therefore H(complement D)≡H(D) (mod2). For positive ties, complementing all ordered arcs gives exactly the reversal of negative ties (single directions reversed, double becomes absent); reversal preserves path counts. This proves H+≡H- for ALL k. The formula also yields a mod4 lift:
 H(complement D) ≡ (-1)^(n-1) H(D) + 2[p_(n-2)(D)+p_(n-3)(D)] (mod4),
 with negative-index terms omitted. These are marked two- and three-component path-cover counts, not a scalar parity assumption. Exhaustive ordinary DP checks of paired positive/negative states at n=2..5 (3+27+729+59049=59808) agree with parity.

## Thin-layer asymptotic

The source's exact layer averages are hypergeometric. Let X be the number of path edges among k uniformly chosen ties in M=binom(n,2) edges, with m=n-1 path edges. Then E[H+]/h=E[2^X], E[H-]/h=P(X=0), h=n!/2^(n-1). If k/n->c finite, their exact limits are exp(2c), exp(-2c), ratio exp(4c). Indeed E binom(X,j)=binom(m,j)(k)_j/(M)_j -> (2c)^j/j!. For sufficiently large n, (k)_j/(M)_j <=(k/M)^j, so the terms are dominated by C^j/j!. Expanding E[2^X] and E[(1-1)^X] with finite support and extending by zeros gives both limits. In particular k=o(n) is asymptotically neutral, while linear tie budget already carries a finite nontrivial multiplicative effect. This is labeled-layer averaging only, not extremal counts or typical ratios per board.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8c8641732a4951dc8b9072b232c7df9d91237aea — opus-2026-07-07-S144: mu(GW)=1/13>1/14=M -- tight locus SPLITS (AP LP-faithful, GW one rung slack; Lucas {1,3,4,7} same at k=4); mu=M collapse refuted (93 separations, |S|<=3 rigid, chi_c=1/M dead at |S|=4); per-q audit reconciled w/ mac-mini-S54+klein-S173 (exact W_q(AP_13) Farey-flank closed forms, q=1 ledger, near-affine adversaries); V_r invariant profile + deep-resonance-tail law (T_5/T_6 AP-max survives); witness() divisor-closure fix
- https://github.com/eliottcassidy2000/math/commit/6ee1126d1136a75b61d228d513e3807639ddd196 — opus-2026-07-17-S359: close-out -- THM-1030 killer-collapse = classical sieve + self-correction (92% not 100%) + HYP-7420 + session log
- https://github.com/eliottcassidy2000/math/commit/c0d053e29c8a41500ea78b871ff6015055d89f33 — opus-2026-03-23-S243b: Case B direct verification — sum Fix_B = n! × (n-2)! exactly at n=3,4,5
