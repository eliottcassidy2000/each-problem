# S317: one padding vertex suffices for arbitrarily large physical continuation menus

Source [S317 coalescent menus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/COALESCENT_MENUS.md).

Keep the exact archived family. T_i is the ordinal concatenation of i directed triangles and 2(r-i) singletons. Y_i=C3[T_i,T_(r-i) -> TT_L,1] is strong, 0<=i<=r, r>=1, L>=0. Every Y_i has Hamilton count H=3^r[(4^r-1)(4^r*2^L-1)+2]. By the archived wrap polynomial, its Q(2) differs across i only by a common nonzero multiplier -2*3^r*4^r times

    F_i=2^L*11^i*9^(r-i)+3^L*11^(r-i)*9^i.

The source establishes distinctness by monotonicity for L>=r. The exact theorem is stronger:

- At L=0 equality occurs iff j=i or j=r-i.
- At EVERY L>=1 all r+1 values are distinct, with no monotonicity requirement. Thus L=1 is the minimum padding for a complete menu, at H=3^r(2*16^r-3*4^r+3). This saves r-1 padding vertices and an exponential factor in the anchor count compared with L=r.
- The complete pairwise 11-adic separation is v_11(Q_i(2)-Q_j(2))=min(i,r-j) for i<j with i+j!=r; for i+j=r and L>=1 it is i + v_11(3^L-2^L), equal to i if 10 does not divide L, otherwise i+1+v_11(L/10).

Proof: exact factorization for i<j,

    F_j-F_i=(11^(j-i)-9^(j-i)) *
              (2^L*11^i*9^(r-j)-3^L*11^(r-j)*9^i).

The first factor is nonzero and coprime to 11. Equality of second factors forces equality of 11-adic valuations i=r-j. Then equality forces 2^L=3^L, or L=0. This also proves the pairwise valuation law; 3/2 has order 10 mod 11, and 3^10-2^10=58025 has v_11=1. For a positive multiple L=10a, the binomial expansion (or elementary odd-prime lifting of the exponent) gives v_11(3^L-2^L)=1+v_11(a).

## Exact two-candidate decoder
Given F derived from a Q(2) target by extracting the common affine functional, test v_11(F). If it is <r/2, only i=v or r-v can give it, since the smaller exponent term cannot cancel. If v>=r/2, the only possible candidate is the integral midpoint i=r/2 (r even). Evaluate the at most two candidate formulae exactly, reject if neither matches. For L>0 at most one succeeds. This differs from a monotone binary search and uses the actual prime-11 valuation instead of a fabricated address. In a symmetric position pair i+r-i, the 10-step clock gives exactly the additional 11-adic ambiguity.

All physical inputs retain the common 3^r evaluation divisor from the archive, and H remains a sparse anchor family. This creates no arbitrary prime-target menu. Connects S313 physical 19-adic prefix decoder, S287 prime-13 two-port clock, S315 paired-site fold. 
