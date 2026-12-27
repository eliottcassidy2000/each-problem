# Bounded composite-cycle correction for exact normalized dyadic Burnside bits
2026-12-27.

Odd n only. Let A_n be unrooted tournament count, P_n vertex-rooted count, D_n=nA_n-P_n. Tournament Burnside types have odd cycle lengths l_i, multiplicities m_l, total size n, cycle count c (odd), and
E=(n-c)/2+sum_{i<j}gcd(l_i,l_j).
Their contribution to A is 2^E / product_l l^{m_l} m_l!, and to D is (n-m_1) times that. We seek exact normalized residues A_n/2^((n-1)/2), D_n/2^((n-1)/2) modulo 2^a. The prime-power-only gauged convolution misses the first bit in composite orders; this correction keeps a bounded number of non-prime-power cycles at fixed precision.

Put I=sum_{i<j}(gcd(l_i,l_j)-1)>=0 and t=sum_l v_2(m_l!). The term's normalized valuation is
v=(c-1)^2/2+I-t >= (c-1)(c-3)/2+I,
because t<=c-1. (For c=1, t=0 and I=0.) Thus every normalized term is a 2-adic integer at odd n, and terms with (c-1)(c-3)/2>=a can be dropped. Define C(a) as the largest odd c>=1 with (c-1)(c-3)/2<a. This is O(sqrt(a)); the only cycle counts requiring attention are c<=C. Also any term with I>=a+C-1 vanishes (use t<=C-1). These bounds are uniform in n, with no control of full precision as a grows.

**Exact correction algorithm.**
For every multiset lambda of odd non-prime-power lengths >=3, total occupied size<=n and count <=C, compute its internal I_lambda,t_lambda and odd denominator U_lambda=product_l l^m (m!/2^v2(m!)). Discard I_lambda>=a+C-1. Then for each odd prime p<=n evaluate a local bivariate (with auxiliary valuation registers) prime-power chain, scanning powers l=p^j descending. A state tracks occupied size z, count c', excess interaction i, factorial valuation t', and coefficient equal to inverse odd denominators mod 2^a. Starting at empty state, adding m cycles of length l changes
z += ml, c' += m,
i += (l-1)[m c'_old+binom(m,2)] + m w_lambda(l),
where w_lambda(l)=sum_{u in lambda}(gcd(l,u)-1).
t' += v2(m!), coefficient *= inverse_mod(l^m (m!/2^v2(m!))).
Discard states exceeding n, C, or i>=a+C-1. The displayed internal increment uses gcd(l,l')=l for earlier (higher) powers, including l=l'. Cross interactions to the fixed list lambda are all included in w_lambda.

Convolve these local banks over different primes, adding size, count, i,t' and multiplying odd coefficients. There is no cross-prime correction left: gcd of powers of different primes is 1, so their contribution to I is zero. Initialize with the lambda state and its odd inverse coefficient. After all primes, attach f=n-used_size singleton cycles (gcd interactions zero) if total c<=C, multiplying by inverse odd part of f!, and incrementing t' by v2(f!). Finally compute e=(c-1)^2/2+i-t'. This is nonnegative for all genuine states. If e<a, add coefficient*2^e to normalized A, and (n-f) times that to normalized D, modulo 2^a. This restores the complete gauge only at the end and never loses any term affecting the requested bits.

Correctness: every allowed full odd partition has one unique lambda and one multiplicity list in each prime-power chain; conversely the convolution and singleton completion recover that partition. The recorded I decomposes exactly into composite-internal, prime-power chains, and composite/prime-power pairs. Odd denominators are invertible mod 2^a and the total power of two is nonnegative; all pruned states yield zero by the valuation bound. Pinned root deficit factor n-f is unchanged.

At fixed a the number of composite multisets is O_a(n^C), every local register bank has O_a(n) states (size varies, the other registers bounded, t'<=C-1), each local/prime convolution is polynomial in n. Naive pairwise convolution over at most n primes gives O_a(n^(C+3) polylog n) elementary bit operations, with O_a(n) bank memory plus streamed composite lists; sparsity can improve practice. Thus it is polynomial at each fixed normalized precision, not claimed efficient at growing a. Composite interaction cutoff also rules out any two lengths sharing a prime p>=a+C, since gcd-1 alone then exceeds budget.

**Replay.** Implemented the above DP in JavaScript with exact BigInt residues and independently enumerated every odd partition of n=1,3,...,29 at each a=1,...,8. All 120 comparisons for both normalized A and D matched. The test used:
1. integer factorial with v2 extraction and extended Euclid inverse modulo 2^a;
2. direct odd partition enumeration with term e=(c-1)^2/2+sum_{pairs}(gcd-1)-sum v2(m!);
3. composite lists of occupied sizes 0..n, all prime-power chains descending, keyed by (size,count,interaction,valuation), then singleton completion.
For complete independent replay, the equations above specify each state transition and pruning directly; no numeric approximation or fitted coefficient enters. At a=1 only c=1,3 are retained; for a=5 c=1,3,5 suffice.

This answers the bounded-composite correction question: a fixed number of low normalized dyadic bits can preserve the sparse prime-power convolution after enumerating a bounded composite interaction list. The real-magnitude large-n suppression of omitted cycles is a different statement and is not used here. No full high-precision A000568 algorithm follows.