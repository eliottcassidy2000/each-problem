# S327 transfer: exact arithmetic prime register of the layer entropy sequence

Actual source [S327](https://github.com/eliottcassidy2000/math/commit/d60aac1532e1557c88edaf49f6dcbb42a16d067f) computes e_k=2^-k sum_{j=0}^k binom(k,j) log2 binom(k,j), then calls e_k, its cumulative sum B(n)=sum_{k<=n-2}e_k, and savings 1-e_k/k rational. They are generally not rational. Moreover B(n) is conditional residual cost of a pinned spine, not total codec cost; it omits all weight information and treats the fixed path as externally given. Its independent-pair square data also repeats the upper-coordinate omission repaired in [S325](https://github.com/eliottcassidy2000/each-problem/commit/8277e58aeea74f7865e08a8c699c18e6adc716a9). Dark count data is distinct from Eulerian degree coverage; the claimed historical OEIS search is not a new verification or submission.

## Exact prime digit register

For any prime p<=k define the integer
A_k(p)=sum_j binom(k,j) v_p(binom(k,j)).
Then e_k=2^-k sum_{p<=k} A_k(p)log2 p, with all coefficients nonnegative. The arithmetic content is exactly
A_k(p)/2^k = sum_{a>=1:p^a<=k} P(J mod p^a > k mod p^a), J~Bin(k,1/2).
Indeed Legendre gives v_p(binom(k,j)) as the sum of floor(k/q)-floor(j/q)-floor((k-j)/q) over q=p^a, and each summand is the indicated borrow indicator. This is a binomial-weighted Kummer carry statistic, not an arbitrary prime numerological match.

A_k(p)=0 iff k+1=a p^b with 1<=a<p and b>=0. To see this, absence of every carry for every 0<=j<=k holds exactly when every base-p digit below the most significant digit of k equals p-1. If a lower digit is deficient, choose an admissible j with a prefix borrowing one from a nonzero higher digit and with the deficient lower digit exceeded; that binomial is divisible by p. Conversely with all lower digits maximal no j<=k can exceed k modulo any p^a<=k. Equivalently the expansion of k+1 has a single nonzero digit. For p=2 the absences are precisely k=2^b-1. For prime k=p, every interior binomial has p-valuation exactly one; therefore A_p(p)=2^p-2, a strictly positive new coordinate at that prime.

## Exact dimension, transcendence and asymptotic monotonicity
The numbers log2 p, primes p<=N, are rationally linearly independent by unique factorization (clear denominators then exponentiate). Every e_k for k<=N belongs to their span, and the layers k=p as primes increase have nonzero p coordinate while involving only smaller primes otherwise. The corresponding triangular submatrix is nonsingular. Hence
dim_Q span{e_1,...,e_N}=pi(N)
for every N>=2, with basis precisely the prime-index layers. The same dimension applies to their cumulative sums by first differences. This exposes the exact number of independent arithmetic directions, regardless of rounded values. No assertion of algebraic independence of logarithms is made.

For k>=3 there is an odd prime divisor of a binomial coefficient in row k: if k is not a power of two, binom(k,1)=k has one; if k=2^a>=4, binom(k,2)=2^(a-1)(2^a-1) has one. Thus e_k is positive and irrational, and in fact transcendental: 2^(2^k e_k)=product_j binom(k,j)^binom(k,j) is an integer with an odd prime divisor. Were the exponent algebraic irrational, Gelfond-Schneider would make this power transcendental, contradiction. It cannot be rational by prime factorization. The same argument with common denominator 2^(n-2) proves B(n) transcendental for n>=5; there can be no cancellation because all prime valuation weights are nonnegative and row three occurs. Hence the corresponding nonzero conditional ratios and savings are transcendental as well. e_1=0, e_2=1/2.

Let H_k=H(Bin(k,1/2)) in bits, H_0=0. Then e_k=k-H_k. The increment H_(k+1)-H_k=I(X;X+S_k) for an independent fair bit X and sum S_k of k iid bits. Data processing when adding another independent bit shows these increments strictly decrease: posterior P(X=1|X+S_k=j)=j/(k+1), and the next addition merges two adjacent positive-probability sums with distinct posterior, making the Jensen entropy inequality strict. Thus H_k/k strictly decreases and e_k/k strictly increases for k>=1. In particular the per-row savings decreases, exactly. Stirling gives H_k=(1/2)log2(pi e k/2)+O(1/k), and B(n)=binom(n-1,2)-(1/2)log2((n-2)!)-(n-2)/2 log2(pi e/2)+O(log n). The pinned conditional-only ratio relative to raw binom(n,2) is 1+(log2 n)/n+O(1/n), not a new asymptotic compression factor. See [S326 complete entropy and rank-only leakage](https://github.com/eliottcassidy2000/each-problem/commit/97814c84446c64d52727887befa9f71c641de936).

Exact replay of A_k(p) directly from integer binomial factor valuations versus the borrow formula for every k<=20, all p<=k. First examples (unnormalized prime coefficients, omitted zero):
2: 2:2
3: 3:6
4: 2:22 3:6
5: 2:20 5:30
6: 2:52 3:42 5:50
7: 3:42 5:70 7:126
8: 2:566 5:70 7:238
9: 2:732 3:852 7:420
10: 2:1664 3:1344 5:770 7:672
No disagreement.

Three archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [Lucas/Mersenne separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [cyclic Hasse jet shells](https://github.com/eliottcassidy2000/math/commit/7f22521f4d670068b1ade825b7762350fc06fce9). This is an exact arithmetic entropy vector and a true transcendence conclusion, not a claim that a particular tournament angle is transcendental, a Fermat-prime proof, or a lossless orientation codec.
