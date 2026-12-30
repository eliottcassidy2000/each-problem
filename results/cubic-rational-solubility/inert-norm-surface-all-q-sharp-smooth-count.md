# An all-q lower bound q²−q+1 for inert nonzero norm-surface parameters

Use the [root incidence formula](https://github.com/eliottcassidy2000/each-problem/commit/1dede225a40d31d2c330a8b42ecd47dff418f248). For a=N(u)!=0 let f(t)=t³+3at+ac, Z its number of distinct roots. Let F0 be the number of t with t²=−a and F1 the number of such t additionally satisfying 2t+c=0. The exceptional unordered distinct pairs count B=(q−1−F0)/2. Let B0 be the number of these pairs with t+v+c=0, so B0 is 0 or 1.

Count ordered (t,v,w) satisfying all three-root relation, including repetitions. For ordered t,v with tv!=−a there is unique w: q²−(q−1). For exceptional pairs consistency is exactly t+v+c=0; this admits 2B0+F1 ordered pairs, each with q choices. Thus total A=q²−q+1+q(2B0+F1).

To subtract repeated roots, count ordered solutions with t=v. The equation becomes (t²+a)w=−a(2t+c). There are q−F0 nonexceptional t, and F1 exceptional successful t with q choices each. Write M=q−F0+qF1. All three pair-equality events have size M, and pairwise or triple overlaps are exactly all-equal solutions, of size Z. Thus 6T=A−3M+2Z.

Insert in #F=0=Z+3[binom(q,2)−B+qB0−T]. Z cancels and simplification gives

    #F=0 = q²−q+1 + 2q B0 + q F1.

This is exact over all finite fields, with no estimates. The unique possible singularity in original x variables occurs iff F1=1: put y=ux, at a singular point y=−n (scalar), n=N(x) and n²=−a, c=2n; take t=−n so t²=−a and 2t+c=0. Conversely such t gives y=t and f=0, and the singular condition holds. F1 is always 0 or 1 (odd characteristic 2 invertible, characteristic two square map injective). Therefore

    # smooth zeros = q²−q+1 + 2q B0 + (q−1)F1.

In particular the sharp lower bound q²−q+1 holds for every q and a!=0. It is attained whenever the quadratic T²+cT−a has no k-root (then B0=F1=0). Such a pair exists for every finite field: take the coefficients of any irreducible monic quadratic, whose constant is nonzero. For u=0,c!=0 the count is q²+q+1 as before. Thus q²−q+1 is the exact global minimum over all nonzero (u,c), every q, and no Chevalley–Warning or Lang-Weil estimate is needed for smooth existence.

This derives the all-q sharp point count from literal root collision counts, not a polynomial fit.
