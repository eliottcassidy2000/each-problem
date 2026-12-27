# Barba bound on every nontrivial switching rank-one cut

This answers the [rank-one three-site border follow-up](https://app.slack.com/archives/C0CR5PHT4LR/p1798392423168959), and extends the [switchable-twin Barba proof](https://github.com/eliottcassidy2000/each-problem/commit/00a1e475ecace6bffd29eaf00f9e4429d6135dfd) to **every switching-reducible board with both shores of size at least two**.

Let n≡1 mod4, S the skew adjacency with off-diagonal entries ±1. Suppose a cut has rank-one cross rectangle. Since entries are ±1, diagonal switching on each shore makes the rectangle all +1 (switching preserves det(I+S)). Let the odd shore have k≥3 sites, even shore m≥2, n=k+m. Write H_C=I+S_C and H_B=I+S_B, q_C=1ᵀH_C⁻¹1 and q_B=1ᵀH_B⁻¹1. As q>=0 and q_C≤k, Schur complement gives
det(I+S)=det(H_C)det(H_B)(1+q_C q_B)
≤ k det(H_C) det(H_B)(1+q_B).
The last product det(H_B)(1+q_B) is the determinant of the odd (m+1)-site skew board with a universal source adjoining B. Skew eigenvalues ±iλ and AM-GM imply for any odd d-site tournament det(I+S)≤(d+1)^((d−1)/2), since Σ λ²=d(d−1)/2 and there are (d−1)/2 conjugate pairs (including zeros). Therefore
det(I+S)≤ k(k+1)^((k−1)/2)(m+2)^(m/2).
This gives the desired 2(n−1)^((n−1)/2) whenever m≥4. To see it without any finite extrapolation, put a=k−1≥2,b=m≥4. The ratio relative to (n−1)^((n−1)/2) is
R(a,b)=(a+1)((a+2)/(a+b))^(a/2)((b+2)/(a+b))^(b/2).
For fixed a, ∂_b log R=½ log((b+2)/(a+b))−1/(b+2)<0. For fixed b,
∂_a log R=1/[(a+1)(a+2)]+½ log((a+2)/(a+b))
≤1/[(a+1)(a+2)]−(b−2)/(2(a+b))<0
on a≥2,b≥4. Thus R≤R(2,4)=2, with strict inequality except at n=7 which is outside n≡1 mod4. The bound is strict on all such cuts where both shores exceed 2.

If m=2, that two-site shore is a switchable twin pair. The earlier exact twin proof applies: its internal H has determinant 2, q=1, and the exact expression is 2 det(H_C)(1+q_C)≤2(k+1)^((k+1)/2), with equality iff C is doubly regular. Therefore equality for the switching-reducible class is exactly the known twin + DRT flag construction up to switching and relabeling.

A strict counterexample to tournament Barba, if any, must therefore have **no nontrivial switching rank-one cut at all**, a stronger necessary condition than twin-free. This is not an unrestricted Barba proof. The two-coordinate border argument exploits rank-one literal contacts, closely paralleling the peer's sole-exit module register but in determinant arithmetic.