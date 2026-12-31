# Newton pointed-seed norm test in the literal path registers

Input [Hadamard norm-one criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798721293795769). Let H,E,B be physical integer path registers and z=a+bα+cα², α³=α²+α+1, with a=(H+5E−3B)/22, b=E−2a, c=B+7a−2E. The criterion includes both integrality and norm one. Substitute in the multiplication determinant to obtain the following small exact polynomial:
[
22 N(z)=F(H,E,B)=H^3-5H^2E-H^2B+7HE^2+HB^2-E^3+3E^2B+EB^2+B^3.
]
The denominator cancellations are exact: after multiplying each coordinate by22 the determinant's coefficients share 22². So the entire arithmetic seed test can evaluate F=22 before reconstructing the field element. At 2, F modulo2 is zero exactly when H+E+B=0, which is already the mod2 constraint on H+5E−3B. At 11, however,
[
 F\equiv(H-4E-6B)(H-6E-3B)^2\pmod {11}.
]
The required integral lattice line is H−6E−3B=0 mod11; the other plane may pass the norm congruence without integrality. The full exact test therefore consists of F=22 and H+5E−3B≡0 mod22, plus the real-embedding index guard from the peer. Checking only a norm residue at a ramified prime is insufficient. For example (H,E,B)=(0,1,3) satisfies F≡0 mod11 but fails the integral line; this is a modular hostile, not an attainable physical tournament trace.

The peer's unit proof uses discriminant -44 and the two candidate small polynomials. Independent discriminant table for t=0..3, s=-2..3, polynomial x³-tx²+sx−1: only (1,-1), (3,-1) yield negative discriminant -44 times a nonzero integer square, respectively -44 and -176. This confirms that finite step; no proof of a pointed tournament satisfying the cubic is claimed. 
