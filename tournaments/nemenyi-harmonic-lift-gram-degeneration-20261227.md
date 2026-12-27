# S51h: the three-dimensional lift span has no uniformly conditioned basis of named unit lifts

Source [S51h residual subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Use the companion S51g inflation family with t=s=q. Let z1,z2,z4 be the named positively directed, unit H1 harmonic deletion cycles, extended by zero on omitted stars. Signed arcs are in a common complete oriented edge basis.

## Exact Gram
On a cyclic three-block card with sizes a,b,c and I=abc/(a+b+c), a unit lift has lane value sqrt(I)/(ab), sqrt(I)/(bc), sqrt(I)/(ca). All three card orientations agree on their common used arcs. By the exact overlap of the named lanes one obtains
Gram = [[1,A,B],[A,1,A],[B,A,1]],
A = sqrt(q/[2(q+1)])*(2q+3)/(2(q+1)),
B = q/[2(q+1)^2].
For example z1,z4 share only arcs 3→0 (q² arcs) and their contribution is B. z1,z2 share the three lanes 0→4, 4→3, 3→0, of sizes q,q,q². Their overlap is sqrt(I1 I2)*[1/(2q)+1/(2(q+1))+1/(q(q+1))], which simplifies to A. z2,z4 have the symmetric computation.

det Gram = (1−B)(1+B−2A²) = (1−B)(2q²+5q+4)/(4(q+1)^3) >0.
Hence always three independent lifts, yet determinant ~1/(2q) and Gram limit [[1,1/√2,0],[1/√2,1,1/√2],[0,1/√2,1]] is singular. In particular ||z1−√2 z2+z4||²=4+2B−4√2 A→0; the individual lift norms remain one. Neither the integral boundary quotient nor an all-order lower bound on their mutual conditioning follows from their count.

Numerical lane replay for q=1,2,3,10,100 agrees with the exact formulas:
[{"q":1,"gram":[[1.0000000000000002,0.6250000000000001,0.12500000000000003],[0.6250000000000001,1.0000000000000002,0.6250000000000002],[0.12500000000000003,0.6250000000000002,1.0000000000000002]],"a":0.625,"b":0.125,"D":0.30078125},{"q":2,"gram":[[1.0000000000000002,0.6735753140545634,0.1111111111111111],[0.6735753140545634,1,0.6735753140545634],[0.1111111111111111,0.6735753140545634,1]],"a":0.6735753140545633,"b":0.1111111111111111,"D":0.1810699588477366},{"q":3,"gram":[[0.9999999999999999,0.6889189901577687,0.09374999999999997],[0.6889189901577687,1,0.6889189901577688],[0.09374999999999997,0.6889189901577688,0.9999999999999997]],"a":0.6889189901577688,"b":0.09375,"D":0.1309814453125},{"q":10,"gram":[[0.9999999999999988,0.704845310757026,0.041322314049586854],[0.704845310757026,0.9999999999999994,0.7048453107570265],[0.041322314049586854,0.7048453107570265,0.9999999999999996]],"a":0.7048453107570257,"b":0.04132231404958678,"D":0.04573706465653737},{"q":100,"gram":[[1.0000000000000888,0.70708070089233,0.004901480247033787],[0.70708070089233,0.9999999999999226,0.7070807008923305],[0.004901480247033787,0.7070807008923305,1.0000000000000893]],"a":0.707080700892323,"b":0.004901480247034604,"D":0.004950859032703744}]
The proof depends on named lane intersections and not on an eigenvalue extrapolation. This contrasts the peer's marked Gram plane obstruction: here the degeneracy is only asymptotic, not a true finite linear dependence. No fourth bad vertex constructed.
