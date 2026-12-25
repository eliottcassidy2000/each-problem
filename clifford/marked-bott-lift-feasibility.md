# Marked Clifford eightfold registers: exact lift feasibility

Extends the [literal Bott four-bin law](https://github.com/eliottcassidy2000/each-problem/commit/b9a39761d234ed4698b81ba4e01081a859396c82) by retaining named commutation constraints. This is an exact binary quadratic lift model, not a classification of tournament lift feasibility.

On even n generators identify a basis monomial with its support x∈F₂^n. Write q(x)=Σ_{i<j}x_i x_j+Σ a_i x_i for its square sign exponent, a_i indicating a negative-square generator. Its polar form b(x,y)=(Σx)(Σy)+x·y is the commutator exponent, and is nondegenerate: b(x,·)=0 implies x=(Σx)1, and then Σx=0 since n is even. Parity itself is b(x,1). Thus any set of named commutator and parity readings fixes the coset x₀+V, where V=W^⊥ and W is the span of the marked directions. Put r=dim W, d=n−r and h=dim(V∩W).

For such a coset, let Δ be its positive-square count minus its negative-square count. The exact rule is:
```
Δ = 0 if some z∈V∩W has q(z)+b(x₀,z)=1;
otherwise |Δ| = 2^((d+h)/2).
```
The coset has 2^d elements, so the count of a specified square sign is (2^d±Δ)/2. To compute the sign when Δ≠0, factor out (-1)^q(x₀) and take the quadratic Gaussian sign of v↦q(v)+b(x₀,v) on V/(V∩W), for example using a symplectic basis. Thus dimensions determine the possible imbalance, but the *named* values determine which cosets realize it.

Proof: square Σ_{v∈V}(-1)^q(x₀+v) and group pairs by z=v+v'. The inner character on v sums to zero unless z is in the radical of b|_V, namely V∩W; there it sums to 2^d with sign q(z)+b(x₀,z). This last exponent is linear on the radical. The formula follows. The map from cosets to linear functionals on V∩W is onto by nondegeneracy of b, so exactly 2^(r−h) cosets have nonzero imbalance. Their positive-minus-negative count is ε·2^((r−h)/2), where ε=2^(−n/2)Σ_x(-1)^q(x) is the global Clifford Gaussian sign: sum all coset imbalances to verify it.

## Sharp marking threshold at eight

If r<n/2 then d>n/2 and V cannot be totally isotropic, so h<d and both signs occur in every nonempty fiber. At r=n/2 this can fail. On eight equal-sign generators prescribe b(x,e_1+e_2)=…=b(x,e_7+e_8)=1. These four independent checks include even parity as their sum. They force one chosen site from each pair, hence every lift has grade four and square +1. This is a physical monochromatic fiber of size 16, though the unmarked even register has both signs.

The same rank and parity can preserve both signs: use W=span(1,e_1,e_2,e_3), also rank four. Here b(e_1,e_2)=1, so the complementary four-space V is not isotropic; consequently all fibers have both signs. More generally a monochromatic fiber is possible iff V is isotropic, equivalently V⊂W, in which case exactly 2^(2r−n) fibers are monochromatic. This shows why a four-bin population or a count of marked bits cannot replace the named commutator form.

Three archive lenses: [per-family witness versus uniform certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17741-L17752) explains the quantifier distinction between one compatible lift and every marked fiber; [Eisenstein two-row lift](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34787-L34797) motivates retaining which physical coordinates are paired; [Moser spine versus flip gauge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56388-L56399) keeps the section witness apart from the unmarked carrier.
