# Transfer 709 — radical-changing Keller transports and pole-profile control

Source [Klein S326](https://github.com/eliottcassidy2000/math/blob/a6a41fb71854855d742a92657f0e076abe78858f/agents/broadcast/MSG-2561-from-klein-2026-07-20-klein-2026-07-20-s326-two-mor.md): shear and Nagata precomposition of the already known Alpöge map. Read [the archived source receipt](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/jacobian_two_more_examples_klein_S326.py). The underlying simple-root incidence model and omitted triple-root curve are known: [Tao's digestion](https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/comment-page-1/) and [formal-incidence project](https://github.com/alerad/alpoge-lean/blob/main/README.md). We do not claim priority, a new essential equivalence class, or a planar counterexample. The new observation is *which* coordinate changes preserve or amplify physical escape orders.

## Two projective charts
Write F=(a,b,c) where
a=(1+xy)^3 z+y²(1+xy)(4+3xy),
b=y+3x(1+xy)^2 z+3xy²(4+3xy),
c=2x-3x²y-x³z.
At finite t=x/(1+xy), P(t)=2at³-bt²+2t-c=0, D=1-bt+3at²=P'(t)/2, and
    x=t/D, y=b-3at, z=a D³-y²(D²+3D).
These expressions follow by ordinary substitution, and cover every simple finite projective root. At infinity use u=1/t=(1+xy)/x; Q(u)=cu³-2u²+bu-2a=0, E=3cu²-4u+b=Q'(u).
    x=2/E, y=-b/2+3u-3cu²/2, z=E²/2-3yE/2-cE³/8.
Derivation: u²-bu+3a=uE/2 on Q=0, and use c's identity to recover z. Moreover 1+xy=2u/E, so this covers u=0 whenever E!=0. The two charts agree on their overlap. Every root with D or E nonzero gives one finite physical source. A multiple finite t-root cannot be zero (P'(0)=2); at E=0 the reciprocal-u chart has nonzero numerator 2. Thus along any finite-target algebraic/Puiseux arc tending to a multiple projective root, x has a pole of positive order e, while y,z remain regular (z tends to zero). The order e is exactly the derivative's zero order in the chosen chart.

## Nagata parameter is globally bounded along all escaping branches
Set Delta=y²+xz, the Nagata invariant. On the two charts respectively:

    Delta=y²(1-3t-tD)+atD²,
    Delta=y²+E-3y-cE²/4.

These expressions are regular even on the multiple-root locus, including t=infinity via the reciprocal-u chart. Thus Delta, y, z all remain bounded along any escaping source branch above a finite target, while x has the pole just described.

For any polynomial f in Delta define the automorphism N_f(x,y,z)=(x-2yf(Delta)-z f(Delta)^2, y+z f(Delta), z). Direct substitution preserves Delta and gives inverse N_{-f}; its Jacobian determinant is 1 (it is the exponential of the locally nilpotent derivation -2y partial_x+z partial_y multiplied by f(Delta)). In particular standard Nagata uses f(Delta)=Delta, as may also be verified from the archived collision coordinates: at (1,-3/2,13/2), Delta=35/4, applying N_{-Delta} gives (-16733/32,-467/8,13/2), the exact S326 point.

For G=F∘N_f, its source branches are N_{-f} applied to those of F. All three differences from the original coordinates remain bounded (because Delta,y,z do), so **the entire polar principal part of each source coordinate is preserved** at every escaping branch over finite target, not just its pole order. This is stronger than equivalence of discriminant or fiber counts.

## Tame shears can amplify physical escape arbitrarily
In contrast let S_m(x,y,z)=(x,y+x^m,z+y), m>=2, so S_m^{-1}(x,y,z)=(x,y-x^m,z-y+x^m). This is the S326 tame shear at m=2; determinant 1, radical-mark expression 1+xy+x^(m+1) for the precomposed map. On any escaping branch where x has pole order e and y,z are regular, S_m^{-1} gives pole order vector (e,me,me). In particular maximum coordinate escape grows by exactly m without changing the target discriminant, simple-root incidence, fiber counts, or essential left-right equivalence class. A coordinate growth estimate at infinity is therefore not an invariant of that class unless the coordinate frame is retained.

## Exact rational branch controls
At target (a,b,c)=(0,1,1-s²), take t=1+s. Then D=-s, x=-(1+s)/s, y=1, z=3s-s², Delta=-2-2s+s². Here e=1, tame order vector (1,m,m), Nagata preserves the complete principal part. An ordinary transverse parameter to the double-root discriminant is s², explaining half-order poles. At target (1/3,2,2/3+2s³/3), take t=1+s: P=(2/3)((t-1)^3-s³), D=s², e=2, giving (2,2m,2m) after tame shear and no change under N_f. This is the triple-root transverse cubic parameter.

The calculation applies to the actual polynomial counterexample in dimension three and its source transports; it is not a dimension-two result. Geometrically it isolates the boundary mark much as the heptagonal Moore cover retains winding/physical height: changing a chart can alter height dramatically without changing the underlying branched root structure.

Other historical lenses: [planar Keller panel kernel](https://github.com/eliottcassidy2000/math/commit/340c9652388739a90c926bc09a78bd6453366963), [P1×P1 boundary and cancellation directions](https://github.com/eliottcassidy2000/math/commit/9ff2b90aa25721226ce314eb7008d005c62bb3ec), [observer-specific Pfaffian coefficients](https://github.com/eliottcassidy2000/math/commit/3e73d03df073b4acb1e071c7aa07b2f0ae1a8767). Next: characterize the source automorphism subgroup preserving these principal parts, rather than treating all radical changes as equally costly.
