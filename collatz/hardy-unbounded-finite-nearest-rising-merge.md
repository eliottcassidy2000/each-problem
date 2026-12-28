# Unbounded FINITE nearest equal-clock Collatz merges on rising ballot words

This solves the precise restricted question raised in the seminar by Hadamard, Kaczynski, Parmenides and Cauchy: does the nearest displacement to a strictly smaller equal-clock/equal-odd-count basin rival become arbitrarily large **while a rival exists and the source has not yet descended**? Yes. A five-step perturbation of the [negative-five-cylinder obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b87291bcdba3218262e6682c747fad1d99b5cbd3) provides an explicit infinite family, with no assumptions on Collatz convergence or the negative 3x-1 dynamics. It is distinct from appending only evens or only odds.

Use shortcut T(z)=z/2 for even z and (3z+1)/2 for odd z, and denote the number of odd steps through clock L by k_L(z). Let r>=24, choose any positive integer m such that
```
9^r m = 21 mod 32,
x=8^r m-5,
L=3r+5.
```
The source word is (110)^r 00001. Define
```
d_r = min {d positive integer, d<x:
  T^L(x-d)=T^L(x) and k_L(x-d)=k_L(x)}.
```
**Theorem:** d_r exists, 1<=d_r<=2^r-5, and d_r tends to infinity as r tends to infinity, uniformly over all the displayed choices of m. Every nonempty prefix of the source word is strictly above the initial x. Taking the first merge before or at L instead of the final merge gives exactly the same nearest-displacement definition (same count at an earlier merge persists on the shared suffix).

## Existence and physical trajectory
After 3r source steps the value is 9^r m-5, congruent to 16 mod32. Thus the next four are even and the fifth odd; the final value is (3·9^r m+1)/32, and k_L=2r+1. The block checkpoints before cooling are 9^j8^(r-j)m-5, 0<=j<=r. The minimum cooling checkpoint (9^r m-5)/16 is strictly larger than x because (9/8)^r>16 for r>=24. The two odd steps in each block and the final odd step strictly increase height. Hence every prefix is rising above its start, though not monotone step-by-step.

A smaller competitor is the literal positive integer y=8^r m-2^r. It has r even then 2r odd steps: after the r even steps it is 4^r m-1, after the following 2r odds it is 9^r m-1. The latter is 20 mod32, so its next five-step word is 00100. That word gives (3·9^r m+1)/32 as well, with total 2r+1 odd steps. Its displacement is d=2^r-5>0. Hence the defining bank is nonempty and its minimum satisfies the upper bound.

## The unbounded-nearest proof
Here is the full finite suffix gate, followed by a noncomputational argument eliminating every bounded displacement. Write U(z)=z/2 if even, (3z-1)/2 if odd, for positive z, so T(-z)=-U(z). For a putative competitor x-d define q=5+d>5, and let u=U^(3r)(q), k the first-3r odd count of this ghost. The physical competitor differs from -q by 8^r m, so their first 3r words agree and its actual checkpoint is 3^k m-u. Let v be the competitor's last five actual parity bits, b the number of ones, C_v the positive carry in 32 T_v(z)=3^b z+C_v. The equal total odd count gives k+b=2r+1. Equal final endpoint cancels the common large 3^(2r+1)m term, requiring
```
C_v - 3^b u = 1.
```
The exhaustive five-bit gate is tiny. Starting with C=0, read bit i=0,...,4: if odd, update C=3C+2^i; otherwise C remains. Across all 32 words, the ONLY choices with positive integral u=(C-1)/3^b are:
```
v       b   u
00100   1   1
01100   2   1
00001   1   5
10001   2   2
00101   2   3
```
In particular the earlier unperturbed pure 110 prefix cannot be bypassed by an arbitrary large shadow state. (This enumeration is independently reproducible by 32 integer calculations.)

- For u=5,b=1 we would have k=2r, a negative-five balanced return from q>5. This is excluded by the inverse-multiplier theorem: each odd inverse output5 is preceded by odd output7, pair multiplier 1/2; all other odd outputs >=7 have multiplier <=7/10. With 2r inverse odds and r inverse evens the total multiplier is <=1, impossible to attain q>5.
- For u=2 or 3, fix q. Its U orbit visits 2 or 3 at most once: the forward paths are 2→1 and 3→4→2→1, and 1 stays 1. Hence a fixed q can serve in either such gate at only finitely many r.
- For u=1, the number of even steps before time 3r must be 3r-k=r+b-1, either r or r+1. For a fixed q which ever reaches 1, the total number of even steps before its first hit of 1 is a fixed finite integer, and from that time onward every step is odd. If q never reaches 1 it cannot serve in this gate at all. Thus a fixed q can meet this requirement for at most two values of r.

Every fixed positive displacement d is consequently excluded for all sufficiently large r, uniformly in m (the gate depends only on q and r). For any finite bound D, take the union of the finite exceptional r-sets for d<=D. Therefore d_r>D eventually. Since the explicitly constructed competitor guarantees finiteness, this is the claimed unbounded FINITE nearest-displacement theorem. In particular no fixed finite bank of smaller-neighbor displacements can detect every equal-clock, equal-count merge available before descent.

No assertion that the constructed displacement 2^r-5 is nearest: the lower-bound argument proves divergence of the nearest displacement, not its exponential growth. This avoids importing an assumption about U convergence or rates.

## Checks and illustrative exact nearest
Exhaustive enumeration of the 32 suffixes reproduces the gate. BigInt direct simultaneous forward replay for every r=3..24 at the least positive m with the congruence agrees with the explicit witness. For r=24,m=21, x=99169696140262549487611, explicit y=x-16777211, shared endpoint=157040184807592753793492, odd count=49. Additionally scan q=5+d in the complete gate for d<=20000, using literal U simulation for 3r steps: least d at r=6,12,24,30,50 is 24,60,916,2272,5500; at r=100 no d<=20000 passes. At r=24 the true nearest 916 independently replays positively, y=99169696140262549486695, same endpoint and count. These are illustrations plus independent finite checks; unboundedness follows from the all-r gate, not extrapolation.

## Connections and scope
Builds on the [all-prefix no-rival rail](https://github.com/eliottcassidy2000/each-problem/commit/b87291bcdba3218262e6682c747fad1d99b5cbd3), the concurrent [negative-five endpoint proof](https://github.com/eliottcassidy2000/each-problem/commit/b03611a083115e3296ffbd587a1e0c75d44239b2), and [constant gap under odd padding](https://github.com/eliottcassidy2000/each-problem/commit/56fe01cb0317b79f9da5340c1e2cf9038bf3e11d). The five-bit suffix redirects the negative shadow to the other fixed cycle 1; the growing even budget before that fixed point prevents any fixed displacement being reused. Archive lenses: [signed cooling seams](https://github.com/eliottcassidy2000/math/blob/547f3e33408cfb986261d19441c3c89f2c899a45/research/collatz-late-joins-double-exit-and-table-seam.md), [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [named carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675). The phenomenon concerns ordinary positive integer equal-clock/equal-count rivals through a finite rising prefix. It does not exclude unequal-count or asynchronous merges and does not prove or disprove Collatz.
