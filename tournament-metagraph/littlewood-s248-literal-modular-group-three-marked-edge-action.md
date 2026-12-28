# S248 — a literal modular-group quotient on three named tournament edge bits

Source [Opus S248](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) associates the two Burnside terms with the order-two and order-three generators of PSL₂(Z). The factorial expression is false beyond n6, and the factor of two in unordering edges is not itself an order-three action; the [corrected edge stabilizer law](https://github.com/eliottcassidy2000/each-problem/commit/414fb1fd9d92f69c6b913d328b658ee21cf737de) makes that distinction explicit. There is, however, an exact action of these modular generators on a genuinely named tournament carrier.

## The 24-state action

Choose three distinct named vertices 0,1,2 in any labeled n-tournament. Use cyclic arc coordinates (0→1,1→2,2→0). Let S flip the first of these three arcs; let T cyclically relabel the three vertices while fixing all other sites. These are actual isometries of the labeled tournament cube. S²=T³=1, so by the standard free product presentation PSL₂(Z)=C₂*C₃ they give a homomorphism from PSL₂(Z). Its image has exact order 24:

`⟨S,T⟩ ≅ F₂³⋊C₃ ≅ C₂×A₄.`

Indeed the three conjugates S,TST^(-1),T²ST^(-2) flip the three independent internal edge coordinates, commute, and generate F₂³. The 3-cycle permutes those coordinate directions and cannot be a flip (even at n=3, it has nonidentity linear part). Over F₂ the three-coordinate permutation module splits into the diagonal line and the even-weight plane (the diagonal vector has odd weight). C₃ fixes the first and cyclically permutes the three nonzero vectors of the second, so the latter affine group is A₄, the orientation-preserving tetrahedral action. This is not the binary tetrahedral group: the direct factor C₂ supplies many other involutions.

The product ST has order six. Cubing it toggles all three internal arcs (the central nonzero diagonal vector), leaving the exterior unchanged. Consequently its sixth power is identity, giving a finite quotient of the Euclidean (2,3,6) triangle group. Killing central triple reversal gives A₄, with S,T now order two and three and ST order three. This is an actual (2,3,3) tetrahedral quotient after discarding the central bit; it is not an inference from the numbers of edge-orbits at one small order.

## Eisenstein affine realization

Let ω²+ω+1=0 and let the sixfold rotational group act by multiplication by the six units of Z[ω]. Reduction mod 2 gives the additive group F₄, because z²+z+1 is irreducible over F₂. Keep both the angle in C₆ and its reduced action on F₄. The resulting semidirect group F₄⋊C₆ has order24 and is F₄⋊C₃ times the central sign C₂. Represent the two generators as (1,−1) and (0,ω), with translations in F₄ and the angle labels retained in the six-element unit group. Their conjugates give the three flips with translations 1,ω,ω² and angle −1. Multiplying these gives zero translation (1+ω+ω²=0) and angle −1. They generate all F₄ translations and all C₆ angles. Sending the three internal edge flips to these three half-turns and the named cyclic relabel to (0,ω) realizes exactly the group above. Thus the binary/ternary clock is also a literal Eisenstein reduction with a retained sign bit.

## Exact orbit count on full marked boards

Let q=n−3. The internal flips act regularly on the eight internal orientations, and leave all exterior contacts unchanged. After quotienting by them, the remaining T-action cyclically permutes the three bits in each of q named contact columns; the tournament on the other q vertices remains unchanged. Therefore the number of orbits on all labeled tournament boards under this 24-element group is

`2^binom(q,2) · (2^(3q)+2·2^q)/3.`

Exactly 2^[binom(q,2)+q] of these orbits have size8 (all q contact columns constant); all others have size24. The fraction of labeled boards in size8 orbits is 4^(−q). If one first identifies the central internal-triple reversal, the same orbits have sizes4 and12 under A₄. This is a complete fixed-mark orbit model, and the exterior attachment bits supply the exact obstruction to treating all such orbits as four-state tetrahedra.

When forgetting the marked triple, T by itself is an ordinary relabeling and S need not descend to a canonical action on unmarked tournament classes. Thus this group is not a modular-group action on the entire ordinary metagraph, and does not determine A000568 or its edge count. It is a finite quotient on a stated marked carrier.

Three archive lenses: [three-coordinate golden sign rotation](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md), [two-arc rainbow Fourier clock](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-two-arc-rainbow-and-even-path-fourier-clock.md), [mod-nine ternary signed-word vortex](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md). The [projective incidence local integral split](https://github.com/eliottcassidy2000/each-problem/commit/871a2f63119f1648792443c4444bb05c941fa96b) likewise separates reduction modulo a prime from the retained sign/angle information. Not an unrestricted Chan–Pak or modular-form identification.
