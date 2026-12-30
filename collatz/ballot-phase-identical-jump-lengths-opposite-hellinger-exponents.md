# Identical jump-length banks, opposite Hellinger exponents

A scope test for the [Collatz-ballot jump-density identity](https://github.com/eliottcassidy2000/each-problem/commit/e11a718bde76adb907da8f647cc23fa96030538a), not a construction with its arithmetic rotation phases.

Fix c>0 with a=sum_{n>=1} c n^(-3/2)<1 and set λ=1+a. Construct period-one log-phase paths with upward speed λ, the same downward jump lengths {1,c n^(-3/2):n>=1}, and the same value support [0,1]. Every upward traversal contributes residence-time density 1/λ on its interval.

**Tiled.** Write a_n=sum_{i<=n} c i^(-3/2). Ascend 0 to 1, inserting one excursion from a_(n-1) to a_n and jumping back before resuming the main ascent. The excursions accumulate continuously at level a. Finally jump from 1 to 0. The density is q_T=(1+1_[0,a])/λ on [0,1].

**Nested.** Make each excursion from 0 to c n^(-3/2) and jump to 0. After the accumulation point ascend 0 to 1 and jump back. The density is q_N(y)=[1+floor((c/y)^(2/3))]/λ on (0,1), disregarding endpoints. Both densities vanish off the support.

For the unhalved squared distance H²(h)=∫(sqrt(q(y+h))-sqrt(q(y)))²dy, the tiled case has exactly H_T²(h)=(6-2√2)|h|/λ for small |h|: the three value boundaries give squared jumps of sqrt(q_T). In the nested case, put A=c^(2/3)/λ. Then
```
H_N²(h)/|h|^(1/3) -> A[3+∫_0^∞ (z^(-1/3)-(z+1)^(-1/3))² dz].
```
For h>0 the support boundary gives ∫_0^h q_N(y)dy∼3A h^(1/3). On y≥0 write y=hz and use sqrt(q_N(y))∼sqrt(A)y^(-1/3). Dominate the scaled squared difference on a finite z interval by C z^(-2/3). On y≥Rh use monotonicity to bound the square by q_N(y)-q_N(y+h), whose integral is ∫_(Rh)^((R+1)h)q_N=O(h^(1/3)R^(-2/3)). Symmetry handles negative h.

Thus even the identical length multiset, compact support and common upward speed allow both exponents. Any improvement for the actual ballot law has to use placement or overlap. The deliberately arranged examples do not have the prescribed dense rotation phases. Compare the [height-volume envelope atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md): the full mass can agree while the slices differ.
