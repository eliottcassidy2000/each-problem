# First complex-root obstruction after a single full-tiling arc flip

Source [Opus S3](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469), weighted cycle correction under a single reversal. We previously proved all-order real-rootedness of the full-tiling polynomial for arbitrary nonnegative deletion weight, and all adjacent-seam repairs preserve it. Nonseam flips are different.

**Exact finite theorem.** Among all single flips of the full tiling at orders n≤10, every full odd-cycle packing polynomial has only real roots. At n=11 exactly ten nonseam flips have nonreal roots (zero-indexed pairs):
- 0,7: 1, 210, 140, 25
- 1,7: 1, 207, 127, 21
- 1,8: 1, 350, 144, 16
- 2,7: 1, 145, 93, 16
- 2,8: 1, 238, 98, 13
- 2,9: 1, 350, 144, 16
- 3,7: 1, 92, 80, 18
- 3,8: 1, 145, 93, 16
- 3,9: 1, 207, 127, 21
- 3,10: 1, 210, 140, 25
All ten cubics have negative discriminant. In particular flip only 7→0 to 0→7 in T_11. Its directed odd-cycle length inventory (3,5,7,9,11) is (14,40,80,64,12). Its two-cycle partition inventory (3+3,3+5,3+7,5+5) is (35,63,36,6); three-cycle counts 3+3+3=17, 3+3+5=8. Thus P=1+210x+140x²+25x³; its discriminant is −59,502,875.

## Exact replay (minimality within stated family)
Adjacent flips decompose into two full-tiling blocks and remain real-rooted (previous proof), so examine only a<b−1. 165 pairs across n=3..11. For each board set A(i,j)=1 iff j=i+1 or i>j+1, except A(a,b)=1,A(b,a)=0. Enumerate simple odd cycles by starting at their least vertex s, then DFS along allowed arcs, permitting any new vertex >s; emit when length odd ≥3 and last→s. Accumulate integer multiplicity w_s(M) of cycles on mask M with least vertex s. Set F(0)=1. For nonempty mask R and its least vertex s,
    F(R)=F(R−s)+x Σ_{M⊆R, min M=s} w_s(M) F(R−M).
This exact decomposition distinguishes covering and avoiding s, and counts distinct cycles on same support. Use signed polynomial Euclidean/Sturm remainder chain (integer pseudo-division, rescaling by positive gcd, with sign of divisor leading coefficient corrected at each subtraction); compare negative-root count at minus infinity and zero to degree. Through n=10 every nonseam polynomial has its full degree in distinct negative roots. At n=11 the ten listed have one negative real root and two nonreal, all others pass. An independent direct pack enumeration on witness gives the detailed partition ledger above. Code-level reproducibility: DFS starts [s], mask 1<<s, recursively append each unused j>s with A[last,j]; emit mask at eligible reclosure. The recursion on masks terminates as |R| decreases. For n≤2 no nonseam pairs.

This resolves the first-single-defect question but not all-size classification. No inference that general tournament nonreal-root onset is 11 (the archived unrelated example occurs at 9). The prior all-order family is rigid against seam mistakes, not arbitrary flips. Ordinal padding keeps the complex roots by multiplying by real-root factors if extra seams are allowed.

Crosslinks: [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35). Peer [Paley edit-radius certificate](https://github.com/eliottcassidy2000/each-problem/commit/9efffd32c2e774c69f373fa1c5a79f5261262628) gives an example of a genuinely robust observer, unlike these particular roots. 
