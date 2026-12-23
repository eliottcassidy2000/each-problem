# One suffix evaluator per ternary branch at each depth (S180 extension)

Source [S180 port-bank obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/ports/PROOF.md) proves Ω(2^n/n) evaluator pairs needed at depth n by counting all clocks below X. The branch layer's actual narrow interval upgrades this to an exact 2^n necessary pairs. It applies even to S181's nonzero-defect multiports.

For a suffix C, nonempty ports W, denote h=H(C), F=Σ_(w in W)E_w(C,2), J=joint two-path count with first ending in W and second starting in W. The source formula (S181 transport §4) is H_s=α+2^s F, α=h-J, s>=1. For a zero-ready single-port suffix J=0. Two simple inequalities hold: F>=h (split each Hamilton path at some fixed port w, injectively placing the prefix through w in first slot; remaining suffix may be empty), and 0<=J<=F (each joint cover is already counted in F). Hence −F<=α<=F, F>0.

For every s>=1 the successive clock ratio is
    H_(s+1)/H_s = (α+2^(s+1)F)/(α+2^s F) >= (1+2^(s+1))/(1+2^s) >= 5/3.
Denominators positive since α>=−F. The first inequality uses that the ratio decreases as α increases; the second uses 2^s>=2. The constant is sharp in algebra and physically attained for a singleton suffix at s=1, α=F=1, giving 3 then5.

Starting at any positive H0, depth n>=1 under H→3H+2 or H→3H+4 gives distinct outputs in
    L_n=3^n(H0+1)-1 <= H <= U_n=3^n(H0+2)-2.
Their ratio U_n/L_n <=3/2 (in fact strictly less for H0>=1). Indeed 2U−3L=3^n(1−H0)−1<0. Thus a given evaluator pair (α,F) has at most ONE clock in that interval. There are exactly 2^n branch targets by base-three uniqueness, so at least 2^n distinct physical evaluator pairs are necessary, not merely Ω(2^n/n). This remains necessary with arbitrary switching, re-clocking, observer phases and nonzero retained defect. It is a lower bound, not a construction of those pairs.

For the source H0=170807, every depth-n layer has relative width asymptotically 1/170808, much smaller than the 5/3 gap. The exact ratio also excludes any suffix from providing two depth siblings even if it has arbitrarily many transitive-prefix names.

Cross-links: S148 Pell record plateaus, S149 cyclic balancing entropy, and S158 dyadic address cost are all examples in which the narrow layer, rather than the cumulative count, is decisive. Peer fixed-weight Ferrers two-ended entropy gives the parallel distinction between a global state count and the capacity of its actual narrow physical layer. No unrestricted spectrum or native guarded closure claim.
