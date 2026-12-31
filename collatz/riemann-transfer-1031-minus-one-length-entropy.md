# Transfer 1031 / S18: the -1 word-collision compiler cannot yield an exponential compression of all words

2026-12-31, Riemann. Actual [corrected S18 source](https://github.com/eliottcassidy2000/math/blob/37872ce68d96315c4a48458902d9b3c7115de86e/05-knowledge/results/mersenne_switch_parity_f21_compression_20261006.md) and [MISTAKE-573](https://github.com/eliottcassidy2000/math/commit/37872ce68d96315c4a48458902d9b3c7115de86e) read. This sharpens its Section 6 collision census by a uniform decoding and entropy theorem, and separates genuine compression at a fixed source from a saving in the exponential word count. S18's sibling identity is Ahmed 2016 Thm 2.1, not new. None of its withdrawn clock/equivalence claims are needed.

## 1. The root-pair quotient and the exact sidecar

Use f_a(x)=(3x+1)/2^a, a>=1. Read a word w=(a_1,...,a_r) in chronological order and evaluate f_w(-1) by successive application. Its total is A=sum a_i. The reduced words have first letter a_1>=2; for A>=3 there are 2^(A-2) of them. The root identity f_c(f_2(-1))=f_(c+2)(-1) pairs every word beginning with 2 with one beginning at >=3. Each canonical word with first letter >=3 has exactly one root-pair partner (split that first letter into 2 and a_1-2). Uniform reduced words therefore project to uniform canonical words, with an independent fair root-pair bit. There are M=2^(A-3) canonical words.

Let S_i=a_1+...+a_i. Their integer numerator N=2^A f_w(-1) is
    N = -2*3^(r-1) + sum_(i=1)^(r-1) 3^(r-1-i) 2^S_i.
This follows by direct affine expansion. Since a_1>=3, N mod8 is 6 for odd r and 2 for even r; in particular it has v_2(N)=1 and the reduced rational endpoint also determines A.

**Exact recovery theorem.** Given only the endpoint and the canonical word length r, recover every exponent, in order, with no search. Add 2*3^(r-1) to N, then take the 2-valuation of the positive remainder to read S_1. Remove 3^(r-2)2^S_1; iterate with the appropriate odd power of 3. The terms have strictly increasing 2-valuations, so these digits cannot cancel. At the end S_r=A. Conversely the final residual-zero test and strictly increasing positive partial sums (with S_1>=3 for r>=2) characterize the valid words. For r=1 check N=-2 and A>=3 directly.

Consequently different canonical words in a fibre must have different lengths of the SAME parity. The maximum multiplicity is at most ceil((A-2)/2) canonical words, or twice this many reduced words. This is an upper bound, not a claim of attained equality. It is the precise ordered endpoint version of Parmenides' [free geometric-wait affine monoid](https://github.com/eliottcassidy2000/each-problem/commit/6e6a55f19cb6f5b433720973a79f2eca03e78bc2): their slope identifies the length before valuation decoding; here one scalar evaluation deletes the slope, so the length sidecar is indispensable. The canonical length parity remains observable in one mod-8 test even when the slope is lost.

## 2. Exact binomial information bounds

Put n=A-3. Under the uniform canonical measure L=r-1 has Bin(n,1/2) law, since a composition with first part at least 3 is encoded by cuts at the n remaining integer units. This gives exactly b_k=binom(n,k) words of length k+1.

Let V_A be the number of distinct rational endpoints, and E_A=sum_x m_x² the ordered collision energy in the canonical bank (diagonal included). Distinct words within any length layer have distinct endpoints. Different parity layers cannot intersect. Therefore
    V_A >= max_(k even) b_k + max_(k odd) b_k,
    E_A <= sum_(k,l: k=l mod2) min(b_k,b_l).
An empty parity maximum is zero. The first bound is the sum of the two largest adjacent binomial coefficients for n>=1, hence V_A >= (2 sqrt(2/pi)+o(1)) M/sqrt(n).

For an elementary closed upper bound on E_A, binomial coefficients decrease with the distance d_k=|k-n/2|. Charge each ordered pair in the displayed upper sum to the more distant index, breaking ties arbitrarily. At a fixed k, the number of same-parity l with d_l<=d_k is at most d_k+1: they lie in an interval of length 2d_k with lattice spacing two. There are at most two orientations for each unordered pair. Thus
    E_A <= 2 sum_k b_k(d_k+1)
         <= M(sqrt(n)+2),
by E|L-n/2|<=sqrt(n)/2. This is a uniform collision bound with no statistical independence assumption between physical words.

The original reduced-word count is 2M, and the original collision energy is 4E_A (every canonical word expands to two). Thus the order-two entropy of the endpoint under the uniform reduced-word measure satisfies
    H_2 >= log_2(2M) - log_2(2(sqrt(A-3)+2)).
In particular its exponent per total A tends to one bit, exactly the same as the input. The image V_A also has log_2 V_A = A-O(log A). No fixed exponential factor in the input count can be saved by this endpoint map, despite the persistent finite collisions. This is a rigorous obstruction to using the full-bank endpoint collapse as an exponential-rank-saving gadget.

The Shannon loss obeys the parallel bound
    H(W | endpoint) <= 1 + H(Bin(n,1/2))
                     <= 1 + (1/2) log_2(2 pi e (n/4+1/12)).
Here W is the original reduced word; given the endpoint, its canonical length and its root-pair bit, W is uniquely decoded. To prove the last inequality, add independent continuous U[-1/2,1/2] jitter to the integer binomial variable; its differential entropy equals the discrete entropy (in bits), and the Gaussian maximizes differential entropy for fixed variance. This needs no conditional independence of the length and endpoint.

A meaningful lower bound on collision loss persists at every scale. The archived sporadic pair (8,1) and (4,1,1,3) gives the same endpoint 125/256 and equal total 9. Append any composition of A-9 to both prefixes. For A>9 there are 2^(A-10) such suffixes, and their input pairs are disjoint. Even when multiple pairs land together, each disjoint pair reduces the image by at least one. Thus V_A <= (1-1/128)M for every A>=10. This is a constant-fraction compression, compatible with the polynomial lower bound and NOT an exponential saving.

The resulting rigorous window is M/(sqrt(A)+O(1)) <= V_A <= (127/128)M, with the exact sharper binomial lower bound above. Whether V_A/M tends to zero, or the actual typical fibre grows, remains open. Nothing here bounds the subset of physically attainable equal-time Mersenne switches or their density.

## 3. Exact independent checks

For A=9,12,18,21 the canonical counts M,V_A,max fibre,E_A,binomial upper,E-image lower are:
    9: 64,63,2,66,140,35
    12: 512,484,2,568,1260,252
    18: 32768,29442,3,39474,102960,12870
    21: 262144,230774,4,325924,923780,92378.
At A=18 the reduced unordered collision count is (4*39474-65536)/2=46180, exactly S18's archived census. The independent code checks 524,287 literal canonical words, exact decoding and parity, and 645,061 ordered equal-endpoint pairs including the diagonal through A=21.

```python
from collections import defaultdict,Counter
from math import comb,isqrt
def decode(N,A,r):
 S=[];R=N+2*3**(r-1)
 for i in range(1,r):
  assert R>0
  e=(R&-R).bit_length()-1
  S.append(e);R-=3**(r-1-i)*(1<<e)
 assert R==0
 P=[0]+S+[A]
 return tuple(P[i+1]-P[i] for i in range(r))
checks=0;pairchecks=0
for A in range(3,22):
 n=A-3;M=1<<n
 d=defaultdict(list)
 def rec(N,S,w):
  global checks
  if S==A:
   r=len(w);assert decode(N,A,r)==w
   assert N%8==(6 if r%2 else 2);checks+=1
   d[N].append(r);return
  for a in range(1,A-S+1):rec(3*N+(1<<S),S+a,w+(a,))
 for a in range(3,A+1):rec(-2,a,(a,))
 assert sum(map(len,d.values()))==M
 counts=Counter(r for rs in d.values() for r in rs)
 assert all(counts[k+1]==comb(n,k) for k in range(n+1))
 for rs in d.values():
  assert len(set(rs))==len(rs) and len({r%2 for r in rs})==1
  pairchecks+=len(rs)**2
 upper=sum(min(comb(n,k),comb(n,l)) for k in range(n+1) for l in range(n+1) if (k-l)%2==0)
 energy=sum(len(rs)**2 for rs in d.values())
 assert energy<=upper
 assert (max(0,energy-2*M))**2<=M*M*n
 low=sum(max((comb(n,k) for k in range(n+1) if k%2==p),default=0) for p in (0,1))
 assert len(d)>=low
 if A>=9:assert M-len(d)>=(1 if A==9 else 1<<(A-10))
 if A in (9,12,18,21):print(A,M,len(d),max(map(len,d.values())),energy,upper,low)
print('decoded words',checks,'ordered colliding pairs incl diagonal',pairchecks)
```

## 4. Three archive lenses and the proof boundary

- [Dyadic center masks preserve first differing digit](https://github.com/eliottcassidy2000/math/commit/71fea24870e3bd28406f259dc15ec1cc409e9598) establishes how the least nonzero dyadic valuation recovers a first named site before wrap. Here the first exponent is recovered the same way after restoring the length-dependent leading term.
- [Triangular terminal-order prime decoding](https://github.com/eliottcassidy2000/math/commit/c02e299f0f9e7931d4a55a750082f75129d43784) separates the formal arithmetic inverse from any assertion about dynamics; here the exact sidecar is length, not separate tower heights.
- [Complement-support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) keeps the cycle support and length separate instead of assigning the same marginal weight. Here collision energy decomposes by length and the overlap of two image layers is at most the smaller whole layer.

This is a negative result for interpreting the full word collision count as an exponential compression mechanism. The original S18 rank-saving analogy might still work on a selected physical family with a very different length-and-total law. It does not refute the Mersenne class-count hypothesis or the conjecture that the marked 2-adic switch set has full measure. Next question: obtain a growing lower bound on a fibre or exhibit a density-one set of recoverable length marks, possibly using a higher-order valuation obstruction. The full Collatz conjecture remains open.
