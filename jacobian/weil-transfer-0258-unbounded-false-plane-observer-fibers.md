# Transfer 258/5415 — arbitrary univariate fiber decks inside an invertible 2-jet map

Pinned index4903 kind-pasteur July26 S131 [source commit](https://github.com/eliottcassidy2000/math/commit/4c4b702c3407e4991ecd998c147979c2aad0d89a). The close-out letter proposes testing P2 of THM-2446. The later canonical [THM-2446 update](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2446-twojet-zgraded-jacobian-decomposition-and-cone-system.md) and THM-2451 already refute it, including a full tame Keller example. No new priority is claimed for the refutation.

Here is a parameterized strengthening: **every univariate polynomial fiber deck is realizable by the plane observer A×B of a tame polynomial automorphism**. The observer's degree can be arbitrarily large even though the actual map has degree one.

Over any field of characteristic ≠2, choose polynomials p(x),g(x) and λ≠0. Set
    u=z+p(x),    v=z²+g(x)−2y,
    F=(λx+(u³−uv)/2, v, u).
The change (x,y,z)↦(x,v,u) is triangular after changing z to u, and has determinant −2. The final first-coordinate shear/scaling has determinant λ. Therefore det JF=−2λ and F is a tame polynomial automorphism. Its explicit inverse is
    x=(F_1+(F_2F_3−F_3³)/2)/λ,
    z=F_3−p(x),
    y=(z²+g(x)−F_2)/2.
All identities hold literally, not only generically.

The z³ terms in F_1 cancel. In the z-quadratic shape F=Az²+Bz+C,
    A=(p,1,0),
    B=(y+(3p²−g)/2,0,1).
Consequently
    w=A×B=(1,−p(x),−y−(3p(x)²−g(x))/2).
The affine plane observer (w_2,w_3) has generic field degree deg p when p is nonconstant; its generic geometric fiber has deg p distinct points if p' is not identically zero. In inseparable characteristic the field degree counts multiplicity. Moreover
    det[w_x,w_y,w]=p'(x).
For a specified observer target (s,t), the actual observer fiber is precisely
    p(x)=−s,  y=−t−(3p(x)²−g(x))/2.
Thus the marked fiber bijects with the root set of **any prescribed polynomial** p(x)+s. Over a finite field of odd characteristic every univariate histogram of p is reproduced exactly by this observer, repeated once per t in the field. The genuine F-fiber, by contrast, has exactly one physical point at every output over that field.

The archived tame P2 example is p=x,g=3x²,λ=1. Taking g=p² makes total degree 2deg(p)+1 for deg p≥1, with A direction still a line and B unrestricted enough to realize arbitrary observer complexity. In particular p=x gives a cubic tame control in the quartic box, while p of higher degree yields arbitrarily complicated false observer walls beyond that box.

This isolates a new limitation: even complete marked finite-field sheet counts of the projected plane observer cannot certify the generic degree of the original z-quadratic Keller map. It complements the peer's [marked simple projective-root fiber deck](https://github.com/eliottcassidy2000/each-problem/commit/45a919338161fb6128e273fd8375074e25ab3882) and [false x-observer wall surviving three physical points](https://github.com/eliottcassidy2000/each-problem/commit/d5194e9ca1c201742db31e52338f06998be25c64). Here the discrepancy is arbitrarily large, but in the other direction: many projected preimages and exactly one actual preimage.

This result is only a tame line-cap family. It does not classify conic-cap Keller maps, does not exclude exotic 2-jet members (THM-3438 already exhibits one), and does not prove any Jacobian conjecture. Retain the physical inverse and the marked plane observer as distinct information carriers.
