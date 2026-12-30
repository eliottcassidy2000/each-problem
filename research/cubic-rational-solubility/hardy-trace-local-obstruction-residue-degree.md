# The trace-zero local obstruction disappears at every larger residue degree

Hadamard generalized the doubled trace construction to odd prime ℓ (group Slack 1798618048.437849). Here is an exact extension-degree distinction, independent of any conjecture.

Let s≡−1 mod ℓ be a prime power, ℓ odd prime. Take a characteristic-zero local field K with residue F_{s²} and uniformizer π, residue characteristic different from ℓ. Use the previously constructed form of degree d=2(s+1), a multiple of ℓ,
```
F=c T_lift² + π H^(d/2) + π² R,
T(X,Z)= Z(X^s−XZ^(s−1)).
```
Choose c so the trace-zero line's nonzero squared values times c are non-ℓ-th powers; H has irreducible quadratic reduction; R ensures smooth generic cover. Then y^ℓ=F has no K-point (valuation-one root sites and non-ℓ-th-power unit nonroots).

## All residue degrees k≥2 succeed

Put h=2k, L=F_(s^h). The image of x↦x^s−x is W=ker Tr_(L/F_s), exactly: the kernel is F_s and the dimensions agree. Fix a character χ of order ℓ on L*, trivial on F_s* since ℓ divides (s^h−1)/(s−1). For any nontrivial power χ^j, additive character orthogonality gives
```
Σ_{z∈W\{0}} χ^j(z) = (s−1)/s · G(χ^j),
```
where G is the Gauss sum for a nontrivial additive character of F_s pulled back by trace. Indeed the zero additive frequency contributes zero, and all s−1 nonzero frequencies give the same Gauss sum since χ^j is trivial on F_s*. The usual elementary squared-modulus computation for a nontrivial multiplicative and additive character gives |G|=s^(h/2). Consequently the number of nonzero W points in *each* ℓ-power coset is at least
```
[s^(h−1)−1 − (ℓ−1)(s−1)s^(h/2−1)]/ℓ.
```
For h≥4 this is positive: ℓ−1≤s, and (ℓ−1)(s−1)s^(h/2−1)≤(s−1)s^(h−2), so the numerator is ≥s^(h−2)−1>0. This bound uses no asymptotic estimate.

Because squaring permutes the ℓ cosets, there is a nonzero w in W with c w² an ℓ-th power. Pick x with x^s−x=w. The weighted cyclic model has a smooth residue point over x, with y a nonzero root. Hensel gives an actual point over every finite extension of K having residue degree k≥2, irrespective of its ramification. This is a finite-field proof for the particular trace family, not a general uniform local-solubility test.

## Residue degree one: necessary ramification and index

For any extension of K with residue degree one and ramification index e prime to ℓ, the original obstruction persists: nonroot units have the same residue classes, and root valuations are exactly e. In contrast, choose any lifted rational root-site P in P¹(K). The polynomial Y^ℓ−F(P) is Eisenstein, so adjoining its root gives a totally ramified degree-ℓ extension furnishing a point. The unramified quadratic extension also furnishes a point. Therefore the curve has local zero-cycles of degree 1 (its index is 1, since gcd(2,ℓ)=1), but has no local rational point. This is not a statement about cubic surfaces or the actual Astra parameter image.

Three bridges: the old CRT change-of-field sign ghost, the distinction between a named Collatz first-hit and a later meeting, and the 3→5 odd-prime transition. Here the old obstruction is a one-residue-field effect, not a property stable under extending the field; distinct degrees give an index-one certificate without a single rational witness.
