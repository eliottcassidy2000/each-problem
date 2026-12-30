# A nonuniform rank traversal with an exact cycle-record deformation

Extends [Transfer 1435](https://github.com/eliottcassidy2000/each-problem/commit/889d39277ffb88a7e0c2a93c88fba6975f06e6e1), whose uniform completion-rank lower-record count has the random permutation cycle law. A physically meaningful—but restricted—nonuniform traversal is the Gibbs weighting by disagreement arcs with a fixed transitive tournament. A permutation of the named ranks orients each pair in its traversal direction. Its disagreement distance from the increasing reference is precisely inv(π). Thus for q>0, assigning traversal weight q^inv(π) defines the Mallows measure on the transitive tournament stratum. We do not assert that any given metagraph walk has this law.

## Exact all-order formula
The insertion-rank digits are still independent. At step j, write I_j=j−rank_j, an inversion digit in {0,...,j−1}. The inversion count is Σ_j I_j, and the insertion code is bijective, so
    P(I_j=i)=q^i/[j]_q,   [j]_q=Σ_{i=0}^{j−1}q^i.
A lower record is I_j=j−1, so the record count L_n has independent Bernoulli terms with probabilities p_j=q^(j−1)/[j]_q. Its exact probability generating function is
    E z^(L_n)=∏_{j=1}^n ([j−1]_q+z q^(j−1))/[j]_q.
At q=1 this is the usual unsigned Stirling cycle polynomial. Away from q=1 it is a genuine q-deformation, and records are not inferred from total inversion distance alone.

## Fixed-temperature phase distinction
For 0<q<1, Σ p_j converges (p_j≤q^(j−1)); L_n converges under the natural independent-digit coupling to an a.s. finite random variable with the infinite product PGF. For q>1, p_j=(1−1/q)/(1−q^(−j)) tends exponentially fast to p∞=1−1/q. Therefore E L_n=np∞+O(1), Var L_n=np∞(1−p∞)+O(1), and the standardized count converges to the normal law by the bounded independent triangular-array central limit theorem. The middle q=1 regime has mean and variance asymptotic to log n and is also asymptotically normal.

## Critical window q_n=exp(β/n)
For fixed real β, including β=0 by continuity,
    E L_n = H_n + log((e^β−1)/β)+o(1),
    Var L_n = H_n−H_n^(2) + log((e^β−1)/β)+o(1).
Proof: if β≠0, express
 p_j=(1−exp(−β/n)) / (1−exp(−βj/n)).
The function f(x)=β/(1−e^(−βx))−1/x extends continuously at x=0 with limit β/2. The difference between p_j−1/j and n^(−1) f(j/n) has total absolute sum O(log n/n): the numerator β/n is changed by O(n^−2), and on 1≤j≤n the denominator has magnitude ≥c_β j/n. The Riemann sum of f integrates to log((e^β−1)/β), since the antiderivative is log(|e^(βx)−1|/x), with limiting value log|β| at zero. Also p_j=1/j+O_β(1/n), so the sum of p_j²−1/j² is O_β(log n/n). Subtraction gives the variance formula. With variance diverging and each centered summand bounded, the same standard CLT gives a normal limit.

This critical window moves the expected record count by a finite, explicitly transcendental-function displacement, rather than by the linear or bounded shifts at fixed off-critical q. The exact crossover is an insertion-address phenomenon. It does not prove the same law for random walks on all tournament isomorphism classes.

Three archive lenses: [Walsh rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [paired deletion-arc correction](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [Bernoulli component clock](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The peer's [fixed-deck correction](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5) reminds us that preserving a marginal or mean does not imply preserving a named obstruction. The next test is an actual metagraph transition with a factorized insertion code, rather than treating Gibbs-weighted transitive orders as all tournament classes.
