# Rotation 340 — typed Grinberg–Stanley power sums DO determine the deformed Eulerian GF

Source: [Opus March 7 S34](https://github.com/eliottcassidy2000/math/commit/5df495d7c5d62b73d1af8147ab46c5303800c403). The archive proved the local cycle deletion equality and observed excess grouping, but its statement that power-sum expansion loses the information for G_T(t,x) is too strong. Individual descent SETS need unspecialized quasisymmetric data; the NUMBER of descents and the entire typed deformation follow from power sums by a principal specialization and finite binomial inversion.

Use the Grinberg–Stanley U_T in the fundamental quasisymmetric basis (each permutation contributes F_{n,D}, with D the set of backward-adjacency positions; reversing the tournament convention merely reverses the count). Evaluate at q ones. A weakly increasing word of length n in {1,...,q} with strict steps at a prescribed D has
binom(q+n−1−|D|,n)
choices, by subtracting the accumulated mandatory strict rises. Thus U_T(1^q)=sum_k a_k(T) binom(q+n−1−k,n). The ordinary generating series in q is exactly
sum_(q>=0) U_T(1^q)t^q = t E_T(t)/(1−t)^(n+1).
Indeed the shifted binomial sequence attached to k starts at q=k+1. Consequently the power-sum expression for U_T determines the complete forward/backward COUNT polynomial. Here a_k is interchangeable between forward/backward by reversal symmetry.

## Typed deformation, not merely x=2
The OCF bridge expresses U_T=sum_S 2^|S| product_{C in S} p_(|C|) * p_1^(n−sum_C |C|), over disjoint directed odd cycles S (empty collection included). Apply the formal power-sum specialization
p_1=q, and p_l=(x/2)q for every odd l>=3.
Arbitrary even power sums may be set to zero since their coefficients vanish in this expression. Call the result Q_T(q,x). Every packing of a cycles and excess 2e=sum_C(|C|−1) contributes x^a q^(n−2e). Hence Q_T(q,x)=sum_(e,a) I_(e,a)x^a q^(n−2e), the exact named excess register.

Using the Eulerian power-sum generating identity, we get
G_T(t,x)=(1−t)^(n+1)/t * sum_(q>=0) Q_T(q,x)t^q
=sum_(e,a) I_(e,a)x^a E_(n−2e)(t)(1−t)^(2e).
This is precisely the source's trivariate GF (since the exponent is even), including all special axes and parity. In particular the entire typed G is an explicit linear transform of U_T in the power-sum basis. No fine descent-set distribution is reconstructed, and the x deformation is a formal specialization in the symmetric-function algebra, not necessarily a finite alphabet of positive variables.

## Exact finite observer count
For fixed x, Q_T(q,x) is a polynomial in q of parity n with nonzero exponents n,n−2,... (smallest 1 for odd n, 2 for even n). Hence m+1 positive q readings for n=2m+1 and m readings for n=2m suffice to reconstruct it over Q by a Vandermonde in q² after removing q or q². The leading coefficient is universally 1 (empty collection), so one fewer independent reading suffices. On the ambient polynomial module these bounds are sharp by dimension, though physical tournament images can have smaller rank. The same q readings can be taken with x indeterminate to obtain the entire deformation, not merely E_T. Integer divisibility in this Vandermonde reconstruction must be retained; invertibility over arbitrary finite fields is not asserted.

Archive bridges: S39b cycle trace aggregate; S32 ordered-partition derivative count; S33 shifted gamma-positive reduced coefficients. Peer Noether's strong incidence collision shows additional structure can still be missed even by joint counts; here the precise distinction is what U_T DOES determine (descent count/excess) versus what it need not determine (fine cycle configurations, named endpoints). This resolves the apparent source contradiction rather than claiming U_T determines homology or isomorphism.
