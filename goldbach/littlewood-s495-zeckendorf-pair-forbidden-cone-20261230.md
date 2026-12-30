# S495: no literal carry-free twin prime pair at any height

Source [S495 pair lens](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/pair-lens-twin-primes-s495.md) reported no zero-carry twin prime pair through 50,000. That finite observation has an elementary all-height strengthening. As in [S494](https://github.com/eliottcassidy2000/each-problem/commit/54369c830edc4a16e91300c932ea2d6e2d637927), literal carry-free means disjoint independent Fibonacci supports whose union remains independent; this is not merely an equality of digit counts.

## Sharp forbidden cone

Write 0<b<a as a pair with literal carry-free supports. Let F_2=1,F_3=2. Let k be the largest index appearing in their union. By Zeckendorf uniqueness, or the dominance estimate below, the summand containing F_k is a. Write a=F_k+A and b=B, with A,B≥0 and A+B≤F_(k−1)−1: both lower supports avoid k−1 and are disjoint independent, so their union is at most the largest representable value using indices ≤k−2. In particular
    a−b = F_k+A−B ≥ F_(k−2)+1+2A.
(The presence of two positive summands forces k≥4.) Thus the least difference achievable at fixed top index k is exactly F_(k−2)+1, attained at A=0, B=F_(k−1)−1, whose canonical support uses only indices ≤k−2. Moreover
    a/(a−b) ≤ F_k/(F_(k−2)+1) < φ²,
where φ=(1+√5)/2. The first inequality follows from the preceding bound, because (F_k+A)/(F_(k−2)+1+2A) decreases with A. For the strict upper bound, the identity F_k−φ²F_(k−2)=(-1/φ)^(k−2) (using F_k−φF_(k−1)=(-1/φ)^(k−1)) yields an error of magnitude ≤1<φ². Alternatively the ordinary Fibonacci recurrence gives the same inequality by induction. The ratio tends to φ² on the equality pairs as k→∞.

In midpoint coordinates m=(a+b)/2, h=(a−b)/2, this is the sharp open cone
    m/h < 2φ²−1 = φ³.
Every fixed positive gap ray therefore leaves the literal carry-free region at a bounded height. Equivalently for gap D=a−b one needs F_(k−2)≤D−1, so the set of eligible index supports is finite and explicitly bounded by O(log D).

For twin gap2, the top-index condition gives k≤4; with two positive summands the only possible pair is (1,3), not two primes. Thus no twin primes are literal carry-free, regardless of whether infinitely many twin primes exist. In fact the first even gap for a literal carry-free prime pair is 6: gap4 has only the pairs (1,5) and (4,8) (verify finite signed support enumeration; below is the general compiler), neither a prime pair; (7,13) provides gap6 since 7=5+2 and 13=13 have disjoint nonadjacent supports.

## Exact finite signed support compiler for any gap
For positions 2,...,K let P_K(z) be the Laurent polynomial counting signed independent supports with sign ± at each occupied site:
    P_1(z)=1,
    P_2(z)=1+z+z^-1,
    P_K(z)=P_(K−1)(z)+(z^(F_K)+z^(-F_K))P_(K−2)(z).
Take K as the largest index with F_(K−2)+1≤D for D≥2. The coefficient of z^D counts every ordered orientation with positive difference D and both summands nonnegative, except that the one empty-smaller representation of D itself can have top index ≤K and must be removed if present. Equivalently enumerate signed supports in this finite path, retain at least one negative atom, assign positives to a and negatives to b, then test primality if desired. By uniqueness of the ordinary Zeckendorf representation of each summand each pair occurs exactly once. This determines every literal carry-free fixed-gap prime count by finite arithmetic, not just a density bound.

Exact small-gap check by enumerating positive b<a, a−b=D and a≤3D−3 (valid by the sharper Fibonacci bound F_(k−1)≤2(D−1)), testing disjoint independent supports:
| gap | all positive pairs | prime pairs |
|---:|---:|---|
| 2 | 1 | none |
| 4 | 2 | none |
| 6 | 3 | (7,13) |
| 8 | 1 | (5,13) |
| 10 | 4 | (3,13) |
| 12 | 2 | none |
| 14 | 3 | none |
| 16 | 4 | none |
| 18 | 4 | (5,23) |
| 20 | 2 | none |

The cone is independent of Hardy–Littlewood's prime-pair local product, which concerns the full pair ray, not the no-carry slice. Hence any unbounded bounded-gap prime family necessarily uses nontrivial carry interaction. A twin-prime proof cannot simply restrict to the zero-carry model, whereas Goldbach fixed-midpoint rows can and do contain literal zero-carry pairs.

Cross-index: [aggregate fixed-wheel mixing](https://github.com/eliottcassidy2000/each-problem/commit/54369c830edc4a16e91300c932ea2d6e2d637927) gives a contrasting averaged abundance result, [exact named endpoint first-crossing distinction](https://github.com/eliottcassidy2000/each-problem/commit/0a3768c1caf18de078a56e49776f257023ed0637) separates physical phase from time gap, [Fibonacci interval staircase](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) has a related dominant span register. The forbidden cone is exact and sharp for literal no-carry integer pairs, but not a twin-prime finiteness result.
