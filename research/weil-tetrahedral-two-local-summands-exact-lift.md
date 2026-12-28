# Two tetrahedral polynomial values suffice locally and the bound is sharp

Write P(x)=(x³−x)/6 on Z_p, including p=2,3 where divisibility makes the values p-adic integral. At p=2 restrict x=2u: P(2u)=(4u³−u)/3 is a bijection on Z_2 by the contraction u=4u³−3N. At p=3 restrict x=3u: P(3u)=(9u³−u)/2 is a bijection on Z_3 by u=9u³−2N. So one coordinate suffices at 2,3.

For p≥5 put f=x³−x. The image has size A=(2p+χ_p(-3))/3. Here is the count: unequal ordered collisions lie on x²+xy+y²=1, a nondegenerate conic with p−χ_p(-3) affine points (complete square and use the elementary quadratic character sum). Subtract c=1+χ_p(3) diagonal points. Exactly c image values have two distinct roots, coming from a double critical root and its distinct simple third root. All other fibers have size 1 or3. If n3 denotes the three-root fiber count, 2c+6n3=p−χ_p(-3)−c. Hence image size p−c−2n3 gives the formula.

Every image value has at least one simple preimage: a multiple root of the cubic necessarily has multiplicity two (p≥5, triple root impossible) and the remaining root is distinct and simple. Consequently for every target t modulo p the two-image sums a+b=t provide at least 2A−p=(p+2χ_p(-3))/3 distinct ordered image pairs. Choose one simple root of each image value in every such pair. To lift to p^k or Z_p choose the second root's lift arbitrarily and solve for the first through its simple-root Hensel chart. This gives at least (2A−p)p^(k−1) ordered residue pairs mod p^k, disjoint by their base pair. The precise full one-coordinate image is also the full inverse image of A under mod p reduction, so has A p^(k−1) residues at precision k.

Thus two tetrahedral summands suffice over every Z_p; at every p≥5 one cannot suffice because f is noninjective on F_p (−1,0,1 all map to zero), hence not surjective. The local obstruction threshold is exactly two, not four or five. Positivity and archimedean height remain the Pollock bottleneck.

Conic count identity used above: Σ_x χ(1−3x²/4) = −χ(−3), since for nonzero a, Σ_x χ(x²−a)=−1 by counting (x−y)(x+y)=a. This verifies the formula without a finite census.
