# S177 extension — Primitive order menus and the abundancy staircase

Status: proved necessary restrictions and exact fixed-support decision algorithm; finite census below. Not an odd-perfect-number nonexistence theorem or historical priority claim.

Source: [S177](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S177.md), specifically the [LCM closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/lcm_neighborhood_closure.md), Euler-aware maximal graph and exact cut interfaces. The later [exact valuation interfaces A1–A4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/proof_principles_20261103/arithmetic/PROOF.md) and S178 already establish a finite exponent box by incoming valuation estimates; the following bounds instead use *primitive order labels* and an *ordered rational height gap*.

## 1. Length menus, not exponent boxes

Let S be a specified support of k >= 2 odd primes, q its Euler prime, and n_p=a_p+1; n_p is odd >=3 for ordinary p and 2 mod4 for q. For p in S put O_p={ord_r(p): r in S minus p}. Assume N is perfect. Then

- ordinary n_p belongs to O_p, and EVERY divisor d>1 of n_p belongs to O_p;
- Euler n_q belongs to {2} union O_q, and EVERY divisor d>2 of n_q belongs to O_q. In addition (q+1)/2 has support contained in S.

Proof. For any d>2 dividing n_p, Bang–Zsigmondy's primitive-divisor theorem applied to p^d−1 produces a prime r with ord_r(p)=d. Both exceptions (d=2 and base2,d=6) are absent. The prime is odd, r≠p, and does not divide p−1, hence divides sigma(p^(n_p−1)) and belongs to S. Distinct d require distinct r at the same source. For q, q+1 divides its sigma; q=1 mod4, so removing 2 leaves an odd number supported in S. This proves all assertions. Primary theorem source: [C. J. Smyth, On certain divisibility sequences](https://webhomes.maths.ed.ac.uk/~chris/papers/n_squared6.pdf), primitive divisor theorem section.

At most k−1 ordinary length choices and at most k Euler choices remain (before checking any prime valuations), so at most k(k−1)^(k−1) candidate exponent vectors per Euler prime; **independent of the magnitude of the support primes**. Also n_p≤(R−1)/2 for ordinary p, n_q≤R−1 (R=max S): an odd order divides (r−1)/2 for odd r, while Euler n=2 is allowed. Thus ordinary tau(n_p)−1≤k−1 and Euler tau(n_q)−2≤k−1. This is a natural divisor-Ferrers shape: each occupied order cell requires its complete down-set, not just an LCM upper cover.

Compute the union of source neighborhoods allowed by these menus with the original order-one exception. It must be strongly connected by S177. For each source row one may additionally cancel all powers of primes in S from its literal sigma (and its single Euler 2); residue 1 is exactly local closedness. Enumerating surviving vectors and testing exact incoming valuations is now sufficient, not merely necessary, because all exterior support has been removed. No factorization of the remaining cofactor is needed.

## 2. Shared-supplier cuts

For any integer D>=3 form tasks (p,d) for d|n_p, d>=D. Task (p,d) has recipient set {r in S: ord_r(p)=d}. Every task has at least one recipient. Each recipient r has total capacity a_r; if selecting r for (p,d), charge at least v_r(p^d−1)+v_r(n_p) (d>1, r∤d). Distinct tasks for one p cannot name the same r. Thus arbitrary collections of tasks obey capacitated Hall's inequality |tasks|≤sum of a_r over their union of recipient sets. Weighted charges strengthen this, and all actual recipient edges may be charged rather than selecting one. In particular, for ordinary sources alone,
sum_p #{d|n_p : d>=D} ≤ sum_{r≥2D+1} a_r,
since their d are odd and an odd recipient is 1 mod 2d. This is a necessary shared-budget cut, not a sufficient matching characterization of full perfection.

## 3. A mixed-exponent Kanold boundary (not a new common-divisor theorem)

Let ell be an odd prime absent from S, and suppose the only member of S congruent to 1 mod ell is the Euler prime q. For EVERY ordinary source p with ell|n_p, the order-divisor down-set forces n_p=ell: all d divisible by ell must select q, and q has only one order for p. Since ell itself is absent and the length is prime, every prime of sigma(p^(ell−1)) has order ell, hence sigma(p^(ell−1))=q^b, b>=1.

Then b must be odd. Otherwise the repunit is a square; Ljunggren's square-repunit theorem has only (base,length,square root)=(7,4,20),(3,5,11), neither compatible with ell odd and Euler q=1 mod4. For ell=3 this is elementary, p²<p²+p+1<(p+1)²; for ell=5 and odd p, the expression lies strictly between (p²+(p−1)/2)² and (p²+(p+1)/2)² for p>3, with equality at upper end only p=3 giving q=11. General reference: [Bugeaud and Mihăilescu, Nagell–Ljunggren equation](https://journals.msp.org/mscand/article/download/659/658).

Consequently ord_p(q)|b is odd. **Every odd prime divisor p of q+1 must be inactive (ell∤n_p)**, because ord_p(q)=2. More generally every support prime with even ord_p(q) is inactive. This says exactly where forced exponent escapes sit on the named return seam, even when other ordinary exponents are arbitrary. Incoming multiplicity of q+1 forces those inactive prime powers rounded to even valuations. The special case of all ordinary n_p sharing ell and ell missing is already covered by Kanold's theorem; [Yamada](https://arxiv.org/abs/2312.17059) strengthens his fourth-power divisibility to fifth-power. The present statement isolates a mixed-exponent localization, not an improvement to that theorem.

## 4. Independent ordered abundancy staircase

Let R=max S, L=ceil(log_3 R), and k=|S|. In a perfect vector reveal the smallest unrevealed length n at each step. If I is the already revealed set, m=k−|I|>0, write the exact ceiling as
C = product_{p in I} [(p^n_p−1)/(p^(n_p−1)(p−1))] times product_{p notin I} p/(p−1) = A/B,
using the displayed unreduced positive integer numerator/denominator. The actual abundancy 2 is C product_{p notin I}(1−p^(-n_p)). Thus A−2B≥1 and
1 ≤ A(1−product(1−p^(-n_p))) ≤ A m 3^(-n).
So 3^n≤mA≤m R^(sum_{p in I} n_p + m). This is an exact integer cutoff, with no asymptotic or floating comparison. In particular n≤ceil(log_3 k)+L(sum_I n_p+k). Put B0=ceil(log_3 k)+kL, T_j=sum of the j smallest lengths. T_0=0 and T_{j+1}≤(1+L)T_j+B0, hence
T_k ≤ B0 ((1+L)^k−1)/L.
All lengths are bounded polynomially in the binary input length for fixed k. This differs from the previous valuation box: it orders by the *next revealed smallest length* and does not require computing orders or factoring r−1. It yields a direct polynomial-time algorithm for each fixed k (enumerate all parity-compatible lengths up to the integer bound, evaluate exact products of polynomial bit length). This is not a fixed-parameter tractable claim in k. Combining the two bounds lets the solver use either order menus or rational staircase without assuming an efficient order oracle.

## 5. Exact census

Universe first fourteen odd primes 3,5,7,11,13,17,19,23,29,31,37,41,43,47. For each support size 3..7 and each eligible Euler role, count sequentially: total / maximal graph strongly connected / (q+1)/2 supported / top-order menus nonempty / top-order union strongly connected / complete divisor down-set menus nonempty and union strongly connected / each row has a locally closed length / closed union strongly connected / exact perfect vector exists.

```
3    468   30    3   1   1   1   0 0 0
4   1716  116   20   5   4   1   0 0 0
5   4290  352   94  31  22   6   0 0 0
6   7722  785  287 100  66  17   0 0 0
7  10296 1283  595 214 134  28   0 0 0
```

Concrete new distinction: S={7,11,13,29}, q=13 passes top-order union and q+1 support. Top menus in listed order [7],[3],[2,10,14],[3]; complete divisor down-set removes 10,14 from q, yielding [7],[3],[2],[3]. Its union is no longer strongly connected. These small examples are already excluded by known OPN prime-count results, so no record bound follows.

Replay algorithm: compute orders by multiplying repeatedly modulo recipient. For each size and q apply stages precisely in above order; union arc for order d>1 iff some surviving n is divisible by d; for d=1 iff recipient divides n. Use BFS in both directions. For locally closed rows compute (p^n−1)/(p−1), divide by 2 if Euler and remove all powers of S. Independently scan every source in the universe and positive lengths 2..46 with n odd or n=2 mod4: whenever sigma after role-2 removal is supported, check its literal factor set contains a primitive order for every d>2 dividing n. Twelve closed rows pass. The finite census corroborates the theorem; not its proof.

## 6. Broader dictionary

Three historical roots: S177's LCM neighborhood conjunction (upper closure), S159's Zeckendorf/Ferrers register (now a divisor down-set, no arbitrary filling), S168's named bank capacity versus coarser parity (now shared supplier capacity and weighted valuation). Prior S160 monoid valuation support gives an additional connection. Euclid S29's equal scalar cost but distinct named crossing geometry inspires the shared receiver cut: identical total exponent budgets can fail on different recipient subsets. This preserves exactly the named data lost by scalar abundancy before the final rational equality. The variable support family, general perfection and amicable infinitude remain open.
