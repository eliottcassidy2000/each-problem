# Transfer 2530 — constructive necessity of the high-half Goddyn–Wong blocker gate

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48444 (S125). Use the archived Goddyn–Wong sufficient criterion: for AP speeds {1,…,n}, replacing v by 2v is tight if all j∈[n−v+1,2n−2v+1] are noncoprime to v. Here is an elementary converse through an actual opposite-phase witness, valid for every high-half valid replacement.

Let q=n+1, r=v, 2r>n, r≥2, d=n−r. Suppose an integer j∈[d+1,2d+1] is coprime to r. Since d<r and 2d+1≤n, j belongs to the punctured AP B={1,…,n} minus r. Choose a with aj≡1 mod r. At t0=a/r every base runner has distance ≥1/r because no runner in B is divisible by r. The runners at residue +1/r have largest speed exactly j: all such speeds congruent to j mod r, and j+r>n since j>d. Set δ0=1/(2rq). At t=t0−δ0, the new speed2r has distance exactly1/q. Every base runner is strictly safe there:
- residue +1/r decreases by at most jδ0, and 1/r−jδ0>1/q since j≤2d+1<2(q−r);
- every residue other than ±1/r starts at ≥2/r, and moves by ≤nδ0<1/(2r), so remains >1/q;
- residue −1/r moves toward the interior of the safe interval. For r≥3, its fractional value begins at1−1/r and decreases by <1/(2r), hence lies between 1−3/(2r) and1−1/r, both strictly in (1/q,1−1/q). When r=2 the ±1 residues coincide and the first argument covers all.
By continuity increase δ slightly above δ0, preserving strict base safety and making the accelerated runner strictly safe too. Thus M(B∪{2r})>1/q whenever any coprime blocker exists. Combined with the archived sufficient criterion, the high-half petal is tight **iff** the Jacobsthal blocker window is empty. For r=n (d0) the window is {1}, so it always escapes, consistent with Transfer 2515.

At q14 this proves the unique tight valid doubled petal is r12 (window2,3 both nonunits), with r7,8,9,10,11,13 all strict. A useful refinement of the archived Farey near-miss: Transfer 2516 gives w=12m,m≥3 actual maximum m/(12m+5). Its reduced determinant against1/14 has absolute value (2m−5)/gcd(m,5), hence precisely m=3 and5 are Farey-neighbor ratios; all other large multiples are not. Consecutive m ratios have determinant 5/[gcd(m,5)gcd(m+1,5)], exactly 1 iff m≡0 or4 mod5. This is a finite exact arithmetic distinction from merely saying the values approach 1/12. The all-high-half converse is not a proof that all tight runner sets are single doubled petals.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2c2c66f7f9bbf087990479cb2e0bd2748b916fe5 — session branch marking: the proof depends on an actual omitted speed rather than a residue-only hypothesis
- https://github.com/eliottcassidy2000/math/commit/43ac59c7cd0d0fa38d3d51a7c810854bdb7a2248 — apex sample state: counts alone do not establish the final branch
- https://github.com/eliottcassidy2000/math/commit/5a0aa55b1398f14c9efe2abd014948ec08386812 — coding applications: a bounded local witness is a more effective certificate than a scalar equivalence
