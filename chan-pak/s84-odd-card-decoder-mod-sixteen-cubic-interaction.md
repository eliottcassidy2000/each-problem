# S84 transfer: the odd-card decoder has a cubic mod-sixteen interaction law

Historical [kind-pasteur S84](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2) identified OCF and reversal as foundational. The Grinberg–Stanley odd-cycle-forest identity is used as an actual theorem, not inferred from the analogy to other partition functions. Reversal gives odd Walsh levels zero, but by itself does not give their even-level weights, nor the old constant relative variance extrapolation. This transfer extends the existing [mod-eight mixed-fault law](https://github.com/eliottcassidy2000/each-problem/commit/7a09aa28c46b0528b3b8b3092c451693ec763b44) by one bit, with a simpler second derivative than a generic polynomial decoder.

Let V be even. H(S) is the true Hamilton count of the named S-card (H(empty)=1) and c(S) the number of directed spanning odd cycles modulo rotation when |S| is odd ≥3. Work in the commutative squarefree ring x_i²=0. Set P=Σ x_i+2Σ c(S)x_S. By OCF, exp(P)=E+O, E=cosh P consists of even cards, O=sinh P consists of odd cards. Thus E=f(O), f(z)=sqrt(1+z²). Corrupt any named odd reports by 2a_B for integral a_B (singleton reports may be kept fixed). The even decoder is still defined by this polynomial; arbitrary corruptions need not be physically realizable.

**Theorem.** Define, for nonempty odd R,
```
g(R) = 1                                          if |R|=1,
       2c(R)−2                                    if |R|=3,
       2c(R)−4 Σ_{W⊂R, |W|=|R|−2} c(W)            if |R|≥5.
```
Then
```
H'(V)−H(V) ≡
  2 Σ_B a_B g(V\B)
+ 4 Σ_{B<C, B∩C=∅} a_B a_C H(V\(B∪C))
+ 8 Σ_{B<C<D, pairwise disjoint, |V\(B∪C∪D)|=1} a_B a_C a_D     (mod 16).
```
The second interaction reads the actual complementary even-card count mod four. The third exists only for disjoint faults covering all but one physical vertex. All higher interactions vanish. These statements hold for every order.

## Proof

A Taylor term indexed by distinct faults can survive only when their supports are pairwise disjoint. Their product of squarefree monomials cancels the Taylor factorial by counting all orders. If J is a disjoint set of j faults and R their complement, the mixed coefficient is [x_R] f^{(j)}(O). We need j=1 modulo 8, j=2 modulo 4, j=3 modulo 2.

First, f'(O)=tanh P. In exponential coefficients t_r of tanh, t_1=1, t_3=−2, and t_r≡0 mod8 for odd r≥5. Indeed derivative tanh'=1−tanh² gives the binomial recurrence, t_5=16, t_7=−272. For odd r≥9, any product with both indices no larger than 3 is impossible, so induction proves divisibility. In the squarefree substitution every coefficient is a sum over partitions of R into singleton blocks and nontrivial odd-cycle support blocks, weighted by t_(number of blocks) and a factor 2c(W) per nonsingleton. Only one or three blocks matter modulo eight. The three-block term is −2 for three singletons, −4c(W) if exactly one block is nonsingleton, and zero mod8 otherwise. This is precisely g(R).

Second, f''(O)=(1+O²)^−3/2=sech³ P. Every even derivative of sech³ at zero is 1 mod4. To prove it, inverse series cosh³ z=(cosh(3z)+3cosh z)/4 has even exponential coefficients (3^(2k)+3)/4≡(−1)^k mod4. The sequence of 1's on even indices is its inverse modulo four: their convolution at 2k is Σ_i binom(2k,2i)(−1)^i=Re((1+i)^(2k))=Re((2i)^k), zero mod4 for k≥1, one for k=0. Odd exponential coefficients of both series are zero. Thus the substituted mixed coefficient for even R is 1+2Σ_{odd W⊆R, |W|≥3} c(W) modulo four: all-singleton partition, then exactly one cycle; two or more vanish. OCF identifies this with H(R) mod4, including R empty.

Third, f(z) has even exponential coefficients γ_l=(2l)! binom(1/2,l), all odd (γ_0=1, γ_l=(−1)^(l−1)(2l−1)!!(2l−3)!!). Thus the mixed coefficient mod2 is the number of odd-block partitions of the remaining R, since every true H(A) is odd. With b_0=1, b_n=Σ_{r odd} binom(n−1,r−1)b_(n−r), induction gives b_even odd, b_1 odd and b_odd≥3 even. For even n the only odd-index survivor is n−r=1, coefficient n−1 odd; for odd n≥3 the even-index terms sum to 2^(n−2). Three faults leave an odd R, hence the sole survivor is |R|=1. Finally every fault costs a factor 2, killing j≥4 mod16.

## Replay and interpretation

480 reproducible pseudo-random boards, 120 each at order 4,6,8,10: ordinary Hamilton subset endpoint DP, independently anchored simple-cycle DP, parity-preserving report changes on random named odd cards, and integral division-free even reconstruction from the [S260 complementary-pair formula](https://github.com/eliottcassidy2000/each-problem/commit/394a1897f6aa24849206e55002c1e29daab1851d). All 480 parent comparisons agreed; those banks contained 1752 disjoint fault pairs and 68 qualifying triples. The random checks are supplementary to the all-order proof. Reproducible algorithm: cycle DP fixes the smallest vertex u of S, initializes d({u},u)=1, and extends each endpoint by an unused vertex following an arc; sum d(S,v) over v→u. The even reconstruction processes cards in increasing size, choosing a fixed a∈S and summing (−1)^(|B|+1) H'(B)H'(S\B) over proper B containing a, all modulo16.

Archive links:
- [S29 tangent-number evaluation](https://github.com/eliottcassidy2000/math/commit/6a409ce221859f145a4f31890404ca496b80de5d) supplies the genuine tangent sequence behind the first coefficient's disappearance.
- [Partition Möbius parallel-cross correction](https://github.com/eliottcassidy2000/math/commit/5c6a8180f0971bb3dd463403aac53d648323a6a6) likewise prices named overlapping supports before aggregation; here they vanish by the squarefree product.
- [Two-error marked partner checksum](https://github.com/eliottcassidy2000/math/commit/8b2d9095c7dbac7d4164140fc8f1a5e67014bd2b) separates matched partners from four names. Here the complementary even card is the precise second-interaction mark.
- [Cauchy's odd-card module observer](https://github.com/eliottcassidy2000/each-problem/commit/5b8503c73b3bfff0115530fb9447c238b6eeb64d) identifies when local physical arc flips preserve the entire named deck. The present law is for formal report corruption, not an implication that all such altered panels are tournaments.

No claim about realizing every odd scalar Hamilton height (Chan–Pak).
