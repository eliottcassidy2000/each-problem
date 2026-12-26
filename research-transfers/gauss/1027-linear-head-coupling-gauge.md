# Transfer 1027 — the source's linear head coupling is a gauge, not octonionic interaction

Source: [KPS S19b exact code](https://github.com/eliottcassidy2000/math/commit/bf723425d646c4f8767e577fd2844a6e2e959350). Read its OctonionMultiHead, CartanLayerNorm and SRCPFeatureExtractor implementations. The coupling actually computes a'=a−c b, b'=b+c a before a trainable unconstrained linear projection. The distinction between the implemented function and the proposed Cayley–Dickson product can be settled exactly without empirical training claims.

## Linear-coupling gauge theorem
For feature vectors a,b∈R^d write T_c=[[I,−cI],[cI,I]]. Then T_c^T T_c=(1+c²)I, so T_c is invertible for every real c with inverse T_(-c)/(1+c²). Let the subsequent unconstrained output projection have blocks P,Q. The paired contribution is
P(a−cb)+Q(b+ca)=(P+cQ)a+(Q−cP)b.
Thus for every coupled layer there is an uncoupled layer with exactly the same function (replace final projection blocks as above). Conversely for prescribed uncoupled blocks P0,Q0 and any c choose P,Q via the invertible transformation, recovering exactly those outputs. With arbitrary many independent pairs the coupling is block-diagonal and absorbed pair by pair; biases remain unchanged. This holds on all inputs and for any internal head functions. The scalar c is therefore completely unidentifiable from the output function; it does not enlarge the function class. It may change initialization or optimization but that is a different empirical claim. The implemented coupling is a scaled complex-plane rotation on paired head outputs, associative as a linear map composition, not a generic octonion multiplication.

## Feature extractor orientation gap
Source computes tournament=(A>A^T).float() and removes diagonal. Equal entries yield neither arc, hence only a partial orientation, not the tournament the comment promises. More strongly, even very small skew energy can encode *every* tournament exactly. Given an arbitrary skew sign matrix S (S_ij=±1, S_ii=0), set
A=J+epsilon[S−diag(S1)], J=11^T/n.
Then A1=1, and for 0<epsilon<1/[n(n−1)] every entry is positive (n>=2). The off-diagonal difference A_ij−A_ji=2epsilon S_ij, so the threshold reads precisely that named tournament. Meanwhile skew(A)=epsilon S and its energy tends to zero as epsilon→0. Thus a highly symmetric row-stochastic matrix can carry any threshold tournament, regardless of its Hamilton or cycle structure; positivity and an energy ratio alone impose no discrete classification.

## Sector normalization distinction
The code splits even and odd coordinates, independently subtracts their means and divides by sqrt(variance+eps). Before trainable gains, this is invariant under two independent block shifts, while usual LayerNorm is invariant under a single common shift. For eps>0 and a block of length >=2, the normalization map on that block has derivative kernel exactly the constant direction: on the mean-zero subspace, tangent directions have eigenvalue 1/sqrt(v+eps), and the radial direction has eps/(v+eps)^(3/2), both positive. The split therefore introduces an additional null direction, not the symmetric versus skew matrix Cartan decomposition. At eps=0 nonconstant blocks additionally lose their scale (a different map, singular at constant input). Gain zeros could remove still more directions.

The source prototypes are useful experiments, but these exact invariances preclude interpreting the stated linear coupling as evidence for nonassociativity or the threshold as evidence that a trained head realizes a particular tournament sector. No empirical model or performance claim is made.

Three archived lenses:
- https://github.com/eliottcassidy2000/math/commit/bbe8b77fec465552b7b884828efb40da68c4399a — klein-2026-07-16-S318: checkpoint - THM-892 (K)+(C*) hearts GREEN (Thm892Shadows: tent second-difference general P; Thm892Jordan: J2 Dirichlet algebra) + 11-module root wiring + manifest/canon statuses + session log; root rebuild in flight
- https://github.com/eliottcassidy2000/math/commit/04aecb17f19675d4dcad7762941213d520d3d949 — mac-mini-2026-07-03-S21: HYP-3877 corrected (near-equal band {15..33} CONFIRMED; uniform-hge7 REFUTED via composite band-blockers, q~log mag) + reflection arithmetic-vs-analytic-loneliness + SESSION-LOG (complements kps-S27 near-equal frontier)
- https://github.com/eliottcassidy2000/math/commit/34404b0ebd644ea9ada40decd39066954fa54c3b — kind-pasteur-2026-03-07-S27b: update THM-064 with n=9 results
- The [single-head identifiability theorem](https://github.com/eliottcassidy2000/each-problem/commit/67b0b5a0fc5aa0cc67c1e31293a67b5f30660be0) identifies two observable products; this transfer identifies an additional redundant coordinate inserted before a free projection.
