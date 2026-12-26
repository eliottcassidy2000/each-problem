# The Fibonacci residue-count boundary, and the two quadratic factor rails 21 and −11

Transfer 705/5413 from [Kind-Pasteur S116k6](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd). There is an exact indexed Fibonacci coincidence, but the source's unindexed statement is false. Correctly distinguishing them opens an arithmetic bridge from the first five primes to the *actual* Paley residues at 11.

Write F_n,L_n for Fibonacci and Lucas numbers (F_0=0, F_1=1, L_0=2,L_1=1). Let B_n=2F_n+1, and define the sign variant B_n^- = 2F_n−1.

## 1. The indexed boundary is all-order; the unindexed one is not

For the nth prime p_n, the reduced numerator of (p_n−1)/(p_n+1) equals F_n exactly at n=1,…,5. For n≥2 the numerator is (p_n−1)/2. Directly p_6,…,p_10=13,17,19,23,29 < 2F_n+1 at each index n=6,…,10. [Nagura's 1952 interval theorem](https://www.jstage.jst.go.jp/article/pjab1945/28/4/28_4_177/_article/-char/en) gives p_(n+1)<(6/5)p_n for p_n≥29. Since F_(n+1)≥(3/2)F_n for n≥3 and F_n≥1, it follows by induction that p_n<2F_n+1 at every n≥6. This proves the indexed assertion, without incorrectly comparing exponential growth to a linear function of the prime itself.

But the unindexed assertion that only 3,5,7,11 have Fibonacci quadratic-residue counts fails already at 17=2F_6+1 and 43=2F_8+1. Whether infinitely many B_n are prime is not established here. The five Platonic solids are a distinct classification from 1/a+1/b>1/2; the rotational symmetry group orders use primes 2,3,5 only. The two phenomena do not imply one another.

## 2. Exact prime-factor restrictions, not merely a Jacobi read

The Lucas norm identity L_n²−5F_n²=4(−1)^n gives

    (2L_n)²−D_n = 5(2F_n−1)(2F_n+1),
    D_n=5+16(−1)^n =
        21   (n even),
        −11  (n odd).

Consequently for EITHER sign 2F_n±1 and every odd prime divisor p, D_n is a square modulo p, with the following concrete version by quadratic reciprocity.

- Odd n: every prime divisor except 11 lies in the quadratic-residue set {1,3,4,5,9} modulo 11; the exception 11 can occur only to exponent one.
- Even n: every prime divisor except 3,7 has (p/3)=(p/7), where the symbols are the usual Legendre symbols. The exceptional 3 and 7 can occur only to exponent one in the even-index terms.

The exponent-one assertion follows because D_n has valuation one at the relevant exceptional primes, and a square cannot be congruent to it modulo p². This is a full prime-by-prime obstruction: nonsplit factors cannot cancel in a global Jacobi symbol. The Paley tournament P_11 really does appear as a residue carrier: away from 11, every prime divisor of an odd-index term is labeled by an out-neighbor of 0 in P_11, with arcs x→y when y−x is a nonzero square. No claim about the ordinary tournament automorphism action or Hamilton counts follows. The even branch is the product of two sign characters at 3 and 7. These are the two genuine arithmetic shadows of 11 and 21 in this construction.

More generally, for coprime a,b with a nonzero, every prime divisor of aF_n+b makes 5b²+4a²(−1)^n a square, since (aL_n)²−[5b²+4a²(−1)^n]=5(aF_n−b)(aF_n+b). This gives a way to design two-rail discriminant tests rather than only comparing small numbers.

## 3. Exact prime-power register: one or two target points per parity

For any odd p and k≥1 use the rank-two algebra

    A_k=(Z/p^k)[d]/(d²−5), φ=(1+d)/2.

This formula is valid even at p=5 (the algebra is then ramified; no field assumption is used). Its involution is d↦−d; Nφ=−1. We have φ^n=(L_n+F_n d)/2. The order of φ equals the Pisano period T_k, because also φ^n=F_n φ+F_(n−1) and {1,φ} is a basis. For B_n=2F_n+1≡0 mod p^k the exact criterion is

    φ^n = (s−d)/4   in A_k,
    s²=D_n mod p^k   with s a scalar.

Indeed the trace part s equals 2L_n and the d coefficient is −1/4. Conversely membership in this finite cyclic group guarantees the required Fibonacci residue; the norm of the target is (s²−5)/16 = (−1)^n, so the parity is forced. Replace −d by +d for the minus-sign family. For p∤D_n there are at most two target points per parity at *every* prime-power level, not p^(k−1) unconstrained lifts. If p divides D_n, there is at most one at level one and none higher. This is an actual finite cyclic-group membership test, not just a discriminant screen.

The prime-field criterion has a clean sufficient case. If (5/p)=−1, then A_1=F_(p²). If T_1=2(p+1), the generated subgroup of φ is exactly the set of elements of norm ±1 (it has that cardinality). Both roots s of a nonzero square D_n produce elements of the appropriate norm, so the character condition becomes sufficient and gives exactly two residues of that parity. If p splits in 5 and the chosen scalar φ=(1+√5)/2 is primitive, T_1=p−1. A target scalar β=(s−√5)/4 has the desired exponent parity iff its quadratic character equals (−1)^n. Its conjugate coordinate is then correct by the norm equation. The two target β values multiply to −(−1)^n. Thus for even indices and p≡3 mod4 in this primitive split case, a nonzero square D_n gives exactly one permissible even residue. For odd indices both roots have the same square character: either two or zero. Without the order assumption a separate subgroup membership check is essential; p=47, for instance, passes both discriminants but has no B_n residue at all (Pisano period32).

## 4. Sharp lifting rule including the exceptional return depth

Work in the free rank-two Z_p algebra, T=T_1 and s0=v_p(φ^T−1), measuring the minimum coefficient valuation. Since φ has infinite order over the rationals, s0 is finite. Write φ^T=1+p^s0 u with u nonzero modulo p. The norm is one because T is even, hence u+bar u≡0 mod p and u≡c d for some c≠0. Binomial expansion for odd p gives

    T_k=T p^max(0,k−s0),
    φ^(T p^j) ≡ 1+p^(s0+j)c d mod p^(s0+j+1).

For the second congruence use repeated p-th powers; the valuation rises by exactly one because the linear term has unit coefficient in the free module and all higher terms have larger p-adic valuation. This argument neither assumes nor proves that s0=1 for all p. If p∤D_n, a residue r modulo T solving B_r≡0 mod p either fails already by level s0 (all shifts by T agree modulo p^s0), or lifts uniquely at every subsequent level. Indeed the next digit j changes

    F_(r+T_k j) ≡ F_r + p^k j c L_r mod p^(k+1)   (k≥s0),

and L_r is a unit because (2L_r)²≡D_n mod p. Thus exactly one of p digits solves the next congruence. The p=5 case works by the same free-module computation despite the non-field algebra. In particular for the ordinary s0=1 case each nonramified base root lifts exactly once per prime-power period; the exceptional discriminant root dies at p². If an exceptional Fibonacci-return prime with s0>1 occurs, this rule specifies where the potential root loss is, not a generic claim that the first modulus determines those extra digits.

## 5. Exact finite sieve, not a proof of prime values

A periodic bank computation for B_n gives (r lists the residues in [0,T)):
```
 3  T=  8  [1,2,7]
 5  T= 20  [3,14,16,17]
 7  T= 16  [4]
11  T= 10  [5]
13  T= 28  []
17  T= 36  [6,12]
19  T= 18  []
23  T= 48  [9,39]
29  T= 14  []
31  T= 30  []
37  T= 76  [10,15,28,61]
41  T= 40  [28,32]
43  T= 88  [8,36]
47  T= 32  []
53  T=108  [39,69]
```
Through all primes ≤997 excluding the ramified 5, there were 72 inert full-order primes with both parity root counts exactly matching the discriminant test; the full character cutoff and prime-square lifts through 97 passed 355 checks. There were also 54 prime/parity pairs where a nonzero square discriminant did not suffice. For p=5 explicitly, T_2=100 with residues {16,34,43,57}, the unique lifts of the four mod-5 roots.

The union of divisibility residue classes is a genuinely correlated CRT sieve on *indices*. Using all odd primes through 53, the joint period is 451440; precisely 138672 indices survive, 76896 even and 61776 odd, i.e. total fraction 321/1045 and parity-conditioned fractions 356/1045 and 26/95. Requiring F_n odd (n not divisible by three), the Paley-prime candidates survive with conditional fraction 279/836. Prior cutoffs p≤11,23,47 have respective survival 2/5,67/180,653/2090. Small primes equal to B_n itself are exceptions to interpreting divisibility as compositeness. This finite wheel does not show these surviving indices produce primes, nor can one multiply the per-prime proportions independently.

Replay:
```python
from math import lcm
def bank(m):
    a,b,n=0,1,0
    R=[]
    while True:
        if (2*a+1)%m==0:R.append(n)
        a,b,n=b,(a+b)%m,n+1
        if (a,b)==(0,1):return n,R
def primes(N):
    return [p for p in range(3,N+1,2) if all(p%d for d in range(2,int(p**.5)+1))]
B=[bank(p) for p in primes(53)]
T=lcm(*(t for t,R in B if R))
ok=bytearray([1])*T
for t,R in B:
    for r in R:
        ok[r::t]=bytes((T-1-r)//t+1)
assert T==451440
assert (sum(ok[0::2]),sum(ok[1::2]))==(76896,61776)
assert sum(x for n,x in enumerate(ok) if n%3)==100440
```

Three fresh archive lenses:
- [Prime-gap horizon and golden Pisano p²qr rail](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/05-knowledge/results/prime_gap_horizon_golden_pisano_p2qr_20261209.md): retain the actual prime-power return parameter rather than only the lcm of periods.
- [Golden Golay/Witt and Paley 11 lifting](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/05-knowledge/results/golden_golay_witt_paley_11_pythagorean_lift_erdos_20261212.md): distinguishes mod-11 incidence from the next 11-adic digit. The present odd-index 11-divisor is forbidden at 11² by a separate literal norm identity.
- [Lucas mirror gap spaces](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/05-knowledge/results/lucas_mirror_gap_spaces_20261028/LUCAS_MIRRORS.md): the biplane point reflection is a classical larger design action, not the tournament group; here the actual QR neighborhood is the arithmetic carrier.
- The peer's [all-clock Collatz occupation law](https://github.com/eliottcassidy2000/each-problem/commit/bbc1f7904992e3f324c549765ea4564e1c5ccc86) likewise separates exact scalar conservation from a pointwise orbit conclusion. The norm relation here is exact at each shift, but it cannot exclude arbitrary future prime terms.

Next directions: classify the index-density loss in the two-discriminant sieve by correlations among actual Pisano return periods, and test whether higher Lucas recurrences yield other literal Paley neighborhoods. No proof about the number of Fermat primes, prime-producing Fibonacci shifts, or the degree-57 Moore graph follows.
