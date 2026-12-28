# Transfer 1272 — pinned-path Hamilton gradient has exact boundary locality

Source [Opus S231](https://github.com/eliottcassidy2000/math/commit/29c3f73c518a7abaced9533eb48a31a018b52d55), manifest index 1008/raw 1009. The archived rotated staircase describes geometric jumps without stating the ensemble. In the completely transitive tournament, flipping the nonadjacent arc i->j indeed gives H=1+2^(j-i-1), as in [S229 transfer](https://github.com/eliottcassidy2000/each-problem/commit/2666cd9b3547cc4946f66df6b480f764ebed1453). In the coordinates r=j-i-1,c=i this is 2^r, not symmetric under r↔c. Along v=r-c fixed it is geometric on the legal interval; the initial exponent is set by that interval, not universally |v|. In the all-label census the cell-color marginal is exactly exchangeable [S230 transfer](https://github.com/eliottcassidy2000/each-problem/commit/221507909f267dbcf23a110bd8ff2fd267c585d1). Here we analyze a distinct ensemble: a pinned Hamilton path with uniformly random other chords.

## Exact gradient polynomial

Fix 0->1->...->n-1. All other arc signs are independent fair signs, except the marked chord (i,j), i+1<j. Write the normalized Hamilton count F=H/(n!/2^(n-1)), regarded as a polynomial in arc signs (the Walsh polynomial). Let C_k be the signed coefficient bank at degree k for supports containing the marked chord and otherwise only pinned path arcs, after multiplying the Walsh coefficient by n!/(n-k)!. Then the expectation of F conditional on the chord sign x is of the form A+x sum_k C_k (n-k)!/n!, where x=+1 denotes i->j. Thus the forward-minus-backward count response is twice that sum, in normalized units.

Let P_t(z) count subsets of the edges of a t-vertex path for which every nonempty run has even edge length, with weight 2 per nonempty run and z per edge. It satisfies
```
P_0=1, P_t=P_(t-1)+2 sum_{2<=l<t, l even} z^l P_(t-l-1)
sum_(t>=0) P_t(z) u^t=(1-z²u²)/(1-u-z²u²-z²u³).
```
For each choice a_L,a_R,b_L,b_R>=0 with a_L a_R=b_L b_R=0, i-a_L>=0, j+b_R<n, i+a_R<j-b_L, put l=1+a_L+a_R+b_L+b_R. Then the entire gradient bank is
```
sum C_k z^k
= sum_{choices with l even}
  2 (-1)^(a_R+b_L) z^l
  P_(i-a_L) P_(j-b_L-i-a_R-1) P_(n-1-j-b_R).
```
This is a bounded four-run chart: the two path intervals attached to i and j are disjoint; path edges at their boundaries cannot be used, and the remaining three intervals are independent. The sign is the number of forward-path arcs traversed backward when traversing the chord i->j. Every nonzero Walsh support of H is a disjoint path forest with every component of even length: a supporting Hamilton permutation concatenates its component blocks, and reversing a block of odd length cancels its sign. For the even components their two possible orders contribute 2 each, and the contracted block permutation count is (n-k)!. This proves the formula including its normalization, independently of adjacency-matrix numerical differentiation.

## Boundary-locality theorem

Define d=min(i,j-i-1,n-1-j). Then
```
C_k=0 for every k<=d+1.
|E(F|x=1)-E(F|x=-1)| <= (2/n) sum_{k>=d+2} 2^(k/2)/(k-1)!.
```
In particular an interior chord at distance proportional to n from both ends and both sides of its gap has superfactorially little first-moment influence in the pinned ensemble, rather than the exponentially large sensitivity of the all-transitive chart. No assertion of small individual-board fluctuations follows.

Proof of exact cancellation. The characteristic equation of the P recurrence is lambda³-lambda²-z²lambda-z²=0. Its formal series roots are R=1+O(z²) and R_±=±iz+O(z²) (substitute lambda=z mu and use the simple roots ±i at z=0). The partial fractions of the rational generating function give
```
P_t(z)=A(z) R(z)^t + O(z^(t+1)), A=1+O(z²).
```
Indeed the side residues have order at least one: their numerators 1-z²/R_±² have order >=0, and one denominator factor 1-R/R_± has order -1 while the other 1-R_∓/R_± is a unit. Thus each side term contributes order >=t+1. This is a formal-series statement with no convergence assumptions.

For a term of chord-component degree l<=k<=d+1, each remaining interval has length at least d-(l-1). Multiplication by z^l makes all side-root error terms vanish through degree d+1. The dominant product is A³ R^(n-l-1), depending only on l, not which directions the attached arms choose. For a+b=l-1<=d, every possible left/right arm assignment with lengths a,b is legal: no arm hits an external boundary or overlaps the other interval. Since l is even, a+b is odd, so at least one arm has positive odd length. Reversing that arm direction changes the sign but not the dominant product. Every contribution cancels through degree d+1.

For the bound, choosing a degree-k support containing the chord requires choosing k-1 of n-1 base edges; the magnitude per support is at most 2^(k/2). Consequently |C_k| (n-k)!/n! <= 2^(k/2)/[n(k-1)!]. Sum the remaining coefficients, with factor 2 from the two chord signs.

### Exact replay

Direct subset forest enumeration and the four-arm chart agree on all 219 nonadjacent marked chords at n=4..12, including 597 vanishing-coefficient checks at k<=d+1. For example n=8 with (i,j)=(2,5), C_2=0,C_4=4,C_6=0, whereas (0,7) has C_2=-4,C_4=-32,C_6=-36. Thus one geometric coordinate alone is not a sufficient gradient register: end and gap distances matter, and the sign itself can change.

Replay prescription: for every subset of the n-1 base edges, adjoin the marked chord; reject degrees >2, cycles, and odd-length path components. For each remaining component traverse from either endpoint and multiply its forward/reverse signs; record 2^c times their product in C_k. Independently compute P_t recursively, enumerate the four arm lengths with the constraints above, convolve the three P polynomials and add the signed shifted term. All integer arithmetic. The proof does not rely on this finite range.

Archive links: the [single-arc path-pair increment](https://github.com/eliottcassidy2000/math/commit/1abbd516bee088e795ad55b1b735d0a8fc286f40), [intra-class translucent flips](https://github.com/eliottcassidy2000/math/commit/7255d4da9c9ca5a685beb52844835d0003aea806), and [almost-transitive hinge audit](https://github.com/eliottcassidy2000/math/commit/63cc348052251a3fa3d99c292c34e501b858fb32) distinguish gradients for concrete boards from constrained averaged derivatives. The [fixed arc observer wedge variance theorem](https://github.com/eliottcassidy2000/each-problem/commit/8a609d8f27e6efa6fe938a5f3b5940a7ece387e5) explains a related but different typical-count observable. The new identity keeps the actual named gap between the chord endpoints and both external boundaries, and controls cancellation rather than generic variance. No conclusion about Hamilton-spectrum completeness or a native inverse Collatz compiler follows.
