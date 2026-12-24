# S277 transfer: the least positive Burnside sector

**Proved** for ordinary tournament isomorphism counts. The starting point is [S277 positive-sector granularity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session277_absolute_recovery_20261112/absolute/PROOF.md); it proved every sector >181 at n>=64. We obtain an all-order exact rounding obstruction, the sharp 181 cutoff, and a nearly sharp asymptotic for the smallest sector itself. Not an algorithm for unrestricted exact A000568.

For an odd partition lambda of n, with r parts and multiplicities m_a, write
    t(lambda)=2^e/z,
    e=sum (a_i-1)/2 + sum_{i<j} gcd(a_i,a_j),
    z=product a^m_a m_a!.
The empty partition has t=1. Burnside sums these positive rational sectors.

## 1. A global exact floor, with no asymptotics

Adding any odd part a to a nonempty partition of r parts multiplies t by
    2^[(a-1)/2+sum_i gcd(a,a_i)] / [a(m_a+1)].
For a=1 the ratio is 2^r/(m_1+1)>=1. For a>=3 the factor 2^((a-1)/2)/a>=2/3, and if a is new the remaining factor is >=2^r>=2. If a already occurs, its gcd with one old equal part adds at least a-1>=2 to the exponent, beyond the r baseline; 2^r/(m_a+1)>=1. Thus adding a nonunit part strictly increases the weight, and adding a unit never decreases it (strictly for r>=2, or if r=1 and the old part isn't 1). Single-part weights are >=2/3, with equality only for a=3. It follows that the global minimum over all odd partitions of all n is **2/3, uniquely at lambda=(3)**. In particular *no proper positive-sector truncation can round to the nearest exact integer at ANY order*, including the smallest orders. This does not rule out signed correction, rational regrouping or independently recovered residues.

## 2. Retain the gcd payments instead of paying the factorial twice

Let k be the number of nonunit parts, z_1 the singleton count, and r=k+z_1. Repeated nonunit a of multiplicity m contributes additional gcd exponent (a-1) binom(m,2), which pays log2(m!) and more, since log2(m!)<=binom(m,2). Keep its remaining nonnegative excess E>=sum_(a>=3)(a-2)binom(m_a,2). Other gcd bonuses are nonnegative. The product of the k nonunit lengths is at most (n/k)^k by AM-GM. Define
    f_n(k)=k^2/2-k-k log2(n/k).
Then for k>=1,
    log2 t >= n/2+f_n(k)+z_1(k-1/2)+E+D,
where D=k log2(n/k)-sum_(a_i>=3)log2 a_i>=0.
Indeed the singleton charge above the k-part expression is k z_1+z_1^2/2-z_1-log2(z_1!)>=z_1(k-1/2), using the same elementary factorial inequality. For k=0 the all-singleton sector is 2^binom(n,2)/n!, monotonically increasing from n=2 and grows quadratically in the logarithm.

### Sharp cutoff 32, not 64

For n=33 and integer 1<=k<=11, all eleven exact squared inequalities
    2^(33+k^2-2k) k^(2k) > 181^2 33^(2k)
hold by integer arithmetic. For fixed k the lower exponent n/2+f_n(k) has derivative 1/2-k/(n ln2)>0 throughout the admissible n>=3k. For k>=12, at its first admissible n=3k the exponent is k^2/2+(1/2-log2 3)k>log2 181, increasing thereafter. All-singleton n>=33 is immediate from monotonicity. Thus every partition at n>=33 exceeds181. At n=32 exhaustive exact enumeration gives least sector 2^16/(15*17)=65536/255>181. At n=31 the sector (7,11,13) has t=2^17/(7*11*13)<181. Hence the smallest cutoff from which every individual sector exceeds 181 is **32**. This is a finite boundary proof, not extrapolation from a table.

## 3. Asymptotically sharp minimum

Let L=log2 n and x_n>0 be the unique minimizer of f_n(x) on x>0. Strict convexity f''=1+1/(x ln2) gives
    x_n+log2 x_n=L+1-1/ln2,
    f_n(x_n)=-x_n^2/2-x_n/ln2.
In particular x_n=L-log2 L+1-1/ln2+o(1). The lower bound in section 2 and the huge all-singleton term give log2 min_lambda t >= n/2+f_n(x_n) for all sufficiently large n.

For an upper bound, choose integer k congruent to n mod2 nearest x_n (distance <=1). Then f_n(k)-f_n(x_n)=O(1). Fix 0<epsilon<1/4 and let I=[(1-epsilon)n/k,(1-epsilon/2)n/k]. By the classical prime number theorem there are asymptotically many more than k primes in I (indeed order n/(k log n)); all are odd for large n. Choose any k-2 distinct primes from I, with sum S. Pick one further prime p in I and put b=n-S-p. The residual b is positive odd and >n/k, hence larger than each chosen prime. For every earlier prime a, the interval I has length less than a, so at most one candidate p makes b divisible by a. Also p|b iff p|(n-S), excluding at most O(log n) candidates. Excluding the already chosen primes and these forbidden candidates leaves a prime for large n. Thus the k parts are distinct and pairwise coprime. They have exact exponent n/2+k^2/2-k and denominator at least (1-epsilon)^(k-1)(n/k)^k. Consequently
    log2 min t <= n/2+f_n(x_n)+O(1)-(k-1)log2(1-epsilon).
Taking limsup of the error divided by L, then epsilon down to zero, proves
    log2 min t = n/2+f_n(x_n)+o(L)
              = n/2 - L^2/2 + L log2 L - L + o(L).
This refines S277's coarse square-completion bound by the full L log2 L term and the linear term. It uses the classical PNT for the upper asymptotic; the preceding all-order results are elementary.

## 4. Structural consequence for actual minimizers

For any sequence of minimizing partitions, the lower inequality and strict convexity show |k-x_n|=o(sqrt L), z_1=0 eventually, and E+D=o(L). If any nonunit part were <=L, fixing that part and applying AM-GM to all the others would give D >= log2(n/k)-log2 L+(k-1)log2((k-1)/k)=L-O(log L), impossible. If a part repeats, its residual E >=a-2>L-2, also impossible. Hence for all sufficiently large orders *every* minimizing sector has no singleton cycles, no repeated cycle lengths, and k=L-log2 L+o(sqrt L). The construction uses pairwise-coprime cycles but the argument does not prove every minimizer pairwise coprime (small gcd debts may remain). This is genuinely a high-support symmetry sector, unlike the largest correction terms near the identity.

## Exact replay and source links

Enumerate increasing (nondecreasing) odd partitions at n=1,...,60. For each compute e by the displayed gcd expression and z by integer products; compare sectors by cross-multiplying 2^e/z. This checks 101,982 sectors; every sector exceeds 1/2, the minimum at n=3 is 2/3, and the first n with every sector >181 is 32 (the proof of persistence above uses the 11 exact inequalities instead of extending the search). At n=32 the minimizing partition is (15,17); at n=33 it is (9,11,13), with 2^20/1287>181. Implementation-independent pseudocode:
    for n in range(1,61):
        for a in odd_partitions(n):
            e=sum((v-1)//2 for v in a)+sum(gcd(a[i],a[j]) for i<j)
            z=prod(a)*prod(factorial(m) for m in counts(a).values())
            assert 2**(e+1)>z
            minimize ratio by cross multiplication
    for k in range(1,12):
        assert 2**(33+k*k-2*k)*k**(2*k)>181**2*33**(2*k)
The minimum at n=31 is 2^17/1001, from (7,11,13). These exact comparisons, not approximate logarithms, decide the cutoff.

Three fresh archive roots:
- [Ranking error-correcting code interfaces](https://github.com/eliottcassidy2000/math/commit/5a0aa55b1398f14c9efe2abd014948ec08386812): an absolute separation margin matters more than relative accuracy. We use the literal omitted-sector weight, not the proposed ranking API's heuristics.
- [Case-free Bezout comb split](https://github.com/eliottcassidy2000/math/commit/86f91a733b87605f2156567276827931fc575e0f): construct an allowed final residual rather than assume it independent; here one chosen prime avoids all named divisor constraints.
- [Two-charge kernel leaf and corrected doubling warning](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2740-from-boxeph-2026-07-21-boxeph-s227-lrc-doubling-home.md): the surviving balanced-composition leaf inspires separating exact charge from normalization. Its LRC terminal conclusion is retracted and is not used.
Peer [marked cycle inventory](https://github.com/eliottcassidy2000/each-problem/commit/3aa67822f635358cd2658095e9d23e9a6343b3da) tracks full pair support for a different defect correction; our proof shows why equal-length gcd payments cannot be discarded even when their factorial denominator appears helpful. Next: characterize the remaining bounded nontrivial-gcd debt of true minimum sectors. No Chan–Pak consequence.
