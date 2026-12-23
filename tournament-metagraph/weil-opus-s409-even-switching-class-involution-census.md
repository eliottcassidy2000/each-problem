# Opus S409 — Babai–Cameron even-order involution census
Historical source [S409](https://github.com/eliottcassidy2000/math/commit/99fcd6500ee94f33ad738fdec130a98b24737a7c). Its odd-order parity anchor is valid, but original [Babai–Cameron, 2000](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v7i1r38/pdf) already proves the level-permutation criterion, Theorem 7.2 fixed class counts and Corollary 7.7 for n=2 mod4; Remark 7.8 covers odd n and n=4. The unresolved enumeration is n divisible by4, in general. Here we give an explicit finite census through n8, including the first such missing order, and an exact involution-seeded compiler.

Archive hooks: [S404 parity gauge](https://github.com/eliottcassidy2000/each-problem/commit/ffd228873256256bc959a320ac114a25fc040645), [S130 spectral switching collision](https://github.com/eliottcassidy2000/each-problem/commit/6573484e59ea01e26ca8d50fb6537202fa7d9064), [S406 fixed-pair winding](https://github.com/eliottcassidy2000/each-problem/commit/ec381fa8c03dd1525c44bfe14cc64dd6cea1ebfa). Peer S175 weighted Burnside and two factorials motivate separating fixed-class incidences from actual orbit count; S5986 fixed-H converse rarity is another symmetry fiber, not the same count.

An ordinary tournament automorphism has odd order (an involution swaps some pair, impossible). Thus a switching class has an automorphism fixing no member iff its automorphism group has even order: a nontrivial involution certifies, and every odd order permutation has a fixed member by averaging its affine action over F2 on the switching torsor. A class-preserving involution must be fixed-point-free. Indeed its lift to a signed permutation R preserves S by conjugation; R² is diagonal and commutes with S, so R²=±I. A moved pair forces R²=−I on that pair, since its internal arc is reversed. A fixed point would instead give +I. This also directly recovers the necessary even-order condition of Babai–Cameron.

## Counting fixed classes for a matching
For n=2m fix g=(01)(23)... . Each representative preserved up to switching admits a signed lift with one plus, one minus sign on each pair. There are 2^(m−1) sign choices modulo global minus, each giving exactly 2^(m²) tournaments: one independent bit on each internal pair and two on each unordered pair of pairs. The latter four cross-arcs have two two-element orbits, with consistent sign equations because R²=−I. The lift sign modulo global sign is unique for each such tournament, since any two would differ by a diagonal matrix commuting with S. Divide by switch class size 2^(2m−1) to get 2^(m(m−1)) fixed labeled classes, in agreement with Theorem 7.2. The number of incidences (class, involution) is (2m−1)!! * 2^(m(m−1)). This counts with multiplicity, not every bad class exactly once.

## Exact finite enumeration for the missing n=8 order
Keep only ONE matching and choose its canonical lift with alternating signs (any other lift conjugate by diagonal sign matrix). Construct all 2^(m²) boards and reduce each to its unique root-source representative, storing its m(m−1)-exponent distinct codes. Then enumerate the full S_n orbit of each not-yet-seen code using adjacent swaps and re-normalize after each. This visits precisely all bad classes: every bad class contains a fixed-free involution, all such matchings are conjugate, and switching does not alter the class. A root-source encoding is an affine F2 word of length binom(n−1,2); adjacent transposes require only XOR of at most 3 marked arcs per output. No unobserved orbit can be missed.

n | one-matching fixed | bad labeled | bad unlabeled | incidence
2 | 1 | 1 | 1 | 1
4 | 4 | 8 | 2 | 12
6 | 64 | 640 | 4 | 960
8 | 4096 | 355840 | 27 | 430080

At n8, among bad labeled classes multiplicities #involutions:
1:325920; 3:24640; 5:5040; 21:240.
Unlabeled orbit-size histogram:
240:1, 2240:2, 3360:1, 5040:3, 6720:3, 10080:3, 20160:14.
Weighted sums check both 355840 labeled and 27 orbits. There are 79 total unlabeled classes (original paper), giving 52 with odd automorphism group. In particular n8 cannot be handled just by counting odd permutations, which is the limitation of the simple original formula. This is a finite result, not a closed enumeration for all n divisible by4.

Reproduction pseudocode (all operations exact):
  choose independent bits internal_pair[i], cross[i,j]=(a,b).
  Set S[2i,2i+1]=internal, S[2i,2j]=S[2i+1,2j+1]=a,
      S[2i,2j+1]=b, S[2i+1,2j]=-b; fill skew lower.
  normalize source0 by T[i,j]=S[0,i]*S[0,j]*S[i,j] for i,j>0; root arcs +.
  F=set of all normalized codes.
  seen=empty.
  For seed in F not in seen:
      BFS adjacent transpositions, always normalize again.
      h=orbit_size; k=number of orbit codes also in F.
      involutions_per_class=(2m−1)!! * k/h.
      record size h and multiplicity; mark all visited.
The formula for the last line is double counting incidences within that orbit, since matching conjugacy makes fixed-set intersection k identical for every matching. A direct independent check through n6 enumerates every rooted class and all matchings, tests normalized permuted board equality; reproduces multiplicity histograms n2 {1:1}, n4 {1:6,3:2}, n6 {0:384,1:480,3:160}. At n8 check total incidence and each orbit's integer stabilizer and mark multiplicity. Next: a non-exhaustive group-lattice count for n divisible by4. This is precisely the distinct obstruction count, not a solution to general tournament Hamilton attainment.
