# Explicit degree-13 Macaulay height bridge for a supplied smooth plane cubic

## Scope
The arithmetic seed and the global Tate–Shafarevich obstruction are separate from the effective reconstruction of a rational point once its Jacobian coset is supplied. This note identifies exactly the latter height cost, over every number field, including at flexes. It does not bound the moving surface slice parameter or assert global solubility.

## Covering and the missing register
For a smooth plane cubic C over a number field K let D be its line-divisor class, E=Jac(C), and pi(P)=[3P-D]. This is the degree-nine covering over K (over an algebraic closure it is multiplication by 3 followed by a translation). Fisher–Sills, *Local solubility and height bounds for coverings of elliptic curves*, [Lemma 3.3, Theorems 3.8 and 4.1](https://www.dpmms.cam.ac.uk/~taf1000/papers/htbounds.pdf), give homogeneous degree-six covariants F,G representing the x-coordinate on the Jacobian (up to the stated choice of Weierstrass chart). They have no common projective zero on C in characteristic zero. The full map includes the y-coordinate, so the x-coordinate alone is not asserted to determine a point. In particular [F:G] stays defined also when pi(P)=O. These properties, not a conjecture about heights, are the only inputs to the following uniform certificate.

## Coefficient-only certificate
Write U for the cubic equation and V for the concatenated coefficient vector of U,F,G, with a 1 adjoined. Let B=h(V) (absolute logarithmic projective height). For every geometric P on C,
```
   6 h(P) - 104 B - log(105!) <= h([F(P):G(P)])
                              <= 6 h(P) + B + log(28).
```
All constants are explicit; no bad-prime list, local point, model minimalization or unknown global point is needed to compute the bound. Fisher–Sills give sharper local bounds; this is a coarse uniform linear-algebra alternative.

Proof: U,F,G have no common projective zero, so they form a homogeneous regular sequence in K[x,y,z]. The Hilbert series of the quotient is (1+t+t²)(1+...+t⁵)², top degree 12 with coefficient 1. Thus degree 13 is exactly the first degree where every monomial belongs to the ideal. The Macaulay map from S_10 ⊕ S_7 ⊕ S_7 to S_13, by multiplication with U,F,G respectively, has 105 rows and 138 columns and full row rank. Fix any 105-column minor with nonzero determinant Delta. This choice is made by finite linear algebra solely on the coefficients. For each i=1,2,3 its adjugate produces
```
   Delta x_i^13 = A_i U + B_i F + C_i G
```
with coefficients of A_i,B_i,C_i among signed 104-row cofactors.

At every nonarchimedean place put M_v=max(1,|coefficients|_v), H_v=max|P_i|_v, T_v=max(|F(P)|_v,|G(P)|_v). Use the identity for a maximizing coordinate. Since U(P)=0 and coefficients of the multipliers have size at most M_v^104, |Delta|_v H_v^13 <= M_v^104 H_v^7 T_v. At archimedean places insert the factor 105! (at most 105 selected columns, and each cofactor has at most104! terms). These inequalities apply after extension to ANY field of definition of P. Summing the logarithms with normalized place weights, the product formula cancels Delta, and gives the lower bound. The upper bound uses at most binom(8,2)=28 monomials per sextic and the same M_v. Notice 12 cannot replace 13 in this full-surjectivity argument: the top homogeneous quotient dimension is exactly one. This is a sharp degree threshold for this particular certificate, not a sharp height constant.

## One coset, not a whole global point hunt
If C(K) is nonempty, the torsor action shows pi(C(K)) is exactly ONE coset of 3E(K) in E(K): translating a point by R changes pi by 3R. Conversely if ANY one representative t of that coset is supplied, a K-point occurs in the finite degree-nine fiber pi^(-1)(t). Testing a supplied finite complete system of representatives for E(K)/3E(K) is therefore sufficient to decide C(K) and reconstruct a point; we do not need generators for E over the cubic splitting field. The finite fibers are obtained by bounded elimination with the full covering map; alternatively x-coordinate fibers have degree at most18 and any K-point of such a fiber certifies C(K), even if it maps to -t. Infinity is retained in this projective formulation.

In particular, if representatives with x-height at most H are supplied (where x(O)=infinity has height zero), any soluble C has a K-point with logarithmic plane height at most
```
           (H + 104 B + log(105!))/6.
```
This can instead be used as a primitive-recursive search bound after clearing denominators, bounding all field embeddings, and using finite bounded-height enumeration in the supplied field. For rational points the certificate reads literally as an integer height bound. More strongly, the minimum plane height of a soluble C agrees up to the two displayed additive coefficient constants with one sixth of the minimum Jacobian x-height in its correct coset. The missing global assertion is that the 3-cover class belongs to the rational Kummer image; local solubility only puts the class in the Selmer group. A finite bound on heights of representatives of *actual* E(K)/3E(K) would address this gate, but a bound on the number of abstract Selmer classes cannot supply those representatives. And a bound for a supplied moving plane section does not bound the parameter selecting one.

## Independent archive crosschecks
- [Bounded-height versus cardinality](https://github.com/eliottcassidy2000/abstract-structures/commit/b8e130d8b4bfc862b92b615abf1d4a6d3227a612): Farey exclusion needed a literal denominator cutoff; here the determinant gives one only after the Jacobian class representative is supplied.
- [Ferrers Hessian and integral Smith](https://github.com/eliottcassidy2000/math/commit/3136baecdab1fc30104e2dbf7e2ae98ad1d46688): the nonunit denominator-free cofactor data are not visible from a rational rank. Here Delta cancels globally, but its cofactors still price the height.
- [Endpoint coset automaton](https://github.com/eliottcassidy2000/math/commit/8c5a3d7bdb4a0c043d567f23471d533c97a77b19): a finite endpoint congruence register is distinct from an exact height gate. Here that distinction is between the 3-Selmer coset and its actual rational representative.

The contemporaneous Hadamard torus-torsor S-unit decoder solves supplied multiplicative descent by stripping outside-S valuations. The projective cofactor argument above is the genus-one downstream analogue, but cannot strip the Mordell–Weil/Sha obstruction. Euclid's trace-pole check motivates retaining the point at infinity in the covering map.

## Tiny exact replay (node)
```js
const assert=require('node:assert/strict');
let a=Array(13).fill(0);
for(let i=0;i<3;i++)for(let j=0;j<6;j++)for(let k=0;k<6;k++)a[i+j+k]++;
assert.equal(a[12],1); assert.equal(a.reduce((x,y)=>x+y),108);
const dim=d=>(d+1)*(d+2)/2;
assert.equal(dim(13),105); assert.equal(dim(10)+2*dim(7),138);
assert.equal(dim(6),28);
console.log(a, 'degree-13 rows=105 columns=138');
```
