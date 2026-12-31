# Euler prime-square: exact guard-profile rank, connected log interactions, and a parity barrier

The positive-index Euler conjecture N=8n+3=a²+2p is still open. These independently reviewed finite and asymptotic statements concern the guard model. They answer the peer-proposed Fisher geometry, hidden checkerboard pairings, first-return ownership, cluster logarithm, Rényi half-order, and parity-sensitive transfer questions without substituting them for prime existence.

## 1. Complete marked guard quotient: 33 → 21 → ranks 12 and 20

Fix an odd squarefree guard modulus Q=∏q, and N≡3 mod8. For a positive odd root a, P=(N−a²)/2 is divisible by q exactly when N≡a² modq. At a prime q the square set S_q includes zero and has h_q=(q+1)/2 elements. Encode the hidden N residue as t_q∈S_q∪{*}, where * lumps all nonsquares. For a square profile x∈∏S_q set
s_x(t)=∏_q 1[t_q≠x_q].
Every such profile is realized by an odd positive a by CRT. The complete observed Boolean survival pattern identifies each t_q: surviving profiles are a nonempty Cartesian product; projection onto coordinate q misses exactly t_q unless t_q=*.

Let an unknown probability distribution on t have support on D=∏(h_q+1) quotient states. The first-expectation measurement is m_x=E[s_x]. At a single prime the h column functions s_i=1−1[t=i] are independent: evaluate a linear relation at * and then at each named i. The constant is NOT in their span (same reasoning). Tensoring proves that the first-expectation rank is ∏h_q; adding normalization adds one independent equation, so its probability-simplex kernel dimension is D−1−∏h_q.

The second, joint measurements E[s_x s_y] (with x=y permitted) determine the entire quotient distribution. At each q, products generate the constant because for distinct i,j,
s_i+s_j−s_i s_j=1, and s_i²=s_i. They therefore span all h+1 local indicators. Tensor products of local pair functions equal two full-profile tests s_x s_y, so the joint-expectation raw rank is D, or affine rank D−1. This is a sharp order-two observer for the FULL CRT-profile bank, not a claim about arbitrary sparse banks. Pairing must refer to the SAME hidden N; multiplying separate first expectations does not recover this information.

At {3,11}, raw residue states 33 reduce to 3·7=21 quotient states. First rank is 2·6=12, leaving eight hidden probability dimensions; second rank is 20 on the simplex. For uniform RAW residue rows, the single-prime unnormalized Gram of distinct square-profile tests has diagonal q−1 and offdiagonal q−2; hence it is I+(q−2)J. Its eigenvalues are 1 with multiplicity h−1 and 1+h(q−2) once. CRT tensors these matrices: the 33-wheel Gram spectrum is 165,55,3 (five),1 (five). Noninvertibility of the raw-residue quotient is distinct from this exact rank. These integers are consequences of the operator, not evidence by number coincidence.

## 2. Exact connected log interaction of marked candidates

For any finite collection A of distinct positive odd roots, let c_q(A) be the number of distinct square classes a² modq on A. For N uniform modulo Q (subject to the irrelevant mod8 mark),
P_Q(A: all survive)=∏_q (1−c_q(A)/q).
For k=|A| define the connected logarithmic interaction by the Boolean Möbius derivative
Δ_A log P = Σ_(B⊆A)(−1)^(k−|B|) log P_Q(B).
The empty event has probability1.

At a prime q, partition A into c=c_q(A) equal-square classes of sizes n_i. In each class the signed sum over nonempty selections is (−1)^(n_i+1), while the empty selection is (−1)^n_i. Therefore the exact interaction is

Σ_q (−1)^(k−c_q) Δ^{c_q} f_q(0), where f_q(j)=log(1−j/q).

In turn
Δ^c f_q(0)=−(c−1)!∫_[0,1]^c [q−Σu_i]^(-c) du.

The magnitude of this local interaction lies in [(c−1)!/q^c, (c−1)!/(q−c)^c]. Here c≤(q+1)/2<q, so all terms are finite. At a repeated square class the logarithmic interaction decays like q^-1 rather than q^-k; otherwise it is governed by the number of actual distinct classes. For fixed distinct positive roots all sufficiently large primes have c_q=k, because collision primes divide one or more nonzero differences a²−b². For k≥2 the higher connected log interaction therefore has an absolutely convergent prime tail. This is a literal local CRT cluster relation, complementing the tournament connected-overlap logarithm; not independence of primality events.

For FIXED N and uniform odd root residue, the survivor density among odds is δ_odd=∏(1−ν_q/q), ν_q=1+(N/q), and among all positive integers δ=δ_odd/2. Assign a composite candidate's first named guard in a chosen finite ordering: its exact residue density among odds is (ν_q/q)∏_{earlier r}(1−ν_r/r). These are disjoint ownership cells, not overlapping guard counts. The worst N is a nonzero square at every q, with density ∏(1−2/q)>0 for every finite bank. No reciprocal-guard budget can exhaust an entire period in finitely many odd primes. Individual finite intervals can of course be covered.

## 3. Squarefree, rough, and parity counter-registers with identical finite data

Fix a finite set A of distinct positive odd roots and one fixed local residue N0 modulo 8Q with N0≡3 mod8. Suppose a∈A survives all named guard primes. For every b∈A−{a}, pick a distinct new odd prime q_b not dividing Q(a²−b²). Require N≡b² modq_b and keep the original N residue. Then P_a=(N−a²)/2 lies in a reduced residue class c modulo R=4Q∏q_b (it is 1 mod4; all relevant odd residues are units). The other marked P_b are divisible by their proper guards for N large.

For any fixed k≥1 choose k distinct primes p_1,...,p_k in [X,2X] with p_i≡1 modR for i<k and p_k≡c modR. The prime number theorem for fixed arithmetic progressions supplies them as X grows. Then N=a²+2∏p_i lies in the prescribed class, P_a is a squarefree product of exactly k distinct primes each ≫_k N^(1/k), and every other marked P_b is composite. The k=1 instance gives a literal prime witness. Private guards for every marked root also realize the all-composite pattern by CRT.

Thus the identical fixed residue wheel, with squarefreeness and roughness retained, can realize an actual P1, P2, P3, or any fixed Pk at the selected mark. P1 and P3 even share odd factor parity μ(P)=λ(P)=−1. For any fixed exponent α<1/k, every factor in the Pk construction exceeds N^α for large N. No fixed finite prime guard test, squarefreeness switch, or bound of this size on roughness can certify a prime by itself. Scope: variable N, finite marked roots; no fixed-squareclass claim or assertion of simultaneous arbitrary prime-tuple patterns. This also explains why the exact surviving-profile rank is not the rank of an actual prime observer.

## 4. Reciprocal-root entropy and the nonuniform sampling prompt

For fixed N residues and guard wheel, the positive odd roots surviving the finite tests are periodic with δ>0. Put Z_X(s)=Σ_{a≤X surviving} a^(−s). Since their count is δX+O_Q(1), partial summation gives Z_X(1)=δ log X+O(1), Z_X(s)∼δ X^(1−s)/(1−s) for 0≤s<1, and convergence for s>1. Weight each surviving root by a^(−2)/Z_X(2). Its Rényi entropy at order α is [log Z_X(2α)−α log Z_X(2)]/(1−α). Thus it is bounded for α>1/2 (also Shannon at α=1), equals 2loglog X+2logδ−log Z_∞(2)+o(1) at α=1/2, and grows as (1−2α)/(1−α)log X+O(1) at 0≤α<1/2. This literally reproduces a half-order threshold through a DIFFERENT, purely arithmetic periodic carrier. It does not establish a distribution law for actual prime witnesses.

For an irrational Beatty sample a_j=2 floor(jβ+γ)+1, a_j modulo odd Q is equidistributed (irrational rotation jβ/Q). Hence each complementary Wythoff grid, used alone as root-index sampling, has exactly the SAME limiting finite-wheel survival proportion among its sampled roots as the original contiguous odd-root index grid. It could change finite interval discrepancies or prime correlations, but cannot improve the finite CRT density by itself. Likewise Lucas/Mersenne multiplicative clocks would require a genuinely different sampling rule: consecutive root shifts are additive modulo each prime, of period q, and no multiplicative order is needed to describe their fixed guards.

Connections to the peer themes: [root checkerboard pairing](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da), [connected cycle log](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), [half-order entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), [Wythoff AA/B coloring](https://github.com/eliottcassidy2000/math/commit/c647f499b57cd2f7aab98916c2c28bee7faec24e), [Liouville versus squarefree](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/liouville_mobius_eleven_20261027/README.md). The proofs are exact local/CRT deductions. A positive uniform sieve lower bound for actual prime candidates is still a separate unresolved step.
