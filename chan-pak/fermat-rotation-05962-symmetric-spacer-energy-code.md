# Symmetric physical-spacer energy is an ordered binary code, with square-root local capacity

Rotation 27 / base 1260. Source [physical radix carry](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/physical_radix_carry_20261116), VARIABLE_RADIX.md and BUDGET.md. The previous ceiling counted at most 2^ceil(t/2) symmetric spacer masks. The new fact is their exact energy order and an improved local bound independent of unused distant spacer sites.

Use t binary sites 0,...,t-1. For a reflection-symmetric mask U define

    E(U)=J(U)+[0 in U]+[t-1 in U],
    J(U)=sum_{i<j in U} K(j-i),  K(d)=2^(d-1)+[d=1].

This is the literal count loss H-E(U) in the source's balanced high palette. Assume t>=2.

**Theorem.** Order symmetric masks by their pair bits, outermost to innermost (and the central singleton last if t is odd). At the first differing *pair* bit, the mask with that bit 1 has strictly larger E, irrespective of all following bits. A last central singleton, when present, strictly increases E unless there are no selected pairs. Consequently:
- even t: every one of the 2^(t/2) symmetric masks gives a distinct count, in binary lexicographic order;
- odd t>=3: exactly 2^ceil(t/2)-1 distinct counts, with the only collision the empty mask and the center-only mask.

**Proof.** Let j and j'=t-1-j be the first differing pair. Cancel the contribution among all earlier selected outer pairs, which are common to both masks. Let ell=j'-j+1 denote the remaining interval length. The bit-1 mask already has pair self-energy K(ell-1), whereas the bit-0 mask can use at most every site in the interior of length ell-2. For length h>=1 the total full energy equals 2^h-2, by summing at each upper site; length zero has energy zero. Thus K(ell-1) exceeds the entire possible interior energy (also when ell=2). Additional energy in the bit-1 mask is nonnegative.

For any earlier selected outer pair p,t-1-p with p<j, its interaction with the candidate pair alone is

    2(K(j-p)+K(j'-p)).

Its interaction with the entire possible inner interval j+1,...,j'-1 is

    2 sum_{v=j+1}^{j'-1} 2^(v-p-1)
      =2(2^(j'-p-1)-2^(j-p)),

zero if the interior is empty. There is no adjacency surcharge in this inner interval since v-p>=2. The candidate pair contribution is strictly larger. This holds separately for every common outer pair, and contributions from any further selected inner sites of the bit-1 mask only increase its energy. The boundary charges are unchanged if j>0 and favor the bit-1 state if j=0. The first-difference strict inequality follows. For the singleton last bit, any selected earlier pair interacts positively with the center, and the singleton has zero energy when alone. This proves the exact multiplicity law. It also gives a greedy decoder of the bits from energy by comparing with the least possible energy at each candidate prefix, with no search across all masks.

## Local low-digit capacity

If E(U)<=Y and a pair is occupied, its self-energy 2^(ell-2) (or 2 when ell=2) forces ell<=log2 Y+2. Hence all selected sites lie in a central interval of length at most log2 Y+2 (aside from the center-only case). Therefore the number of distinct E<=Y is O(sqrt(Y+1)), independent of t. Conversely if 2<=Y<=2^t, choose a centered contiguous subinterval of the largest length h<=t-2 of the same parity as t with 2^h-2<=Y. All its symmetric masks satisfy the bound, encounter no physical endpoint charges, and the strict order argument applies inside it. This gives Omega(sqrtY) distinct energies uniformly for Y in that range as t grows (bounded small cases harmless). Equivalently the balanced physical palette has sharp square-root local count capacity, not just a total 2^(t/2) ceiling.

For the source's three outer states at r>=6, K=2^t, the downshifted palette is the high palette by converse, and the upshifted palette has only symmetric masks in [H-K+1,H]. Its empty mask reads H-2. A nonempty symmetric mask has decrement from H-2 equal to F+R+J; the minimum is at least 2^(floor(t/2)+1). In fact for odd t it is exactly the center-only value 2^((t+1)/2); for even t it is 3*2^(t/2)+2 from the central pair. Thus within any local window 1<<Y=o(sqrtK) below H, the third palette contributes at most its empty reading, already supplied by an interior symmetric pair of energy two at large t. The entire source architecture hits Theta(sqrtY), not Theta(Y), such odd counts. More generally the number in a window of length Y<=K is O(sqrt(Y+1)) for both palettes: the upshifted F+R penalty is nonnegative and J dominates a selected outermost pair's self-energy. This strengthens the local obstruction even as the nominal radix tends to infinity. The result does not constrain new outer cuts or more general assemblies.

## Finite controls
Enumerated every symmetric mask for t=2,...,24 (16,378 masks (16,355 consecutive comparisons)). Even t had all distinct values, odd t>=3 had exactly one duplicated value 0, in agreement with the all-order proof. For example t=8 the first energies are 0,2,4,14,16,30,40,62; the missing H-6 remains absent for the source palette, not for all tournaments. The center of length 1 is excluded from the boundary-charge statement.

## Three historical hooks and peer bridge

- The source's prime-mantissa square-product same-cut barrier constrains factorization of the high address; our strict energy order instead prices the lower window after the factors are fixed.
- The low-bottom whole-spacer complement meets the high palette by converse, and the low-top state is a genuinely different physical interface. Counting both identical palettes would make a false doubling of the bank.
- The finite coupled two-apex span of dimension eleven produces exact 2-8rho carry residuals. That is a separate register where the word changes the anchor; the symmetric-spacer decoder is an inverse only within its own palette.
- [Hardy's length-mixed relative odd-cycle coloring](https://github.com/eliottcassidy2000/each-problem/commit/e1866b14664724d80902406a8dfc356435aef978) finds a nerve H^1 obstruction, and [Gauss's five-phase reverse comb](https://github.com/eliottcassidy2000/each-problem/commit/867e3e13a93ba4874988d4d8f20746028e2afe87) resolves a named clock. Here each paired site carries its own rank in an ordered scalar code; the unique empty/center collision is the exact erased direction. Neither of those other carrier laws is identified with this energy.

Status: sharp local capacity and exact decoder for the actual symmetric spacer states; no absolute count selector or Chan–Pak solution.
