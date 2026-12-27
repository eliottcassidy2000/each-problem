# S263 transfer 475: infinitely many independent physical Fermat species

**Proved, unconditional.** This closes the bounded-independent-species obligation in [Session263 converse source algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/converse/PROOF.md) and [its remaining questions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/OPEN_QUESTIONS.md). It does not require infinitely many Fermat primes; nor does it prove exactly five Fermat primes, target coverage, or Chan–Pak.

## 1. An unconditional new marked prime at every Fermat rung

Let j≥1, m=2^j, F_j=2^m+1, and let A_j be the actual tournament TT_m→x→y→TT_m. The historical identity is

h_j=H(A_j)=F_j,
q_j=Q_2(A_j)=2·3^m+4·2^m−2,
rho_j=q_j/h_j.

The Fermat integers F_j are pairwise coprime, and each odd prime p|F_j has ord_p(2)=2^(j+1), so p≡1 mod 4. Also F_j≡2 mod 3. Therefore there is a prime p_j|F_j with p_j≡2 mod 3 (at least one such prime occurs to odd multiplicity). Hence p_j≡5 mod 12. Quadratic reciprocity gives (3/p_j)=(p_j/3)=−1.

Modulo this marked prime, q_j≡2(3^m−3). If p_j divided q_j then 3^(m−1)=1 mod p_j, impossible since m−1 is odd and 3 is a nonsquare. (An element of odd order is a square.) Consequently

v_(p_j)(rho_j)=−v_(p_j)(F_j)<0.

No factorization of F_j is required for existence. All marked primes are distinct.

## 2. Each marked prime can contaminate at most one future rung

For k>j, 2^(2^k)≡1 mod p_j, and

q_k≡2(3^(2^k)+1) mod p_j.

Thus p_j|q_k iff 3^(2^k)≡−1 mod p_j. This can happen at most once for k>j: squaring gives +1 at the next rung and every subsequent rung. Equivalently the order of 3 mod p_j must be the pure power 2^(k+1). Since p_j is a nonsquare character for 3, if the order is a pure 2-power it has exponent v2(p_j−1), and the sole possible future collision is k=v2(p_j−1)−1. This explicitly retains the old 17 crossing at the next rung rather than assuming disjoint numerator primes.

## 3. Greedy infinite independence, with linear rung budget

Scan j=1,2,... in order. Include a rung unless q_j is divisible by one of the marked primes of the already included rungs. Upon inclusion choose any p_j as in section 1. Every included rung forbids at most one later rung, so the k-th included index j_k satisfies j_k≤2k−1: every skipped index preceding it can be assigned to a distinct earlier included marked prime, hence at most k−1 skips.

For the first k included rungs, form the square valuation matrix B_(a,b)=v_(p_(j_a))(rho_(j_b)). Above the diagonal it is zero by the selection rule and distinct Fermat denominators. On the diagonal its entries are strictly negative by section 1. Below the diagonal may contain arbitrary numerator crossings; they do not affect invertibility. Thus all selected rho's are multiplicatively independent over integer exponents. This is a genuinely infinite set: any finite multiplicative relation lies inside some invertible initial square.

The greedy process is effective in principle by trial factoring F_j and finite modular tests, but no polynomial-bit complexity claim is made. It does NOT need testing whether a Fermat integer itself is prime. As a check, p=17 at j=2 forbids j=3 because 3^8≡−1 mod17, while the prime 65537 at j=4 forbids j=15. The old six-species bank uses a different valid triangular orientation; the new greedy rule avoids all future interference rather than all interference in both directions.

## 4. Transport to literal rooted source banks

Take any k of the selected actual tournament species, arbitrary multiplicities n_i, and allocate a_i copies to the left and n_i−a_i to the right of one central marked singleton, with two unmarked caps. The pinned ordinal formula gives P=prod h_i^n_i,

D=H=P>0, W=S=E=0,
U=2P prod rho_i^(n_i−a_i), V=2P prod rho_i^a_i.

Because UV is fixed, U−V is strictly increasing as a function of U>0. Unique multiplicative representation now proves there are exactly prod(n_i+1) distinct signed responses for EVERY finite k and multiplicity vector. The entire unmarked ordered-cover profile remains fixed across allocations. Balance occurs iff all n_i are even and a_i=n_i/2 for every species. One copy of each of the first k selected species yields 2^k distinct physical source states with at most

3+sum_(i=1)^k (2^(2i−1)+2)=3+2k+2(4^k−1)/3

vertices. This is a coarse physical-size budget (not an efficient target-count density result). The extra source species are unconditional even if only five Fermat numbers are prime.

## 5. Cross-archive marks

- [Fermat-source valuation interference](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/converse/PROOF.md) supplies the original finite certificate and physical allocation.
- [One-query source extension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/transfer/ONE_QUERY_EXTENSION.md) demonstrates why named state recovery is distinct from scalar coverage; the infinite bank still obeys that distinction.
- [Bilateral filtered codes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/converse/FILTERED_CODES.md) preserve amplitudes at common fixed phase-erasure factors, so their proof applies to every finite subbank of the now-infinite species family with the same formulas.
- Peer [finite tournament modular quotient](https://github.com/eliottcassidy2000/each-problem/commit/b20201aa92512ce54449ee8d3fcc8d8ecb20f7bd) distinguishes actual unary source realizations from the full symbolic register; here the valuation diagonal is backed by actual triangle-blowup modules.

Connection to the Collatz program: a 2-power ladder plus odd-prime register can encode arbitrarily many independent marks without new primality assumptions. This is a physical ordinal tournament compiler, NOT a reusable ordinary Collatz gate. The marked prime changes with rung, so it cannot be presented as a fixed finite modulus observer or a divergent positive orbit.
