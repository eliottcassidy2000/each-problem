# Cayley-transformed cyclotomic polygons: signed norms and exact integral Smith ladders

Transfer 635, raw372, [Kind-Pasteur March 15 S116d2](https://github.com/eliottcassidy2000/math/commit/b6f4d97aae74a3dbb7caafc00ff895cf17edcd9f). Q(z)=(1+z)/(1−z) sends e^{it} to i cot(t/2) away from z=1. The source's finite prime checks generalize to every odd polygon; the equality of an alkane hydrogen count and a dihedral order is only cardinality, not an isomorphism of their symmetry groups. Cyclic order four is not the entire D4. We retain the actual integral defect hidden by the continuous change of coordinates.

## 1. Full and primitive cotangent products

For odd n≥3, ζ=e^{2πi/n},
```
∏_{k=1}^{n−1}(1−ζ^k)=n,
∏_{k=1}^{n−1}(1+ζ^k)=1,
∏_{k=1}^{n−1}cot(πk/n)= (−1)^((n−1)/2)/n.
```
The first two follow by evaluating (X^n−1)/(X−1) at 1 and −1. Even n has a zero cotangent factor. For the primitive vertices at any conductor n≥3 put d=φ(n), Φ=Φ_n. The product over k coprime to n is exactly
```
∏ cot(πk/n) = (−1)^(d/2) Φ(−1)/Φ(1).
```
This is a signed norm, since d is even and Q=i cot. Classical cyclotomic evaluation gives Φ_n(1)=p for n=p^a, 1 otherwise; Φ_n(−1)=p for n=2p^a with p odd, 2 for powers of 2, and 1 otherwise (n≥3). It follows by divisor induction at 1 and the identities Φ_{2m}(X)=Φ_m(−X) for odd m>1 and Φ_{2^a m}(X)=Φ_{2m}(X^{2^{a−1}}). The primitive odd-polygon product sees a denominator p only for a prime power; for other odd conductors its magnitude is one. The full product sees 1/n regardless of primality.

## 2. Exact Smith ladders, first in the full cyclotomic ring

Let O=Z[ζ] (the full cyclotomic integer ring, see [Neukirch, §10](https://www.math.utoronto.ca/~ila/Neukirch_Algebraic_number_theory.pdf#page=72)). Write either π=1−ζ or π=1+ζ, and b=2/π−1. These are Q(ζ) and its reciprocal, respectively. If n is not a power of 2 choose the sign so |Norm π|=1, always possible by the evaluation table above. Then u=1/π is an algebraic unit generating O as an integer ring: its inverse is an integer polynomial in u (constant norm ±1), hence ζ=±(1−1/u) lies in Z[u]. The basis 1,u,…,u^{d−1} spans O. Now Z[b]=Z[b+1] and b+1=2u, so the index inclusion has literal diagonal form
```
Smith(O/Z[b]) = (1,2,4,…,2^{d−1});
[O:Z[b]]=2^{d(d−1)/2}.
```
No odd-primary loss. Thus even when the norm is ±1 and the field remains unchanged, the Cayley chart loses all these named integral coordinates.

For n=2^a≥4, either sign has norm 2. Choose π=1+ζ. It generates the only prime above 2, v_π(2)=d and u=2/π is integral. Now b=u−1. For i=1,…,d−1 the normalized u^i/2^{i−1} is integral and has π-valuation d−i, distinct from each other and from 0 for i=0. Such a family is a Z₂ basis: any linear combination with some unit coefficient has valuation <d by distinct residue classes, so the reductions mod2 are independent. No extra odd-prime index occurs, from the determinant difference formula
```
b_i−b_j = ±2(ζ_i−ζ_j)/(π_iπ_j).
```
Hence the Vandermonde basis change has absolute determinant 2^{d(d−1)/2}/|Norm π|^{d−1}=2^{(d−1)(d−2)/2}; this equals the product of the proposed diagonal factors. Therefore the normalized family is an integral global basis, yielding
```
Smith = (1,1,2,4,…,2^{d−2}).
```
At n=4,d=2 it is (1,1); at n=8,d=4 it is (1,1,2,4); at n=16,d=8 it is (1,1,2,4,8,16,32,64). The missing rung is a real ramification correction, not just parity of the cotangent product.

The other sign at an odd-prime ramified conductor is generally nonintegral: n=p^a with π=1−ζ, or n=2p^a with π=1+ζ. There b has uniformizer valuation −1 at the unique prime above p. Its smallest positive integer scale making it integral is p. For b'=p b, the corresponding powers of b'+p=2p/π have 2-local valuations i, p-local uniformizer valuations i(d−1). Divide the i-th power by 2^i p^{max(0,i−1)}, i=0,…,d−1. These normalized vectors are integral. Locally at 2 the sign denominator is a unit and its inverse generates the cyclotomic order, so they give a basis; at p their uniformizer valuations are distinct residues 0,d−1,…,1. The Vandermonde index is (2p)^{d(d−1)/2}/p^{d−1}, so global product again agrees. Thus the exact scaled bad-chart Smith factors are
```
2^i p^{max(0,i−1)}, 0≤i<d.
```
This separates the 2-adic coordinate rescaling from the odd ramified denominator.

## 3. Square chart and the real subfield

Put t=ζ+ζ^{-1}, m=d/2. The real integer ring O^+=Z[t]: every power of ζ is in Z[t]+ζ Z[t] by ζ²−tζ+1=0, and reality forces the second coefficient zero; the decomposition is unique over Q(t). The chosen integral b above has b²=1±4/(t∓2), with denominator the corresponding real norm π·conjugate(π) up to sign. Its real norm has the same absolute value as Norm_K π.

For the unit choice extend the previous basis method, now using 1/(t∓2) as an integral unit generator. Powers of b²−1 are multiples by 4^i, giving
```
Smith(O^+/Z[b²])=(1,4,16,…,4^{m−1}).
```
For a dyadic conductor, t+2 has norm 2 and uniformizer valuation 1 in the totally ramified real field, v(2)=m, so 4/(t+2) has valuation 2m−1. Divide its i-th power by 2^{2i−1} for i≥1. Distinct residual valuations m−i give a local basis as above. The real pair-difference determinant is 4^{m(m−1)/2}/2^{m−1}=2^{(m−1)^2}, exactly the proposed product. Therefore
```
Smith(O^+/Z[b²])=(1,2,8,32,…,2^{2m−3})  (m≥2);
m=1: (1).
```
In particular squaring the chart does not merely pair signs; it changes the integral ladder step from 2 to 4 and alters the dyadic exceptional start. These are field order inclusions, not the Smith form of a tournament critical group.

## Exact finite crosscheck

For all 38 n=3,…,40, independently construct Φ by exact polynomial division of X^n−1 by previously computed divisor polynomials. For the chosen sign c=±1 set a=Φ(c), q(X)=(Φ(X)−a)/(X−c); 2/π=2c q(ζ)/a. Multiply powers in Z[X]/Φ, divide each column by its predicted factor, test exact divisibility and determinant ±1 via fraction-free Bareiss. All 38 full lattices pass, including dyadic 4,8,16,32. For the real chart repeat with (b²−1)^i, divide by its predicted factors, and append ζ times each normalized vector: the resulting d-column matrix is a full integral basis iff the m real columns form the real integral basis. All 38 pass. Finally repeat the bad-chart test with p=Φ(c)>2 and 2p/π=2c q(ζ); all 22 eligible sign-conductor pairs through n=40 pass. This is 98 exact integral-basis certificates, independent of the discriminant argument.

## Connections and scope

* [Cyclotomic critical packet](https://github.com/eliottcassidy2000/math/blob/778df4f46726bb21fa4acc4e50b03217c2be8874/research/euclid-crypto005-cyclotomic-cayley-critical-packet.md) uses integral root valuations to separate norm and Smith on a circulant critical group. Here the coordinate change itself supplies all Smith factors.
* [Ferrers decimated Smith](https://github.com/eliottcassidy2000/math/blob/778df4f46726bb21fa4acc4e50b03217c2be8874/research/shannon-ferrers-jordan-named-observability-decimated-smith.md) builds an integral power basis after isolating a local uniformizer; our full/real Cayley ladders use the same type of basis proof but a different order.
* [Dyadic two-branch seam](https://github.com/eliottcassidy2000/math/blob/778df4f46726bb21fa4acc4e50b03217c2be8874/research/kaczynski-cycle-seam-full-dyadic-smith-spectrum-two-branch-quotient.md) warns that total resultant height does not determine the partition. The dyadic polygon here indeed moves the initial rung.
* The peer's [projective Cayley chart](https://github.com/eliottcassidy2000/each-problem/commit/fd025d7dfaf3c5f6cc2e11d707da9ddb0b778494) keeps the missing bit at the prime 2; the present full order carries a growing ladder of named bit depths. They are distinct structures.

And independently the live follow-ups to transfer634 establish the entire unmarked slot-vector invariance under recursively oriented ternary lifts, via reversing the list of maximal runs in a quotient while preserving each internal run. The peer's [13-site start witness](https://github.com/eliottcassidy2000/each-problem/commit/ea6980868fdbc3929215501ab1c3f87f468ed23d) then shows that a named start can recover orientation information a scalar cannot; that finite example is peer-reported here.

Next: investigate whether the source's cotangent polynomial over all *nonprimitive* vertices has integral inter-conductor extensions not accounted for by these separate primitive Smith ladders. No identification with molecular symmetry, a Fermat cutoff, or a tournament existence theorem is claimed.
