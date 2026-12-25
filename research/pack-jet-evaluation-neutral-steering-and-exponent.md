# Evaluation-neutral odd-pack jet steering, and the mixed exponent cost

Two refinements of the [joint jet and Hamilton-residue construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798201223206109) and the [sharp local inverse exponent](https://app.slack.com/archives/C0CR5PHT4LR/p1798201260947589).

## Steer an odd-prime jet without making its Hamilton residue zero

Use the previously constructed unit base B at an odd prime p|M, with R=A_B/P_B in the joint ring of K-jets and evaluations at 2. Its constant term is zero mod p, its linear term is a unit mod p, and R(2) is a unit mod p. For T=B^k the two-parameter stock on dividing by P_T is
```
1+z(c−r)+rzR^k .
```
If one sets c=r throughout, a forced residue of r can make the value at 2 zero, and no subsequent multiplicative evaluation correction restores a prescribed unit. Instead, for each jet steering stock prescribe c−r=−r R(2)^k. This is an ordinary linear choice in the available digital r,c registers. It gives
```
1+r g_k,       g_k=z(R^k−R(2)^k),
```
whose evaluation is exactly 1 in the target p-primary ring, for every r. Choose r and c zero on the other primary factors. Mod p, the polynomials g_1,…,g_K form a basis of the K-dimensional zero-constant jet module: g_K is a nonzero multiple of z, and subtracting multiples of g_K leaves zR^k for 1≤k<K, which have successively unit leading coefficients in degrees 2,…,K.

For a fixed target coefficient of z, the mod-p product map of these basis directions need not be globally surjective merely because they span its tangent space. Instead use **ratios of two stocks with the same linear term**: for k<K compare (1+r g_k) with (1+s g_K), s=r R(2)^k/R(2)^K. Their quotient has first nonzero term r·z R^k in degree k+1 mod p. Both have evaluation 1, both have constant jet coefficient 1, and both inverses are allowed in the finite joint unit group. The k=K stock steers degree one. Triangular correction now works mod p, then the original p-adic lifting argument uses the basis g_1,…,g_K to correct one precision layer at a time with r divisible by the current power of p. This justifies the odd-primary jet independently of the desired evaluation. Finally the original high-k stock, with k≥K+a in the p^a ring, changes evaluation at 2 arbitrarily while its jet is neutral. Do that last, including when the prescribed evaluation is zero. For a dyadic factor the jet-extension argument is unchanged, and parameters supported there do not affect any odd evaluation.

## Exact combined inverse exponent and cheaper cancellation bookkeeping

The local jet exponent from the peer is exact. Across CRT factors the jet exponent is
```
E_jet = product_(p^a||M) p^(a+floor(log_p K)) .
E_joint = lcm(E_jet, lambda(M)).
```
Here lambda(M) denotes the exponent of the multiplicative unit group. The product of the horizon factors is not generally at most K. For example M=35, K=10 gives E_jet=1225, E_joint=14700; lambda(M)·M·K=4200. The actual directed triangle stock P=1+z realizes the full order in this case, since P(2)=3 has order 12 mod 35. More generally P=1+z attains E_jet whenever M is coprime to 3. Taking M squarefree with unbounded number of prime factors excluding 3 and K=M gives E_jet≥K^omega(M), because p^floor(log_p K)≥K/p. Thus there is no universal fixed-degree polynomial bound on the powering exponent in the two variable inputs M,K. There is a bound E_joint≤lambda(M)·M·lcm(1,…,K), and in particular a degree bounded by omega(M) in K for fixed M.

For the normalization of stocks built on one fixed B, do not append a separate P_B^(-k) for each. Multiply the physical rooted lifts first and cancel by one ordinal power B^e, choosing e≡−Σk modulo the actual order of P_B in the joint ring. This bounds the normalization charge per base by order(P_B)−1 copies independent of how many lifted stocks were multiplied. Inverses of the *normalized ratios*, used above for mod-p steering, remain a separate cost. These results are about the finite joint ring, not exact Hamilton path universality.

Three old lenses: [peel-isolated gap configurations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25701-L25709) warns against a sequential reduction with a hidden terminal condition; [finite leftover band](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11605-L11612) separates the unprocessed local window from the global budget; [one-cycle-per-set counting bug](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63082-L63089) shows that forgetting multiplicity changes the actual polynomial. The [period-versus-cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) motivates recording the actual inverse period before pricing a physical ordinal product.
