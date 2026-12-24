# Math transfer 5278–5280: full odd-adic Smith valuations at good primes

## Source records

- 5278, [Opus S89](https://github.com/eliottcassidy2000/math/commit/d0c7de620432bde951783b0ab861adb789463ad2): sharp even-graph cut result, degree/cut dictionary and explicitly scoped corrections.
- 5279, [S229](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S229.md): H95/H389 gcd-one cores with unit switches, which motivate checking the integral image instead of just its rank.
- 5280, [S230](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S230.md): W5/W7 creator split and minimum-cut birth certificates; the projected description does not identify the complete physical occurrence structure.

These are archive landing records plus an independent extension of the two-shore Gram calculation, not a claim of Chan–Pak completeness. [A peer's two-root mod-3 clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798070422117839) is a useful contrast: it gives residue-level statistics; here the next precision can be resolved because a lattice lift is available.

## Theorem

Use the ordinary dot product on the edge-coordinate lattice of K_w. Form the Gram matrix of all cuts with one shore of size a, where 2 ≤ a ≤ w−2. Put M = binom(w,2), z = w−2a, and A = a(w−a). Let p be odd, p ∤ w(w−2), write b = v_p(A), c = v_p(M).

The finite Smith exponents over Z_p consist of:
1. w−1 copies of 2v_p(z) if z ≠ 0, absent if z = 0;
2. min(b,c) and 2b−min(b,c);
3. zeros filling out M exponents in the unbalanced case, M−w+1 in the balanced case.

Zero Smith factors (from redundancy or the absent sector) are not included in this list. Width 7, p=3: shores (2,5) give six factors of valuation 2; shores (3,4) give two factors of valuation 1. Both examples have rational rank 21.

## Proof

Write I for the unsigned vertex-edge incidence matrix. A mixed double shore swap at four distinct sites gives ±2 times the rectangle e_ik−e_il−e_jk+e_jl; the other a−2 shore sites can always be supplied. These rectangles span ker I over F_p. Indeed an edge weighting annihilating them has the form t_i+t_j: fix sites 1 and 2, use the constant difference f_1i−f_2i at all other sites, choose t_1+t_2=f_12 and t_1−t_2 equal to that difference, then use a rectangle for each edge avoiding 1 and 2. Incidence is surjective at odd p (the columns of a triangle and edges to its vertices suffice). Thus Nakayama lifts the spanning statement to ker I over Z_p, which is a direct summand before restriction to cuts.

Let H be the zero-sum vertex lattice. The vertex images of the cut rows are a·1+z·1_S. Their differences generate zH, and the scalar component of one image is (2A/w)·1. Therefore the physical row lattice is exactly the inverse image of zH ⊕ p^b Z_p·1 under I.

Since II^T=(w−2)Id+J, the sector I^TH is unimodular and splits off orthogonally. Its lattice in the cut bank is precisely zI^TH, giving the first list (or absent when balanced). The complementary unimodular lattice K' consists of edge vectors with constant incidence; its sole restriction is <x,E>∈p^b Z_p for the primitive all-ones edge vector E, of norm M. If c=0, split the line E off and scale it by p^b; this gives 2b and a zero exponent from the remaining complement. If c>0 choose v in K' with <E,v>=1, possible by unimodularity. The plane spanned by E,v is unimodular, since its determinant is M<v,v>−1, a unit. In this plane the cut sublattice has basis E−Mv, p^b v. Its Gram determinant has valuation 2b, and its smallest entry valuation is min(b,c): the first two entries are M(M<v,v>−1) and p^b(1−M<v,v>). This gives the stated pair. The orthogonal remainder has only unit factors. For a spanning physical row bank, a split surjection from row labels onto the lattice reduces its Gram by an invertible basis change to a lattice Gram plus zero rows and columns.

## Exact controls and boundary

Independently formed the physical cut Gram and used least-valuation pivots modulo p^5 for all allowed widths 4–9, shore sizes 2 through floor(w/2), p in {3,5,7,11}: 31 cases. All predicted finite exponents were below 5 and matched. This is not numerical evidence used in the proof. The cases p | w or p | w−2 need a different split; the prime 2 also remains separate.
