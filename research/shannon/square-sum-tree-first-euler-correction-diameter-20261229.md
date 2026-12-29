# A sharp first Euler-polynomial correction for arbitrary square-sum trees

This extends the [P5 counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798567858614179) and the [three-state exact compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798567888520829). For any fixed finite tree T, let L_T(p) denote the local probability that all edges are primitive in the model of a uniform root x and independent uniform edge roots k over F_p, with child y=k²−x. Let I_T(p) be the corresponding probability for independent uniform vertex labels. An edge is nonprimitive precisely when both endpoints are zero (equivalently x=k=0). For odd p put t=1/p.

**Theorem.** The polynomial L_T−I_T has zero coefficients below degree four and has coefficient at t⁴ exactly the number of undirected simple paths of four edges in T. Moreover L_T=I_T identically if and only if T has diameter at most three. Thus every tree of diameter at least four exhibits a strict correction at sufficiently large odd primes. This is a complete classification of equality as polynomials, not a claim of strict inequality at every prime or a Hamiltonicity theorem.

## Proof by named bad-edge incidences

Let Q(x,y)=p⁻¹#{k:k²=x+y}. This symmetric doubly stochastic kernel satisfies

    Q²=t Id+(1−t)U,

where U is the uniform rank-one stochastic matrix. Indeed, the number of (u,v) with u²−v²=y−x is p−1 except when x=y, where it is 2p−1. Thus for d≥1,

    Q^d(0,0) = t                       (d odd),
               t+(1−t)t^(d/2)         (d even).

Here Q(0,0)=t. Independently rooted choices may be rerooted because Q is symmetric and root uniform.

Expand the good event by inclusion-exclusion over sets F of selected bad edges. For F connected with s edges, the probability in both models is precisely t^(s+1): pick a touched root zero and force each selected edge root zero, or force all selected vertices zero in the independent model. For any s≥4, the joint bad event is at most t^(s+1) in the square-sum model, since rooting at a selected endpoint forces that root and all s independent edge roots. In the independent model the number of touched vertices is ≥s+1. These terms cannot affect a coefficient below degree five.

When s=3 and F is disconnected, select endpoints in different selected-edge components connected by a path of at least one unselected edge. Condition on the first endpoint being zero and every selected edge root being zero. Along the connecting path, any selected edge merely negates the current field value, and any free edge applies Q. Choose a shortest bridge between two components, which has only unselected edges. The second endpoint being zero has probability at most 2t, since every entry of Q^d for d≥1 is bounded by 2t. Therefore these terms are O(t⁵) in both models.

The only possible degree-four difference is s=2, disjoint selected edges. Let d≥1 be distance between their nearest endpoints. The square-sum probability is t³Q^d(0,0), whereas the independent probability is t⁴. The difference vanishes for odd d and equals (1−t)t^(3+d/2) for even d. It contributes +t⁴ at d=2 and no t⁴ at larger d. Such a pair of edges uniquely determines a four-edge path, with these edges at its two ends; conversely every four-edge path gives one pair. The positive inclusion-exclusion sign establishes the coefficient.

If diameter ≤3 then T is a star or double star (including degenerate cases). For any nonempty selected edge set, its touched vertices form a connected induced subtree: if both sides of a double star are touched then both centers are touched and their connecting edge is present. Root at a touched vertex; each edge of that induced subtree between touched vertices must have root zero. If m vertices are touched there are precisely m−1 such edges, giving probability t^m, identical to independent labels, term by term. This holds even when an unselected central edge is implicitly forced. Conversely any larger diameter gives a four-edge path and a nonzero polynomial coefficient. The exact three-state compiler proves polynomial dependence for odd p; alternatively the above leading asymptotic suffices to prove nonidentity.

A local closed form for the coefficient is

    sum over vertices v of sum over unordered distinct u,w in N(v)
        (deg(u)−1)(deg(w)−1).

The factors count choices for the two outer endpoints. In a path with r edges this gives max(r−3,0); in a complete binary tree of height two it gives 4 (the four cross-branch leaf pairs). The 3→5 transition here is a literal distance threshold from independent coprimality to nontrivial square-character memory. Its relation to degree-2 Moore odd-cycle structures and Pythagorean parity is an analogy, not a proof of Chan–Pak.

For p=2, squaring is a bijection and the uniform root/edge choices are in bijection with independent vertex labels, so equality holds for every tree.

## Proof lenses

- [Square-class bit and endpoint-aware certificate](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/decoder_prime_square_20260925.md): the forgotten square-class information becomes visible at a named endpoint; here a pair of adjacent branches reads the shared class.
- [Square-sum reflection seams](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/square_sum/PROOFS.md): geometric parity channels are not independent, so keep the actual named contacts.
- [Primitive quadratic offset classification](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/square-sum-5-to-18-primitive-offsets-quadratic-sign-classification.md): quadratic character is a literal arithmetic condition rather than a numerical echo. The present local obstruction occurs independently of the Pell bridge's discriminant.
