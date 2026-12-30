# Cubic coefficient deficit: explicit positive witnesses or a bounded-variable kernel

Following the coefficient-budget shell https://github.com/eliottcassidy2000/each-problem/commit/b30e8b332d25e0d595431d8e96258015e0a79909 and the signed functional-graph reduction, here is an all-deficit kernel. It is a true equivalence of rational-point existence after deleting variables, not merely a census. It does not decide the remaining kernel for unbounded deficit.

Let p be an affine integer polynomial of total degree <=3 with nonzero constant, normalized to C>0, coefficient l1 norm S, and r active variables. If some active variable has individual degree one, the sign-grid compiler already finds height <=S; if C=0 the origin suffices. Otherwise select for each active variable i a distinct nonconstant monomial that contains x_i to exponent >=2. Such monomials are necessarily distinct. Set delta=S-C-r>=0.

Mark as exceptional the variables occurring in any unselected nonconstant monomial or any selected monomial with coefficient of magnitude >1. Each such term costs at least one unit of delta, so the number e of exceptional vertices is <=3delta. Every clean source has exactly one selected unit monomial, one of +/-x_i^2, +/-x_i^3 or +/-x_i^2 x_j. It occurs in no extra or large-coefficient monomial. Exceptional sources may have a selected unit edge to a clean target; keep all such clean targets as protected boundary vertices, b<=e. This protection is essential: ignoring those incoming edges would make a four-square compression incorrect.

## First exact shortcut

If two clean sources form i->j->k with all three labels distinct (k can be exceptional), take x_i=1, x_j=-C/c_i where c_i is the unit coefficient on i->j, and set all other variables including k to zero. Only the i-term survives besides the constant. In particular the witness has height <=max(1,S). Every term with exceptional source vanishes (it contains that source squared), and unselected terms use only exceptional variables. If this shortcut fails, the clean components are:
- isolated pure square or cube sinks;
- a pure clean sink with directed leaves pointing into it (square or cube sink);
- isolated reciprocal clean pairs;
- clean leaves pointing directly to exceptional vertices.

Indeed a clean predecessor of a leaf pointing to an exceptional vertex, a reciprocal pair, or a leaf pointing to another clean vertex would create the forbidden length-two path, except for the reciprocal pair's own return. This classification concerns selected clean arcs; incoming exceptional-source arcs are recorded by protected boundary marks.

## Exact compression and elementary witness shortcuts

All unprotected leaves entering one target, of the same unit sign, occur nowhere except their own x_i^2 times that target. Their total contribution depends on the sum of their squares. By Lagrange's four-square theorem, every nonnegative rational can be represented as four rational squares (write it as A/B, represent AB as four integer squares, divide each coordinate by B). Thus each group of >=4 same-sign leaves can be replaced by four actual surviving variables, and the others deleted. Preserve every protected leaf separately. Both directions are exact: compress a given original point via the four squares, and extend a reduced point with zeros. Similarly compress unprotected isolated positive square sinks and negative square sinks separately to at most four of each.

Call a clean component anchored if it contains a protected boundary vertex. The number of anchored components is at most b, and after four-square leaf compression each anchored star uses at most 9 unprotected vertices plus its protected vertices. Anchored reciprocal pairs and isolated sinks fit the same bound. Unprotected leaves pointing to exceptional targets need only 8e slots (four per sign per target), in addition to the protected leaves.

For unanchored non-square-only components there are three explicit shortcuts, because setting all exceptional sources zero kills all their terms.

1. At least four clean cube sinks (including cube stars): set all leaves zero and use the four sinks, absorbing individual unit signs. Every rational T is the sum of four rational cubes, via (u+1)^3+(u-1)^3+(-u)^3+(-u)^3=6u with u=T/6. Take T=-C.
2. At least four disjoint clean reciprocal pairs: in each pair choose its two coordinates equal to signed copies of t so that the two monomials sum to 2t^3. This is always possible since independently changing the signs of the two coordinates changes the two unit coefficients (the other variable is squared). Use the four-cube identity with T=-C/2.
3. At least four distinct clean square-sink stars, each with at least one leaf: activate four sinks at the sign making one chosen leaf term negative, set all other leaves zero, and write the total as C+sum_i b_i-sum_i x_i^2, b_i=+/-1. If C+sum b_i>=0, use integer four squares to cancel it, with coordinates bounded by sqrt(C+4). If it is negative there are at least C negative sink coefficients; activate precisely C of those sinks at 1 with all leaves zero.

All three shortcuts provide rational witnesses of height <=S+12: the cube identities have reduced denominator at most 12, numerator at most C+12; the square identity needs only integer square roots from a bounded four-square search. They require no external q. They also apply safely to anchored components if chosen, but we only need them in the unanchored ones.

## Bound

If none of the shortcuts apply, retain at most three unanchored cube sinks/stars, three unanchored square stars with leaves, three unanchored reciprocal pairs, and at most eight unanchored isolated square sinks. After compression these occupy at most 3*9+3*9+3*2+8=68 vertices. The exceptional vertices occupy e; leaves to exceptionals occupy <=8e unprotected slots; anchored components occupy <=9b unprotected slots; all protected vertices together occupy b. Hence in the remaining polynomial the total number of active variables is at most

    9e+10b+68 <= 57delta+68.

All coefficients are preserved (except terms deleted by setting the discarded leaf/square variables to zero), so the reduced coefficient l1 norm is no greater than S. The reduced polynomial has a rational zero iff the original does, and any reduced rational witness extends with identical height (plus height-one zero coordinates). The actual compression can be carried out by bounded graph scans and deterministic variable selection; no search for a rational point is needed. The four-square theorem proves the forward equivalence, rather than a requirement to compute original unknown coordinates.

Consequently to bound heights it suffices to treat this bounded-variable kernel when delta is fixed, together with the explicit linear and cube/square shortcuts. Fixed dimension alone is NOT known to give primitive-recursive cubic solubility: the smooth plane cubic issue already occurs at fixed dimension. The result isolates the coefficient-deficit coupling, not a solution of the full Laver bound. For the easy cube/square shortcuts the height <=S+12 is explicit but does not follow from q(S+5)>=S+5 alone; the exact strict Laver comparison for this subcase requires an additional lower bound on q. The genuine compression has no hidden height penalty.

## Sharper kernel after peer comparison (same day)

The group discussion supplied stronger two-component identities, which can be applied even to anchored clean components: set every exceptional source to zero, killing each exceptional selected term even when it targets a clean variable. For two distinct clean reciprocal pairs normalize both to xy(x+y) by sign changes of the two variables. The exact identity f(u,1)+f(u,-1)=2u realizes -C with u=-C/2. For two distinct clean pure-sink stars each with at least one clean leaf, choose one sink sign to make its chosen leaf coefficient +1 and the other -1. The total is C+e_1+e_2+a^2-b^2, e_i=+/-1 (whether their pure sink is square or cube). Use a=(K+1)/2,b=(K-1)/2 with K=-(C+e_1+e_2), giving height <=C+3. Four clean cube sinks (pure or star) use the earlier four-cube identity, with height <=max(6,C+6)<=S+2 since at least four nonconstant coefficients occur. Every shortcut is thus height <=S+2, within q(S+5) whenever defined.

If the shortcuts fail, there is at most ONE clean pure-sink star with leaves, ONE clean reciprocal pair, and THREE clean cube sinks, globally (not just unanchored). The earlier protection rule remains important. Preserve all b<=e clean targets of selected exceptional-source arrows, including a target that is itself a leaf. Compress *only* unprotected source leaves by sign and target, and unprotected isolated square sinks by sign. The exceptional and protected vertices occupy e+b; leaves into exceptional targets at most 8e unprotected; the single star at most 9 unprotected; the single reciprocal pair at most 2; cube sinks at most 3; isolated square sinks at most 8. There is no extra cost for an anchored component: its protected vertices are counted once and each of its retained other vertices belongs to one of the same global component counts. Hence the sharper exact bound is

    e+b+8e+9+2+3+8 <= 30delta+22.

This proof makes explicit the incoming exceptional-port guard when applying the tighter group construction, and preserves witnesses on zero-padding. It yields equivalence to a cubic on at most 52 variables for delta=1. For delta=0, the sharper functional-digraph classification in https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079 still gives the complete answer, not just a bound. A fixed-size kernel is not a rational-point decision for that kernel.
