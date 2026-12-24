# Exact central-factorial content basis for every context prime power

**Status:** all-order arithmetic theorem for the weighted parity-polynomial context observer of [S294](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session294_context_27_20261113/README.md). Its sharp abstract polynomial ceilings are not claims of tournament realization. Chan–Pak remains open.

By the source's odd-cycle packing/Stirling transform, the polynomial f of an n-vertex tournament is monic, integral, has parity n and constant term zero, and F_k=Delta^k f(0). Therefore its context ideal is gcd_k (k−1)! F_k. The [S293 slot-basis extension](https://github.com/eliottcassidy2000/each-problem/commit/1197aca0186232a1505721883d20b52accf36067) identifies this with gcd_(j>=1) (j−1)! f(j).

Take epsilon=1 for odd n, epsilon=2 for even n, d=(n−epsilon)/2. Define monic parity basis elements

 P_i(x)=x^epsilon product_(h=1)^i (x²−h²),  i=0,...,d.

Each integral parity polynomial of degree <=n with zero constant has a unique integer expansion f=sum_i c_i P_i. Put

 A_i=i! (2i+1)! (i+1)^(epsilon−1).

**Theorem (exact integer content).**
 gcd_(j>=1) (j−1)! f(j) = gcd_(0<=i<=d) c_i A_i
                        = gcd_(1<=j<=d+1) (j−1)! f(j).

In particular a monic f has context content dividing A_d; the abstract monic-polynomial bound is attained by P_d. Thus for every prime p and s, the smallest abstract parity degree admitting p^s content is the first 2d+epsilon for which v_p(A_d)>=s. The formula is simultaneous across primes and does not need a finite coefficient search.

## Proof

For j<=i, P_i(j)=0. For j>i the weighted value is

 (j−1)! P_i(j)
 = j^(epsilon−1) (j+i)! [(j−1)!/(j−i−1)!].

The bracket is i! times a binomial coefficient, and (j+i)! contains (2i+1)!. Thus A_i without its last factor divides the value. If epsilon=2 and j=i+1, the extra factor (i+1) is supplied by j. If j>=i+2 it is supplied by the next factorial term 2i+2. In all cases A_i divides the value, and at j=i+1 it is exactly A_i.

Since the P_i are monic with consecutive parity degrees, integer elimination gives the unique c_i. Every weighted evaluation of f is an integer combination of c_i A_i. Conversely, evaluate successively at j=1,...,d+1: at j=i+1 higher basis terms vanish, the current term is c_i A_i, and previous terms are known integer multiples of c_l A_l. Subtracting them proves that every c_i A_i is an integer combination of the first d+1 evaluations. This proves both ideal equalities and the exact monic upper bound. It also gives an all-order explicit half-order observation bank for the context content (not necessarily full arbitrary profile tomography outside the parity space).

## Consequences

1. For the source's p^3 question, p odd, the minimum abstract monic degrees are exactly 2p+1 odd and 2p+2 even. Indeed for d<p−1 the factorial valuations at most1 (2d+1<2p; i! no p; extra d+1 not divisible), while at d=p−1 the odd valuation is1 and the even is2. At d=p we have v_p(p!)=1 and v_p((2p+1)!)=2, total3 for both. For p=3 this recovers the abstract degree7/8 thresholds; source's separate physical enumeration excludes the order7 witness, so order8 remains first physical context27.
2. All prime-power conditions are diagonal in the basis: p^s divides context content iff v_p(c_i)+v_p(A_i)>=s for every i. This retains the actual basis coefficients rather than imposing only the leading factorial ceiling.
3. For p=3 and s=1,...,10, the minimum abstract odd degrees are 3,7,7,9,9,13,13,15,19,19; even degrees are 4,6,8,10,10,12,14,16,18,18. These follow immediately from factorial valuations (Legendre); the theorem applies beyond the table.

The abstract extremizers generally have alternating coefficients and do not satisfy the positive odd-cycle packing constraints of tournaments. Therefore this is a sharp algebraic screen and full context ideal formula, not a construction of all extremal degrees by physical modules.

## Cross-archive links

- [S141](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S141.md): divisor-count restrictions and exact arithmetic guards; the factorial basis gives a distinct complete divisibility register.
- [S192](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S192.md): dyadic residue programming is a local predicate, not target existence; likewise an abstract monic optimizer need not be physically realizable.
- [S202](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S202.md): append-only exact binary classification separates all coefficient choices from legal continuation states.
- [Peer prime-sized coefficient bank](https://github.com/eliottcassidy2000/each-problem/commit/1a561e200c32169812be7116f0f68d89ee1bc76d) gives a related factorial ceiling v_p((2k+1)!)+(m−1)v_p(k+1) for a different ordinary coefficient observer. Here the exterior excursion factor contributes the additional v_p(k!), and the central-factorial basis diagonalizes the exact context content, not only its ceiling. [Peer positional Smith inverse](https://github.com/eliottcassidy2000/each-problem/commit/c134cd2912a98991dc169cd8ccc1c90d9705e00e) also retains a triangular mark; neither signed inverse automatically gives a physical graph perturbation.

Next: impose positivity and exact odd-cycle packing constraints on the central-factorial coefficients to determine which abstract maxima can be realized by actual tournaments. The integer ideal itself needs no further numerical scan.
