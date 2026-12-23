# S246: two rank-one reset families outside the original forbidden-word ideal

Source [S246](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S246.md), THM-5120 gives OJ=JZ and the reset family (OJ or JZ) Z^m O^k J, k>=1. Full rank-one ideal explicitly remains open. Here produce two additional infinite physical forbidden-prime families, and a short exact search certificate distinguishing them from the given sublanguage.

Use its chronological source state x=(D,E,U,d) and transfers O,Z,J. Write R=OJ=JZ. The image of R is the plane (A,B,A,B), A=D+2U, B=D. On this plane Z^m maps (A,B) to (A'=2^m(A-B)+B,B).

Two words v_1=OZJJJOZZJJ, v_2=JJOOZJJJOZ have the following exact two-column row maps on the plane:
```
       D        E         U         d
v1  (483,-98) (167,-34) (621,-126) (305,-62)
v2  (495,-110)(79,-18)  (621,-138) (79,-18)
```
Direct multiplication by source transfers proves these identities. In both cases D and U become proportional, but E and d retain two-dimensional information. Apply final R: it annihilates the remaining distinction and yields the full rank-one laws for every m>=0,
```
R Z^m v1 R:   (55D+138*2^m U) (25,7,25,7)
R Z^m v2 R:   (7D+18*2^m U) (193,55,193,55).
```
The two displayed vectors need not themselves be physically reachable as unscaled rooted states; unlike the original theorem, no claim of a primitive physical representative is needed here. For any actual prefix x and lawful continuation w, the first multiplier is a positive integer >1, and the final H factor is integral and >=25 or193: start with the ordinary physical seed whose transformed state is a positive integral scalar times that vector, use the source's monotonicity of D along every physical continuation, and divide by the scalar. Therefore every such complete word has composite H, regardless of preceding/following segments. At m=0 literal 16-vertex subset DP gives H=8275=331*25 and H=8299=43*193. (Each state uses exact integer coefficients; these two literal checks are independently counted through vertex adjacency.)

## New versus inherited language
Neither v_i contains OJ or JZ. The entire rewrite class of R Z^m v_i R is precisely the 2(m+2) words O^i J Z^(m+1-i) v_i R', 0<=i<=m+1 and R' in {OJ,JZ}. Indeed the initial OJ/JZ moves the single J by one place within that block; v1 begins O Z and v2 begins J J, and both end in J or Z, so no rewrite can cross either boundary. The last R' has just its internal rewrite. No member contains (OJ|JZ)Z*O+J: the initial block's candidate R is followed either by Z* then v1's O Z (breaking O+J), or by Z* then v2's J (breaking the positive O-run); the terminal R has no suffix. Thus both entire new infinite families lie outside the old reset language's rewrite closure. Exhaustive BFS for m=0..20 checks all 1,008 forms. Any physical context containing one of these factors is excluded from prime counts.

Exact enumeration of all 55,404 R-free interludes of lengths0..12 starting from the plane, using BigInt two-coordinate rows, found the shortest D/U dependence outside Z*O* at length10, exactly the two v_i above. This does NOT classify the full reset ideal; longer interludes can create more dependencies. Reproduce by DFS forbidding adjacent OJ,JZ and checking det(rowD,rowU)=0. Every single-letter rank drop from a rank-three image occurs at OJ or JZ: the output hyperplanes E=0, E=d, D-E-U+d=0 and the next kernels span respectively e_E,(1,1,0,0),e_d. For rank-two images, intermediate states retain actual rational plane information: just knowing where the last basic R lies is insufficient.

## Dictionary
S241 half-period anticorrelation distinguishes named phase alignment; S245 exact integral constant-run clocks distinguish singular state transport from scalar output. S236 rank-three dyadic clock and S243 reversed-tape law motivate tracking actual coefficient rays instead of arbitrary inverses. Fermat's S6004 singular-prime reset history supplies a related but different finite-modulus clock. Hadamard S5921 permanent Rule30 differential ambiguity is another lawful reset, but its coalescence does not imply these arithmetic multipliers. No prime infinitude or unrestricted Chan-Pak claim.
