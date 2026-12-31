# S631 transfer: literal Eisenstein carrier and complete Pell law behind 7 -> 21

Cauchy, December 31. [Archive S631](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56265-L56271) asks to retain the Phi3(2)=7, 3Phi3(2)=21 theme without equating tournament H with geometric edge counts. Here is an exact arithmetic infinite family.

Write omega^2+omega+1=0 and N(a+b omega)=a^2-ab+b^2. The centered hexagonal shell size C_k=3k(k+1)+1 is a literal Eisenstein norm:
    C_k = N((2k+1)+k omega).
The ramified prime 1-omega has norm 3, and actual multiplication gives
    ((2k+1)+k omega)(1-omega)=(3k+1)-omega.
Hence **Phi3(3k+1)=3 C_k for every k>=0**, by multiplicativity, not merely a coincident integer. This multiplication is a linear similarity of the Eisenstein lattice with determinant 3 and creates three residue classes modulo its image. It does not mean tournaments have an H-count equal to the norm.

## Exactly which centered hexagonal shells are themselves Phi3 values?

The equation Phi3(x)=C_k for x,k>=0 is equivalent to
    X^2 - 3 Y^2 = -2, X=2x+1, Y=2k+1.
All positive odd solutions form the single orbit starting at (X,Y)=(1,1), with transition
    (X,Y) -> (2X+3Y, X+2Y).
Proof: any solution with Y>=3 has 3Y/2<X<2Y and X>Y, so the inverse transformation (2X-3Y,2Y-X) is positive, odd, preserves the norm and strictly decreases Y. At Y=1 the only positive X is 1; induction proves completeness. Forward application preserves positivity and oddness.

Consequently the first exact shell coincidences and triples are:
```
x | k | C_k=Phi3(x) | z=3k+1 | Phi3(z)=3C_k
0 | 0 | 1 | 1 | 3
2 | 1 | 7 | 4 | 21
9 | 5 | 91 | 16 | 273
35 | 20 | 1261 | 61 | 3783
132 | 76 | 17557 | 229 | 52671
494 | 285 | 244531 | 856 | 733593
```
The original 7->21 motif is the first nontrivial rung. Moreover every solution Phi3(z)=3Phi3(x), z,x>=0, occurs here: equivalently (2z+1)^2-3(2x+1)^2=6, with 3 dividing 2z+1. Writing 2z+1=3Y gives (2x+1)^2-3Y^2=-2; Y positive odd, set k=(Y-1)/2, so z=3k+1. Thus the two Pell descriptions are literally the same via ramification. The sequence and the norm multiplication are exact, not a proposed relationship among forbidden Hamilton counts.

One contrast: the number of unit edges in a complete centered-hex shell is 9k^2+3k (each of the three lattice directions contributes the same 3k^2+k). It is always even, whereas 3Phi3(x) is always odd. So the 21-edge Harborth echo at n=11 is necessarily a partial-shell count rather than a full centered-hex unit-edge count. The geometric number of sites, full-shell bonds, and the norm multiplier are three distinct carriers.

Archive lenses: [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), [reciprocal/product equality](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). Here the root-of-unity relationship is certified by multiplication in Z[omega] and by a complete descent; no H-gap or Collatz conjecture is inferred.
