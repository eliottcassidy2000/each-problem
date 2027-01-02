# Transfer 833 / Klein S151 — composite-14 obstruction and support-orbit compiler at the actual sieve
2027-01-02. Read [actual Klein S151 commit](https://github.com/eliottcassidy2000/math/commit/8aecf76330ced603d59efc8032d143c24b185276) and Sungkawichai–Trakulthongchai [Eleven, twelve, and thirteen lonely runners v1, §§2–5](https://arxiv.org/html/2604.23906v1). The source uses the n=k+1 odd prime hypothesis in its Proposition 4.1 and the lift result 4.4. The composite next case k=13 requires more than transplanting that argument. Below is a literal counterexample to the intermediary prime-field certificate, plus an exact first-stage search-space reduction. Neither proves J(13,p) empty or the next lonely runner conjecture.

## 1. The arithmetic-grid intermediary is genuinely false at 14
For the AP13 lift let v=(9,10,7,10,1,10,9,8,7,0,5,8,11) be the vector modulo14. It has a zero coordinate, seven odd coordinates and ten not divisible by7; it is not a gcd-proper exceptional row. Over all s,r=0,...,13, the vector (s v_i+r i) mod14 ALWAYS contains 0 or13. Direct 196-row integer check verifies this. Thus the strong certificate of Proposition 4.1 does not hold with Z/14 in place of the prime field, even extending the permitted multipliers beyond units. This is not a counterexample to actual eventual properness.

In fact the exact phase-cell witness for this particular vector exists already at s=1 for every prime p>182. For every x in [46/63,37/49], all ||v_i/14+i x||>=1/14. The floors on that interval are (1,2,2,3,3,5,5,6,7,7,8,9,10). Verify by substituting both endpoints into their affine inequalities (no floor changes). The interval length is 11/441>1/182, so every such p-grid hits it. On the actual u_i≡i mod p, u_i≡v_i mod14 row, time t=1/14+r/p with r/p in that interval certifies the desired margin. This identifies a literal phase-cell obstruction to the prime-grid method and its repair for one named row, not a general composite lifting theorem.

## 2. Exact first-stage orbit compiler for I(k,p,1)
For p odd prime, let m=(p-1)/2. For l=1 the gcd alternative in Definition 2.1 is vacuous. Flip individual signs and take signed class labels in the cyclic group G=F_p^*/{+-1}, of order m. Write A for the bad signed classes at time 1/p, i.e. positive representatives a with (k+1)a<p. For a tuple whose signed support is S, a witness exists iff some multiplicative translate of S is disjoint from A. Equivalently a tuple is improper iff S meets every translate of A. Multiplicities are irrelevant at this first stage, though they must be restored before lifting.

The paper's implementation uses sorted tuples with first entry 1. It need not enumerate multiple representatives of the same rotation orbit. For j-element supports the exact number of G-orbits is
B_j=(1/m) sum_(d|gcd(m,j)) phi(d) binom(m/d,j/d).
For multisets of size k it is
C_k=(1/m) sum_(d|gcd(m,k)) phi(d) binom(m/d+k/d-1,k/d).
Indeed rotation of order d separates the m vertices into m/d equal d-cycles; fixed supports or multiplicities are unions or constant assignments on these cycles, and a fixed total must be divisible by d. Burnside proves both formulas. In particular when k=13 prime the only possible exceptional nontrivial stabilizer of a 13-site support has order13, and exists only when 13|m.

For p=191, m=95, the first-entry-1 sorted tuple bank contains binom(m+11,12)=2,200,787,712,814,600 tuples; the complete multiset orbit bank contains 190,675,534,632,520; the support-first bank of all sizes 1,...,13 contains 43,429,658,701,449 (over 50-fold fewer than the first bank, but still enormous). Analogous values:
| p | normalized multiset bank | exact multiset orbits | support orbits size<=13 |
|---|---:|---:|---:|
| 193 | 2478781950222760 | 214509976461585 | 49603121909385 |
| 211 | 6878045467021470 | 589546754316126 | 154235149076579 |
| 313 | 655454164338881388 | 54297978110913252 | 21916228392629527 |
| 521 | 255856679250108758055 | 20589649927819403016 | 11919270255277044221 |

After screening a support orbit S with size j and rotation stabilizer h, restore multiplicities up to that stabilizer, NOT up to arbitrary permutations among its marked values. The exact orbit count of positive multiplicity assignments summing to k is
(1/h) sum_(d|gcd(h,k,j)) phi(d) binom(k/d-1,j/d-1).
This is the same Burnside argument with positive rather than nonnegative assignments. For k=13, j<13 it simplifies to binom(12,j-1)/h. Each recovered representative is then an ordinary tuple for the paper's later lifting procedure; the lift is not assumed to depend only on support.

## 3. Exact covering recursion, independent of the number of tuples
Identify G with Z/m by a primitive root, using signs to quotient. A proper-contradiction search can branch entirely on support orbits: from the empty support, for each partial S not yet meeting all translates of A, choose any missed translate B and add one of its elements, then canonicalize S by least cyclic rotation of its bits and deduplicate the next layer. If S hits all translates, record it and later extend by arbitrary additional elements up to size k. Completeness: any full hitting support extending the current partial must hit the chosen B, so one child remains inside a translate of it; canonicalization simply translates the full support as well. Induct through k. Closing the recorded bank upwards supplies all improper support orbits, including nonminimal ones. No random search or assumed height. The algorithm may still have a huge intermediate frontier for p near191; there is no claimed speed/runtime certificate there.

Independent literal bitset replays, k=13, p=29,31,37,41,43,47, agree with exhaustive enumeration of every support through size13 and cyclic canonicalization. Number of improper support orbits by nonzero size:
| p | pairs size:count |
|---|---|
|29| 7:1,8:4,9:14,10:22,11:15,12:6,13:1 |
|31| 9:9,10:25,11:30,12:19,13:6 |
|37| 9:1,10:5,11:30,12:80,13:99 |
|41| 10:1,11:5,12:43,13:132 |
|43| 9:16,10:238,11:1083,12:2431,13:3269 |
|47| 9:2,10:47,11:545,12:2548,13:6147 |

The canonical branch banks before upward closure visit respectively 440,320,2691,1610,13331,20917 states (including the empty state). These small p are sanity checks of the method, not the paper's primes required to finish k=13. The exact reductions attack the actual modular improper-set bottleneck, unlike a proof about accumulation points.

Three archive lenses: [marked CRT fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67), [marked finite extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [literal boundary register](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).
