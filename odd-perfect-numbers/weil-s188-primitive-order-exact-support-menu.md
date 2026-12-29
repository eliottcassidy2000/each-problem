# Primitive-order menus compile a fixed odd-perfect support into at most s−1 rows per prime

Chronological transfer 558/5415, index 5205, S177 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S177.md). Strengthens the archive's fixed-support finite exponent box using the classical Bang–Zsigmondy primitive divisor theorem and the exact valuation-row interface. No claim of new literature priority or odd-perfect-number nonexistence.

## 1. A finite menu independent of exponent size

Let S be a specified set of s>=2 odd primes and choose q∈S, q≡1 mod4, as the Euler prime. Write n_p=a_p+1, so n_p is odd >=3 for p≠q and n_q≡2 mod4. In an odd perfect number supported exactly on S, each row sigma(p^(n_p−1)) has only primes in S or the single factor 2 at the Euler row.

**Theorem.** Every possible length n_p belongs to the finite set
    M_p = { ord_r(p)>1 : r∈S−{p}, ord_r(p) satisfies the role of n_p }.
In particular there are at most s−1 possibilities per source, regardless of the magnitude of the primes. More strongly, for every divisor d>1 of n_p some r∈S−{p} satisfies ord_r(p)=d. Hence the entire proper-divisor set of a candidate length must occur among the named order labels. Also n_p <= (max(S−{p})−1)/2 for p≠q; for q the factor 1/2 is unnecessary.

**Proof.** For d>2, Bang–Zsigmondy supplies a primitive prime divisor r of p^d−1, i.e. ord_r(p)=d. Neither exceptional case applies: the base p is odd (the d=6 exception is base2); the other possible exception is d=2 with p+1 a power of2. The primitive r is odd, not p, and does not divide p−1. Since d|n_p, r divides sigma(p^(n_p−1)), hence belongs to S. For d=2, the source must be q and q≡1 mod4; q+1 has exact 2-adic valuation 1 and is greater than 2, so some odd prime dividing it has order2. This covers all divisors d>1, in particular d=n_p. If n_p odd and divides the even r−1 then 2n_p|r−1, proving the sharper size bound. QED.

## 2. Exact row menu and global balance

For each candidate length n∈M_p the geometric sum is an exact finite integer. Strip every prime in S from sigma(p^(n−1))/b_p, with b_p=1 ordinary and b_q=2 Euler. Keep n only if the remainder is 1. Record its valuation vector v(p,n)∈N^s, whose p entry is zero. The preceding theorem proves no permitted closed row is lost. Equivalently one may prefilter by the order-divisor condition, and check each cyclotomic factor Phi_d(p), d|n,d>1 separately (strip 2 only from Phi_2 at the Euler row). A bad cyclotomic factor eliminates every candidate length divisible by its index. For each role the feasible lengths are thus divisor-closed within the allowed parity class. This uses true cyclotomic divisibility, not simply the induced graph.

The support admits an odd perfect number with the given Euler prime **iff** one can select one retained length per p so that
    sum_{p∈S} [v(p,n_p) − (n_p−1)e_p] = 0 in Z^s.
The forward direction is exact valuation balance. Conversely all selected rows are fully supported, and the only factor 2 has already been retained as b_q; equality of odd prime valuations therefore gives sigma(N)=2N. The problem is a finite multiple-choice vector zero-sum, with <=s−1 options per row. At most (s−1)^s row choices, or two meet-in-the-middle lists of size at most (s−1)^ceil(s/2), suffice by hashing exact integer vectors. This counts combinations, not bit complexity of computing or factoring huge integers (only named prime stripping is required). Varying S remains an infinite problem.

## 3. Finite mechanism control
Replayed all 648 support/Euler-role cases with 2–5 primes chosen from {3,5,7,11,13,17,19,23,29}, matching the earlier archive's support universe. 73 pass the maximal strong graph filter; 31 also pass the abundancy ceiling product p/(p−1)>2. Every one of those 31 has an empty exact closed-row menu, without any exponent search. This is a small finite control already known to be too few prime factors for an odd perfect number; no new record is implied.

Example S={3,5,7,11,13} from the older valuation-budget theorem, with either Euler candidate 5 or13. The ordinary source7 has no named odd order >1 at all, so its menu is empty before even computing a geometric sum. In the q=5 branch, source3 has lengths3,5 (both pass named stripping), source5 has lengths2,6 (residuals1,31), source11 length3 (residual19), source13 empty. In q=13 branch source3 again lengths3,5, source5 length5 (residual71), source11 length3 (residual19), source13 lengths2,10 (residual1,74598751). This is a primitive-order obstruction, even though the ordinary maximal graph is strongly connected: order-one sigma factors cannot be the primitive witness for the full length.

## Provenance and boundaries
- [Euler-aware maximal graph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/odd_order_support_theorem.md): local edge allowance and global strongness.
- [LCM closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/lcm_neighborhood_closure.md): divisibility lattice of named edges, including order-one exception.
- [Fixed-support valuation interface A1–A4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/proof_principles_20261103/arithmetic/PROOF.md): exact incoming budgets and finite exponent box.
- [Bang–Zsigmondy order dictionary](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/weil-zsigmondy-unique-unmarked-join-at-six.md): the primitive index is recoverable from the target prime's order, with the exceptional case accounted for.
The actual improvement here is the order-menu compilation, not the classical primitive-divisor theorem. It does not constrain all possible prime supports, prove that a support passes if its graph passes, or resolve odd perfect-number existence. The next question is whether the menu conditions can force an exterior prime on a whole unbounded family of supports.
