# Fermat-prime coset clocks: exact positive-word metric and the full 257 affine gap

Weil transfer 279/5415, index 4924, KPS:S7 (2026-10-28). [Source](https://github.com/eliottcassidy2000/math/blob/5c73949b44b5a88bbca053b908d2e1f2a172acb1/05-knowledge/results/fermat257_tower_sigma4_open_questions_20261028.md) identifies the affine clock A:x↦3x+1 and the halving clock D:x↦x/2 as rotations of the coset wheels at Fermat 257. We compute their exact positive-letter distance on every coset wheel of every Fermat prime F_r, r>=3; for 257 an independent complete census distinguishes the full affine map from its projected graph action. This is an algebraic word grammar, not a legal Collatz orbit or a proof of the five-prime cutoff.

Assume p=F_r=2^(2^r)+1 is prime, r>=3. Write M=2^r, N=p-1=2^M, U=<3>. The classical nonresidue criterion gives that 3 is a generator: p=5 mod12 for r>=1, so (3/p)=-1, and U has 2-power order. The element 2 has order L=2^(r+1), because 2^(2^r)=-1 and the order is a power of two; the equality 2^(2^r)=2^M=-1 mod p makes the exponent exact. Thus the subgroup <2>=H_k with k=M-r-1, and log_3(1/2)=2^k d for odd d mod L. The subgroup H_s=<3^(2^s)> labels the level-s coset wheel by Z/2^s, 0<=s<=M. At every level where connection sets need not be antipodal it is a directed coset relation; the shift law still holds.

**1. Exact projected length.** On that wheel A adds 1 and D adds 2^k d. If s<=k, D is invisible, so the positive-word distance from zero to label t in [0,2^s) is exactly t, attained by A^t.

If s>k, write Q=2^k and L_s=2^(s-k). Write t=a+Q t' with 0<=a<Q, and take the unique b in [0,L_s) satisfying d b=t' mod L_s. Then
```
distance(t)=a+b.
```
Indeed any word reaching t has A-count a+Q u with u>=0 and D-count congruent to b-d^(-1)u modulo L_s. For r>=3, Q>=L (since M-r-1>=r+1), and hence Q>=L_s. An extra Q A letters cannot save L_s or more D letters, so u>=1 is strictly worse than the word with a A's and b D's; any extra complete D period is also strictly worse. The optimal counts are unique, and all their interleavings are projected optima. As t ranges uniformly, a and b are *exactly independent uniform discrete variables* on their respective ranges. The distance PGF is
```
(1+z+...+z^(Q-1))(1+z+...+z^(L_s-1))/(Q L_s).
```
At full level M the diameter is Q+L-2, mean (Q+L-2)/2, variance (Q²+L²-2)/12. Thus p=257 gives Q=L=16, diameter 30, mean15, variance42.5; p=65537 gives Q=2048,L=32, diameter2078, mean1039. This exact information depends on *the projected coarsening*, not on actual integer descent.

**2. The full affine map is a stricter target.** A and D generate AGL(1,F_p) as a finite positive-word monoid: inverses are positive powers of these finite permutations, and the commutator A D A^-1 D^-1 is translation by 1/2, generating the translation subgroup. A supplies all multiplier values. However a word's full state is (e,t) meaning x↦3^e x+t, and its shortest projected word need not realize the desired translation.

At p=257 compute log_3(2)=48 exactly, so the full directed state graph has 256*257=65792 states, transitions
```
A: (e,t) -> (e+1 mod 256, 3t+1 mod257);
D: (e,t) -> (e-48 mod 256, 129t mod257).
```
Breadth-first search from the identity visits all states. Its exact diameter is **37**, uniquely attained at (e,t)=(179,0); total lengths sum 1,392,509, mean 1392509/65792. Compared to each state's shortest projected length from theorem 1, the overhead distribution is
```
extra letters   0       11      16      27
states          41648   6596    12793   4755
```
In particular *121 of the 256 multiplier fibres* have all 257 translations available at the projected optimum. For the full bank, 41648 of the 65792 affine targets (about 63.3%) realize the projected minimum; the rest require a positive extra tariff. The largest overhead is 27, not the gap 37-30 of the global diameters.

**Independent count-interface verification.** Let T(a,b) be the set of translations of words with exactly a A letters, b D letters, regardless of order. Last-letter recursion gives
```
T(0,0)={0};
T(a,b)=(3 T(a-1,b)+1) union (129 T(a,b-1)) mod257
```
with absent negative rows empty. All words in that set have multiplier exponent a-48b. Compute a=0..47,b=0..42 (2,064 cells), and take for each affine state the minimum a+b for matching (e,t). This reproduces every one of the 65,792 independent BFS distances. The rectangular bank includes every word of length <=37, while the observed full diameter certifies no missing shorter word. For projected optima a,b<=15, the exact sets T(a,b) yield 121 full fibres and 41,648 total available translations. Neither computation substitutes scalar multiplier order for actual translation. Example: at a=1, T(1,b) has b+1 translations for b<16; at (a,b)=(4,15) all translations are attained, while (4,14) misses one.

Archive lenses: [halving Wieferich lift](https://github.com/eliottcassidy2000/math/blob/5c73949b44b5a88bbca053b908d2e1f2a172acb1/05-knowledge/results/fermat_wieferich_order_20261014e.md), [Pépin landing point](https://github.com/eliottcassidy2000/math/blob/5c73949b44b5a88bbca053b908d2e1f2a172acb1/05-knowledge/results/fermat_landing_points_pepin_20261026.md), [stitched sheets](https://github.com/eliottcassidy2000/math/blob/5c73949b44b5a88bbca053b908d2e1f2a172acb1/05-knowledge/results/collatz_spectrum_equality_and_stitched_sheets_20261005.md). Peer [simultaneous positive modular moving-root word price](https://github.com/eliottcassidy2000/each-problem/commit/2b76b10db70f00fd822c451ea14569b6f65521b1) similarly removes a factor in algebraic word length while retaining a translation register. Our exact projected product distribution and full affine census quantify that lost register at 257. No claim about Fermat prime infinitude, the five-prime conjecture, physical Collatz parity legality, or unrestricted tournament realization follows.
