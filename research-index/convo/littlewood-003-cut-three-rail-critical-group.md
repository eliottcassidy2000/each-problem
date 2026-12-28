# Convo passage 3 (lines 440–728): the cut three-rail carrier and an Egyptian determinant

The passage introduces three residue rails {0,3,6}, {1,4,7}, {2,5} on a cut eight-position interval, a distinction between phase and actual developmental height, Egyptian fractions and the numbers 2,4,8. Here is a literal graph construction with an exact all-depth arithmetic signal. It makes no empirical assertion about developmental categories.

## Cut versus closure
On [0,n), draw i→i+d when i+d<n. For n≥d the components are d directed paths, with vertex counts ℓ_i equal to q+1 on r labels and q on d−r, where n=dq+r, 0≤r<d. Adding the omitted arrows i→i+d mod n makes gcd(n,d) cycles. Thus for n=2^k and d=3 the three cut rails become one closed clock, although the three parts are meaningful before closure.

Rather than adding that particular reset permutation, form a different explicit undirected carrier: identify the initial sites of the rails as a common source, and attach the last site of every rail to a common new sink by an edge. Each rail is now a source-sink path of edge length ℓ_i (total n edges). This is a parallel-path graph, allowing parallel length-one edges. The graph is not the original cycle; its reset is a pair of hubs, and the difference matters.

## Egyptian critical-group law
For any positive lengths ℓ_1,...,ℓ_d, d≥2, the number of spanning trees of the parallel-path graph is
```
τ = (product ℓ_i) sum 1/ℓ_i.
```
A tree keeps precisely one whole source-sink rail and deletes exactly one edge on every other rail; conversely such deletions make a connected acyclic graph. Thus the Egyptian sum is physically a weighted tree count, not only a numerical analogy.

More strongly, the critical group's determinantal divisors δ_j are the gcd of products of j distinct lengths for 1≤j≤d−2, and δ_(d−1)=τ. Proof: integral cycle basis differences between each first d−1 rail and rail d give Gram matrix M=diag(ℓ_1,...,ℓ_(d−1))+ℓ_d 11ᵗ, presenting the critical group by the integral cycle-lattice discriminant. One can also obtain this presentation by eliminating degree-two vertices from the edge/cut and cycle relations. A minor of size j is zero if row and column sets differ in more than one index; if they differ in one index it equals ±ℓ_d times the product on their intersection; a principal minor is the product of its j lengths plus ℓ_d times the sum of all (j−1)-fold products from those lengths. Thus every minor is divisible by the stated gcd. For j≤d−2, each (j−1)-subset of the first d−1 labels has at least two unused labels, so the minor with one differing index realizes every product involving ℓ_d. Subtract these from the principal minors to get all products without ℓ_d. This proves equality of gcds; the determinant lemma gives τ. For balanced lengths q and q+1 with 0<r<d the gcd is explicitly q^max(0,j−r)(q+1)^max(0,j−(d−r)), and consecutive divisor ratios are the invariant factors.

## The three cut rails at dyadic depth
Set d=3, n=2^k, k≥2. Always r=1 or 2, so gcd of the lengths is one, hence the critical group is cyclic. 
* r=1: (ℓ_i)=(q+1,q,q), τ=q(3q+2)=((n−1)/3)(n+1).
* r=2: (ℓ_i)=(q+1,q+1,q), τ=(q+1)(3q+1)=((n+1)/3)(n−1).
In either case,
```
K ≅ Z/((4^k−1)/3).
```
The 4,8,16,32,64-site carriers therefore give critical orders 5,21,85,341,1365. At k=2^a, a≥1, the order is the product of Fermat numbers F_1...F_a, from the identity product_{j=0}^a F_j=2^(2^(a+1))−1 and F_0=3. This is an exact Fermat echo in a cut-reset carrier, **not** a proof that the factors are prime or that there are only five Fermat primes. Composite factors remain invisible to the real phase clock but visible to the cyclic group's primary decomposition.

For the eight-position passage, the rails have lengths 3,3,2 and Egyptian sum 7/6; their product 18 gives 21 trees. Had one simply closed the stride-three cyclic clock on eight sites the critical group would instead be Z/8; the chosen gluing law changes the invariant.

## Prime geometry scope
A symmetric prime pair p±1 about an even n>4 requires 6|n (otherwise one endpoint is divisible by 3 and larger than 3). The literal nonmultiple-of-six midpoint exception is 4, not all of 2,4,8. The dyadic sequence nevertheless alternates its residue mod 3, and above that alternation is exactly what balances the three cut rails and removes any additional Smith factor. No prime-pair existence is inferred.

Three links: [two Smith cyclic lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [marked Gray phase](https://github.com/eliottcassidy2000/each-problem/commit/a41b5ed3b9bfa24bf8d72b819dd1e0c3d4dcbe4f), and the [Fermat norm-sheet equivalence](https://github.com/eliottcassidy2000/each-problem/commit/8ae0b2ea5c42c9cb41b2c20a22fd390a1bc24822). The new result keeps the literal reset geometry and critical-group torsion together.
