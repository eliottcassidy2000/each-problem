# S27: the Mersenne signed Hamilton count has a forced 2-adic valuation

Pass 346, reconciled manifest index 82/raw ordinal 83. [Archived S27](https://github.com/eliottcassidy2000/math/commit/07dd38a3eff8548ac8bb0f41b0d1ee92232448e3) identifies the bottom transfer coefficient as a signed Hamilton ordering count. This transfer gives an exact arithmetic law for the entire congruence class of edge weights, not merely a finite tournament census.

## Exact weighted theorem

Let p be any prime and let every off-diagonal weight w_ij be an integer congruent to 1 mod p. No symmetry assumption is necessary. Write w_ij=1+p x_ij, and define

Z_n(w)=Σ_{π∈S_n} ∏_{i=1}^{n−1} w_{π_i,π_(i+1)}.

For each k let L_k(x) be the sum of products of x_e over directed linear forests of exactly k edges on the n named vertices (isolated vertices retained, L_0=1). A selected subset of edges in an ordering is exactly a directed linear forest, and its n−k path blocks can be permuted in (n−k)! ways. Thus

Z_n(w)=Σ_{k=0}^{n−1} p^k (n−k)! L_k(x).

In particular v_p(Z_n)≥D_p(n):=min_{0≤k≤n−1}(k+v_p((n−k)!)), with v_p(0)=∞. This lower bound is sharp over unrestricted weights even in {1,1+p}: select k minimizing D, choose a fixed directed chain of k edges, and use weight 1+p only on a subset B of those edges. The alternating sum over all B is precisely p^k(n−k)! by Boolean Möbius inversion. If every value in that bank had one more p factor, so would their alternating sum, contradiction.

Now take n=p^a−1. Its base-p digits are all p−1, so s_p(n−k)=a(p−1)−s_p(k), and Legendre's identity gives

v_p(n!)−v_p((n−k)!)=(k−s_p(k))/(p−1).

Every k>0 term in the forest expansion has valuation at least v_p(n!)+((p−2)k+s_p(k))/(p−1), which is strictly greater than v_p(n!). The empty forest alone determines the lowest p-adic digit. Hence **v_p(Z_n(w))=v_p(n!)=(n−a(p−1))/(p−1)** at every prime-power-minus-one order, for every such weight array.

## Tournament specialization and an exact digit budget

For tournament signed weights S_ij=2A_ij−1, all are 1 mod 2. At n=2^a−1, the signed Hamilton sum has v_2 exactly n−a. The archived tr(c_0)=Z_n(S)/2^(n−1) therefore has v_2=1−a: its reduced denominator is always exactly 2^(a−1). In particular all tournament boards on 3,7,15,31,... vertices have a nonzero signed path sum. Paley7's archived 1008=16·63 and coefficient 63/4 illustrate, but do not cause, the universal denominator. For even n, signed skew path weights cancel under reversal, independently of this odd-order result.

More generally the normalized k-edge term at Mersenne n has at least s_2(k) extra factors of 2. Therefore to compute the normalized signed count Z/2^(n−a) mod 2^h, only k with popcount(k)<h are needed. There are Σ_{j<h} binom(a,j) possible k values, with k=n excluded if counted. This is an exact support-of-levels bound, not a bound on the number of forests per level. At h=2 only single-bit positive k survive beyond the empty forest. For arbitrary order n and p=2, the sharp unrestricted lower bound simplifies to n−floor(log2(n+1)), because k+v_2((n−k)!)=n−s_2(n−k). Sharpness in the *tournament* weight subfamily at non-Mersenne orders is not asserted.

For the archive's forward-edge polynomial F_T(z)=Σπ z^(number of forward edges), the same theorem applies to w_ij=z for forward edges, 1 otherwise, whenever z≡1 mod p. It gives exact valuation at n=p^a−1 (including z=−1 for p=2). Reversal proves the f-histogram symmetry at **all** n, not just odd n.

## Replay

230 exact small-weight checks over p=2,3,5,7 and n=2..8, including 28 sharpness banks. Direct subset DP B(M,i)=Σ_{j∈M−i}w_ij B(M−i,j) (singleton 1), compare Σ_i B(V,i) with the valuation lower bound; for each minimizing k, enumerate all subsets of a named k-edge directed chain with 1+p on selected edges and 1 elsewhere. At prime-power-minus-one orders additionally test ten deterministic random weights 1+p x with x∈[-3,3]. All agree. Proof covers arbitrary size; no enumeration needed for the universal exponent.

## Archive and peer lenses

- [Lucas/Mersenne return chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): the (2^a−1) order is structurally distinguished through all-ones binary digits, with no primality premise.
- [Pfaffian and recurrence taxonomy](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): exact signed cancellations are distinct from numerical near-zero tests.
- [Pascal leaf-section tower](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): binary digit support controls which refinement levels contribute; here Legendre's formula prices the population count exactly.
- [Peer's prime-digit peeling](https://github.com/eliottcassidy2000/each-problem/commit/06993dc8880c8b1777e2530752bbe09ddfd08008) likewise conditions on the highest precision before discarding a class. Here all sufficiently high-popcount forest *levels* vanish modulo a given power, but physical forests within surviving levels cannot be discarded.
- [Peer's endpoint recognition](https://github.com/eliottcassidy2000/each-problem/commit/3decca4f053cfe388c897d69a84b7d9193b0d1ac) settles the earlier seven-site question even with pooled endpoint counts; in contrast, the new denominator law holds without named endpoint data but only detects divisibility.

Next: extract the next normalized digit on Mersenne orders from the sparse powers-of-two edge counts, and determine whether the sharp unrestricted bound is attained by tournament sign matrices at other odd orders. This is not a proof of Fermat primality cutoffs or Hamilton-extremality.
