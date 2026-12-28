# S114: a single aliquot operation makes the all-prime mixed language faithful

Chronological transfer 482. The [archived binary dilation quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/aliquot/ALIQUOT_CONTINUATION.md) collapses source parity and the odd squarefree kernel, and proves an infinite split after adding the aliquot operation. Its final question asks whether the full mixed-language equivalence is equality of integers. **Yes**, using the classical Dirichlet prime-in-progression theorem, and only one actual aliquot step.

## Theorem

Let the observer be s(n) modulo 2, where s(n)=σ(n)−n. Allowed operations are multiplication by any named prime and the actual map s. For every two distinct positive sources n,n', a finite word of the form

optional multiplication by a prime q; multiplication by a prime P; apply s; multiply by an integer (a finite sequence of prime dilations); observe s mod2

distinguishes them. In particular equality of every mixed-language binary response is exactly n=n'. All intermediate sources in the distinguishing word are positive. No uniform finite alphabet or efficient identification bound is asserted.

## Step 1. Break equal abundancy with one prime dilation

Write I(n)=σ(n)/n. If I(n)≠I(n'), do nothing. Otherwise choose q at which their prime exponents e,e' differ. For n=q^e u, gcd(q,u)=1, multiplicativity gives I(n)=I(u)f_e where f_e=1+1/q+...+1/q^e. Thus
I(qn)/I(n)=f_{e+1}/f_e=1+q^{−e−1}/f_e,
which is strictly decreasing in e≥0. Because e≠e' but I(n)=I(n'), the two values I(qn),I(qn') differ. After this optional common operation, let x,y be the two current sources. Their abundancies differ.

## Step 2. Expose the difference by a fresh prime and a named odd coordinate

For a prime P not dividing xy, the actual aliquot successors are
s(Px)=P a+b, s(Py)=P a'+b', where a=s(x),b=σ(x), a'=s(y),b'=σ(y).
Since I(x)≠I(y), the determinant ab'−a'b is nonzero: a/b=1−1/I(x). At least one of a,a' is positive; exchange x and y if necessary so a>0. Choose an odd prime ℓ avoiding a,b and the nonzero determinant. Modulo ℓ choose P≡−b/a, a nonzero class. Lift this to a residue class mod ℓ² with aP+b divisible by ℓ but not ℓ²: exactly one of its ℓ lifts is forbidden, so there is a choice. The chosen progression is prime to ℓ². Dirichlet's theorem supplies infinitely many primes P in it, and we choose one not dividing xy. At that P, v_ℓ(s(Px))=1, while s(Py) is nonzero modulo ℓ (the determinant test). This still works if a'=0, i.e. y=1; its successor 1 is positive. Thus their odd squarefree kernels are unequal.

## Step 3. Read one bit through legal dilations

Let f=s(Px), g=s(Py); multiply both current successors by 2f, the same positive integer. This is a finite word in legal prime dilations (its existence does not require an efficient factorization algorithm). The first resulting integer is 2f², whose σ is odd and whose parity is even, so its observed s parity is 1. The second is 2fg, with odd-prime valuation at ℓ odd, so its σ is even and its s parity is 0. They are distinguished exactly.

All steps are on actual positive integers. Therefore the coarsest exact deterministic observer for the full mixed language must retain integer identity; no nontrivial many-to-one quotient suffices. The result uses Dirichlet only to guarantee the fresh prime in a chosen finite progression; no generalized prime-tuples conjecture is needed. The same proof shows that words with at most one aliquot operation already separate every pair.

This is an observer-distinguishability theorem, not termination of aliquot sequences or Collatz. Multipliers may depend on both sources; a finite fixed alphabet or a single universal separating word is not claimed.

## Structural crosswalk
- [S114 dilation continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/aliquot/ALIQUOT_CONTINUATION.md): the actual successor carries the previously lost prime parity; here its full continuation identifies the whole integer.
- [S110 arithmetic probes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/CHECKPOINT_01.md): fresh named primary marks and exact aliquot reconstruction; its privately marked CRT prime construction uses the same classical Dirichlet input.
- [S112 power observers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/POWER_OBSERVERS.md): exponent updates may become invisible under one read but distinguished by another lawful operation.
- [Peer's unbounded nearest-displacement proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/42bf47304484584e13a6540d5f4887818c6907bc) likewise rules out a fixed local observer class; it is a different physical Collatz obstruction, not an implication between the two conjectures.
