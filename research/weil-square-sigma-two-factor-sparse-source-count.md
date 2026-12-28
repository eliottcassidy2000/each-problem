# Sparsity of the square-sigma distinct-semiprime lane

Let B(X) count n≤X of the form n=pq with distinct primes p<q and σ(n) a square. Then p+1=d a²,q+1=d b² for a<b, positive integers a,b and a common squarefree d. This is unique by squarefree kernels. In particular n=(d a²−1)(d b²−1). The arithmetic square-sum tests and the actual primality tests are separate.

Count the larger set of such triples with d squarefree, a<b, d a²−1>=2, d b²−1>=2, and product≤X, without requiring primality. Its cardinality is asymptotic to
sqrt(X)(log X)²/(16 ζ(2)).
Consequently B(X) is bounded above by this expression times 1+o(1). (This is not a matching lower estimate for primes.)

Proof: set Y=√X. First count triples d a b≤Y with d squarefree. The ordered count in a,b is ∑_{d≤Y} μ²(d) D(Y/d), where D(t)=∑_{ab≤t}1=t log t+O(t), from the elementary harmonic sum / hyperbola. The squarefree counting estimate ∑_{d≤t} μ²(d)=t/ζ(2)+O(√t) follows by inclusion-exclusion over square divisors. Partial summation gives ∑_{d≤Y} μ²(d)/d log(Y/d)=(log Y)²/(2 ζ(2))+O(log Y), and ∑ μ²(d)/d=O(log Y). Thus ordered count is Y(log Y)²/(2 ζ(2))+O(Y log Y). The diagonal a=b has O(Y) triples, since ∑_{a≤√Y} Y/a²=O(Y). Dividing by two gives Y(log Y)²/(4ζ(2))+O(Y log Y) in the strict order.

Changing the cutoff to (da²−1)(db²−1)≤X does not change the leading constant: first discard da²≤M for any fixed M>=4, which has only finitely many possibilities (d,a), each allowing O_M(√X) values of b as long as da²−1≥2. For da²>M and db²>M, the product is sandwiched between (1−1/M)²(dab)² and (dab)². Thus the candidate count is sandwiched between the earlier asymptotic at Y and at Y/(1−1/M), up to O_M(Y). Take X→∞ then M→∞. Replace logY by ½logX. This counts triples, not necessarily distinct composite products; for actual distinct prime pairs the triple is unique, so the bound transfers.

In particular the square-sum semiprime aliquot edges have density zero and are much sparser than the ordinary semiprime source scale. No Goldbach-type lower bound, untouchable-prime classification, or infinite prime-pair family follows.

Inherited source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/SQUARE_SIGMA_EDGES.md (square-sigma criterion and guarded Pythagorean semiprime branch).
