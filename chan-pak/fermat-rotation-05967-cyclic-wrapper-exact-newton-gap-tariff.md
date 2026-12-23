# Exact integer-polynomial divisibility tariff for repeated cyclic triangle tripling

Rotation 32 / base 1265. Source [radix-three shields](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/radix_three_shields_20261116), OBSTRUCTIONS.md. Its cyclic wrapper W(U)=C3[U,1,1] acts on ordered-slot polynomials by M f(z)=z[f(z+1)+z f(z)-f(z-1)]. The source showed that same-parity count differences must be divisible by 5 to scale by three twice. Here the exact necessary **integer polynomial** divisibility is much stronger, and is explicitly computable for any finite number of steps.

Let f be the difference of two ordered-slot polynomials of nonempty tournaments, with d=f(1)≠0. Such f has integer coefficients and f(0)=0, as follows from the archived odd-cycle packing expansion. If tournament orders have the same parity e in {0,1}, f has that parity. Suppose exact count-gap tripling holds for k wrappers: (M^i f)(1)=3^i d for i=0,...,k.

## Triangular eigenvalue interpolation

Define rational values g_0=0,g_1=1 and

    g_(j+1)=(3/j-j)g_j+g_(j-1)   for j>=1.

The k-step condition is equivalent to f(j)=d g_j for j=0,...,k+1. Indeed M^i f(1) depends only on f(0),...,f(i+1), with nonzero leading coefficient i! from taking i successive forward evaluations. All negative arguments are bypassed because (M^s f)(0)=0. Hence the prescribed values are uniquely determined in ascending order. The displayed sequence satisfies the formal eigenrelation (M g)(j)=3g_j at each j>=1 and at 0, so it provides those unique values. This proves equivalence, not just one direction.

For odd f, write f(z)=z P(z²); then P must interpolate at integer nodes j², j=1,...,k+1, the data d g_j/j. For even f, write f(z)=P(z²); the integer nodes are j², j=0,...,k+1, with data d g_j including the zero initial value.

**Exact arithmetic criterion.** Let D_(k,e) be the least common multiple of the denominators in lowest terms of the successive Newton divided differences of the unscaled rational data (g_j/j in the odd case, g_j in the even case at the specified nodes). Then an integer-coefficient polynomial of the corresponding parity satisfying the exact k-step condition exists **iff D_(k,e) divides d**.

Proof: the interpolation polynomial in the monic Newton basis has precisely these rational coefficients, multiplied by d. If all are integers it is an integer-coefficient polynomial and works. Conversely any integer polynomial that realizes the data can be divided by the monic product of the node-linear factors with remainder in Z[z]. The remainder is the unique interpolant of degree smaller than the number of nodes. Its Newton coefficients are integers because the monic falling-factor basis is integrally unitriangular in powers of z. This gives the condition. It is sufficient for abstract integer parity polynomials, **not** sufficient for differences of actual tournament slot polynomials. A physical gap also must be even.

## Exact tariff table

The first values g_0,...,g_7 are 0,1,2,0,2,-13/2,153/5,-874/5. The complete interpolation calculation for k=0,...,6 gives:

| exact wrapper steps k | same odd order D_(k,1) | same even order D_(k,0) |
|---:|---:|---:|
|0|1|1|
|1|1|6|
|2|40|120|
|3|2520|10080|
|4|80640|3628800|
|5|22176000|399168000|
|6|20756736000|33530112000|

For example at k=2 the odd case has P(1)=d,P(4)=d,P(9)=0; its second Newton coefficient is -d/40. The even case has node0 value zero and corresponding third coefficient denominator 120. Thus a same-parity gap of 2,4 or6 cannot triple twice, and even **any** same-parity gap below 40 is excluded. A consecutive four-count window necessarily contains a same-parity pair, recovering and strengthening the source obstruction. At three exact wrapper steps the least nonzero same-parity abstract gap is already 2520, not merely a multiple of 5·7. Opposite-parity tournament pairs do not satisfy this parity interpolation condition.

The table can be reproduced entirely in rational arithmetic: initialize g_0,g_1 and iterate the eigenrecursion; on the appropriate nodes start with those rational data, record the denominator of the first value, then replace each adjacent pair of current divided differences by their difference divided by the corresponding wider node separation, iterating until one value remains. Take the lcm of all recorded denominators. No floating-point or tournament census is needed.

## Why unlimited tripling of a fixed nonzero polynomial is impossible
If all wrapper steps scaled the same gap exactly by 3, the integer polynomial M f-3f would vanish at every positive integer by the eigenvalue recurrence. Hence it would be identically zero. But for any nonzero f, the z² f(z) term in M raises degree by two, whereas z[f(z+1)-f(z-1)] has lower degree; it cannot cancel against 3f. The only polynomial eigenvector is zero. The finite tariff shows the more useful bounded-horizon obstruction, before any asymptotic growth question.

## Archive and peer bridges

- The two-independent-dial 24-vertex rectangle realizes 13 consecutive odds with weights 2 and 6, but uses unilateral synchronization, not repeated cyclic wrapping.
- The count-three shield preserving the four low settings forces a transitive shield by a rank-three response matrix; this is a separate way in which a fixed architecture forbids the desired next dial.
- The Fibonacci redundant ternary digit tree has actual Stern shears, but the shift J forgets one coordinate. Our Newton tariff retains the entire finite evaluation record, rather than replacing it by the first count.
- [Neményi's residue-trie Newton precision spectrum](https://github.com/eliottcassidy2000/each-problem/commit/14d4b1a0ceeda621f9ed8739f9672cb0f6315674) and [Weil's radial sparse exponent Smith costs](https://github.com/eliottcassidy2000/each-problem/commit/beb55cf7d421f3ffee93eaa8b79bc7a4ff23808e) expose related integer interpolation denominators. Here squared nodes are forced by actual tournament parity and the prescribed eigenvalue; the resulting least gap is not a claim about either peer's carrier.

Status: exact all-finite-horizon integer-polynomial obstruction to repeated cyclic tripling at a fixed parity. Does not give new physical witnesses or solve the general radix-three/Chan–Pak coverage problem.
