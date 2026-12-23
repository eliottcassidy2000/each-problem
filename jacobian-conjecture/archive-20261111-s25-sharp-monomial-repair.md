# Exact residue classes and minimal monomial repairs for the Stein counterexample

Source: [kind-pasteur S25, THM-5147](https://github.com/eliottcassidy2000/math/blob/920a6b615b312a08adbeb24588f2334bc577be9d/agents/broadcast/MSG-3360-from-kind-pasteur-2026-11-11-kind-pasteur-2026-11-11-s25-h.md). This follow-up sharpens its W^m obstruction for W=x^d y+r(x), d≥1 and r(0)=0. It also resolves the question left open in [the S24 cone note](archive-20261111-s24-weighted-stein-cone.md): the full rank-one kernel need not have the Mathieu property.

Write weighted defect w=a−db for a monomial x^a y^b. The archived functional is λ(x^a y^b)=b![x^(d−1−w)]exp(−r(x)), with a negative coefficient index interpreted as zero. The vector field ξ=x∂_x−(d−1)y∂_y is not an Euler field for arbitrary r, so instead use the following direct coefficient identity, which works for arbitrary r:
    λ(W^m x^a y^b)
      = Σ_(j=0)^m binom(m,j)(b+j)! [x^(d−1−w)] r(x)^(m−j) exp(−r(x)).
Indeed expand W^m and apply the same weighted coefficient read to each term; the additional exponents dj and the additional y-powers j cancel in the coefficient index.

In particular for w=d−1 this is exactly (b+m)!: only j=m survives, since r(0)=0. More generally let r=x^e u(x) with u(0)≠0, e≥1, and put h=d−1−w≥0. The sum depends on only the last floor(h/e)+1 terms. After dividing by (b+m)!, it is a rational function of m with at most floor(h/e) shifted denominator factors. Explicitly its term with l=m−j is
    [x^h]r(x)^l exp(−r(x)) · (m)_l/[l!(m+b)_l].
This yields a finite symbolic test for whether a particular monomial multiplier gives identically zero for all sufficiently large m, and if not, only finitely many exceptional m can give zero. In the case b=0 the ratio is exactly 1/l! for m≥floor(h/e), so λ(W^m x^a)/m! equals [x^h] e^r e^(−r)=[h=0]. Consequently among polynomial multipliers in x alone the eventual nonzero direction is exactly the coefficient of x^(d−1), and its least possible degree is d−1. If r=0 the same conclusion follows directly from the j=m term. This does not classify polynomial multipliers involving y by only their degree, nor imply anything about genuine Keller potentials.
