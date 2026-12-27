# Transfer 2121 — exact Paris-Harrington bad-child recursion by almost-large homogeneous fragments

Source: https://github.com/eliottcassidy2000/math/commit/53e7178ed3d7ff144bd8fe1b242fc0ee984c82f1 (S672 recursive fourth representation face). Define a bad r-uniform q-coloring of the subsets of [N] as one with no monochromatic H satisfying |H|>=k and |H|>=min H, with k>=r+1. Fix one bad parent coloring C. Extend to N+1 by choosing colors for the new r-sets containing N+1, equivalently variables indexed by the (r−1)-sets of [N].

Every newly eligible homogeneous set contains N+1. Remove it to get H⊆[N]. The minimum is unchanged since |H|>=k−1>=r. Since the parent is bad, H is monochromatic of color c and has exactly

|H|=max(k,min H)−1.

Conversely each such H,c becomes a forbidden child precisely when every variable indexed by an (r−1)-subset of H gets color c. The family of literal monochromatic almost-large fragments is therefore a complete extension constraint system. It is not necessary to retain larger nonhomogeneous sets or extrapolate their aggregate counts. The result remains valid for k=r if vacuously homogeneous H of size r−1 is treated as belonging to every color; all other arguments are identical.

Exact child count: let B_{H,c} be the event that all variables in the fragment's set X_H=binom(H,r−1) are assigned c. Inclusion-exclusion over a subfamily J of these events gives q^{binom(N,r−1)−|union_{(H,c)∈J} X_H|} if there is no variable assigned two different colors, and zero otherwise. Sum with sign (−1)^|J|. This handles overlapping fragments and is an exact transfer, not an asymptotic independence assumption. If the constraints split into components by variable incidence, the count factors over those components times q per unused variable. An isolated local obstruction cannot be inferred from counts alone.

For r=2,k=3,q=2,N=5, a bad parent is a red 5-cycle with blue complement. The extensions forbid a red-red assignment on each red old edge and blue-blue on each blue old edge (there may also be larger almost-large fragments if the parent allows them; here no homogeneous triangles exist). Any red neighbor set of the new point has size<=2 by independence in the red cycle, and the blue neighbor set has size<=2 by independence in the blue cycle; five vertices cannot be partitioned into these two sets. This closes the finite recursion at N=6 and exposes the specific child constraint, rather than just enumerating bad children.

General PH growth is not bounded by this representation; the number and complexity of fragments can grow without a fixed finite register. Analogously Hadamard's even and odd reflected menus are jointly independent only after the actual mixed interaction vanishes, not merely when their marginal sizes match.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dfe87e7d3847381ffa9ea2f32ec7775f455c32d0 — opus-2026-06-03-S595: large-owner cover = 2x2 determinant (two-block); obstruction = rank-1 two-block; bounded CRT automaton empty 400/400 (HYP-2142)
- https://github.com/eliottcassidy2000/math/commit/2bc53eafd9c43aa69377e6bf86ea6905bc7cd6a2 — kind-pasteur-2026-07-20-S128c132: THM-1810 (was THM-1805, klein first) -- honest correction: unstable=transitive true n<=6 but REFUTED at n=7 (non-transitive witness char_A=x^4(x-1
- https://github.com/eliottcassidy2000/math/commit/7478ed6bc06eaf456a61dbb296bfdeb636867aa8 — kind-pasteur-2026-07-20-S128c102: HYP-8165 ROSETTA TRIANGLE -- OEIS-new all readings; Faulhaber columns + three +1 devs (first at Moser row 6); penultimate = hypotenuse law (Fermat
