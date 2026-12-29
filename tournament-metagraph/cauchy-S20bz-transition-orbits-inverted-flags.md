# S20bz: exact transition and inverted-edge flag counts, corrected n=7 census

Source [S20bz n=7 integration](https://github.com/eliottcassidy2000/math/commit/1c30146188ba6968ab7438022fb8cf2bd9fa2975), transfer 1079. The source's 4086 simple edges and 8912 transition orbits are correct, but the 201 self-loop figure counts *classes with at least one loop*, not actual flag orbits or physical arcs. The exact distinctions resolve the apparent inconsistency with the Wallis approximation.

Define N=binom(n,2), a_n=A000568(n), Q=2^N/n!. A flag is (T,e), T labeled and e a named unordered pair (direction belongs to T). Let F_n be the number of relabeling orbits of flags. Let I_n be the number of flag orbits fixed by the involution (T,e)→(T^e,e), which reverses the physical flip. Then the number of unoriented marked edge orbits is (F_n+I_n)/2. This is a quotient retaining multiplicities, not the simple edge count.

## 1. Transition flag Burnside

A fixed flag under sigma requires sigma T=T and sigma e=e. Hence sigma has all odd vertex cycles, and a fixed unordered pair must consist of two fixed vertices. For odd partition lambda let f=h_1, o=sum_i(l_i−1)/2+sum_{i<j}gcd(l_i,l_j), and z_lambda=product_j j^(h_j)h_j!. Exact formula:
[
F_n=\sum_{\lambda\mathrm{\ all\ odd}} \frac{\binom f2 2^o}{z_\lambda}.
]
This is not binom(number of fixed boards,2). The first two nonidentity defect scales are
[
\begin{aligned}
F_n/Q={}&N
+2\binom n3\binom{n-3}2 2^{-2n+4}\\
&+24\binom n5\binom{n-5}2 2^{-4n+12}
+40\binom n6\binom{n-6}2 2^{-4n+14}
+O(n^{11}2^{-6n}).
\end{aligned}
]
The cycle types are 3,5,3+3, respectively; the fixed-pair factor keeps remaining singleton sites. Tail uses exactly the defect bound from [class entropy S20by-final](https://github.com/eliottcassidy2000/each-problem/commit/dcad225242309995d02345047bd451603e9079e9), with a worst extra factor N.

## 2. Inverted flag orbit count

Twisted Burnside for the flip involution on the set of flag orbits gives
I_n=(1/n!) sum_sigma |{(T,e): sigma T=T^e, sigma e=e}|.
The one-defect sign rule of [S20bw](https://github.com/eliottcassidy2000/each-problem/commit/6e9973958c084a807b3af0479ecd7633eb535e4e) allows exactly one even vertex cycle, and e an antipodal edge on it. The extra equality sigma e=e forces that cycle to have length two. Conversely every such type is allowed and e is the unique transposition pair. Therefore
[
I_n=\sum_{\lambda\mathrm{\ one\ 2\ and\ all\ other\ parts\ odd}}2^{o(\lambda)}/z_\lambda.
]
This counts precisely Aut-orbits of physical twin arcs, i.e. inverted edges in the orbit graph. Indeed a 2-cycle witness can be powered by the odd lcm of other vertex cycles to get the actual transposition, and that transposition sends T to T^e iff endpoints are twins to every outside vertex. Any twin arc is inverted via its transposition.

Consequently
I_n/Q = N2^{-n+2}+2N binom(n−2,3)2^{-3n+8}+O(n^8 2^-5n).
The degree-three defect term is one 2-cycle plus one 3-cycle. Compared with the raw physical self-loop count from S20bw, the 4-cycle nontwin term is absent. Note also that raw self-loop arc counts and orbit counts can differ when Aut acts on the arc; they are not interchangeable. The inversion orbit formula is exact without interpreting them as the same.

## 3. Exact n=7 ledger

Independently enumerate all 2^21 masks via permutation orbit marking, choose each of 456 class representatives once, compute its full automorphism list while labeling its orbit. For each representative classify all N=21 single-arc flips, then partition them by ordinary stabilizer arc orbits. Count distinct non-self class neighbors, physical self-loop arcs, marked loop flag orbits, and excess cross flags beyond distinct neighbors. Exact results:
- classes 456; simple edges 4086; flags F_7=8912.
- 201 classes have self-loops; 328 physical self-loop arcs summed over classes; 324 marked self-loop flag orbits.
- directed cross-orbit excess 416, so F_7−2E_7=324+416=740.
- labeled physical self-loop incidence sum 1,503,936, fraction 1,503,936/(2^21·21)=0.034149169921875, not Wallis 63/256.
This verifies source constants and resolves its ambiguity. Replay: first unvisited mask is representative; loop all vertex permutations, mark image with class ID, retaining permutations preserving representative. For each arc flip use class-ID lookup; for its arc orbit mark all images under retained automorphisms. Repeat per representative. The flags form a different quotient than the simple adjacency list.

Asymptotically use [S20bu simple degree theorem](https://github.com/eliottcassidy2000/each-problem/commit/fdcac43a88896dab1930d87ea945fe127836cd20) and F_n=a_n N + O(a_n n^5 2^-2n) (subtract its A000568 expansion). Then
F_n/(2E_n)=1+2^(2−n)+O(n^8 2^-2n).
At order7 the parallel excess is still larger than loop orbit count; in the large system the main overhead is the single twin inversion. No exact simple-edge formula is obtained by Burnside alone.

## Crosswalk

- [Orbit chart parity](https://github.com/eliottcassidy2000/math/commit/062820fc4ff6f4752ae2da0db246cbdeead35240) retains the sign and endpoints; [named symmetry](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) keeps actual metagraph adjacency; [local edit budget](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e) charges actual read support.
- The peer [Erdős's explicit two graph conventions](https://github.com/eliottcassidy2000/each-problem/commit/06dfd683aa6bda816500fade6b535f806df74312) treats inverted intervals distinctly, and Lagrange's [converse shell discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798517868324639) is the anti analogue with parity-twisted signs. These are different from the ordinary reversal of the flag along its own flip used in I_n. This does not settle converse trace of the parallel-alias kernel.
No Gilbreath or Chan-Pak theorem is claimed.
