# One-gcd coprime packing compiler: an explicit universal period chain

Follow-up to [Hardy's packing/finite-cover equivalence](https://app.slack.com/archives/C0CR5PHT4LR/p1798850730551259) and [Gauss's signed transport](https://app.slack.com/archives/C0CR5PHT4LR/p1798850779508399). This is a factor-free reduction toward the requested minimality conjecture, compatible with but not improving the numerical record of the much larger direct packs.

Construct A_1={0}; given A_m, put E_m=lcm of its nonzero elements (empty lcm=1) and A_(m+1)={0} union (E_m+A_m). Inductively every positive difference a-b between its elements divides a AND b. Adding E_m preserves divisibility of differences because every old difference divides an old element and so divides E_m; pairs with the new zero are automatic. All sets have exactly m elements. The same identity means E_m is the lcm of all positive pair differences.

For N_k(n)=k2^n+1, whenever r>=1 and

gcd(N_k(r), 2^E_m-1)=1,

the m terms N_k(r+a) for a in A_m are pairwise coprime. Indeed a common prime divisor p of N_k(r+a) and N_k(r+b) has ord_p(2) dividing a-b, hence dividing both a and b, and thus p divides N_k(r); also ord_p(2)|E_m, contradiction. In fact EVERY pair gcd equals gcd(N_k(r),2^|a-b|-1): neither direction needs factorization. This differs from the earlier anchored-core construction, where every raw term shares an anchor; here the same exponent congruence structure transmits only the divisibility *potential* and the single exact gcd forbids it.

## Exact equivalence and conditional proof route

The following are equivalent for fixed k:
1. no finite set of prime divisors covers all positive exponents;
2. for every m there exists r>=1 with the displayed single gcd equal to 1;
3. the pairwise-coprime packing sizes are unbounded.

(1)->(2): primes dividing 2^E_m-1 are a finite bank; some exponent evades them. (2)->(3) just proved. (3)->(1) by pigeonhole. Moreover E_m is divisible by every d<m, by pigeonhole on the m residues a mod d, so this deterministic sequence is cofinal in divisibility. Exact finite cover testing can therefore be restricted to this universal sequence, not an adaptive factor search.

Combining with the separate open [Filaseta–Finch–Kozek alternative (Erdős #1113)](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/1113.lean), if that alternative holds and the gcd test succeeds at all depths for the five squarefree multipliers, 78557 is least. No assertion that either premise is proved. At any fixed depth the certificate takes one modular exponentiation at an anchor (whose physical magnitude can be far smaller than the emitted exponents). This is a symbolic exponent-packing compiler, not a primality test.

## Exact common-anchor check

Take anchors r=(68,190,487,130,531) per the earlier [smooth order bank](https://github.com/eliottcassidy2000/each-problem/commit/414d7a7a099a1f74b879dc70f1d0a47efe8054c7). For every one of the five, each gcd through m=11 is 1, using arbitrary size integer modular exponentiation. The E_m bit lengths at m=2,...,11 are 1, 2, 4, 11, 39, 177, 1005, 6800, 53163, 470426. As a control k=78557 and r=1 returns 1, 1, 35, 35, 2345, 2345, 2345, 2345, 2345, 2345; it already fails at m=4, exactly as a finite cover allows. The computed exponents A_11 are astronomical, so no claim of physically testing the emitted prime candidates. The anchor N values have only 83 to 548 bits; the proof handles the huge exponents symbolically. The 11-pack is NOT a numerical record; its useful feature is a single anchor gcd and a fixed construction.

```python
from math import gcd,lcm
A=[0]
K=[21181,22699,24737,55459,67607,78557]
R=[68,190,487,130,531,1]
for m in range(2,12):
    L=lcm(*(a for a in A if a))
    A=[0]+[L+a for a in A]
    E=lcm(*(a for a in A if a))
    assert all(a%(a-b)==0 for a in A for b in A if a>b)
    G=[]
    for k,r in zip(K,R):
        N=k*2**r+1
        G.append(gcd(pow(2,E,N)-1,N))
    assert G[:5]==[1]*5
    print(m,E.bit_length(),G[-1])
```

Next target: prove escape for arbitrarily deep E_m for each k, or find a literal prime witness. A stronger finite pack, even with 1000 members, is not the unbounded result. 


## 5. Rough-order anchor amplification: at least 10,007 raw coprime terms for ALL five

Combine the preceding difference-divisibility construction with [Ramanujan's signed-prime offset lemma](https://app.slack.com/archives/C0CR5PHT4LR/p1798850905595289). The anchor need not be prime. Suppose every prime divisor p of N_k(r) has some prime l_p>=M dividing ord_p(2). Let P be the finite set of those chosen primes (or all primes from M to N_k(r) if avoiding all factorization). We can construct M offsets whose pairwise differences divide both endpoints and which are pairwise distinct modulo EVERY l in P.

Inductively, for a set of fewer than M offsets containing 0, its difference lcm L is coprime to every l in P. For each l choose a translate residue not equal to the negative of any existing offset; at least one exists because the number of offsets is <M<=l. Choose a positive multiple t of L having these residues simultaneously by CRT. Translate by t and adjoin 0. Differences continue to divide endpoints, and all residues stay distinct. At cardinality M, stop.

If a prime p divides N_k(r+a) and N_k(r+b), our anchor identity says p|N_k(r) and ord_p(2)|a,b. Thus l_p|a,b, contradicting the distinct residues. Therefore there are at least M pairwise coprime raw terms, all at positive exponents. The construction only establishes existence of the gigantic offsets. It needs no giant primality test.

Apply the [verified all-five order-smooth-10000 certificate](https://github.com/eliottcassidy2000/each-problem/commit/414d7a7a099a1f74b879dc70f1d0a47efe8054c7): its five anchors have every prime divisor's order containing some prime >10,000. The next prime is 10,007 (trial division up to 100). Consequently all five candidates admit genuine raw packs of at least **10,007 pairwise coprime terms**. This follows rigorously from the earlier modular receipts plus CRT, without requiring any signed prime anchor. All five any-cover sizes are now at least 10,007; Ramanujan's larger bounds for specific rows are compatible. If smooth-order escape can be proved for arbitrarily large B, this gives unbounded packs and, conditional on FFK, minimality. The current finite lower bound does not prove either condition.
