# Boolean coefficient counterexample and exact quadratic gradient

Source [S71n](https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e7244d4679). The Walsh and Boolean monomials are different bases: if x_e∈{0,1} and W_e=1−2x_e, then product_{e∈S} x_e=2^(−|S|) sum_{R⊆S}(−1)^|R| W_R. The archived formula (1−W_S)/2 instead represents the XOR of the bits. Their coefficient claims must be distinguished.

The H Walsh coefficient is zero except when the support is a union of vertex-disjoint positive even-length paths, apart from the empty support. If d edges form c such paths, the coefficient magnitude in H itself is 2^(c−n+1)(n−d)!. Proof: in the Hamilton permutation expansion those edges must occur in contiguous path blocks; odd block lengths cancel under reversing the block, even lengths double, and the contracted blocks have (n−d)! orders. Hence the odd part of the integer-scaled Walsh coefficient is exactly the odd part of (n−d)!, irrespective of the number of components. This is not the raw Boolean monomial coefficient.

## First raw coefficient failure

Orient i→j for i<j when bit(i,j)=1; baseline all-zero is descending transitive, pairs lexicographically indexed 0..14. The support S={02,05,14}, mask 146, gives the eight values on its subcube:

|mask|0|2|16|128|18|130|144|146|
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|H|1|3|17|5|15|9|37|31|

The three-variable coefficient by Möbius inversion is 31−15−9−37+3+17+5−1=−6, not a signed power of two. Complete exact Hamilton enumeration and Boolean inversion through n=6 confirms no such counterexample at n=3,4,5, making order6 first. It persists at every larger order by ordinal padding the six vertices at one end: cross arcs fixed at the baseline, each spectator has a unique path, so the same coefficient remains. No asymptotic assertion of binary coefficient sparsity follows from the archive.

## Exact quadratic gradient

Let S be skew sign adjacency, s=S1, m=n(n−1)/2, and Y=H/EH. The Walsh degree≤2 projection is Q=2−||s||²/[n(n−1)] (direct two-edge path calculation). Reverse the arc oriented i→j. Then s_i−=2, s_j+=2, and ΔQ=8(s_i−s_j−2)/[n(n−1)]? The actual squared-score change is −4(s_i−s_j)+8, hence ΔQ=4(s_i−s_j−2)/[n(n−1)]. So

    sum_flips (ΔQ)^2 = 16[(n−4)||s||²+4m]/[n²(n−1)²],

using sum_{i<j}(s_i−s_j)^2=n||s||² and sum_{i<j}S_ij(s_i−s_j)=||s||². The unnormalized quadratic projection multiplies by EH². At order4 all higher Fourier levels are zero, EH=3, and the sum of actual H-flip squares is 24 for every tournament, as observed. At higher order this is the projection's exact identity, not the energy of the full H. The [endpoint Walsh signal](https://github.com/eliottcassidy2000/each-problem/commit/39bf05fbccfc03d44a8da688c5de6088ce003ee4) similarly exploits the cancellation in the low-degree part while charging higher degrees separately.