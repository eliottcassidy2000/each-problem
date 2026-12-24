# S6366: Sharp square-root prefactor in the carry pigeonhole budget

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/amm12592_collatz_carry_guard_20261130/README.md), pinned 2026-11-30.

Status: exact theorem in the stated model.

Let L words have m odd symbols, with a fixed prefix of odd weight a. The source proves that a same-weight endpoint collision follows if binom(L,m)>3^(a+m). We sharpen the threshold of that particular pigeonhole argument, not the true minimal collision length.

Define B_L=max_m binom(L,m)/3^m. The identity binom(L,m)/3^m=(4/3)^L Pr(Bin(L,1/4)=m) makes the exact maximizing index floor((L+1)/4), with the adjacent tied index when (L+1)/4 is integral. Stirling at the mode gives B_L=(4/3)^L sqrt(8/(3 pi L))(1+O(1/L)). Thus the first L satisfying B_L>3^a is
L=(a log 3 + (1/2)log(a+1))/log(4/3)+O(1).
Indeed substitution gives log B_L-a log3 equal to a bounded additive constant plus the displacement times log(4/3); the mode ratio is nondecreasing as L increases by the binomial recurrence. The lower direction applies to this cardinality certificate only; smaller carry collisions can occur. The affine ternary guard remains mandatory. This makes the finite budget analogous to the marked binomial transport in Gauss's S290: local maxima require the width of the binomial shell in addition to its total mass.
