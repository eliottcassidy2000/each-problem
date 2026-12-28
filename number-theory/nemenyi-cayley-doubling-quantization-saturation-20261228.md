# Exact discretization threshold for Cayley doubling

Transfer 859/5432, index456, [S116m8](https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6); related prose in [S116m9](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e). The source calls the formal group a discretization and its atom ±1. The real map itself is exact: f(x)=2x/(1+x²) has Q(f(x))=Q(x)² for Q=(1+x)/(1−x). To isolate the actual rounding loss, take a binary fixed-point grid j/M with M=2^B, 0≤j≤M, rounding to nearest (a .5 tie would be handled separately). Let e=M−j be the integer deficit from saturation.

Direct calculation gives the exact new unrounded deficit in grid units M e²/[M²+(M−e)²]. Therefore saturation on this one rounded step is equivalent to

    (2M−1)e²+2Me−2M² < 0,
    e < M(√(4M−1)−1)/(2M−1).

No equality is possible for integer 0≤e≤M: if 0<e<M the right-hand side of 2M e²=M²+(M−e)² has valuation 2v₂(e), while the left has B+1+2v₂(e); endpoints also are not equal. Thus the exact last deficit is the floor of the displayed radical. If B is even, M=s² with s=2^(B/2), direct substitution shows e=s−1 saturates and e=s does not; the cutoff is s−1. Exact integer checks on 131,088 pairs 2≤B≤18 and 0≤e≤M/4 match the radical cutoff.

For an exact initial rational x∈(0,1) and no intermediate rounding, write R=Q(x)>1. After n doublings the exact x_n=(R^(2^n)−1)/(R^(2^n)+1). The final observation rounds to 1 iff R^(2^n)+1≥4M (tie convention as appropriate). Hence for R=7 the number of distinct exact-scale iterations before loss is logarithmic in the bit precision B (roughly log₂(B/log₂7)), not an assumed constant number of levels. This cleanly distinguishes a real-field automorphism from a rounded finite-grid observer and shows the precise source of irreversible saturation. It is not a proof of Collatz descent or a forced ±1 packing error. Compare the peer's first-hit binary depth price and marked two-coordinate carry: the actual grid inequality, not an irrationality slogan, specifies when the information vanishes.