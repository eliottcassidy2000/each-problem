# S324 extension: the logarithmic Hilbert geometry of conditional gaps and fixed-count fibers

Source [gap structure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/GAP_STRUCTURE.md) gives a conditional finite-cage iff criterion for cofiniteness. The [fixed-count fiber](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/FIXED_COUNT_FIBER.md) gives its padding degree from the SCC skeleton. The following refines both, retaining the same explicit hypotheses; it does not assert existence of any new gap.

## Exact gap Hilbert series on a finite residual cage

Assume all odd primes other than 7 occur and P={p>=5 prime other than7 : 7p absent} is finite, of size r. Use the archived attained 49,63,343 and absence of 7,21. Every hole then has form
```
7 * 3^epsilon * product_(i=1)^r p_i^a_i, epsilon in {0,1}, a in N^r.
```
For each fixed epsilon define D_epsilon as the set of hole exponent vectors. Because every p_i itself is realized, its complement is coordinatewise upward-closed. By Dickson's lemma, let G_epsilon be the finite set of minimal attained exponent vectors (possibly empty; possible zero vector). Thus the hole series is exactly
```
F_epsilon(x)= [sum_(J subset G_epsilon) (-1)^|J| x^(vee J)] /
               product_i (1−x_i),
```
where vee J is coordinatewise maximum and vee empty=0. This is plain inclusion-exclusion for the attained orthants; no formal series is claimed to compute the unknown minimal generators. It is the standard squarefree-support/monomial-ideal form of the finite-prime gap structure.

## Exact logarithmic growth dimension and coefficient

Partition each coordinate into the consecutive integer intervals split at 0 and all occurring generator coordinates, with the final interval unbounded. Every product cell is uniformly attained or uniformly absent (each generator test is constant on a cell). In an absent cell let I be its free coordinate set, d=|I|, and b its number of bounded-coordinate choices (the product of bounded interval lengths). Let d_* be the maximum d over both epsilon sectors (take no holes separately). If d_*=0 all holes are finite. If d_*>0, the number G(X) of holes <=X satisfies
```
G(X)=C (log X)^d_* + O((log X)^(d_*−1)),
C = sum_(absent cells with |I|=d_*) b / [d_*! product_(i in I) log p_i].
```
Indeed fix the bounded coordinates and the lower endpoints of the free tails. Counting the remaining nonnegative exponent vectors with sum a_i log p_i<=log X−O(1) is counting lattice points in a fixed simplex. Compare each lattice point to its unit box: enlarging or shrinking the intercept by sum log p_i gives volume main term and the stated error. There are finitely many cells.

Thus the log-growth exponent is not always |P| and not merely a finite/infinite flag. It is the largest size of a subset I that contains NO support of any minimal attained generator in the relevant epsilon sector. Proof: if such a subset exists, all vectors with support contained in I lie in the hole downset; conversely an unbounded cell on variables I contains arbitrarily large values of each, so any generator supported on I would eventually make the cell attained. This identifies a precise independence complex on the obstructing prime coordinates. Empty generator set gives dimension r; a zero generator kills that entire sector. The finite-hole criterion of S324 is exactly that no free axis survives, but the new formula prices all higher-dimensional hole families.

The same reasoning applies to the more general finite residual cage of the source: use a separate residual m, and distinct attained bases p^a_p or outside prime q for its coordinates. For each fixed residual, exponent vectors form an upward-closed attained set, and the same cell formula applies with log of the corresponding attained bases. Different residuals are unique by Euclidean division of the prime exponents. This holds under the source's finite outside-exception hypothesis, not for an uncontrolled infinite prime dictionary.

## Fixed-count fiber degree from the same exact prime coordinates

Under the assumption all odd primes except7 are attained, let h=7^e m with gcd(m,7)=1, and let Omega(m) be the count of prime factors with multiplicity. For h attained, the degree of its eventual ordinary-class padding polynomial equals the maximum number of nontrivial SCC factors.

For e=0 it is Omega(m). For e>=2 it is
```
degree(h)=floor(e/2)+Omega(m).
```
Lower bound: write e as even pairs or one triple plus pairs, use known 49/343 and the available prime m-factors. Upper bound: each component containing exactly one 7 must consume at least one non-7 prime, since 7 itself is absent; components containing >=2 sevens cost at least two sevens each. If there are a single-seven and b multi-seven components, at most Omega(m)−a other nontrivial components remain. Total <=b+Omega(m)<=floor(e/2)+Omega(m).

For e=1, define t(m)=min {Omega(d): d divides m, 7d attained}, infinite if no such divisor. Then h is attained iff t(m)<infinity, and
```
degree(7m)=1+Omega(m)-t(m).
```
A minimal such divisor gives a strong 7d witness (a proper factor containing7 would contradict minimality), and the remaining prime factors can be placed independently. Conversely any skeleton contains one component of count7d, all other components consume at least one prime factor of m/d. Thus the degree deficit is the weight of a minimal attainable exponent generator below the target. For a 7-free cofactor solely 3^k, the source's 7,21 absent and 63 attained give t=2 (k>=2), so degree=k−1 exactly. For h with v7=1 inside a finite cage, the same minimal-generator data that gives the gap Hilbert series gives the padding dimension.

This is a genuine conditional link between prime-exponent geometry, the existence of whole rays of holes, and neutral tournament degrees. It needs no rechecking of the archived witnesses. It does not decide the remaining prime or 7p targets.

## Fresh roots

- [S338 compression stress-test](https://github.com/eliottcassidy2000/math/commit/fa5dd90d12900f240b8540a3357f6f5670b71550): a finite candidate grammar should be evaluated by actual coverage and explicit missing support, not extrapolated from a convenient sample.
- [S179 persistence barcode](https://github.com/eliottcassidy2000/math/commit/a5e834c896e013ce145ad7950ef314adf6338bf5): each free exponent direction is a literal unbounded persistence slot, not just one scalar gap count.
- [S230 bounded-modulus anti-concentration](https://github.com/eliottcassidy2000/math/commit/25872952c76120bb65880fb446a7ce54f431a737): replacing a finite cage by all primes would change the entire asymptotic problem; the bound must retain its actual base coordinates.
- Peer [finite increment dictionary](https://github.com/eliottcassidy2000/each-problem/commit/3aab1d7a3016d42add3b5c495da79346e37f1c3c): a finite exact local inverse has a separate growth constraint. Here finite exponent-generator geometry gives the global conditional gap count and neutral fiber degree.
