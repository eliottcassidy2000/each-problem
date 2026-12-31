# S636: Exact fibers of two independently shifted power sums

Source [HYP-2212](https://github.com/eliottcassidy2000/math/blob/a1734c0a8da864c9063ea23ba498463d682a8223/05-knowledge/hypotheses/HYP-2212-quadratic-discriminant-carrier-pi-e.md), which proves that any two of the sum, product and difference of e and π force algebraic reconstruction. The source asks for the generically-finite shadow obstruction with its exceptional branches retained. Here the exceptional branch, AND all finite affine-fiber multiplicities, are explicit for independently shifted power sums. This is distinct from [S635's homogeneous-form classification](https://github.com/eliottcassidy2000/each-problem/commit/03ce1061df629037acd9159195422f669923125a), since shifts break homogeneity.

Fix integer d≥2 and two distinct shift pairs (a,b),(c,f) in C². Define
F(X,Y)=(X+a)^d+(Y+b)^d,
G(X,Y)=(X+c)^d+(Y+f)^d,
Δ=(c−a,f−b).
Call the shift difference exceptional iff Δ=(t h,h) for h≠0 and t^d=−1. At a finite fiber (F,G)=(A,B):

- If Δ is not exceptional, the affine fiber has exactly d(d−1) points counted with local intersection multiplicity.
- If Δ is exceptional and A≠B, the affine multiplicity is exactly (d−1)².
- If Δ is exceptional and A=B≠0, it is exactly d(d−2).
- If Δ is exceptional and A=B=0, there is exactly one common line X+a=t(Y+b), and exactly (d−1)(d−2) other distinct isolated simple points.

In particular the only positive-dimensional fiber occurs at the exceptional zero pair. Counts include multiplicity, except the explicit simple isolated points in the last case. For d=2 and exceptional equal nonzero values the affine fiber is empty.

## Proof and consequence for e, π

Use the equations F−A=0, G−F−(B−A)=0 of degrees d and d−1. Their leading homogeneous forms are X^d+Y^d and d(Δ_x X^{d−1}+Δ_y Y^{d−1}). A point at infinity common to both must have X,Y nonzero, slope t=X/Y satisfying t^d=−1 and Δ_x=tΔ_y. Since the shifts are distinct, Δ_y≠0. Thus there is no intersection at infinity unless the difference is exceptional, in which case there is exactly one possible infinity point.

If there is no infinity intersection, the curves have no common positive-dimensional component (a projective curve meets the line at infinity), and Bézout gives exactly d(d−1) affine intersections counted with multiplicity. In the exceptional case normalize via X+a=tU, Y+b=V; then F=V^d−U^d and G=(V+h)^d−(U+h)^d. At the unique common point at infinity use projective chart z=1/U, w=V/U−1. The first equation becomes
(1+w)^d−1−A z^d=0,
smooth at z=w=0 with derivative d in w. Its unique formal branch has
w=(A/d)z^d+O(z^{2d}).
The homogenized difference of degree d−1 is
[(1+w+hz)^d−(1+hz)^d−((1+w)^d−1)]/z −(B−A)z^(d−1).
The quotient is polynomial; its leading mixed term is d(d−1)h w. Substituting the first branch gives
(Bézout local read)  −(B−A)z^(d−1)+(d−1)hA z^d+O(z^{d+1}).
Thus the intersection order at infinity is exactly d−1 if B≠A, and d if B=A≠0. Either finite order excludes a common curve component: any common curve would necessarily reach that same infinity point, causing infinite local intersection order. Subtract this unique local multiplicity from d(d−1), proving the second and third cases.

For A=B=0, the equations normalize to V^d−U^d=0 and (V+h)^d−(U+h)^d=0. Their linear factors are V=ζU and V+h=η(U+h), for dth roots of unity ζ,η. The only common line is ζ=η=1, namely V=U. For ζ,η≠1, equal slopes give distinct parallel lines; unequal slopes intersect once and transversely. None of these intersections lies on the common line: the noncommon first lines meet it at the origin, the noncommon second lines at (−h,−h), distinct. Nor can two different first lines produce the same isolated point, since they intersect at the origin and no noncommon second line passes through it; similarly for the second lines. Hence (d−1)(d−2) distinct simple isolated points. This also proves the positive-dimensional-fiber classification without a genericity assumption.

If the shifts and levels A,B are algebraic, every point of a zero-dimensional fiber defined over Qbar has algebraic coordinates (elimination or the finite coordinate algebra). In the exceptional zero case all isolated points are also algebraic by the explicit line intersections. Consequently a point with transcendental y and both F(x,y),G(x,y) algebraic MUST have both values zero and lie on the unique cancellation line. Conversely every point of that line evaluates to zero.

**Unconditional corollary:** for each fixed integer d≥2, among the entire set of distinct nonnegative real algebraic shift pairs (a,b), AT MOST ONE pair can make (e+a)^d+(π+b)^d algebraic. The values cannot vanish because both coordinates are strictly positive, so the only possible common transcendental fiber is ruled out. This is a statement about the whole shifted family for each fixed degree, not that all pairs across different degrees except one qualify as one common combined family. It also applies with arbitrary algebraic complex shifts whenever the values are nonzero. For real shifts and even d the exceptional direction cannot occur; for odd d it occurs precisely for opposite nonzero shifts Δ_x=−Δ_y. The exclusion d=1 is necessary: then distinct shifts add constants to the very same sum.

## Archive connections and audit

[Three-slot resultant invariant THM-3028](https://github.com/eliottcassidy2000/math/commit/c5cd354fb2ce38481fccee85b0f68cf27c503132) warns that extra projective degrees need genuinely new readouts; here the missing data are the exact local contact at infinity. [Reciprocal-clock Vieta residue sieve](https://github.com/eliottcassidy2000/math/commit/d6d08be871cd0121bc57d688b507f6b57829bc22) separates algebraic admissibility from primality. [Project 03 minimum root-motion discriminant tariff](https://github.com/eliottcassidy2000/math/commit/c523e5d30815b3f296e37fc84c891d8c344179e1) likewise retains the marked local branch instead of just a total degree. The latter concerns an entirely different arithmetic invariant; this calculation is ordinary plane-curve intersection theory.

An independent review checked leading forms, the cancellation line classification (also via an unbounded affine branch), and the exact local intersection orders d−1,d giving the finite multiplicities. The zero case is the literal pair of factored line pencils above. No PSLQ or finite precision evidence is used. This does not identify any possible algebraic member of the family, prove e or π algebraically independent, or settle e+π and eπ individually.
