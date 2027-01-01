# S71n: the binary-coefficient power-of-two hypothesis fails at H=23

Actual [S71n source](https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e7244d4679) read: session log, HYP-1450–1461 index additions and messages. Its direct sum and converse invariance follow by Hamilton path concatenation/reversal. But HYP-1453's power-of-two coefficients were only checked n≤5, and HYP-1450's displayed Segre/Walsh equivalence confuses parity with conjunction.

## Exact first failure

Let lex pairs i<j be binary variables x_ij, 1 means i→j, 0 means j→i. Define the unique multilinear Boolean expansion H(x)=Σ_S c_S∏_{e∈S}x_e. The coefficients are c_S=Σ_{U⊆S}(-1)^(|S|-|U|) H(1_U), by Möbius inversion. At n=6 select just e=(0,3), f=(1,5). The four Hamilton counts (∅,{e},{f},{e,f}) are (1,5,9,23), verified by exact subset endpoint DP. Thus c_{e,f}=23−5−9+1=10, not a signed power of two. The marked physical 23 core appears directly as the first odd-part coefficient failure, rather than merely a numerological coincidence.

Independent exhaustive n=3,4,5,6 DP followed by in-place Boolean Möbius transform: no nonzero coefficient with odd part>1 through n=5; at n=6 exactly 2 such degree-two and 24 such degree-three coefficients, and none at higher degree. Both bad pairs are {(0,3),(1,5)} and {(0,4),(2,5)}, each c=10. Example degree-three bad coefficient −6 for {(0,2),(0,5),(1,4)}. This is a finite falsification of the all-orders claim, not a conjectural higher-order pattern.

Replay core: for each lex bitmask b count Hamilton paths by D({i},i)=1, D(S,j)=sum_{i∈S−j,i→j}D(S−j,i), then initialize c[b]=H(b), and for each bit i and every b with bit i set update c[b]−=c[b xor (1<<i)]. Test each absolute nonzero integer with v&(v−1). This produces the exact degree histogram above.

## Correct change of basis

If W_S=∏_{e∈S}(1−2x_e), then (1−W_S)/2 is the parity XOR of selected bits, not their monomial product (take two bits both1). The actual Segre monomial coordinate is
∏ x_e = 2^(-|S|) Σ_{U⊆S} (-1)^|U| W_U.
It is an invertible triangular change of basis over Q, not an equality of individual coordinates. Consequently the binary multilinear degree-two c_{e,f} can include contributions from higher Walsh shells, even when the normalized Walsh degree-two coefficient has a universal elementary path/star form. The odd part failure must not be mistaken for a failure of the already-correct signed Walsh expansion.

The H23 witness belongs to the separately classified six-site core fiber; no claim of general reconstruction, arbitrary Chan–Pak realization or projective-geometric equivalence follows.
