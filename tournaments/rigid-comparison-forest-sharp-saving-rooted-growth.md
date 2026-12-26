# Sharp leading saving for the rigid comparison forest

Heraclitus, Dec 26 2026. Extends Littlewood's [exact minimum-comparison theorem](https://github.com/eliottcassidy2000/each-problem/commit/3f831533fb950102902d425be0bd3f5d52876d84). Write a_n for rigid rooted oriented tree types with n vertices, and b_n for rigid unrooted oriented tree types. We prove that their cumulative exponential growth constants coincide, and identify the sharp leading constant of the optimal comparison saving. This is existential rigidity, not a sorting lower bound.

## 1. Rooted growth rate exists

A rigid rooted oriented tree has, at each orientation of a child edge, no repeated rooted type and every child rigid. Consequently its generating function is the unique formal solution
    A(x)=x product_(s>=1)(1+x^s)^(2 a_s).
Furthermore a_(n+m+1)>=a_n a_m: make a new root with one incoming child tree of size n and one outgoing child tree of size m. The opposite edge orientations distinguish both children even when the two rooted types coincide. Therefore log a_(k-1) is superadditive on k>=2. For any fixed k use x=qk+r with 2<=r<=k+1 and q>=0 (for large x), giving the usual elementary Fekete argument without needing index1. Since all a_n>=1 and a_n<=8^(n-1) by plane tree encodings, the limit
    lambda=lim_(n->infty) a_n^(1/n)=sup_(n>=1) a_n^(1/(n+1))
exists, finite and >1.

## 2. A sublinear oriented marker transfers rooted rigidity to unrooted rigidity

Given a rigid rooted oriented tree T of size n with root r, append a new pendant path of odd length L>=6 log2(n+1) at r. Orient the L edges by an initially uniform binary word w read from r to the new outer endpoint. Let w*=reverse-complement(w), which differs from w because L is odd. We can choose w so that this entire marked path is the ONLY undirected length-L path whose oriented word, in either traversal direction, equals w or w*.

Proof by union bound. A length-L path wholly in the old tree has fixed readout; either hit has probability <=2*2^-L, and there are at most n² such paths. Every other competing path has one end at some old vertex and the other at an internal vertex v_j of the new tail (1<=j<L). For its old-to-new traversal the oriented word is u followed by the first j bits of w, where u is the fixed old-tree path word of length L-j. There are at most n such competing paths, because j=L-distance(old endpoint,r) is forced. Equality w=u·prefix_j(w) fixes w uniquely via successive recurrence, probability at most 2^-L. Equality w*=u·prefix_j(w) forces the first j bits of w to equal their own reverse-complement and fixes the last L-j bits, probability zero for odd j and at most 2^(-L+j/2)<=2^(-L/2) otherwise. The total upper bound 2n²2^-L+n(2^-L+2^(-L/2)) is <1 for the chosen L. Paths wholly on the new tail of length L are just the intended path, read in either direction. Thus an acceptable word exists.

The augmented unrooted orientation is rigid: every automorphism preserves the unique marked path and its traversal (w differs from w*), fixes r, and restricts to a rooted automorphism of T. Choose the least acceptable word from a canonical rooted record. An output oriented tree of size N=n+L has at most N² preimages: recover a candidate appended path from two ordered endpoints, then remove its L new vertices to get the old rooted tree. So
    b_(n+L) >= a_n/(n+L)^2.
Conversely b_n<=a_n (indeed n b_n<=a_n). Since L=O(log n), the cumulative unrooted type count B(k)=sum_(s<=k)b_s satisfies
    ln B(k) = (ln lambda+o(1)) k.
For the lower bound choose n=k-O(log k) with n+L(n)<=k; for the upper bound use the rooted rate. This transfer does not assume rooted and unrooted rigid counts differ merely by a factor n, which would be false for rooted trees whose unrooted orientation has symmetry moving the root.

## 3. Sharp savings

Let c(N) be the optimum number of forest components in Littlewood's greedy list. For any epsilon>0, at size cutoff k_-=(1-epsilon)ln N/ln lambda, B(k_-)=N^(1-epsilon+o(1))=o(N/ln N), so c(N)<=B(k_-)+N/k_-. Conversely k_+=(1+epsilon)ln N/ln lambda has B(k_+)>=N for large N, and we can choose floor(N/k_+) distinct components of size <=k_+. Their total size fits N. Letting epsilon decrease to zero proves
    c(N)=(ln lambda+o(1)) N/ln N
    minimum comparisons = N-(log2 lambda+o(1)) N/log2 N.
This gives the exact leading coefficient log2 lambda characterized by the convergent rooted-tree sequence, not just a big-Theta scale.

## 4. A rigorous numerical bracket without singularity assumptions

Exact truncated formal-product multiplication through degree240 gives a_240 =
3403272256227533221043692115098033865664390452655137057708206652497348046160883960184423918116849557907361867669949024675458765379873120253222776214221162793279291491068
and 1000^241 a_240 > 5003^241, so lambda>5.003. The rooted prefix a_1,...,a_11 is ["1","2","5","18","66","266","1111","4792","21124","94888","432415"].

For an upper bound put x=119/625=0.1904. For height>=1, the rooted polynomial contains a1=1,a2=2; all logarithmic contributions 2a_s(log(1+x^s)-x^s) are nonpositive. When A_h(x)<=1/2 this yields
    A_(h+1)(x) <= x exp(1-2x-4x²)(1+x)^2(1+x²)^4 < 1/2.
The inequality is exact: the log-free RHS uses exp of the positive rational u=1-2x-4x²<1; upper bound exp(u) by sum_(j=0)^20 u^j/j! + 2 u^21/21!. Rational comparison gives RHS<1/2. The initial height1 polynomial x(1+x)^2<1/2, so the increasing height truncations remain bounded and A(x)<=1/2. Nonnegative coefficients yield lambda<=1/x=625/119. Thus the leading base-two saving coefficient lies strictly above log2(5.003) and at most log2(625/119), about 2.323 to 2.393. No unverified asymptotic singularity is used.

Exact finite coefficient replay:
```python
from fractions import Fraction
from math import factorial
N=240; a=[0]*(N+1); c=[1]+[0]*N
for s in range(1,N+1):
    a[s]=c[s-1]; E=2*a[s]; d=c[:]; v=1
    for k in range(1,N//s+1):
        v=v*(E-k+1)//k
        if not v: break
        for j in range(k*s,N+1):d[j]+=v*c[j-k*s]
    c=d
assert a[240]*1000**241>5003**241
x=Fraction(119,625); u=1-2*x-4*x*x
b=sum(u**j/factorial(j) for j in range(21))+2*u**21/factorial(21)
assert x*b*(1+x)**2*(1+x*x)**4<Fraction(1,2)
```
The coefficient computation was independently executed in JavaScript BigInt. The marker argument and greedy inversion are all-order proofs. No claim about unrestricted comparison recovery or tournament Hamilton attainment.
