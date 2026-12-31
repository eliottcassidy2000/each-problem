# Complete integer rank-one reset classification on the Chan–Pak tribonacci terrace

Continue [the marked four-state terrace transfer](https://github.com/eliottcassidy2000/each-problem/commit/b1f01dc82190b205c59f54379e1e691ff2f8b214) and [original two-positive-gap compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md).

**Theorem.** There are exactly two nonnegative corridor lengths q where the integer seam matrix has rank one: q=0 and q=13. A product of the marked seam matrices and positive-gap diagonal matrices has rational rank one if and only if one of these lengths occurs. In the physical terrace, either seam excludes prime and 7p Hamilton counts. The single-seam primary Smith valuations at 83 and 397 are explicit at every level; the two valuation clocks have independent CRT phases.

## 1. Integer zero classification by a small modular certificate

For S_q=[[e_q,f_q],[f_q,g_q]] with tribonacci coefficient rows (1,1,1),(1,2,2),(3,3,4), the determinant D_q obeys
```
D_(q+3)=D_q-D_(q+1)-D_(q+2)
(D_0,D_1,D_2)=(0,-2,3).
```
It equals minus the standard Tribonacci number T_(-q-4) (T_0=0,T_1=T_2=1). Thus the classical integer-zero set {-17,-4,-1,0} already yields q=0,13 for q≥0. See [Bilu, Luca, Nieuwveld, Ouaknine and Worrell, On the p-adic zeros of the Tribonacci sequence](https://arxiv.org/abs/2210.16959), Math Comp. 93 (2024). Here is an independent elementary modular certificate in the actual corridor coordinate; the two primes also occur in their p-adic analysis.

Let C advance (D_q,D_(q+1),D_(q+2))^T, so C=[[0,1,0],[0,0,1],[1,-1,-1]], with determinant 1. Backwards recurrence gives the exact four zeros R={-4,-3,0,13}. At p=83 period N=287, at p=397 period N=132. Direct residue enumeration gives exactly q≡R mod N as the zeros modulo p. In each case C^N=I+pB mod p², with B as follows:
```
83:  [[14,58,67],[67,30,74],[74,76,39]]
397: [[88,218,46],[46,42,172],[172,271,267]]
```
Read the first coordinate of B (D_r,D_(r+1),D_(r+2))^T for r=0,13,-4,-3. The residues are (2,52,16,9) at 83 and (99,54,351,225) at 397, all nonzero. Since p is odd, the binomial identity for C^N gives for every nonzero integer m
```
C^(Nm)−I ≡ p m B mod p^(2+v_p(m)).
```
For p-powers use induction on the exponent, and for a prime-to-p multiplier the linear term is a unit at the first relevant depth. For negative m invert the matrix, giving the same leading term. (Use the integral lift B=(C^N−I)/p; the displayed B is its residue.) Therefore q outside the four residue classes has v_p(D_q)=0; within the class of the uniquely marked r,
```
v_p(D_q) = 1+v_p((q−r)/N)       (q≠r)
```
and at r the determinant is zero. This proves **no other integer zeros**, not just a finite check or an assumption about p-adic interpolation.

The three row basis at q=0,1,2 has determinant 1, and the row transition is integral unimodular. Thus gcd(e_q,f_q,g_q)=1 for every q. The integer Smith diagonal is (1,|D_q|) (with zero second diagonal at a reset). At level p^k, singular determinant occurs exactly on the four progressions q≡r mod N p^(k−1); on them the matrix has Smith diagonal (1,0) modulo p^k. The two lifted periods are coprime for all levels, since gcd(287,132)=1 and neither prime divides the other's period. Consequently the density of q singular at both 83^k and 397^l is exactly 16/(287·132·83^(k−1)·397^(l−1)). This is an exact finite-phase law, not a distribution assertion about Collatz.

## 2. Prime and seven-times-prime exclusion

All S_q have positive entries; between positive gaps the diagonal factor diag(1,2^r) is invertible over Q, with r>0. Thus a product loses rank iff some determinant vanishes; once rank one is reached, positivity prevents the zero matrix. No hidden rational rank-one seam exists in the remainder.

For q=13 the cited marked transfer gives S_13=(47,56)^T(47,56), and both integer factors of the ordinary Hamilton count are ≥159. For q=0, S_0=(1,1)^T(1,1). The factors are literally the ordinary terrace counts of the two split gap-words: just before the next positive gap the left count is E+A, and applying the q=0 seam initializes (1,2^r) multiplied by E+A. Both segments contain a positive gap so their counts are at least 3. Neither is 7, as can be seen without any global Hamilton-count theorem:

Start at (E,A,O,V)=(1,0,0,0), read H=E+A+2V. A zero changes H to H+A+2O; a positive weight X≥2 changes it to H+X(E+A+O+V). The only pure-zero prefixes with H≤7 have length 0,1,2,3 and read 1,1,3,5; the next is 9. After any first positive, the possibilities with H≤7 are:
- no leading zeros and X=2 or 4, giving H=3 or 5;
- one leading zero and X=2, giving H=5.
From state (1,2,0,0), one zero gives H=5 and a second gives H=9; any positive gives H≥9. From either H=5 first-positive state the next gap gives H≥9. Monotonicity excludes all later occurrences of 7. Hence any q=0 product is composite with both factors≥3 and neither factor=7. It cannot equal a prime or 7p for prime p. So the **literal prime/7p terrace lane forbids exactly these two rank-one lengths**. Other lengths may still yield an accidentally composite scalar value; the theorem is not sufficient for primality or unrestricted Chan–Pak.

## 3. An additional finite two-reset interaction

At either exceptional prime, the four singular length phases have rank-one directions (1,u)^T with u respectively:
```
q representative          0     13    -4    -3
p=83                       1     63    -1     0
p=397                      1    111    -1     0
```
Each S_q has nonzero top-left entry in these four phases. Two such seams separated by a positive weight X=2^a give S_q diag(1,X) S_j. They annihilate modulo p iff 1+X u_q u_j=0. If either phase is -3 they never annihilate. For the remaining three, the allowed exponent residues are
```
83, ord(2)=82, phases       0     13    -4
0                          41     53     0
13                         53     65    12
-4                          0     12    41

397, ord(2)=44, phases      0     13    -4
0                          22      -     0
13                          -      -     -
-4                          0      -    22
```
A dash means no power of two, as certified by its complete finite multiplicative orbit. In particular two **integer** reset seams (lengths 0 or 13) can never annihilate modulo both primes at once: the 397 test already excludes either length 13, whereas the two length-0 exponent tests require odd and even parity respectively. This is a restriction on a two-seam matrix product, not a claim that the scalar Hamilton count is always a unit.

## 4. Replay

```python
def mm(A,B,m):
    return [[sum(a*b for a,b in zip(row,col))%m
             for col in zip(*B)] for row in A]
I=[[1,0,0],[0,1,0],[0,0,1]]
C=[[0,1,0],[0,0,1],[1,-1,-1]]
Ci=[[1,1,1],[1,0,0],[0,1,0]]
def power(A,e,m):
    R=I
    while e:
        if e%2:R=mm(R,A,m)
        A=mm(A,A,m);e//=2
    return R
R=[0,13,-4,-3]
for p,N,der in [(83,287,[2,52,16,9]),(397,132,[99,54,351,225])]:
    m=p*p; A=power(C,N,m)
    assert all((A[i][j]-I[i][j])%p==0 for i in range(3) for j in range(3))
    B=[[(A[i][j]-I[i][j])//p for j in range(3)] for i in range(3)]
    def state(q):
        return [sum(x*y for x,y in zip(row,[0,-2,3]))
                for row in power(C if q>=0 else Ci,abs(q),m)]
    assert [sum(x*y for x,y in zip(B[0],state(q)))%p for q in R]==der
    for k in (1,2):
        M=p**k; L=N*p**(k-1); a,b,c=0,-2%M,3;z=[]
        for q in range(L):
            if a==0:z.append(q)
            a,b,c=b,c,(a-b-c)%M
        assert z==sorted(q%L for q in R)
        assert (a,b,c)==(0,-2%M,3)
```
The 76,644 recurrence-site checks at the first two levels and both matrix derivative calculations were independently performed; the matrix lift establishes all higher levels. Two-reset tables use the exact powers of 2 modulo each prime and the rank-one row ratios. This closes the integer seam classification, not an unrestricted Hamilton-count conjecture.

Three archives: [shifted Paley Smith carry spectrum](https://github.com/eliottcassidy2000/math/commit/e00a4026d711ede36d0d43b550cc67eb99c954bd) distinguishes full valuation information from rank; [shifted Lucas carry compression](https://github.com/eliottcassidy2000/math/commit/155944b3fdc9d9efdab867e2425552650802c68a) retains named phases; [Eisenstein trichotomy](https://github.com/eliottcassidy2000/math/commit/00e07a89c3fa2883178be7dc1b870135d2ec9371) raises the prime 7/21 lane as an archived motivation, not a proof used here. This is a transfer of known Tribonacci arithmetic with a self-contained certificate and new terrace consequences.
