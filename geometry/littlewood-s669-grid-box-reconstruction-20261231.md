# S669: exact box reconstruction from local degree or corner growth data

Source: [actual S669 equinumerosity toy](https://github.com/eliottcassidy2000/math/blob/a718474ab828989abfd45665661f144bd5c2cbd7/07-reflections/equinumerosity-outer-extension-usability-s669.md). The path on 27 sites, 3×9 grid, and 3×3×3 box have the same cardinality yet different degree/local growth/deletion profiles. The following theorem characterizes the retained observer for **every finite rectangular grid box**, not merely these examples.

Write G=P_{n_1} □ ... □ P_{n_d} with n_i>=2 (unit factors omitted). Its vertex degrees add across Cartesian coordinates. A path factor has two degree-one endpoints and n_i-2 degree-two interior vertices. Consequently the exact degree generating polynomial of the product is
D_G(z)=sum_v z^deg(v)=product_i (2z+(n_i-2)z²)=2^d z^d product_i (1+(n_i-2)z/2).

**Degree histogram reconstruction theorem:** among rectangular grid boxes the degree histogram uniquely determines the entire multiset of side lengths. The least exponent is d, so dimension is already visible without knowing cardinality or any other data. The remaining normalized polynomial has roots −2/(n_i−2) for all n_i>2, counted with multiplicity. Its degree deficit from d is precisely the number of side factors n_i=2. Hence the spectrum of lengths is recovered (or use elementary symmetric polynomials and a univariate root calculation). Conversely the side multiset determines the box by permuting coordinates. This also proves exact stability of the dimension read under arbitrary positive layer extension of any side.

A bounded moment read suffices if d is given (or supplied by the minimum degree). At a uniform random vertex, D-d is a sum of independent Bernoulli variables with success probabilities p_i=(n_i−2)/n_i, because coordinates are independently uniform and "interior" has that probability. Thus E[(D-d)_k]/k! is the kth elementary symmetric polynomial in the p_i, for k=1,...,d. Newton's identities, or direct root reconstruction from the monic polynomial with these elementary coefficients, recover the probability multiset including zeros, hence n_i=2/(1-p_i). This is an exact alternative to retaining all vertex degrees, with the number of needed moments tied to dimension.

## Corner-distance observer

A corner is precisely a vertex of degree d (minimum). Let G_corner(z)=sum_v z^dist(corner,v). Manhattan distance separates coordinates, so
G_corner(z)=product_i(1+z+...+z^{n_i−1});
(1-z)^d G_corner(z)=product_i(1-z^{n_i}).
The cardinality of the distance-one sphere gives d. The smallest positive nonzero coefficient of the product is at the smallest side length n, with coefficient minus its multiplicity. Divide by the corresponding (1-z^n) power, repeat, recovering all side lengths. Equivalently the cyclotomic multiplicities count side lengths divisible by each divisor >1; Möbius inversion retrieves exact side counts. Thus the full rooted sphere histogram from ANY corner alone determines the box. Unlike the cardinality read or a generic root's very short radius, this is an exact reconstructive observer on the specified product family.

## The exact prime-power 3→5 count

For cardinality N=p^a, every side length is p^{e_i} with e_i>=1 and sum e_i=a. Up to isomorphism rectangular boxes of this cardinality are exactly the integer partitions of a, by the degree reconstruction theorem. At dimension d their count is the number of partitions of a into d parts. Hence both 27=3³ and 125=5³ have exactly three box types, corresponding to partitions (3),(2,1),(1,1,1); both 81=3⁴ and 625=5⁴ have exactly five types, partitions (4),(3,1),(2,2),(2,1,1),(1,1,1,1). This is a literal 3→5 transition in a finite grid-box carrier, not an identification with Moore or Platonic objects.

At N=27, grid-side examples and local degree polynomials:
* 27: 2z+25z².
* 3×9: 4z²+16z³+7z⁴.
* 3×3×3: 8z³+12z⁴+6z⁵+z⁶.
The archived histograms are exact and now have an all-dimensional formula.

Neither degree histogram nor corner growth in an arbitrary unrelated graph identifies topology or Euclidean dimension. The theorem requires the product-of-paths class, and no conclusion follows for continuum cardinality or Royle equivalence. Also, adding size-one factors would be undetectable, so the condition n_i>=2 is necessary to recover geometric factor count.

Three archive lenses: [radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70). The [rooted score fiber](https://github.com/eliottcassidy2000/proven-conjectures/commit/1d7ec7bf48b3c60aa462ccf78c93256874cdebb1) likewise separates a sufficient degree register from the missing attachment labels. Here the Cartesian product hypothesis is exactly what makes the local histogram identifying.

## Replay

Enumerate nondecreasing length tuples with 1<=d<=5 and 2<=n_i<=12. Compute the product degree and corner polynomials by integer convolution. Group by total cardinality and compare the full integer degree or corner polynomial within each group. Additionally recover all n_i from normalized degree polynomial by factoring its explicitly known linear factors or the recursive smallest coefficient of the corner product. The accompanying formulas prove the all-order reconstruction; the finite replay checks sample product types rather than replacing the factorization argument.