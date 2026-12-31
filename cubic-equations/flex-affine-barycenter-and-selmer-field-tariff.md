# Flex splitting degree, affine barycenter, and a tighter bounded Selmer field search

Actual source: [ASTRA plane-cubic proposition](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1768-L1873), read in full. The source gives exact computability of the flex cocycle, permits an unbounded Weierstrass-model search in its example, and uses a global Sha premise to eventually detect the Kummer image. The recent [finite Hilbert-90 replacement](https://app.slack.com/archives/C0CR5PHT4LR/p1798692048390659) and [rational residue-differential normalization](https://app.slack.com/archives/C0CR5PHT4LR/p1798692085319129) remove that model enumeration. The following gains are independent of the global Sha stopping problem.

## 1. Degree 432, not 9!, and a finite rational-flex test

The nine flexes of a smooth plane cubic form the affine torsor F under E[3] ≅ F_3^2. Choosing any flex as origin, its marked Galois action is affine with linear part in GL(2,3). The full splitting field K acts faithfully on F, hence
```
[K:Q] divides |AGL(2,3)|=9*48=432=2^4*3^3.
```
After choosing just one flex O over a field of degree <=9, the remaining flexes are O+E[3] and can be obtained by the ordinary torsion splitting extension (degree dividing 48). This sharpens the finite field-size budget for the named cocycle and the Hilbert-90 bank even before using differential normalization.

There is an exact affine-geometric shortcut to testing rational flexes. If a Galois orbit of flexes has cardinality d prime to 3, its affine barycenter d^(-1) sum F_i is well defined in the flex torsor: express all F_i relative to any common origin O, average their differences with d inverted in F_3, then add O back. The result is independent of O and Galois fixed. Hence:
- a rational flex exists iff some orbit has size prime to 3;
- equivalently a Sylow 3-subgroup of the affine image fixes a flex;
- equivalently the class of the affine flex cocycle is zero (not merely zero after mapping into H^1(Q,E)).

This is an exact rational-flex criterion, not the rational-point criterion for all cubic embeddings. If one orbit is prime-to-3, the above finite operations explicitly construct the rational flex, and the point problem is solved. In particular the only possible prime-to-3 orbit degrees are 1,2,4,8. Nontrivial pure translation subgroup implies that every orbit is divisible by 3. Conversely, suppose the affine image has trivial translation kernel and its linear image contains −I. The unique affine element above −I is central (the linear projection is injective). That element has exactly one fixed flex, because I−(−I)=2I is invertible over F_3; centrality forces it to be fixed by the whole image. This proves a cheap sufficient Galois test. Without the −I hypothesis, injectivity of the linear projection alone is insufficient: an order-three unipotent matrix with a translation outside the image of I−g gives an affine cyclic group with no fixed points. These are genuinely different finite data.

## 2. Sharper Selmer field discriminant budget at every 3-power

The source uses the joint homomorphism of a Selmer cocycle plus torsion action into E[n] semidirect Aut(E[n]), n=3^r. Over characteristic zero E[n]≅(Z/3^r)^2, so the image order divides
```
b_r = 3^(2r) |GL_2(Z/3^r)| = 3^(2r)*48*3^(4(r−1))
    = 2^4*3^(6r−3).
```
This is stronger than the source n^6 degree bound: all finite image degrees and local ramification indices have prime factors only 2 and 3. In particular at every p>=5 the extension is tame, so the discriminant exponent is <=m (indeed <=m−1) for degree m. Using the source's local different bound e−1+e v_p(e), the exponent of the global discriminant is at most m(1+v_p(b_r)) at all ramified p. Therefore a single bound for enumerating the candidate Selmer Galois fields is
```
D_r = [ 2^(5*1_{2 in S}) * 3^((6r−2)*1_{3 in S})
        * product_{p in S, p>=5} p ] ^ b_r .
```
(Here S excludes infinity in the product, and source S always includes 3.) This bound follows without assuming the unknown Galois image is maximal or that the torsor has a global point. It only uses divisibility of the actual joint image order. The primitive-element/Hermite-style finite search in ASTRA now has this smaller candidate degree and discriminant budget. It does not bound the Selmer lifting level r or by itself bound the local Hensel certificates for arbitrary descended torsor charts.

## 3. Scope

These are bounded finite preprocessing and arithmetic screening improvements, not a primitive-recursive decision theorem at arbitrary rank. The inclusion of the flex class in the Mordell–Weil Kummer image can hold even when the flex torsor has no rational flex. The distinction between triviality of the affine cocycle and its image in H^1(Q,E) remains essential; no Sha bound follows from the degree or the affine barycenter.
