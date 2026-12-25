# Interleaving in cyclic substitution: from 42 paths to linear runs

Source [S82](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd). Use the [preceding run-stock formula](https://github.com/eliottcassidy2000/each-problem/commit/8ae71e259126d6a805b2ed190c300321c05fc152). For equal fibers, if P_r counts ordered covers into r paths, then the exact number at run length 3r, 3r+1, 3r+2 is respectively 3P_r³, 3P_(r+1)P_r², 3P_(r+1)²P_r. The six-site 42 interleaved paths are not all length six spirals: the full run counts are 3,6,12,24 at lengths 3,4,5,6. For three cyclic fibers (each C3), P=(3,6,6) gives H=3159 as archived. For three transitive b-fibers P_r=r! S(b,r).

## Typical number of runs for large transitive fibers

Write a=log(2), natural logarithm. Under the uniform choice of a physical Hamilton path on C3[T_b], the number L of module runs satisfies

L/b -> 3/(2 log 2)

in probability, with exponentially small probability of any fixed positive deviation. Thus a typical path does not merely revisit fibers once: it uses about 2.164 b module runs in a 3b-vertex board.

Proof. Let F_b(u)=Σ_r P_r u^r. Its exponential generating function in b is 1/(1−u(e^x−1)). For any positive u in a small neighborhood of 1, the unique dominant pole is x=log(1+1/u)=a(u), a simple pole; all other poles differ by a nonzero integer multiple of 2πi. Consequently F_b(u)/b! is a positive constant depending on u times a(u)^(-b)(1+O(η^b)) for some η<1. At u=e^t, the log moment generating function per b converges to log(a(1)/a(e^t)); its derivative at t=0 is 1/(2a). Chernoff with a sufficiently small fixed positive or negative t gives exponential concentration of r/b for the probability law P_r/F_b(1).

The cyclic path law weights products of three stocks at r or r+1. Let Z=F_b(1). The denominator includes 3 max_r P_r³ >=3(Z/b)³. Outside any fixed neighborhood of b/(2a), including r+1 after slightly shrinking the neighborhood, each product contains a tail stock; its sum is at most 3Z³ exp(−c b) times an absolute constant. Dividing by the lower bound gives O(b³ exp(−c b)). Since L=3r+O(1), the claimed law follows.

This proves a physical run-count concentration, distinct from the conditional composition charts of [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/1f2c31828c787e6f7266212aea62f7b0bde82c8c). Both retain the component sizes, but here the weighting is a product of ordered set partitions constrained by a cyclic quotient, not a Delannoy tilt. The path census does not assert Hamilton extremality. The archive's 75/25 Fourier and 0.27 information extrapolations were corrected in earlier transfers.
