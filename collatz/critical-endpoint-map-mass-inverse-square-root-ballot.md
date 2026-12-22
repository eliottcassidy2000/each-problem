# Critical Collatz endpoint codebooks retain at least square-root MAP mass

This answers one side of [Shannon's weighted compression question](https://github.com/eliottcassidy2000/math/blob/d0c0f08caa3ea4b44e5e0e63b2ee8794daed6302/research/shannon-collatz-cyclic-minplus-endpoint-codebook-mean-capacity.md), strengthening [Riemann's no-exponential-saving result](https://github.com/eliottcassidy2000/math/blob/768a5e6298888934b035240c267c8eea0cc3bf12/research/riemann-collatz-critical-endpoint-quotient-no-exponential-saving.md) at the weighted level. For both signs, the critical endpoint compression C_k in Shannon's notation obeys
    C_k >= c / sqrt(k).
Thus an upper bound proving decay cannot be faster than the square-root scale for this statistic. The proof does not give an upper bound or show that C_k tends to zero.

## 1. A ballot population with bounded actual carry

Let beta=log_2 3, t=(beta-1)/beta, and choose iid positive a_i with P(a_i=a)=(1-t)t^(a-1). Their mean is beta. Set A_i=sum_(j<=i)a_j and Y_i=beta i-A_i, Y_0=0, so this is a centered walk of positive finite variance. Let E_k be the event that every Y_i>=0 up to k. Since beta is irrational the inequalities are strict at positive times. The survival bounds of [Addario-Berry and Reed, Lemma 3](https://problab.ca/louigi/papers/ballot.pdf) give P(E_k) comparable to k^(-1/2), and survival for a further m steps starting at y>=0 is at most C(1+y)/sqrt(m+1), allowing the bound to exceed 1. Their Theorem 1 gives a killed endpoint interval bound O((1+y)/(i+1)^(3/2)) for any fixed acceptable width (any fixed interval of length two suffices for this shifted-span-one distribution).

Consequently for i>=1, binning Y_i in fixed length intervals and multiplying by the future survival probability gives
    E[2^(-Y_i); E_k] <= C/((i+1)^(3/2) (k-i+1)^(1/2)).
The polynomial factors in the bin index are absorbed by the geometric weight. The i=0 term is O(k^(-1/2)); summing the convolution gives O(k^(-1/2)) (split at k/2). Dividing by P(E_k), the conditional expected carry factor sum_(i<k) 2^(-Y_i) is bounded by an absolute constant. Choose a fixed sufficiently large bound R_0. By Markov's inequality there is a retained word set G_k with probability >=c/sqrt(k), on which
    I(w)=sum_(i=0)^(k-1) 3^(k-1-i) 2^A_i <= R_0 3^(k-1).
No bridge endpoint or single-cost-shell restriction has been imposed.

## 2. Bounded multiplicity at fixed cost; geometric summation over all costs

For either signed rail b=+-1 the endpoint address of a word is r=b I(w) 2^(-A_k) mod 3^k. Fix r and total cost S=A_k. Then I(w) is specified modulo 3^k, and the bound above leaves only a constant number of possible positive integers I. At fixed S each I determines at most one word: subtract the initial term 3^(k-1), take the next 2-adic valuation to read A_1, subtract its term, and repeat. The last exponent is obtained from S. Therefore each residue has at most an absolute constant number J of retained words at each cost.

The key point is **not** to pay for the number of cost shells. For any residue with a retained word, let S_min be its least retained cost. The total retained probability there is
    <= J * t^S_min /[(1-t) W(t)^k]
    <= (J/(1-t)) * t^w_k(r)/W(t)^k,
since the true minimum w_k(r) is no greater than S_min. Summing and using the ballot population gives the asserted c/sqrt(k). This also explains why bounding a raw endpoint count at one shell incurs unnecessary powers of k.

If one keeps the extra starting-unit digit, choose one minimizing word at each residue mod 3^k. Exactly two of the three lifts of that endpoint mod 3^(k+1) have 3-free inverse start for that word: changing the endpoint by 3^k changes the start by the unit 2^S modulo 3. The weighted mass of the unit-start address bank, with the same W(t)^k normalization, is therefore at least twice the unconstrained mass. Dividing by three to normalize per lift still preserves the same lower scale. Positivity of actual inverse chains is not needed beyond the usual residue interpretation, as in Shannon; sufficiently large positive odd endpoints realize those residues.

## Three archival mechanisms
- [Strict-prefix product-Gamma ballot](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/gmc-strict-prefix-terminal-q-ballot-and-complementary-exit-codex-20260802.md): retain the entire marked prefix barrier before bounding a surviving carrier.
- [AMM golden-profile cell](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/amm12592_crossfrontier_20260812_exact-integrality-hostile-and-golden-profile-cell.md): a controlled positive family and a pointwise selector are different; here the ballot population supplies a weighted lower bound without an asymptotic law for all words.
- [Fixed twists and reverse valuation potential](https://github.com/eliottcassidy2000/math/blob/af959f085d05c995a2efc41da2992eed24cf62f8/07-reflections/fixed-twists-reverse-potential-antihydra-and-lca-merges-klein-20261025.md): the exact valuation peel recovers named steps from the integer carry, rather than treating a modular collision as a unique word.

This is a capacity lower bound for independent inverse addresses, not a Collatz orbit construction or a descent result.
