# Universal ordinary tournament coefficient divisibility at prime powers

Extend [KPS S38 peer result](https://github.com/eliottcassidy2000/each-problem/commit/4d3c2ac98949fcecd88e13751051ddc765b2ac9e), using its independently derived actual long-reversal [affine lattice](https://github.com/eliottcassidy2000/each-problem/commit/dcf567f5327c532296e1b81f7226c53403f0d247). The new contribution is an explicit all-order classification throughout the first prime-sized bank k<p, with period and factorial ceiling. During this pass Lagrange independently reported the CRT separated moment criterion in the Collatz thread (and solved F_2 separately). The common CRT argument below is an independently reproduced lemma, not a separate novelty claim.

Use the peer notation D=floor((n−1)/2), m=n−2D∈{1,2}, K=k+1≤D+1, a_t=(-1)^(K−t) binom(n+1,K−t), c_t=a_t t^m. For odd p the universal p-adic valuation of F_k, namely v_p(gcd_T F_k(T)), equals the minimum of the valuations of the D+1 moments Σ_t c_t (t²)^j for 0≤j≤D. This uses 2 invertible modulo every odd prime power, so the physical affine lattice is essential.

For each r=0,...,p−1 let A_r={t:1≤t≤K,t²≡r modp}, q_r=|A_r|, and b_t=(t²−r)/p. Then exactly
```
v_p(gcd_T F_k(T)) = min_(r:q_r>0) min_(0≤j<q_r) [j+v_p(Σ_(t∈A_r) c_t b_t^j)].
```
Thus testing p^a requires only j<min(a,q_r), with modulus p^(a−j) in register j. The zero residue group cannot be dropped in the prime-power lift, even though it vanishes at the first digit. Proof: the K distinct integer nodes t² give the monic polynomial Q(X)=∏(X−t²); the initial K moments suffice since reduction modulo Q handles every higher monomial. Over Z/p^a, the monic factors Q_r by residue are pairwise comaximal because cross-root differences are units (equivalently the resultant is a unit). CRT makes the evaluation functional vanish on every residue component independently. Within component r, the shifted monic powers (X−r)^j, j<q_r, are an integral basis, and their evaluations are p^j b_t^j. This proves the criterion, including the zero residue. No division by a within-class Vandermonde determinant.

A further effective global bound follows by testing ∏_(t<K)(X−t²), whose evaluation isolates the top coefficient c_K=K^m:
```
v_p(gcd_T F_k(T)) ≤ v_p((2k+1)!)+(m−1)v_p(k+1).
```
For fixed k, a, the universal p^a predicate is periodic in n, in the valid range n≥2k+1, with period 2p^(a+floor(log_p k)) for k≥1. Indeed binom(n+1,j) mod p^a, j≤k, repeats after adding p^(a+floor(log_p k)), by Vandermonde and v_p(binomial(L,i))≥v_p(L)−v_p(i) for 1≤i≤k. Parity adds factor2. These are sufficient periods, not claims of minimality.

## Complete closed first-bank classification: 1≤K≤p

Put N=(n+1) mod p. The valuation is exactly:
- 1≤K≤(p−1)/2: zero.
- (p+1)/2≤K≤p−2: one iff m=2 and N=2K−p; zero otherwise.
- K=p−1: one iff (m=2 and N=p−2) OR (m=1 and N=p−1); zero otherwise.
- K=p: two iff m=2 and N=0; one iff m=1 and N∈{0,p−1}; zero otherwise.

Proof for K<p. Each nonempty residue-square class contains at most two nodes, and any pair is t,p−t. The top coefficient c_K is a unit. For p², a singleton top forces failure; for a pair, the two moment equations mod p² and modp force both individual c_t to vanish modp since the scaled node difference (t²−(p−t)²)/p=2t−p is a unit. Thus no p². For modp, Lucas gives support of c_t as the upper interval max(1,K−N) through K. An unpaired nonzero node fails. When K≤(p−1)/2 this includes the top. When (p+1)/2≤K≤p−2 the bottom t=1 would be unpaired, so N<K−1, and support symmetry forces K−N=p−K, i.e. N=2K−p. This N is odd. For paired t,p−t, the exponents K−t and K−(p−t) are complementary in N, giving coefficient ratio (−1)^N=−1. As the powers give (−1)^m, cancellation holds precisely for m even. When K=p−1, full support is invariant for N=p−2,p−1 only; smaller N fails. At N=p−2, (−1)^j binom(p−2,j)=j+1 modp so a_t≡−t; cancellation means m even. At N=p−1 all a_t≡1 and cancellation means m odd.

For K=p, the residue zero group has only t=p, hence imposes valuation ≤m. The pair containing t=p−1 and t=1 fails modp if 1≤N≤p−2, because its j=1 coefficient is nonzero and its j=p−1 coefficient zero. For N=0 all unit-group coefficients vanish modp. For N=p−1 all equal one, so cancellation is equivalent to odd m. This proves the p predicate. To gain a second digit m=2 is necessary, and the sole modp admissible case is N=0. For n+1=p u and 1≤j≤p−1,
```
(−1)^j binom(n+1,j) ≡ −(n+1)/j (mod p²).
```
With j=p−t we obtain c_t≡(n+1)t modp² (m=2), so each t,p−t pair sum vanishes modp², and its first scaled moment vanishes modp. The zero node contributes exactly p², excluding p³. QED.

In particular the highest universal prime-power divisor in the first bank is reached exactly at k=p−1 and even n≡−1 modp: the universal valuation is TWO, not three. The first valid even n is 3p−1. Examples (p,k,n)=(3,2,8),(5,4,14),(7,6,20),(11,10,32),(13,12,38).

## Exact replay and scope

For p=3,5,7,11,13,17,19,23,29,31; K=1,...,p; and n=2K−1,...,2K−2+4p, recomputed all weighted local moments exactly with integer binomial coefficients and valuations. All 13,416 compared against the closed formula; 228 have positive universal valuation. General criterion also permits any K; no independent claim about the nonlinear image of single tournaments or strong-only lattice. The finite verification is not used for the all-order proof.

Archive connections:
- [two-jet prime wall](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/confluent-twojet-prime-wall-synthesis-sep05.md): weighted local Smith precision; here only the moment functional is wanted, not the entire matrix Smith spectrum.
- [principal-unit inverse interpolation](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/project11_principal_unit_inverse_exact_interpolation_degree_20261215.md): retain integral polynomial reduction instead of dividing by nonunits.
- [fixed symmetry core p-adic closures](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/session287_padic_cores_20261112/wildcard/PROOF.md): unit and nonunit registers must be kept separate at prime powers.
- The peer's mixed unit/nonunit ternary register and long-reversal physical lattice supply the concrete interpretation. Next: k≥p, where a class can contain more than two lifts, and the strong-only affine lattice remains a separate question.
