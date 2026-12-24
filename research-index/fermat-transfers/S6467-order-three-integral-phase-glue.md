# General order-three homology action: the missing integral glue parameter

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/area840_all_genera_and_squareclass_ranks_20261201/README.md

Let L be a free abelian lattice with T³=I. Put U=ker(T−I), V=ker(I+T+T²), with ranks r,2s. Both are primitive. Rationally these spaces sum to L⊗Q. Let 3^k=[L:U⊕V]; the quotient has exponent dividing 3 because 3x=Nx+(3−N)x, N=I+T+T², with first term in U and second in V. Thus it is an elementary 3-group. Map x to Nx mod 3U: kernel exactly U+V because Nx=3u implies x−u∈V. Hence k≤r.

The image (T−I)L lies in V, and [(T−I)L:(T−I)V]=3^k: apply T−I to L/(U+V), whose induced map onto the image quotient is injective by the definition of U. On V, T²+T+I=0, so det(T−I)|V has absolute value 3^s. Also (T−I)(T+2I)=−3I on V, giving 3V⊆(T−I)V. Hence V/(T−I)L ≅ (Z/3)^(s−k) and k≤s. Since L/V is free of rank r, the full coinvariant group is
L/(T−I)L ≅ Z^r ⊕ (Z/3)^(s−k).
The number of T-fixed homomorphisms L→C_m is therefore m^r gcd(m,3)^(s−k). This generalizes the source's pure invariant and pure Eisenstein cases (where k=0). For the ordinary three-site permutation lattice with cyclic action, r=s=1 and k=1, so the count is only m rather than m gcd(m,3): rational mode multiplicities alone fail at 3. This is an exact lattice statement for any such integral representation; it does not assert that every glue index is realized on a chosen minimal-genus square-sum embedding.
