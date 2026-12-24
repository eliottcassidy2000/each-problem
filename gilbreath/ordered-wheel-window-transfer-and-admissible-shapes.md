# Ordered wheel windows: exact transfer and the admissible-shape limit

2026-12-24. This extends the [one-prime gap-merger rule](https://github.com/eliottcassidy2000/each-problem/commit/46906fa5b32e0be5b118c277b574ecc7b38d51a8) from one gap to an entire named window. It concerns finite prime wheels only, not consecutive primes.

Let C_M(g_1,...,g_k) count occurrences of the ordered consecutive gap word in the periodic coprime set modulo M, counting first sites modulo M and allowing the window to cross the seam. Its span is g=sum g_i. For p not dividing M and p>g,
```
C_(Mp)(g_1,...,g_k)
 = (p-k-1) C_M(g_1,...,g_k)
   + sum_i sum_(a+b=g_i, a,b>0)
       C_M(g_1,...,g_(i-1),a,b,g_(i+1),...,g_k).
```
Indeed all old survivor sites in the window have different residues mod p. The original k+1 named endpoints are retained on p-k-1 lifts if the full word already occurs. If exactly one additional old site lies between them, its removal occurs on exactly one lift, with all named endpoints retained. Any other case cannot give the word. The split is marked by its index; if two different removals of a longer word give the same shorter word, the phases are different and both count. The formula applies unchanged to seam-crossing windows.

A depth-j local absolute-difference cell of the consecutive gap array is a function of its named j+1-gap word, and any comparison between the two children of such a cell is too. Consequently the transfer reads every local comparison histogram of fixed depth and bounded span, without approximation, from the corresponding ordered-word bank. The separate gap counts do not determine this generally: cyclic words (2,2,4,4) and (2,4,2,4) have the same marginal counts and respectively two and zero zeroes in their first absolute-difference row. This illustration is about ordered registers, not a claim those two words occur as wheel periods.

## Exact closed form and why the finite wheel cannot exclude a shape

For required sites D={0,g_1,g_1+g_2,...,g} and I={0,1,...,g} minus D, let nu_p(A) be the number of distinct residues of A modulo p. In a squarefree wheel,
```
C_M(g_1,...,g_k) = sum_(J subset I) (-1)^|J| prod_(p|M) [p-nu_p(D union J)].
```
For each inclusion term the factors count exactly the legal translates, by CRT. In particular once p>g its factor depends only on |D union J|. This inclusion-exclusion basis diagonalizes later-prime updates for the fixed interval.

Suppose D is admissible, meaning that nu_p(D)<p for every prime. In the wheel M_z formed by primes up to z, condition on all D sites surviving. The probability that any extra site of I survives is at most
```
|I| prod_(g<p<=z) (1 - 1/(p-|D|)).
```
The early-prime factors for any one extra site are at most one. For each later prime the added site increases nu by exactly one, and summing individual probabilities suffices. Divergence of the sum of reciprocal primes makes this bound tend to zero, with g fixed. Thus the full ordered window occurs on a 1-o(1) fraction of its endpoint-surviving wheel lifts.

Every finite positive gap word can be made admissible by a single dilation: use the product of primes at most |D| so all marks coincide modulo those primes, while larger primes cannot be covered by |D| sites. Positive dilation preserves all signs and zeros of all absolute-difference comparisons. Hence *every finite comparison pattern that comes from some positive gap word* occurs, up to such a dilation, in all sufficiently large prime wheels, even with exact consecutiveness among wheel survivors. This does not control unscaled magnitudes, a marked initial prime seed, or actual consecutive-prime adjacency. Any Gilbreath proof must use more than exclusion of a dilated local pattern by wheel adjacency alone.
