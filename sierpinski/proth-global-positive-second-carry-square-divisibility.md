# Global sign gate for second Proth carry: an exact square-divisibility identity

AI-assisted proof. This removes the negative-second-carry obstacle beyond the 6r boundary without any growth restriction d/r, in the actual high-height factor chart. It extends the [marked 38/143 proof](https://github.com/eliottcassidy2000/each-problem/commit/12dbcc5be5bfabb406f447fc949ce0bd9a5c8b54) and the [published 6/23 Catalan proof](https://github.com/eliottcassidy2000/each-problem/commit/a001f0e55645c06be66a3319f67d17d78c869849). No assertion that all later Catalan remainders are positive.

Let odd noncube k>=3, d>=2, r>=2, U=2^d, T=2^r, P=TU. Use the literal high-height factor identities with positive odd x,z,c:
    x²=z+Pc, xz=kU+c,
    xz<=2kU, c z²<4k² U/T.
Assume r is sufficiently large for T>4k²+4k³. Define the exact second quotient q=(c²-z³)/U and first Catalan remainder v=(2kc+q)/T, with integer values because d>=r in the high-height chart (the exact equation gives divisibility). Then
    c z²=k² U/T+v.
**Claim:** q>0, for ANY d/r (no upper bound such as 5 or 6).
 
Derive a new exact square-divisibility identity. Substitute U=T(c z²-v)/k² in z³=c²-Uq and q=Tv-2kc, expand:
    z² [k² z + T c q] = (kc-Tv)² = (kc+q)².
In particular z | (kc+q), because z² divides its square. No gcd hypothesis is needed.
If q<0, z³>U and |q|<z³/U. The existing joint budget gives
    kc/z < 4k³ U/(T z³) < 4k³/T,
    |q|/z < z²/U < 4k²/(T c) <= 4k²/T.
Therefore |kc+q|<z, and the exact divisibility forces q=-kc. But then Tv=kc, impossible since k,c odd and T even. If q=0, c=s³,z=s² for positive odd s, and x=s+(k/s²)U; the literal relation x²-z=Pc has 2-adic valuation d+1, contradicting h=d+r>d+1. (Here s²|k since s odd.) Thus q>0 as claimed.

Consequently c>=sqrt(U), and the capacity z²<4k² sqrt(U)/T holds for ALL high-height factors with r large, not just below the Catalan 6r threshold. Also the new exact positive quotient b=(kc+q)/z satisfies
    b z=kc+q,
    b²=k² z+T c q.
These are genuine integer constraints, not a statement about independently sampled residues. The unknown later Catalan sign/perturbation gates remain; this proof alone does not improve the full global factor-height exponent or produce any prime witness. In particular it is independent of the conditional ABC limit.
