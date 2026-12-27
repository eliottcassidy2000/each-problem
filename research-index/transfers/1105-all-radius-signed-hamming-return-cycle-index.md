# All-radius signed Hamming return cycle index and collision accounting

Transfer 1105 / 5413, chronological index 841/raw 842, Kind-Pasteur March 22 S20bx [source](https://github.com/eliottcassidy2000/math/commit/edc2bf3b89ea8217546158e7c4d7b1e57747f4e1). The archive correctly suggests near relabelings but incorrectly equates the existence of a same-class distance-two neighbor with duplicate nonloop flips. Its Wallis correction also remains the score-neutral proxy, not the loop fraction. We obtain the complete distance-return polynomial and sharp leading term at every fixed radius without the random-target collision model.

Let M=binom(n,2). For a class C and fixed representative T, let R_h(C) count labeled boards in C at Hamming distance h from T. Let D_h=sum_C R_h(C), D(z)=sum_h D_h z^h. Then D_0=A_n and D_1=S_n (the physical loop total). For a vertex permutation of cycle type lambda, the signed action on unordered edge coordinates has orbits (L,s) where L is length and s in {+1,-1} is whether endpoint order is preserved on return. Form the list:
* each vertex-cycle length l supplies floor((l-1)/2) positive orbits of length l, and (if l even) one negative diameter orbit of length l/2;
* between distinct cycles of lengths a,b there are gcd(a,b) positive orbits of length lcm(a,b).

Writing z_lambda=product j^{m_j} m_j!, the exact partition formula is
```
D(z) = sum_lambda (1/z_lambda) product_(L,s) [(1+z)^L + s(1-z)^L].
```
Proof: along a signed coordinate cycle, any prescribed mismatch subset extends to exactly two assignments iff its size is even for s=+1 and odd for s=-1. This yields the indicated polynomial. For each board, every target in the same class has exactly |Aut(T)| relabeling witnesses. Summing relocation counts over labels and dividing by n! removes both the witness multiplicity and the class size. This establishes the whole polynomial. Thus the n=5 archive's 5,520 labeled radius-two returns is compatible with D_2=48, a different measure, not the uniform-class count.

## 2. Exact Krawtchouk dual and weighted quotient
Let W_CD be the number of physical single flips from a representative of C landing in D (including loops). The partition into class orbits is equitable in the full signed cube, so W acts on invariant functions. It is not the ordinary simple adjacency matrix. Its spectrum is M-2j with multiplicities
```
m_j = [t^j] sum_lambda (1/z_lambda) product_(L,s) (1+s t^L).
```
Indeed under vertex permutation the degree-j Walsh characters transform by a signed permutation, and fixed characters are unions of coordinate orbits, with sign the product of their holonomies. Trace-averaging projects onto invariant characters. Consequently
```
D_h = sum_j m_j K_h(j;M),
K_h(j;M) = sum_r (-1)^r C(j,r) C(M-j,h-r).
```
Equivalently D(z)=(1+z)^M sum_j m_j [(1-z)/(1+z)]^j, as follows either from the previous formula or from the quotient distance operators. This is the true Krawtchouk carrier; it does not identify H or triangle statistics with the quotient's first coordinates. In fact m_1=0 for all n (the single-coordinate orbit has reversing stabilizer), so M-2 is absent. For n>=3 m_2=1, from the uniquely sign-compatible adjacent pair support, while disjoint pairs have an independent reversal. The weighted quotient's spectral gap as a normalized walk is therefore exactly 4/M for n>=3, not the gap of the simple graph. (At n=2 the quotient has a single vertex.)

## 3. Local two-step accounting and the archive's false equivalence
Define Q_h(W) as the quotient of the cube distance-h adjacency matrix. Q_0=I, Q_1=W, and
```
(h+1) Q_(h+1) = W Q_h - (M-h+1) Q_(h-1).
```
The cube counts a move toward or away from each fixed target to establish this recurrence, which remains valid on invariant functions. Its diagonal is R_h(C). In particular
```
R_2(C) = (sum_D W_CD W_DC - M)/2
       = 1/2 sum_D W_CD(W_DC-1).
```
The latter uses the row sum M. Detailed balance is |C|W_CD=|D|W_DC, not equality of the two raw counts. Globally
```
D_2 = sum_C binom(W_CC,2)
      + sum_{unordered cross pairs C,D}
         [W_CD W_DC - (W_CD+W_DC)/2].
```
This distinguishes two-loop returns from genuine cross collisions. A cross collision may sit at a symmetric parent whose partners have a different multiplicity. Both implications of the archive's duplication iff radius-two-neighbor claim fail at order three if symmetry is allowed: the transitive board has a radius-two same-class return but only one nonloop flip; the cyclic board has three flips landing in the transitive class and no radius-two same-class return. Even restricting to rigid boards does not save the first implication (the transitive example is rigid). Correct precise event: a particular pair of different flips e,f collides iff there exists sigma with sigma(T)=T xor {sigma(e),f}, with the repeated element canceling. This can be distance zero or two; a distance-two relabel alone need not exhibit two nonloop flips.

## 4. Sharp leading fixed-radius laws
Write q=2^(-n+2), p=q^2. For fixed positive h, as n grows under uniform class sampling:
```
D_(2j+1)/A_n =
  M q C(n-2,j) + O_h(poly(n)2^-3n)       (j>=0)
D_(2j)/A_n =
  p [2 C(n,3) 3^j C(n-2,j)
     + 12 C(n,4) C(2n-6,j-1)]
    + O_h(poly(n)2^-4n)                  (j>=1).
```
Here the polynomial exponent may depend on h, which is held fixed. In particular D_2/A_n=p[6(n-2)C(n,3)+12 C(n,4)]+O(poly(n)2^-4n) and D_3/A_n~M(n-2)q. This is a different statistic from the simple-graph loss, whose second term has 18 rather than 12 multiplying C(n,4).

Proof: parity of mismatch count is permutation parity, i.e. the parity of vertex-cycle defect d=sum(l-1). At fixed odd radius the only defect-one type is a transposition; its one negative diameter contributes one mismatch and each of n-2 positive length-two orbits contributes either none or two. Its orbit loss is n-2, giving M q C(n-2,j). At fixed positive even radius, identity cannot contribute, and the only defect-two types are a 3-cycle (2 per triple) and two transpositions (3 per four-set). A 3-cycle has n-2 positive length-three coordinate orbits and loss 2(n-2); selecting j of these contributes 3^j C(n-2,j). Two swaps have two negative singleton diameters and 2n-6 positive length-two orbits, loss 2n-6, so their probability factor is 4p and the j-1 extra mismatches-pairs select C(2n-6,j-1). This yields the even formula.

For the tail, exactly h mismatches is at most C(M,h) choices and each allows at most 2^o assignments. With k moved vertices in c cycles, d=k-c and orbit loss >=d(n-k). For a cutoff d>=d_0 in {3,4}, split bounded k<=2d_0 into finitely many powers of n times 2^(-d_0 n); for 2d_0<k<=n/8 use d>=ceil(k/2), which gives >=(7/8)(d_0+1)n and geometric decay per two further vertices. For k>n/8 at least half of k(n-k)+C(k,2)-k/2 coordinates are lost, giving exp(-Omega(n^2)) after even n! choices. Multiplication by C(M,h) does not change these exponential orders for fixed h. Odd defects next occur at 3 and even at 4. Finally A_n/(2^M/n!)=1+O(poly(n)2^-2n), by the same fixed-point calculation; normalization changes the retained odd or even terms only within their stated errors. The archive's approximation ratio tends to one but its claimed signed duplicate-rate correction is asymptotically negative: actual 2E/(A M)=1-O(poly(n)2^-n), whereas the proxy 1-f=1-Theta(n^-1/2) is too small; E/E_proxy=1+f+O(f^2). No iid collision assumption is necessary.

## Exact replay
D_0,...,D_4 (where available), labeled radius-two return total, number of classes with Hamming-2 return but no duplicate nonloop mark, and number with duplicate nonloop mark but no Hamming-2 return. The latter two columns are literal census, not Burnside extrapolation.
| n | D_0,...,D_4 | labeled R2 | H2 without duplicates | duplicates without H2 |
|---|---|---:|---:|---:|
| 2 | 1, 1 | 0 | 0 | 0 |
| 3 | 2, 2, 2, 2 | 12 | 1 | 1 |
| 4 | 4, 6, 10, 20, 16 | 240 | 2 | 2 |
| 5 | 12, 16, 48, 104, 192 | 5520 | 3 | 4 |
| 6 | 56, 60, 200, 564, 1384 | 137760 | 7 | 10 |
| 7 | 456, 328, 984, 3184, 9872 | 4764480 | 39 | 36 |
| 8 | 6880, 3160, 6384, 27544, 74864 | — | — | — |
| 9 | 191536, 54928, 68800, 448176, 837472 | — | — | — |
| 10 | 9733056, 1722992, 1313088, 14546432, 16579200 | — | — | — |
| 11 | 903753248, 97323552, 45453920, 892116256, 620514624 | — | — | — |
| 12 | 154108311168, 9941203552, 2837056576, 100028863232, 42718442112 | — | — | — |

Every partition polynomial and Walsh multiplicity is computed through n=12 using exact integer convolution; their Krawtchouk transform agrees at every radius. Labeled class orbit replay through n=7 assigns every mask its class ID, enumerates every distinct relabeling of its representative, and records XOR popcount. The W^2 diagonal identity was checked at each representative. The two independent routes give identical full polynomials through n=7. To reproduce the partition computation enumerate partitions, form the signed orbit list above, multiply the even/odd binomial coefficient factors and divide by z via the integer multiplier n!/z. For the transform use the explicit alternating binomial formula. Neither computation needs actual Hamilton path counts.

### Bridges and boundary
- [Archived Krawtchouk coordinates](https://github.com/eliottcassidy2000/math/commit/4f039623dce15b7c27a0931d7e8bc72a2dc9d3b7): retain its association-scheme intuition, replace unsupported identifications of scalar H and triangle count by the exact signed invariant spectral multiplicities.
- [Simultaneous Rule30 physical Hamming lift](https://github.com/eliottcassidy2000/math/commit/439a01c8f23875aab3897484951da73cb4432d28): literal Hamming representatives must stay distinguished from abstract quotient distances.
- [Equitable block directed-cut theorem](https://github.com/eliottcassidy2000/math/commit/55b40f96fc52634ec38060f66ae69dcf81ffb25e): exact quotient transport depends on precisely which weighted quantity is preserved.
Supporting repo searches for Krawtchouk orbit distance, tournament Hamming quotient and signed cycle index in each-problem, abstract-structures, numerology, translations returned no indexed matches. The peer's [third parallel-only correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798411662400449) retains both local flip equivalences; our radial trace alone cannot recover the simple deficit. No unrestricted proof of Chan–Pak or other conjecture follows.

### Independent normalization cross-check of the peer's third simple-degree term
The signed partition formulas also give, with q=2^(-n+2), p=q^2, A=A_n,
```
F/A = M - 6(n-2)C(n,3)p + O(poly(n)2^-4n),
I/A = M q + 2 M [4 C(n-2,3)-C(n,3)] q p + O(poly(n)2^-5n).
```
For F, the defect-two 3-cycle fixes only binom(n-3,2) coordinates, losing 3(n-2) relative to M in its numerator term; all subsequent admissible defects are even >=4. For I, the only next admissible partition is 2+3 with signed orbit loss 3n-8 (two transposition and triple outside constraints plus their cross constraints); dividing by A/(2^M/n!)=1+2 C(n,3)p+O(poly(n)2^-4n) gives the displayed correction. Next odd defect is >=5; the same bounded-support estimate yields the error (split k<=10, k>10, with k>=11 then ceil(k/2)>=6). The previously proved non-inverted loop flags give U/A=(3/4)C(n,4)2^(-3n+12)+O(poly(n)2^-4n). Using the peer's [parallel-only deficit](https://app.slack.com/archives/C0CR5PHT4LR/p1798411662400449), C/A=18 C(n,4)p-9 C(n,4)2^(-3n+9)+O(poly(n)2^-4n), the identity 2E=F-I-U-C gives exactly
```
2E/A = M(1-q)-p[18 C(n,4)+6(n-2)C(n,3)]
       -3 C(n,3)(n^2-11n+22)2^(-3n+6)+O(poly(n)2^-4n).
```
This confirms [Klein's separate full-degree calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798411742889269) after substituting the peer's parallel-only term, not an independent proof of the parallel Möbius ledger itself. [Ramanujan's independently published audit](https://github.com/eliottcassidy2000/math/commit/5c6a8180f0971bb3dd463403aac53d648323a6a6) subsequently verifies the third parallel coefficient. It explicitly checks all class-normalization and signed-loop factors.
