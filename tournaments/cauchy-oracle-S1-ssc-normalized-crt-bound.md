# Transfer 1485: exact two-prime CRT is safe for normalized odd-cycle packs

The [actual May 2 archive](https://github.com/eliottcassidy2000/math/commit/e6b93311eeb95d9363292ccf8a17bfc0f620cf60) introduces the trienerment Burnside distribution and modular cycle-count replay. We audit its low-memory SSC normalization rather than duplicate the trienerment Burnside formula already treated at transfer 1479.

The `ssc_lowmem.py` recurrence sets G_1(S)=sum_{T subseteq S} cc(T), where cc(T) is the number of odd directed cycles with support exactly T. Then it performs ranked subset convolution with cc and multiplies by inverse of step k. Therefore G_k(S)=alpha_k(S), the **unordered** k-pack count on any subset of S. Base k=1 correct. Each unordered pack of k cycles is counted exactly k times in choosing one cycle and a (k-1)-pack on its complement. The division by k is correct modulo each prime (k<=8). But the final CRT code divides the reconstructed residue by k! again. This is a real bug, even without modular wraparound. For two disjoint cyclic triangles ordered by a forward cut, alpha_2=1; the low-memory step reconstructs 1, then integer division by 2 gives 0. On C7 it would report 14/2=7 instead of 14. Remove this last factorial division. The separate `alpha_from_cc_mod.py` standard step does NOT normalize per step, so its own factorial division is appropriate only after proving that the ordered count has not wrapped. Instead normalize modulo p at each step in both scripts and CRT the alpha residues. The source's standard script also allocates the full rank banks despite its streaming description; no timing claim.

## Universal two-prime safety at n<=25

For any tournament A write B=I+A. Permutations compatible with B are directed cycle covers with singleton fixed sites. Every unordered pack of odd directed cycles (all remaining sites fixed) contributes exactly one compatible EVEN permutation. Thus total alpha mass, and each alpha_k separately, is at most (per B + det B)/2. This uses the parity of each odd cycle, not an assumed equality with the ordinary permanent.

Let d_i be row ones in B, average (n+1)/2<=13. For all integers 1<=d<=25 one has
[
 (d!)^{1/d}\le (38d+73)/100.
]
This finite inequality is certified by the 25 integer comparisons (38d+73)^d>=100^d d!. Bregman's permanent inequality and AM-GM now give per B <= (567/100)^25. Hadamard and AM-GM give |det B|<=13^(25/2)<=13^13. Therefore
[
 \alpha_k\le \left\lfloor\frac{(567/100)^{25}+13^{13}}2\right\rfloor
 =3455934539222870572
 <4611685975477714963=2147483647\cdot2147483629.
]
Both moduli are prime by trial division through their square roots. Hence the archive's two primes really are sufficient for **normalized** alpha counts for every tournament at n<=25, not only the interval examples. The bound does not justify CRT of k!alpha_k before normalization. A third prime is a simpler general alternative because a pack embeds in a permutation and n! bounds unordered counts; no claim that the ordered count necessarily exceeds two primes on a particular n=25 board.

Replay in BigInt: compute cycle support by fixed-minimum rooted paths; G_0(S)=1. For n=3,5,7,9,11, convolve exactly by submask enumeration, divide by each step, and check every intermediate value divisible. Alpha vectors on full interval boards: [1], [7], [59,14], [837,354,22], [18397,11110,1474]. All match the existing small-order ledger. Also checked the 25 row inequalities and exact integer CRT product. No n=25 computation or performance result asserted.

Atlas links: [integral lattice marks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), [rooted cycle observations](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md). Three archived mechanisms: [primitive necklace Euler factors](https://github.com/eliottcassidy2000/math/commit/513eb4081e625c5a3323c46968ec3763c52046ae), [named permutation parity](https://github.com/eliottcassidy2000/math/commit/c49b8240e15be65dd0b1e3f877ed9cc8ad0c9ab5), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The peer's [partial-tournament parity wall](https://github.com/eliottcassidy2000/each-problem/commit/66fa5f0088185be242c5dbcd97cad418b026c890) is a different instance of reading sign before forgetting labels; here parity removes half the permanent upper bound and is decisive for two-prime capacity. Scope: universal numeric bound plus source bug correction, not a new Hamilton extremum or proof for trienerment counts.
