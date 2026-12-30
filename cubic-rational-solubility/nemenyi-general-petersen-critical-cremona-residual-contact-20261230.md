# General critical-Cremona residual contact reconstruction in the Petersen branch

30 Dec 2026. Extends the [complete even-contact ledger](https://github.com/eliottcassidy2000/each-problem/commit/89901d06949ed33974a5f68da2094d1ea260dd21) and Ramanujan's explicit concurrent-chart observation (Slack 1798640882.040899). Scope: the actual outside-transitive Petersen marked triple with D three transverse conjugate conics, each carrying eight invertible projected nodes. Fix one discriminant conic g and suppose its three even-contact chords ℓ_i have rank three. Work over the common split field. Use w_i=ℓ_i as projective base coordinates.

The simultaneous residual identities give
    q_i=k_i w_i²+d_i g(w),       c=c_0 w_1w_2w_3+g(w)L(w)
with all k_i≠0, c_0≠0, and d_i≠0 (a pure square would contradict smoothness of q_i). L is linear. The norm coefficient can be scaled to one as in the norm-trace chart (or retain it consistently). On g=0 the critical section is x_i=−c/(2q_i)=a_i w_1w_2w_3/w_i², a_i=−c_0/(2k_i)≠0.

Set u=(u_1,u_2,u_3)=(w_2w_3,w_1w_3,w_1w_2) on the torus. Introduce the Veronese surface V with coordinates
    x_i=a_i u_i²,  w=(u_2u_3,u_1u_3,u_1u_2).
This is exactly the Veronese embedding with diagonal rescalings, no zero a_i. It contains the critical graph of g after clearing projective denominators. Direct polynomial substitution gives
    F|V = g(u_2u_3,u_1u_3,u_1u_2) · H(u),
    H(u)=Σ_i a_i d_i u_i² + L(u_2u_3,u_1u_3,u_1u_2).
Indeed all the other terms are the same monomial (u_1u_2u_3)² with a common scalar, which vanishes since restriction to the torus critical points of g is zero. Thus a **literal residual quadratic** occurs for every rank-three even-contact bank, not just the special diagonal concurrent family. The additional mixed terms of H are precisely the cubic correction L, which must not be silently suppressed. H is nonzero because its three square coefficients are nonzero.

All eight marked points on g lift to ordinary parent nodes; their u-coordinates lie on the torus. The pulled-back g factor is smooth there (Cremona is an isomorphism on the torus, g smooth), so differentiating F|V at each lifted node implies H=0 there. A conic and quartic meet in degree eight; if H and the quartic have no common component, these are exactly the eight intersections. The conclusion that H passes through the eight actual distinct nodes needs no generic irreducibility guard.

## Literal contact hyperplane, independent of the concurrent normal form

H is the restriction to V of a homogeneous linear form in the six Veronese coordinates, hence an actual hyperplane in the parent. In the marked Petersen chart the A4 stabilizer of the selected spread group acts regularly on the 12 outside nodes, and its normal V4 is the unique index-three subgroup. The pairwise conic intersections partition the nodes into three four-element blocks, equivariantly; this is necessarily the V4 coset partition (regular group action and unique order-four subgroup). The three actual marked contact hyperplanes also omit exactly one of these four-node blocks and contain the other eight, by their transitive action on three labels and literal one-support incidence. Thus the eight nodes on g are the eight of one actual marked contact. They span that contact's P⁴ because they lie on its smooth RNC4. The residual hyperplane is exactly this contact.

Moreover H must be a smooth conic. If it were reducible, its Veronese image would consist of at most two plane conics inside the contact hyperplane. Any plane in that hyperplane contains at most three of the eight RNC4 marks, since every four distinct points of an RNC4 are linearly independent. Two plane conics could account for at most six, not eight. Thus the residual is geometrically integral; its Veronese image is a smooth RNC4 inside the named contact P⁴. A rational normal quartic is uniquely determined by seven points in linear general position in P⁴, so it coincides with the actual contact curve.

Thus the rank-three discriminant-Cremona construction RECOVERS the original three contact curves for the general marked Petersen chart. It does not generate three new independent conic carriers. In particular the real new unknown is the rank of the nine chord registers or a different nonlinear collective construction, not whether the recovered octic/quartic factors correspond to physical contacts. Rank<3 requires a separate analysis. No E-line is asserted.

Archive lenses: [contact jets](https://github.com/eliottcassidy2000/math/commit/0b53fce133b547c1935061daf41646cddc31e366), [tangent versus deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35), [Petersen marked Gram cells](https://github.com/eliottcassidy2000/abstract-structures/commit/c7d4d5db0dd0c4d7b76d633648ea96f793a2d213). The mixed residual terms are the physical reconstruction data, not a scalar phase approximation.
