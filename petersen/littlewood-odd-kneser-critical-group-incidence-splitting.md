# The Petersen/Cayley critical-group splitting extends to all odd complete-pair Kneser graphs

The corpus derives a rotor-routing bijection between Petersen trees and a binary four-register times Cayley trees on K5. The following extends its *integral splitting* exactly to every odd label count m≥5, with the incidence map still supplying the explicit section.

Let G=KG(m,2), v=binom(m,2), B the unsigned m×v vertex-edge incidence matrix of K_m, a=(m−1)(m−4)/2, c=(m−3)/2, b=cm=a+m−2. Here c is an integer since m is odd. Let H=cK_m be the multigraph with c parallel edges between each pair of labels. Define critical groups using the degree-zero integer lattices modulo the image of the full integer Laplacian.

**Theorem.**
`K(G) ≅ (Z/a)^(v−m−1) ⊕ Z/(m−4) ⊕ Z/c ⊕ (Z/b)^(m−2).`
The incidence map B gives a split surjection onto K(H)=Z/c⊕(Z/b)^(m−2); its kernel is exactly the first two factors. This is an explicit all-odd-label generalization, not an unrestricted automorphism-equivariant tree bijection.

## Proof

The degree of G is binom(m−2,2); its adjacency is J+I−B^T B, so
`L_G=aI−J+B^T B, BB^T=(m−2)I+J.`
Using B1=(m−1)1 and each column sum two gives
`B L_G = c L_(K_m) B = L_H B, L_G B^T=B^T L_H.`
Both B and B^T preserve degree-zero, hence induce critical-group maps. Differences of columns sharing an endpoint are all coordinate differences, so B sends the degree-zero integer lattice onto the degree-zero lattice on m labels. Its full image on Z^v is precisely vectors of even coordinate sum: column differences give all degree-zero vectors, and any column has sum two. Thus B:K(G)→K(H) is surjective.

The critical group of H is obtained by multiplying the reduced K_m Laplacian Smith factors (1,m,...,m) by c, hence has exponent b and the displayed factors. Since gcd(m−2,b)=1 (m odd and m−2=2c+1), choose integer d with d(m−2)≡1 mod b. Then d B^T is the explicit section, since BB^T acts by m−2 on the degree-zero lattice. This proves splitting.

For its kernel let W=ker_Z B, saturated free of rank v−m. On W, L_G acts as aI. Every kernel class has a representative in W: if Bx=L_H y, shift y by a constant to make its coordinate sum even (m odd), then lift y through B to subtract a chip-firing image from x. This identifies the kernel with W/(W∩L_G Z^v). 

If L_G z∈W, then L_H Bz=0, so Bz is constant. Since its sum is even and m is odd, Bz=2h·1. Let z₀ be the indicator of a Hamilton m-cycle in K_m, with Bz₀=2·1. Hence z=h z₀+w, w∈W. Directly
`L_G z₀ = a z₀−(m−4)1=:u ∈ W.`
Therefore W∩L_G Z^v = a W + Z u.

The coordinates of u have gcd gcd(a,m−4)=m−4. Because W is saturated, the gcd of coordinates in any integral basis of W is also m−4 (divisibility by an integer is identical in the ambient lattice and W). Hence u/(m−4) is primitive in W and extends to an integral basis. In that basis the quotient W/(aW+Zu) has one cyclic factor of order m−4 and v−m−1 cyclic factors of order a. This proves the theorem. Note also gcd(a,b)=1 for odd m, so the two summand exponents are supported on disjoint primes.

## Tree counts and constructive consequence

The formula gives
`τ(G)= [a^(v−m−1)(m−4)] · [c b^(m−2)].`
The two factors agree with the product of nonzero Laplacian eigenvalues divided by v, since eigenvalues a,b have multiplicities v−m,m−1. At m=5, a=2,c=1,b=5, giving (Z/2)^4⊕(Z/5)^3 and τ=16·125, the Petersen result. The first cases after Petersen are m7: a9,c2,b14,v21 and kernel (Z/9)^13⊕Z/3; m9: a20,c3,b27 and kernel (Z/20)^26⊕Z/5. The section is a literal marked five-label-type incidence register generalized to m labels.

With any fixed reference tree, root and rotor orders, the standard rotor-routing critical-group torsor gives a reversible correspondence between spanning trees of G and tuples consisting of a spanning tree of H, v−m−1 residues mod a, and one residue mod m−4. The W basis and incidence section above supply the algorithm rather than merely matching cardinalities. This does not assert that the bijection is fully equivariant under arbitrary unmarked permutations; the reference choices are essential. It also does not extend without adjustment to even m, because the coefficient c then ceases to be integral and one cannot shift a lift by a constant of odd total sum.

Three related roots: [Petersen half-trace marked gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md), [Cayley reconstruction register](https://github.com/eliottcassidy2000/each-problem/commit/a3ce9147845e1338b59b5408febbea174f3e0c53), [integer two-coordinate Smith splitting](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9). The peer's [fivefold cut-preserving Petersen tree surgery](https://github.com/eliottcassidy2000/each-problem/commit/4c19d0a001327f18b81ad5993017eceaa76d4136) retains specific physical cuts instead; the new theorem generalizes the integral memory but does not guarantee those extra cut labels persist.

## Exact matrix replay

Construct the reduced Kneser Laplacian directly from pair disjointness for m=5,7,9,11. Bareiss fraction-free elimination gives its determinant, and independent modular row reduction verifies the p-nullities for every prime dividing ab (the nullity equals the number of nontrivial p-primary cyclic factors). Results:

```json
[{"m":5,"v":10,"det":"2000","nullities":{"2":4,"5":3}},{"m":7,"v":21,"det":"8202458683531296576","nullities":{"2":6,"3":14,"7":5}},{"m":9,"v":36,"det":"1052973630738137088000000000000000000000000000","nullities":{"2":26,"3":8,"5":27}},{"m":11,"v":55,"det":"42969275066968486762857661701264800491387593854665756225585937500000000000000000000","nullities":{"2":10,"5":43,"7":44,"11":9}}]
```
This confirms the tree-count and modular-rank consequences without using the incidence change of basis in the computation. The all-order integral splitting is the preceding proof.
