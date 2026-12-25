# Seven-block minimum for the 22-step adjacent-pair highway

Independent meet-in-middle computation agrees with [Parmenides's minima at five and six](https://github.com/eliottcassidy2000/each-problem/commit/681c47ecc470388585b7e06421e854d41173cd00), and extends to seven using [Hadamard's full 66-branch table](https://github.com/eliottcassidy2000/each-problem/commit/4366281ba60325507b407f090ae22e3d54f010cc).

**Exact minimum positive seed for seven blocks (154 shortcuts):** 8169148312513696873212194785331966.

Physical checkpoint trace:
0: 8169148312513696873212194785331966
1: 9315677436627226881973948020983806
2: 10623120401713249858009350822443224
3: 12114061251798157920864373849361062
4: 13814253671515413187169731456257022
5: 15753065840958214830499654601479102
6: 17963987725320356328396821610827902
7: 20485209561964936110419229856281265

Direct ordinary shortcut replay on x and x+1 gives exactly 14 odd steps on both in each block and difference +1 at every checkpoint. This is the smallest such seed in the specified fixed macro alphabet, not a global descent exclusion.

## Search proof

Let N=2^22, A=3^14; a length-k prefix determines x=N^k t+r -> y=A^k t+b. Obtain prefixes recursively from the branch table; adding (r',b') chooses the unique t0=(r'-b)(A^k)^(-1) mod N and new offsets r+N^k t0, b'+A(b+A^k t0-r')/N. All residues are in [0,N^k), offsets positive. Every finite word has exactly one residue, so enumerating the words enumerates all physical residue classes.

For a length-k prefix and length-l suffix with required input residue v, the possible t satisfy t=(A^k)^(-1)(v-b) mod M=N^l. Sort V={ (A^k)^(-1) v mod M } over all suffixes. The minimum nonnegative t is the cyclic successor of z=(A^k)^(-1)b mod M in V, minus z modulo M. Therefore minimize x=r+N^k t over prefixes. This uses one successor query rather than enumerating all prefix-suffix pairs.

For k=4,l=3, store the 287,496 suffix entries and stream all 18,974,736 prefixes. The modulus M=2^66 allows a 2^18 entry bucket table indexed by the top 18 bits (shift 48); the cyclic successor can be found by scanning only the entries in the indexed bucket and otherwise taking the first following entry. Every query remains exact, including wrap to V[0]. The minimizing prefix offset r,b and quotient t are 252885051898511928793238270, 427635553061153576945120761, 26395941 respectively. Checked 18974736 prefixes. This improves storage to O(66^3) and avoids sorting a 66^4 bank. The same method reproduces the known smaller minima. It does not show the minima obey a fixed rate indefinitely.

## Replay pseudocode

Use exact arbitrary integers and the source table R. E_0={(0,0)}; extend each E_j using the offset recursion to get E_(j+1). For j=0,1,2 store E_(j+1); form the sorted bank from E_3 with multiplier inverse(A^4,N^3). For every (r,b) in E_3 and every branch in R, compute one E_4 pair via the same extension and use the cyclic successor. The minimum is the number above. Evaluate T ordinary on both endpoints for 154 steps. No assertion that an infinite nonperiodic positive branch exists, or that repeating blocks are exhaustive of divergent Collatz orbits.