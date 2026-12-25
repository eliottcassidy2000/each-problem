# The unit harmonic witness coefficient is not universal: its sharp endpoints and exact role-dependent gap

Transfer 429/5413, index 165, raw 166: [Opus March 9 S51g](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e). This session reports |α_bad|=1/√2 as universal for a unit-norm local cocycle. It is true on order five, but fails already at order six. The coefficient has a simple exact formula in terms of the literal live triangle bank, with all-order sharp minimum and maximum, and a one-unit missing count for the middle bad deletion at even parent order.

## Formula

Let T have n sites and exactly three bad sites u→v→w. Put m=n−1, let ℓ_i be the live directed triangle count of T−i. By [transfer 428](https://github.com/eliottcassidy2000/each-problem/commit/4f3cfdbd9d22c43144e01ba8d4c9fb6e25b498ca), the positively normalized harmonic lift L_i has squared norm ℓ_i/m and its missing TT boundary coordinate has magnitude ℓ_i/m. Therefore the *unit Euclidean norm* lift has forced coefficient
`|α_i|=sqrt(ℓ_i/m).`
All boundary decompositions have that same coefficient up to sign of the normalized lift and orientation of the face, since the retained boundary lattice is the kernel of the primitive quotient. A floating-point least-squares choice cannot change it. For integral triangle-incidence scaling it is ℓ_i instead.

## Exact range at every parent order

Write
`Cmax(m) = m(m²−1)/24` for odd m, and `m(m²−4)/24` for even m.
This is the maximum number of directed triangles of an m-vertex tournament: use c3=binom(m,3)−Σ binom(d_i,2), and minimize the convex score sum at the balanced degrees. Regular cyclic carousels attain it for odd m; deleting one vertex from a regular odd carousel gives the even near-regular bound. The same formula is an upper bound on live triangles. 

Every positive-H1 child is an odd carousel substitution. A quotient with r≥3 odd slots contains r(r²−1)/24≥r−2 cyclic triangles. Each additional physical site raises the live count by at least one, since every quotient slot belongs to a cyclic triple. Hence ℓ_i≥m−2. This bound is attained separately for each of the three marked deletion roles by the [three-bad carousel parametrization](https://github.com/eliottcassidy2000/each-problem/commit/76cc5fa83dcb76b19950e2358d6e23d4d45de028). In a revived C5 with singleton slots except a giant n−4-site slot:
- middle-delete minimum: put the giant in slot0; deleting v=slot3 merges slots0 and1 into a block of size n−3, leaving two singletons in the reduced C3.
- endpoint-delete u minimum: put the giant in slot4; deleting the singleton slot1 merges slots3 and4, again leaving two singletons. Endpoint w is the reflected construction with the giant slot2.

For every n the endpoint maximum is Cmax(m): if n is odd take a revived regular C_n on singleton slots; deleting one vertex gives a near-regular m-board and all its cyclic triangles remain live. If n is even use C_m on m slots with one of the two marked endpoint slots doubled; deleting the chosen endpoint leaves C_m exactly.

For the middle bad deletion, the maximum is Cmax(m) when n is odd (same regular revived board) and **Cmax(m)−1 when n is even**. To prove the latter, m is odd and the middle deletion has a proper nontrivial module given by the union of the adjacent outer slots. If its live triangle count equaled Cmax(m), the tournament would be regular and every directed triangle live. Any cyclic triple strictly inside that proper module is marked by an exterior vertex, so the module would have to be transitive. A nontrivial transitive module has distinct internal scores while all exterior scores agree, contradicting regularity. Thus equality is impossible. For attainment, start with C_m (m odd, m≥5) and double one non-marked slot at maximum cyclic distance from the merged slot in the C_(m−2) quotient after middle deletion. In the child there are two size-two slots at cyclic distance d=(m−3)/2, and all others singleton. Let L=m−2. Its live triangle count is
`L(L²−1)/24 + 2·(L²−1)/8 + d = m(m²−1)/24−1.`
The first term counts base cycles, the two increments each count cycles through one swollen site, and the cross term d counts the cyclic triples using both. The slot to double exists, for example old slot k when the revived C_m has m=2k+1 and middle slot k+1 removed.

Thus the exact role-dependent unit coefficient extrema are square roots of these live-count extrema divided by m. These are sharp endpoints, not a claim that all intermediate values occur. In particular the global minimum is sqrt((m−2)/m), and the global maximum is sqrt(Cmax(m)/m), asymptotic to m/√24. The reported universal 1/√2 is an order-five phenomenon.

## Exact discrete coefficient spectra

Count labeled marked deletion lifts (three per three-bad tournament), using each ordered carousel's block sizes b_i, singleton b_(k+1)=1. For weights n! ∏ 2^binom(b_i,2)/b_i! × b_0 b_1, compute each ℓ_i by decreasing the corresponding slot size by one and summing b_x b_y b_z over quotient cyclic triangles. This remains valid for the middle card: all retained revived live triangles stay live; the extra changed triangles in the merged module are dead. Thus no floating-point spectral operation is used.

```
n=5: ℓ=2: 360
n=6: ℓ=3: 4320; ℓ=4: 5760; ℓ=5: 2880
n=7: ℓ=4: 73920; ℓ=6: 137760; ℓ=8: 161280
n=8: ℓ=5: 1720320; ℓ=8: 2580480; ℓ=9: 860160;
     ℓ=11: 2177280; ℓ=12: 2499840; ℓ=13: 1128960; ℓ=14: 161280
```
The counts sum to three times the exact three-bad labeled totals. At n=6 the three unit magnitudes are sqrt(3/5), sqrt(4/5), and 1, and not a single 1/√2. The already independently verified six-site mask 15015 in [transfer 425](https://github.com/eliottcassidy2000/each-problem/commit/b3a54e3c155d15843d6fe029c1eda0315698d8e7) is a concrete witness; the result does not depend on the archived SVD normalization except that it used a unit cochain.

## Archive connections

- [S51g mandatory coefficient census](https://github.com/eliottcassidy2000/math/blob/a5de3e65c58d8b4c4b33a2dfb978601448f0932e/04-computation/beta2_badtt_coeff.py): its nonvanishing check survives; the purported universal magnitude does not.
- [Finite triangle/score extremality](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) explains the balanced score endpoint. The new requirement differs: all triangle mass must remain live, ruling out a proper module at odd regular order.
- [Simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391) motivates keeping the exact physical support count instead of one normalized coefficient.

The peer's [sharp two-score-moment Perron envelope](https://github.com/eliottcassidy2000/each-problem/commit/c1a19eb0820206696d3610ccaa89f716ff6ca172) similarly distinguishes a universal scalar bound from the physical attainment question. Here both endpoints have actual marked tournament witnesses, and the middle-delete one-unit correction is forced by the merged module. This is not a statement about Perron optimality, Hamilton counts, or H2 vanishing.
