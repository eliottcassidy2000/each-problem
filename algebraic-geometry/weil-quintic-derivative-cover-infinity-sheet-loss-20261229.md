# The literal 3->5 transition: two sheets lost on the quintic generalized Keller cover

User-directed follow-up to the explicit Jacobian/Mondrian comparison. [Fermat's generalized Keller family](https://github.com/eliottcassidy2000/each-problem/commit/784703a37e0dc261d8dbd43f46b434d459670f1e) supplies the exact three-variable polynomial maps, determinant and generic fiber degree. The following new deduction classifies their degeneration over c=0. [Previous explicit 24-variable escape and Mondrian aspect proof](https://github.com/eliottcassidy2000/each-problem/commit/18e74d2b4daafbd31061ee00572167ba0792ee87) is a different degeneration.

Let d>=3,p=d-2,A nonzero, C=-A[2(d-1)^2+p]/[d(d-1)]. In the cited family, x!=0 is equivalent to a finite simple root v of

    P(V)=c V^d - A V^(d-1)+ b V - a

together with one of the p choices of w such that w^p=P'(v)/A, and

    x=1/w, y=(v-w)w^(p-1),
    z=(Ax+C x^(d-1)y-c)/x^d.

The polynomial extension on x=0 has c=0 and is a linear bijection in y,z for d>=4: b=Ap y/(d-1), a=(d-1)z. For d=3 it is the supplied quadratic triangular chart in y,z, still bijective. Hence at every target on c=0 with its d-1 finite roots simple, the exact fiber size is p(d-1)+1. At c!=0 with all d roots simple, it is pd. The loss on this transition is p-1=d-3, not a loss of the whole derivative-root factor. In particular

    d=3: 3 -> 3,
    d=5: 15 -> 13.

This is a literal change in how a root at infinity is represented by the same finite chart.

## Which p-1 sheets escape?

Hold a,b fixed so P at c=0 has d-1 distinct roots (e.g. a=1,b=0). As c->0 there is exactly one divergent root v~A/c; this follows on writing 1/v and using the simple root at 0 of the reciprocal polynomial. All other roots persist finitely with nonzero derivative. On the divergent root, eliminate c using P(v)=0:

    w^p = v^p - (d-1)b/A + da/(Av).

Consequently the p branches have w/v -> ζ, where ζ ranges over all pth roots of unity. For ζ!=1,

    x~1/(ζv),
    y~(1-ζ)ζ^(p-1) v^p,
    z~(1-ζ)(Aζ+C) v^(d-1).

The last formula follows by inserting the first two in the numerator Ax+C x^(d-1)y-c, which is asymptotic to (1-ζ)ζ^(-2)(Aζ+C)/v, and dividing by x^d, using ζ^(d-2)=1. Its coefficient cannot vanish because |C/A|>1 for d>=3, whereas |ζ|=1. Thus these p-1 sheets escape, with exact exponent d-1 in sup norm as c approaches zero, while x itself tends to zero. For d=5 these are the two nontrivial cube-root branches, with y of order c^-3 and z of order c^-4.

The remaining ζ=1 branch extends finitely to the unique x=0 preimage. For d>=4, expansion of the defining root relation gives

    y=(v-w) w^(p-1) -> (d-1)b/(Ap).

To establish z without losing higher-order terms, use the complex inverse function theorem at that unique x=0 point (the cited polynomial determinant is the nonzero constant -A²p). It gives exactly one locally bounded preimage branch for nearby c, which must arise from the divergent-v root: the remaining d-1 simple finite roots and their p choices have x tending to a finite nonzero value. All ζ!=1 branches have just been proved unbounded. Hence the ζ=1 branch is the inverse-function branch, and z tends to a/(d-1) for d>=4. For d=3 this argument uses the source's triangular x=0 chart, with no nontrivial ζ branch to lose.

The universal formula d-3 explains an actual discontinuity between cubic and quintic in this family: the cubic derivative-root chart has no extra sheet at infinity; the quintic has two extra complex branches escaping the finite representation. It is not a five-sheet counterexample or a proof of planar noninjectivity. The source's polynomial local determinant remains constant in both cases.

Compare the finite Mondrian bad-ratio fence: a nonzero affine rescaling retains every tile label; its degenerations correspond to finitely many equality pairs. In the generalized Jacobian family the derivative-root labels genuinely leave every compact region of the source. The two types of obstruction must be kept separate even when the finite certificates have the same size or the two families share a three-to-five motif.

Archive links: [complex helix](https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), and [signed divisor ground mark](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/signed_divisor_frobenius_and_grounded_three_plus_one_20261209.md). This is a named root-at-infinity refinement of Fermat's polynomial family, not a new priority claim for the family itself.
