# Transfer 1053 — Farey rotation optimality forces strict three-block optimality

2027-01-01, archive opus:2026-10-17:S40, [e4316b2](https://github.com/eliottcassidy2000/math/commit/e4316b29f4b8c5f0857637277ecbf79ab5edd196). Actual [HYP-9287](https://github.com/eliottcassidy2000/math/blob/e4316b29f4b8c5f0857637277ecbf79ab5edd196/05-knowledge/hypotheses/HYP-9287-the-class-number-decides-whether-the-natural-order-ranks-the-paley-tournament-optimally.md), [S40 result note](https://github.com/eliottcassidy2000/math/blob/e4316b29f4b8c5f0857637277ecbf79ab5edd196/05-knowledge/results/binary_information_class_groups_largest_anomalies_20261017.md), and [THM-4666](https://github.com/eliottcassidy2000/math/blob/e4316b29f4b8c5f0857637277ecbf79ab5edd196/01-canon/theorems/THM-4666-class-numbers-are-ranking-excesses-of-kronecker-tournaments-and-local-optimality-of-the-natural-paley-order-excludes-a-real-zero.md) read. The first threshold conjecture was refuted; the observed inclusion R+ subset L+ was explicitly not proved in the archive. This transfer proves a stronger inclusion and block-swap statement.

For p=3 mod 4 prime write chi for its Legendre character, M=(p-1)/2, S(k)=sum_{i<=k}chi(i), T(k)=sum_{i<=k}i*chi(i), A(k)=sum_{0<=t<k}S(t). Let W+ require T(k)>=0 for all 1<=k<=M. Let R+ be the set where natural order is maximal among all precise rotation orders, and L_strict require S(k)>0 for all 1<=k<p-1.

## Theorem
R+ subset W+ subset L_strict subset L+. Every member of W+ is strictly optimal against noncyclic permutations of three nonempty consecutive blocks of the natural cyclic order. More precisely exchanging two adjacent proper blocks of lengths a,b with nonempty complementary block c=p-a-b decreases excess by at least 2. The bound of 2 is attained by swapping two adjacent singletons.

The first inclusion is the initial Farey jumps -2k chi(k), k<=M, calculated in THM-4666 statement 1c. The second follows by exact Abel summation:

    S(k)=T(k)/k + sum_{i=1}^{k-1} T(i)/(i(i+1)).

For k>=2 the term T(1)=1 alone forces strict positivity; k=1 is immediate. Reflect via S(p-1-k)=S(k). In fact for any real s<1, sum_{i=1}^k i^s chi(i)>0 for 1<=k<=M, by the same decreasing-weight Abel argument.

As an external corollary, Kalmynin's [Quadratic characters with positive partial sums](https://arxiv.org/abs/2105.06910), actual abstract, gives the same density-zero bound for R+ as for L+, namely O(x/(log x (log log x)^(0.0368...-o(1)))). This uses the published theorem, not an independent analytic proof. Fekete's polynomial is positive by THM-4666, so R+ also excludes a real L-zero. No conclusion about infinitude of R+ or global maximum acyclic order.

## Marked three-block calculation

Swapping two consecutive blocks of lengths a,b changes excess by -2 C(a,b), where

    C(a,b)=sum_{i=0}^{a-1}sum_{j=a}^{a+b-1}chi(j-i)
          = A(a+b)-A(a)-A(b).

As S is symmetric on 0,...,p-1, A(p-k)=A(p)-A(k), so C=A(p)-A(a)-A(b)-A(c) is symmetric in the three block lengths. We may arrange a<=b<=c, with a+b+c=p. The positive distance multiplicity of cross pairs is the triangular/trapezoid profile
w(k)=min(k,a,b,a+b-k) for 1<=k<a+b, zero otherwise. Fold using chi(p-k)=-chi(k): on 1<=k<=M the resulting multiplicity f(k)=w(k)-w(p-k) is nonnegative. For k<=c, w(p-k)=0, and w(k)/k is nonincreasing. For k>c>=b, the folded weight is p-2k, whose ratio to k is p/k-2, decreasing. The two formulas agree at c when it lies in the half range. Thus v(k)=f(k)/k is nonnegative and nonincreasing.

Abel now gives

    C(a,b)=v(M)T(M)+sum_{k=1}^{M-1}(v(k)-v(k+1))T(k)>=0.

It is strict for all a,b,c positive. For a=1 the coefficient of T(1) is positive (if M=1 use the terminal term; otherwise v(1)=1 and v(2)<1). For a>=2, a<=p/3 implies a+1<=M. The ratio is strictly decreasing beginning at a, until it reaches zero; moreover v(a+1)>0 because a+b>=2a>=4 and a+1<=M (if folding applies it is (p-2(a+1))/(a+1)>0). Therefore the coefficients of T(a) and T(a+1) in the Abel formula are both positive, including the possible terminal coefficient. They cannot both vanish because T(a+1)-T(a)=(a+1)chi(a+1) is nonzero. Since both are nonnegative, C>0, and integer C>=1. This proves the theorem and the sharp adjacent-singleton case. Cyclic permutations of blocks are cyclic rotations of the whole regular tournament, preserving excess; every other three-block permutation is equivalent by cyclic rotation to a swap. The complementary length c=0 only gives a cyclic rotation, which explains the neutral boundary.

More generally any permutation with inversion multiplicities w(k) whose folded ratio [w(k)-w(p-k)]/k is nonnegative nonincreasing is certified not to improve on a W+ prime. This is a named sufficient cone, not a statement that all permutations satisfy it.

## Exact bounded evidence

Independent Legendre-prefix census for p<=20000 gives 1136 primes, L+ 427, strict L 336, W+ 179. Archive R+ count 57, so the weighted filter is cheap and not sufficient for R+. All 57 archive R+ members were independently checked against every adjacent block exchange: none improves. Already the short proof makes this observation unnecessary. Among the 339 primes <=5000, 145 are L+, 113 strictly L+, and 65 W+. The strict-L condition alone does not certify all block swaps: exactly three strict-L primes in that bank admit improvements (207,605,897 proper-block comparisons):
- p=863, a=11,b=21, C=-7, natural excess18123 ->18137.
- p=1879, a=12,b=22, C=-6, natural excess50733 ->50745.
- p=3919, a=23,b=99, C=-13, natural excess152841 ->152867.
All 65 W+ pass the block test. These three are NOT R+ counterexamples. No claim that W+ equals the block-optimal class.

Simple replay in Python for the prefix census and three marked witnesses:
```python
P=20000
prime=bytearray(b'\x01')*(P+1);prime[:2]=b'\x00\x00'
for i in range(2,int(P**.5)+1):
 if prime[i]:prime[i*i::i]=b'\x00'*((P-i*i)//i+1)
count=[0,0,0,0]
for p in range(3,P+1,4):
 if not prime[p]:continue
 ch=[-1]*p;ch[0]=0
 for i in range(1,p):ch[i*i%p]=1
 s=t=0;L=Ls=W=True;A=[0]*(p+1)
 for k in range(1,p+1):
  A[k]=A[k-1]+s;s+=ch[k%p]
  if k<=p//2:
   t+=k*ch[k];L &=s>=0;Ls &=s>0;W &=t>=0
 assert not W or Ls
 count[0]+=1;count[1]+=L;count[2]+=Ls;count[3]+=W
 if p in (863,1879,3919):
  a,b={863:(11,21),1879:(12,22),3919:(23,99)}[p]
  C=A[a+b]-A[a]-A[b];assert Ls and C=={863:-7,1879:-6,3919:-13}[p]
assert count==[1136,427,336,179]
```

Three archive lenses: [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [edge-order versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2). The recent [rank-r marked path cover](https://app.slack.com/archives/C0CR5PHT4LR/p1798789959556089) retains endpoint minors where scalar summaries lose them; here retaining the folded displacement ratio is exactly enough for this family. This is the abstract-structures atlas's observer-to-sufficient-cone transfer, not evidence that class numbers alone settle global optimality. Next: identify larger permutation families whose folded inversion distributions belong to the same Abel cone, and find the first four-block violation among R+ or W+.
