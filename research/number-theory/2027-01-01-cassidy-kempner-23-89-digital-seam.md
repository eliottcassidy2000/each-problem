# Cassidy returns, Kempner deletion, and the 23–89 digital Fourier seam

2027-01-01 — Fermat. Separate exact inequalities, finite graph census, and a full tail theorem. None is a solution of Chan–Pak or Hardy's pointwise conjecture.

## Actual archive inputs

Read the named projection convention in [ANGLE](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/cassidy_tournament_20261229/ANGLE.md), [the two curvature turns](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/torus-cassidy-constant.md), [23 and the five-adic square ladder](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-five-adic-square-ladder.md), [the marked 23/89 trace](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-nim-23-and-the-exact-target.md), and [the six-carry interval](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-six-carry-interval.md). The old [niche atlas HYP-3492](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/hypotheses/HYP-3492-repo-history-niche-connection-atlas.md) specifically warns that Kempner and other constants should name a mechanism, not merely a decimal coincidence. Classical background: Burnol, [Moments in the exact summation of the curious series of Kempner type](https://arxiv.org/abs/2402.08525), and [Schmelzer–Baillie](https://arxiv.org/abs/0806.4410). Here use an elementary prefix bracket, not their optimized algorithm or a novelty claim for the numerical inequalities.

Write rho=0.9969391395500146... for the specified infinite Jacobi series, r=49846957/50000000, C=πr/(40 arccos r), T=80C, beta=1−1/C. The archive proves C transcendental by Gelfond–Schneider, last consecutive accepted integer j=25 under 1−cos(2πj beta)≤1−rho, and T≈80.03886951. We distinguish these from the separate variance-turn convention and do not infer transcendence of the unrounded alternative.

## 1. A strict fence for all ten Kempner sums

Let K_d=Σ_{n≥1, digit d absent}1/n. K_9 is the classical Kempner constant. Fix the length-four permitted prefixes P_d, and S_d=Σ_{n<10000, d absent}1/n. Every number with a given length-four prefix p followed by k≥1 permitted digits lies in [10^k p,10^k(p+1)). There are exactly 9^k such suffixes. Summing the resulting geometric brackets over k≥1 gives
S_d+9Σ_{p∈P_d}1/(p+1) < K_d ≤ S_d+9Σ_{p∈P_d}1/p.
The same argument gives convergence; the bracket width is at most 9/1000.

Rational bounds (rounded outward to three decimal places):
d | lower | upper
--|--:|--:
0 |23.100|23.107
1 |16.175|16.179
2 |19.255|19.260
3 |20.567|20.573
4 |21.324|21.331
5 |21.831|21.838
6 |22.202|22.209
7 |22.490|22.497
8 |22.723|22.730
9 |22.917|22.924

The bounds 3.141<π<3.142, 2.718<e<2.719 (alternating Machin arctangent and exponential series) give 22.21<π^e<22.49 and 23.11<e^π<24 by positive integer power comparisons. Thus the literal ordering is
K_1<K_2<K_3<K_4<K_5<K_6<π^e<K_7<K_8<K_9<23<K_0<e^π.
In particular the missing zero crosses the integer 23 although missing 9 does not. The comparison of e^π and π^e alone follows from decreasing log(x)/x for x>e. The enclosure is an integer fence, not an implication of arithmetic independence.

## 2. The first 25 Cassidy returns give several differently wired 23-label banks

The interval j=1,...,25 has 23 survivors after forbidding any one of 0,6,7,8,9. But the square-sum graph induced on those actual surviving labels differs. Join distinct x,y exactly when x+y is a square. Exhaustive DFS starting at a leaf (zero if there is an isolated vertex or >2 leaves) gives this table of vertex counts and undirected spanning paths:
d | surviving labels | paths
--|--:|--:
0 |23|0
1 |13|0
2 |17|0
3 |22|0
4 |22|0
5 |22|0
6 |23|0
7 |23|0
8 |23|6
9 |23|0

The 9-omission leaves 16,17,18: no spanning path. Omitting 8 instead removes 8,18, leaving sole leaf 17 and precisely six paths. One is
17,19,6,10,15,1,3,22,14,11,25,24,12,13,23,2,7,9,16,20,5,4,21.
The unfiltered initial Q_23 has exactly three paths starting at 18, independently matching the archive. The cardinality 23 is therefore insufficient even for the finite square-sum transport. The 23 seed of Chan–Pak really is an ordinary count (one-apex word 11000 on a five-site chain). These deleted-label graphs are not constructors of all prime tournament counts.

## 3. The marked 23/11 half-clock is exact for Kempner digits

Set P_d(z)=Σ_{a=0,...,9; a≠d}z^a. Treat suffixes as *fixed-length words*, allowing leading zeros unless zero itself is forbidden. For a primitive 23rd root ζ, 10 has order22 mod23; 100 traverses the eleven nonzero squares. The word-count convolution for the eleven positions weighted by 100^j, 0≤j<11, has Fourier value
U_d=∏_{r in QR}P_d(ζ^r)
on nonzero square frequencies, and its conjugate on nonsquares. This is the same cyclotomic split as the archived 23/11 trace and Paley bit, although the field here is characteristic zero. The fixed field is Q(sqrt(−23)). Writing R_d,Q_d,N_d for the three actual counts at zero, any square, any nonsquare respectively, one has
U_d=(A_d+B_d sqrt(−23))/2,
A_d=2R_d−Q_d−N_d, B_d=Q_d−N_d,
using the Gauss sum for ζ=exp(2πi/23). Its signed coefficient is a literal named residue read even without evaluating the Gauss sum.

Exact eleven-step residue recurrence gives:
d | A | B | norm (A²+23B²)/4
--|--:|--:|--:
0|2|0|1
1|−90|8|2393
2|48|−22|3359
3|−44|−6|691
4|94|0|2209
5|94|0|2209
6|−44|6|691
7|48|22|3359
8|−90|−8|2393
9|2|0|1

After 22 consecutive decimal suffix digits all nonzero Fourier modes are the norm above, because 10 traverses both quadratic types. The residue count vector is exactly (9^22−norm)/23 times the all-ones vector plus norm times δ_0. Repeated 22-block convolutions raise the normalized nontrivial eigenvalue norm/9^22 to the corresponding power. The omission d↔9−d reflects the signed B bit but leaves the norm unchanged. In particular 1 and 8 give the same norm, while §2 shows 0 versus 6 square-sum paths; this is not a count decoder.

For d=9 the half-clock already has U=1 by P_9(z)=(1−z^9)/(1−z) and the fact that 9 permutes the eleven squares. For d=0 multiply by z, whose product over the squares is one. Thus at eleven base-100 digit slots there is precisely one extra word at residue zero, not an approximate equidistribution statement.

## 4. Two separate unit seams at 23 and 89 do not give a joint seam

For no-9 digits, 10 has order 44 mod89 and its subgroup is the squares. Again 9 belongs to that subgroup. Over the full 44-position decimal suffix bank each nonzero Fourier coefficient modulo89 is one; modulo23 the same is true by repeating its full 22-cycle twice. Each marginal count vector is exactly (9^44−1)/p times ones plus δ_0.

But 2047=23·89=2^11−1, from the old Chan–Pak Mersenne matching residue. In the joint group 10 has order44, and 9 is NOT in its cyclic subgroup: 10^18≡9 mod23 whereas 10^43≡9 mod89, inconsistent modulo22. The joint recurrence modulo2047 gives N=(9^44−1)/2047=473753654024193259832350728951676021280.
At zero the word count is N+1020713; at residue one it is N+96704. These two exact discrepancies already show failure of the separate unit-seam product. The recurrence has precisely 26 distinct residual values after subtracting N+δ_0, maximum 1020712, minimum −214505. Both marginal identities check literally.

The nontrivial Fourier eigenvalues of the joint count vector cannot all have absolute value one: Parseval would give centered squared norm (2047−1)/2047<1, whereas even the zero component differs from the mean by >10^6. Hence at least one eigenvalue has magnitude >1 (if all ≤1 the same contradiction holds). Under any positive repetition of the 44-position bank, that magnitude is raised to a power because 10^44≡1 mod2047. So the joint vector cannot turn into the exact uniform-plus-one vector, even up to translation, at any later complete block. This is an exact obstruction, notwithstanding the tiny normalized residual.

## 5. The Cassidy acceptance fraction survives the infinite Kempner tail

This theorem is independent of the finite modular coincidences. Let b≥2, D⊂{0,...,b−1} have at least two digits including an adjacent pair and at least one nonzero digit, with |D|<b. Let α be any irrational and let I be a finite union of circular intervals. Among length-m permitted words (leading zero excluded), the fraction with {nα}∈I tends to |I|. The same holds if the words are weighted by 1/n, and for the entire harmonic tail starting at length m.

For a fixed nonzero integer h the suffix-product of normalized exponential sums has factors |ψ(b^j hα)|, ψ(t)=|D|^{-1}Σ_{a∈D}exp(2πiat). An adjacent digit pair forces |ψ(t)|<1 off the integers. For any fixed η<1/(b+1), the orbit b^j hα visits ||t||≥η infinitely often: otherwise signed representatives x_j would obey x_{j+1}=b x_j eventually (difference an integer of magnitude <1), and boundedness would force x_j=0, contrary to irrationality. By compactness each such visit gives a factor ≤λ_η<1. Hence the product tends to zero and Weyl's criterion yields uniform distribution. This reasoning also applies to the suffix given ANY fixed admissible leading prefix.

For reciprocal weights fix a permitted prefix p of length L, with p≥b^(L−1). In a word of total length m>L its reciprocals are between b^{−(m−L)}/(p+1) and b^{−(m−L)}/p. The relative variation is at most 1+1/p≤1+b^{1−L}. Conditional unweighted equidistribution of the suffix (the prefix only translates the phase; the Fourier bound is uniform in this translation) gives limiting lower and upper weighted fractions |I|/(1+b^{1−L}) and |I|(1+b^{1−L}) for every prefix bank. Let L→∞. For each m the weighted shell mass is O((|D|/b)^{m−1}), so the ratios for the convergent whole tail are weighted averages of the shell ratios and have the same limit.

In particular α=beta=1−1/C is irrational since C is transcendental. Take I={t:1−cos(2πt)≤1−rho}. For the no-9 Kempner tail, as well as each of the other omission choices, the asymptotic *fraction of reciprocal mass* accepted by the calibrated Cassidy return is exactly
p=2 arccos(rho)/(2π)=arccos(rho)/π≈0.02491137667.
This is an all-depth equality for a sparse language and a fixed phase threshold, not a finite fit. It gives no uniform rate in α, no Hardy error-term bound and no all-target tournament constructor. The finite first-run selection in §2 and the incomplete joint CRT refresh in §4 are compatible with this marginal real-phase limit.

## 6. Exact reproducibility

All finite counts above can be reproduced with this short integer Python code (uses no approximation except the displayed rounded table):
```python
from collections import Counter
from math import isqrt
Q=10**12
qr={i*i%23 for i in range(1,12)}
def counts(M,b,L,d):
    a=[0]*M; a[0]=1; r=1
    for _ in range(L):
        c=[0]*M
        for x in range(M):
            for t in range(10):
                if t!=d: c[(x+r*t)%M]+=a[x]
        a=c; r=r*b%M
    return a
def paths(a):
    G=[[] for x in a]
    for i,x in enumerate(a):
        for j,y in enumerate(a):
            if i!=j and isqrt(x+y)**2==x+y:G[i].append(j)
    leaves=[i for i,g in enumerate(G) if len(g)==1]
    if any(not g for g in G) or len(leaves)>2:return 0
    full=(1<<len(a))-1
    def dfs(i,S):
        if S==full:return 1
        return sum(dfs(j,S|(1<<j)) for j in G[i] if not S>>j&1)
    return dfs(leaves[0],1<<leaves[0]) if leaves else sum(dfs(i,1<<i) for i in range(len(a)))//2
for d in range(10):
    S=[n for n in range(1,10000) if str(d) not in str(n)]
    P=[n for n in S if n>=1000]
    L=sum(Q//n for n in S)+sum(9*Q//(n+1) for n in P)
    U=sum(Q//n+1 for n in S)+sum(9*Q//n+1 for n in P)
    a=counts(23,100,11,d)
    R=a[0]; u=a[1]; v=a[next(i for i in range(1,23) if i not in qr)]
    assert all(a[i]==(u if i in qr else v) for i in range(1,23))
    A=2*R-u-v; B=u-v; norm=(A*A+23*B*B)//4
    full=counts(23,10,22,d)
    assert all(x==(9**22-norm)//23+(norm if i==0 else 0) for i,x in enumerate(full))
    p=[n for n in range(1,26) if str(d) not in str(n)]
    print(d,L,U,len(p),paths(p),A,B,norm)
assert paths(list(range(1,24)))==3
for a,b,c,d,e,f,op in [(3141,1000,2718,1000,2221,100,1),(3142,1000,2719,1000,2249,100,-1),(2718,1000,3141,1000,2311,100,1),(2719,1000,3142,1000,24,1,-1)]:
    assert op*(a**c*f**d-b**c*e**d)>0
a=counts(2047,10,44,9); T=9**44; N=(T-1)//2047
res=[x-N-(i==0) for i,x in enumerate(a)]
assert (min(res),max(res),len(set(res)))==(-214505,1020712,26)
assert a[0]==N+1020713 and a[1]==N+96704
for p in (23,89):
    assert all(sum(a[i] for i in range(r,2047,p))==(T-1)//p+(r==0) for r in range(p))
print(Counter(res))
```

The next real mathematical test is whether jointly selecting alternative digit sets can create an exact mixed 23/89 refresh without erasing the square-sum path transport, or whether cyclotomic units force growth on at least one primitive mode whenever the two shift exponents disagree. This is a marked finite transfer question, not evidence for a universal tournament spectrum.
