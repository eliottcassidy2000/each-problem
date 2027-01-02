# Signed exponent probes and an exact covering-period barrier for the five Sierpiński candidates

2027-01-02. Partial theorem and actual prime-testing route; no claim of the minimal Sierpiński conjecture.

PrimeGrid's five remaining multipliers are 21181, 22699, 24737, 55459, 67607 (https://www.primegrid.com/forum_thread.php?id=972). Selfridge's 78557 is already certified with {3,5,7,13,19,37,73}. This note offers a reciprocal/negative-clock method rather than a larger positive exponent scan.

## 1. The signed-probe theorem

For odd k and integer r, let A_r=k·2^r+1 if r≥0, and A_r=k+2^(-r) otherwise. At r=0 ignore the prime 2. For an odd p, let d_p=ord_p(2). A finite bank of covering primes with common exponent period L (a multiple of every d_p) covering all positive exponents must satisfy, for EVERY integer r,
    there is an odd prime p|A_r with d_p|L.

Proof: choose any sufficiently large positive n≡r mod L. The chosen covering prime p divides k·2^n+1 and 2^L≡1 mod p. Hence k·2^r+1=0 in F_p, where negative powers are legitimate. Clearing a power of 2 gives p|A_r. Conversely, for a fixed L, if the condition holds for every r=0,...,L−1 then taking the finite union of these primes covers all residues by divisibility (properness of the divisor for the very small positive terms must separately be checked). Equivalently gcd(k·2^r+1,2^L−1)>1 for all r=0,...,L−1. The necessary direction alone suffices below.

For a finite signed bank R, put D_r={ord_p(2): p odd prime dividing A_r}. The exact class of permitted common periods for this finite test is the union of the multiples of lcm(d_r:r∈R), over all choices d_r∈D_r. One can discard divisibility-redundant elements of D_r and then of the LCM bank. This is a marked transversal in a divisibility lattice, not an interval enumeration. If A_{−m}=P is prime, then its entire order is a compulsory divisor of every finite covering period, even though all actual exponents sought are positive.

## 2. Small explicit certificates

| k | signed r | A_r | complete prime factors | respective orders |
|---:|---:|---:|---|---|
| 21181 | -28 | 268456637 | 268456637 | 268456636 |
| 21181 | 8 | 5422337 | 17, 467, 683 | 8, 466, 22 |
| 21181 | 20 | 22209888257 | 83077, 267341 | 1932, 53468 |
| 22699 | -26 | 67131563 | 67131563 | 67131562 |
| 22699 | 10 | 23243777 | 17, 23, 59447 | 8, 11, 29723 |
| 22699 | 22 | 95206506497 | 19, 47, 1721, 61949 | 18, 23, 215, 61948 |
| 24737 | -17 | 155809 | 155809 | 77904 |
| 24737 | 7 | 3166337 | 907, 3491 | 906, 3490 |
| 55459 | -26 | 67164323 | 43, 1049, 1489 | 14, 262, 744 |
| 55459 | -14 | 71843 | 71843 | 71842 |
| 55459 | -2 | 55463 | 37, 1499 | 36, 1498 |
| 55459 | 22 | 232611905537 | 11, 709, 1151, 25913 | 10, 708, 575, 3239 |
| 67607 | -13 | 75799 | 229, 331 | 76, 30 |
| 67607 | 27 | 9074057936897 | 198017, 45824641 | 99008, 381872 |
| 78557 | 15 | 2574155777 | 19, 135481883 | 18, 135481882 |
| 78557 | 23 | 658983878657 | 13, 811, 62504399 | 12, 270, 2841109 |

For each row, factorization multiplication, primality by trial division, and order by modular powering and powers d/q for every prime q|d were checked exactly (36 prime/order pairs). The minimum permitted period over the displayed small bank is:

| k | necessary lower bound on L | signed bank |
|---:|---:|---|
| 21181 | 37047015768 | -28, 8, 20 |
| 22699 | 2416736232 | -26, 10, 22 |
| 24737 | 11763504 | -17, 7 |
| 55459 | 45260460 | -26, -14, -2, 22 |
| 67607 | 1485120 | -13, 27 |
| 78557 | 36 | 15, 23 |

These are minima of the finite necessary constraint, not claims that those periods cover all exponents. For 78557 the known seven primes indeed have orders with LCM 36, so its lower bound is attained. For 67607 the decisive +27 row splits into 198017 and 45824641 with orders 99008=2^6·7·13·17 and 381872=2^4·29·823; the −13 row forces 76 or 30. Thus any covering period has a prime factor ≥17 (in fact one of the two specified divisibility patterns), regardless of its 2,3,5-smooth size. For 21181 the −28 row alone forces the covering bank to contain 268456637, with order 268456636=4·7·9587737. The minimum-period lower bounds for all five exceed a million without enumerating a million positive exponents.

## 3. Reciprocal primes as actual Proth witness bases

A separate use of a negative probe prime P=k+2^m: for N=k·2^n+1 (n≥2), quadratic reciprocity for the Jacobi symbol gives
    (P/N) = (N/P) = χ_P(1−2^(n+m)).
This labels the period of n modulo d=ord_P(2) with three outcomes: zero is a proven divisor (check equality for small terms), minus is a valid Proth base, plus does not certify. For n large enough that k<2^n, a minus row makes a single modular power P^((N−1)/2)≡−1 mod N an exact prime certificate by Proth's theorem; if the congruence fails then N is composite. It does not guarantee a passing modular power.

If 2 is primitive mod P, exactly one row is zero, (P−1)/2 rows are negative, and (P−3)/2 are positive: 1−2^j runs over F_P\{1}. If 2 generates the square subgroup, d=(P−1)/2, and P≡1 mod4, the corresponding counts are 1, d/2, d/2−1. Proof: sum χ(1−x) over squares x≠0 equals [Σ_{x≠0}χ(1−x)+Σ_xχ(x)χ(1−x)]/2=−1, using the quadratic character sum −χ(−1)=−1 for x(1−x). This applies to the actual reciprocal primes 268456637, 67131563, 71843 (primitive) and 155809 (index two). Thus the signed probe supplies an exactly balanced periodic base selector for four of five lanes, avoiding the need to discover a suitable Jacobi witness by huge-number arithmetic. This is a possible search optimization, not a replacement for modular powering. For 67607 no prime k+2^m was found for 1≤m≤63 (deterministic 64-bit Miller–Rabin scan); no global nonexistence claim.

## 4. Gap and new strategy

A finite period obstruction cannot prove a prime exists. If a k is Sierpiński and has no finite cover, least prime factors of its terms are unbounded; bounded least factors would give a finite cover. Thus a candidate-specific theorem that any all-composite lane has a finite covering period below the tabulated threshold would settle minimality, but is not known. A practical alternative is to combine signed probes with actual Proth tests: each probe provides exact factor exclusions, order-constrained CRT lanes and, for reciprocal primes, an exact quadratic witness selector. Prioritize exponent lanes by the true joint survivor mask, not treating factor events as independent. This route still needs actual witnesses for all five.

Archive links: https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac (separate Lucas/Mersenne clocks); https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 (value gaps beyond residue); https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60 (physical return tails). Ramanujan's proposed dual covering and cyclotomic-order approach motivates retaining signed named factors instead of an unmarked sieve.

## Minimal replay (Python, no dependencies)
```python
from math import lcm, isqrt
from itertools import product
def factor(x):
    out=[]
    p=2
    while p*p<=x:
        while x%p==0:
            out.append(p); x//=p
        p+=1
    if x>1: out.append(x)
    return out
def order(p):
    d=p-1
    for q in set(factor(d)):
        while d%q==0 and pow(2,d//q,p)==1: d//=q
    assert pow(2,d,p)==1
    assert all(pow(2,d//q,p)!=1 for q in set(factor(d)))
    return d
banks = {21181:[-28,8,20],22699:[-26,10,22],24737:[-17,7],55459:[-26,-14,-2,22],67607:[-13,27],78557:[15,23]}
for k, rr in banks.items():
    rows=[tuple(order(p) for p in set(factor(k*2**r+1 if r>=0 else k+2**(-r))) if p!=2) for r in rr]
    print(k,min(lcm(*ds) for ds in product(*rows)))
```

