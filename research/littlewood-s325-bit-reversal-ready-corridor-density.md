# S325: exact asymptotic input measure of the ready binary-cut corridor

Source [FULL_CUT_CORRIDOR](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session325_absolute_cut_overlap_20261114/FULL_CUT_CORRIDOR.md). Pass 234, actual index 5383. Dec 24, 2026.

Three literal ready tracks give H_base+606z−45K(z), z≥1, H_base=135,137,139. The source bounds support by X/187+O(1) using K(z)≤z. A digit-reversal law gives the exact asymptotic number of *addresses* (input words), a stronger upper bound on distinct targets, and a quantitative near-collision exclusion.

Take K(0)=0, K(2b)=K(b), K(2b+1)=K(b)+b+(b mod2). Write epsilon_j for the bits of z from least significant upwards and R(z)=sum_(j≥0) epsilon_j/2^(j+1), the binary radical inverse in [0,1).

## General address count

For real constants A>B>0 define F(z)=Az−BK(z). Then
`# {z≥1: F(z)≤X} = (X/B) log(A/(A-B)) + O_(A,B)(sqrt X + log X).`
For each fixed low-bit guard z=r mod 2^k (0≤r<2^k), set t=rev_k(r)/2^k. The corresponding address count is
`(X/B) log[(A-B t)/(A-B(t+2^(-k)))] + O_(A,B,k)(sqrt X + log X).`
The coefficient is an exact integral over the reverse cylinder, not a uniform guess for the surviving residue classes.

Unroll the recurrence:
K(z)=sum_j epsilon_j floor(z/2^(j+1)) + sum_j epsilon_j epsilon_(j+1).
Consequently |K(z)−z R(z)|≤2(1+log2 z). The source's K(z)≤z ensures only z≤X/(A−B) need inspection. For large X choose M=2^m comparable to sqrt X. In each residue r mod M, R(z) lies in [u,u+1/M) with u=rev_m(r)/M. Uniformly for z≤O(X), the two estimates sandwich F(z) between z(A−B(u+1/M))−O(log X) and z(A−Bu)+O(log X). Counting this arithmetic progression up to the respective inverse thresholds differs by O(X/M²+log X/M+1) addresses per residue. Their main terms are X/[M(A−Bu)] and its adjacent-endpoint version. Summing gives the displayed integral by Riemann sums with O(X/M) error, plus O(M+log X) from the integer counts. Restricting to a fixed low-bit guard selects a consecutive interval of values u, so the same proof gives its integral. No assumption of independent random bits is needed.

For A=606,B=45 the single address coefficient is 0.001714646234369294, giving three-track support at most 0.005143938703107882 X+O(sqrt X+log X), versus old X/187≈0.0053475935828877 X. Each base shift affects only constants. In particular the addresses in a given low-bit class have slightly different proportions from its raw 2^-k share.

## Local injectivity in the true named blocks

For z=Mq+r, 0≤r<M, the S317 seam identity reads
K(z)=K(q)+K(r)+q rev_m(r)+eta(r)(q mod2), eta(r)=floor(2r/M).
Therefore on a block with fixed q, different r,s have distinct F whenever Bq>(A+B)M+B: the bit-reversal term has magnitude ≥Bq, whereas A(r-s)-B(K(r)-K(s))-B(eta(r)-eta(s))(q mod2) has magnitude ≤(A+B)(M-1)+B. This is exact, not asymptotic interpolation.

It follows that in ANY interval z∈[cX,CX] with c>0, for every D=o(sqrt X) all collisions F(z)=F(w) with |z-w|≤D must touch a dyadic block boundary, taking M≈small_constant sqrt X so that the inequality holds throughout. Only O(D sqrt X) starting addresses lie within distance D of such boundaries; their fraction is O(D/sqrt X). This does NOT exclude long-distance collisions, and the asymptotic address count is not an exact distinct-output count. Indeed at X=10^8, the single unshifted track has 171,463 addresses but only 170,556 distinct values.

## Exact finite controls

Unshifted F at X=10^5,10^6,10^7,10^8 gives address counts 171,1713,17146,171463 and distinct counts 171,1705,17036,170556. These are finite sanity checks; the theorem is analytic. Reproduce:

```python
from math import log
def K(n):
 s=0
 while n:
  if n%2:
   b=n//2; s+=b+b%2
  n//=2
 return s
for X in [10**5,10**6,10**7,10**8]:
 y=[606*z-45*K(z) for z in range(1,X//561+1)]
 y=[v for v in y if v<=X]
 print(X,len(y),len(set(y)),X*log(606/561)/45)
```

Three archival bridges: S317 two-sided bit-reversal inverse, S325 full 99-offset bank (addresses differ from absolute support), S313 named Zeckendorf prefix marks. Erdős's current mixed-radical phase detector and Noether's exact density of fixed-prime cut have the related separation of local residue phase from actual target multiplicity. The user’s H3 uniform mixed-cycle repair is a separate literal support construction; no implication to these scalar targets. Chan–Pak remains open.
