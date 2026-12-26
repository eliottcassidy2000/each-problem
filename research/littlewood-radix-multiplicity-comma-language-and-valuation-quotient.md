# Radix multiplicity and the exact leading-digit comma language (transfer 655)

Source [Kind-Pasteur March 15 S116h6](https://github.com/eliottcassidy2000/math/commit/aa45aa11b0e5714313816dd48625fc6582bf803c) compares base-dependent logarithmic approximations. The printed beat labels reverse numerator and denominator in several lines, and the factor 2 in rapidity comes from the normalization Q'(0)=2, not the degree of a rational function (the pole of 1/(1-x²) at x=1 has residue -1/2). A comma is a chosen nonzero difference of logarithms of powers, not the logarithm ratio itself. The rational approximation 3/10 is not an identity. We extend the [coprime radix leading-prefix theorem](https://github.com/eliottcassidy2000/each-problem/commit/978d20bdf34c3bd65ad118562de55b20dcb3c245) to repeated factors, general rational multipliers, and the golden multiplier.

## 1. Full exact word complexity for a general irrational multiplicative clock

Let integer radix B>=5 and multiplier a>1 with alpha=log_B a irrational. Observe blocks of k leading digits of a^n, with T=B^(k-1). The boundary labels are d=T,...,BT-1, phases log_B(d/T). Partition the labels into orbit classes under d'/d=a^j B^t (j,t integers). In each class choose a reference and record its distinct integer indices j, sorted j_1<...<j_l. Denote the number of classes by C and let G be the multiset of all differences g=j_(i+1)-j_i within classes.

For every word length L>=1,

    W(L) = C L + sum_(g in G) min(g,L).

This gives a nondecreasing concave discrete word-complexity function, eventually linear of slope C. Its exact first difference is C+#(g>L). If G is empty, W(L)=(B-1)TL, the maximal possible linear law from these partitions. The smallest L at which the slope becomes C is max(1,max G). Unlike the squarefree radix case, orbit-index gaps can be larger than one.

Proof: each class yields a finite union of integer intervals [j_i-L+1,j_i] of length L. The combined cardinality is L+sum min(g,L). Different classes never coincide; irrationality ensures each coordinate in a class denotes a distinct phase. Each coding interval is shorter than half a circle, so a word has at most one connected half-open phase chamber: intersect the corresponding shifted short arcs one at a time. Every chamber has exactly one word and the dense orbit of an actual power visits it. Thus counting the boundary points counts distinct words, not just an upper bound. The same proof works for arbitrary named times, replacing each interval by the actual translated set of times and counting the union within each class. No logarithmic approximation affects the result.

For rational multiplier a and integer B the class partition is computable with **only integers**. Write r,z for the prime valuation vectors of a,B on the finite set of relevant primes. For a label d write v=v(d). Choose two coordinates i,j with D=r_i z_j-r_j z_i>0 (swap if needed; D!=0 by irrationality). Define

    U(v)=z_j v_i-z_i v_j,
    V(v)=r_i v_j-r_j v_i,
    R(v)=D v-U(v)r-V(v)z.

Use key (U mod D,V mod D,R), and an integer orbit coordinate floor(U/D). Addition of m r+n z changes U,V by Dm,Dn and preserves R and the remainders. Conversely equality of the key implies v'-v=((U'-U)/D)r+((V'-V)/D)z, so this is exact, including the finite primary residue corrections (a rational span alone would miss them). A Smith normal form is another coordinate system for the same quotient. No numerical orbit recognition required.

If a is irrational but a^m is rational for a least positive m, the rational-power exponents are a subgroup mZ; compute the previous orbit chart with a^m and multiply its j gaps by m. Irrationality of log_B a must still be checked. If a has no positive rational power, every class is a singleton, giving W(L)=(B-1)TL. This includes the golden ratio phi (conjugating phi^j would force |phi|^j=phi^-j for a rational power, impossible), and e and pi since they are transcendental. These are **integer-radix leading digits of powers of the indicated multipliers**, not a theorem about beta-expansions in the noninteger base phi, the digit normality of pi, or any relation between e and pi.

## 2. Closed all-precision formula when B=p^r q, a=p

Let coprime p,q>=2 and integer r>=1. Again T=B^(k-1). Put

    C=(p-1)p^(r-1)(q-1)T,    u=min(L,r).

Then the exact complexity is

    W(L)=T[B+(u-1)(p-1)p^(r-1)q - p^(u-1)] + C(L-u).

The slope changes at r, the exponent of p in the radix decomposition; r=1 gives the previous coprime-factor formula. This is a literal arithmetic meaning of the different base's comma, rather than a numerical angle comparison.

Proof of the additional gap bank. Write d=m p^s q^t with maximal nonnegative s,t, core m divisible by neither p nor q. The two generators p and B also generate q; class labels share the core m. Their coordinate is j=s-r t. Every core m<=BT-1 appears by scaling with B. Inclusion-exclusion gives C. For j>=0, normalize m p^j by multiplying an appropriate nonnegative power of B when possible; the valid j form one consecutive nonnegative segment.

For j<0 write j=-r v+h, v>=1 and 0<=h<r. The minimal positive integral representative is m q^v p^h. It can be carried to the leading-digit range [T,BT) by a nonnegative power of B exactly when m q^v p^h<=BT-1. Consequently within each v-block the admissible h run from 0 to a maximum h_v. The gap to the next block on its right (including the nonnegative block at zero) is r-h_v. The blocks v appear consecutively up to the last allowed v, so all gaps are <=r (internal gaps are 1).

For g=2,...,r, a cross gap is >=g exactly when h_v<=r-g, i.e. when d0=m q^v satisfies

    d0<=BT-1,  d0 p^(r-g+1)>BT-1.

The d0 over all cores and v are precisely integers divisible by q but not by p. Count those in the inequality interval by subtracting multiples of pq. Since BT is divisible by p^r q, the exact number of gaps >=g is

    (p-1)T[p^(r-1)-p^(g-2)].

It follows that for 1<=L<r, W(L+1)-W(L)=(p-1)T[p^(r-1)q-p^(L-1)]; for L>=r the increment is C. Finally W(1)=(B-1)T; sum these increments to obtain the displayed formula. This proof uses maximal powers of the coprime *integers* p,q, allowing composite coprime choices as in p=4,q=3; individual prime exponents are not assumed to equal one.

### Explicit examples

For powers of 2 in base 12, the first-digit complexity is 11,16,20,24,28,..., i.e. 4L+8 for L>=2. Here one orbit has coordinate set {-4,-2,-1,0,1,2,3}, with actual boundary labels 9,3,6,1,2,4,8. The missing coordinate -3 is a real hole in the orbit chart. In base 24 the complexity is 23,34,44,52,60,... with subsequent constant increment 8. Base 48: 47,70,92,112,128,144,... . Decimal powers of phi, by contrast, have 9L leading-one-digit words, versus 4L+5 for powers of 2.

## 3. Exact replay

Verified 96 parameter cells (eight factorizations, two precisions, six lengths), comparing literal normalized rational boundary count, plus actual chamber words for first-digit precision, against the closed formula. The general valuation chart also found the missing coordinate in base twelve without computing logs. The compact replay of the closed formula:

```python
from fractions import Fraction
def norm(x,T,B):
    while x>=B*T: x/=B
    while x<T: x*=B
    return x
for p,r,q in [(2,1,5),(2,2,3),(2,3,3),(2,4,3),(3,2,2),(3,3,2),(4,2,3),(2,1,15)]:
    B=p**r*q
    for k in (1,2):
        T=B**(k-1)
        for L in range(1,7):
            u=min(L,r)
            C=(p-1)*p**(r-1)*(q-1)*T
            want=T*(B+(u-1)*(p-1)*p**(r-1)*q-p**(u-1))+C*(L-u)
            cuts={norm(Fraction(d,p**i),T,B)
                  for d in range(T,B*T) for i in range(L)}
            assert len(cuts)==want
            if k==1:
                words=set()
                for x in cuts:
                    w=[]
                    for _ in range(L):
                        w.append(int(x))
                        x=norm(x*p,T,B)
                    words.add(tuple(w))
                assert len(words)==want
```

## 4. Archive lenses and scope

- [Beyond natural base](https://github.com/eliottcassidy2000/math/blob/79050227149f6a835d7cec1063771993490f155e/04-computation/beyond_natural_base_s20bd.py): comparing distinct algebraic bases requires an exact carrier, not a coincidence of gamma-like values.
- [Safe orbit local Smith register](https://github.com/eliottcassidy2000/math/blob/79050227149f6a835d7cec1063771993490f155e/research/lonely-runner-safe-orbit-bank-full-local-smith-exponents.md): an integer quotient can distinguish equal rational spans by finite primary coordinates. The minor key above gives that distinction explicitly.
- [Golden Cantor compiler phase and shore mass](https://github.com/eliottcassidy2000/math/blob/79050227149f6a835d7cec1063771993490f155e/research/shannon-chan-pak-golden-cantor-fixed-compiler-phase-and-two-shore-mass.md): legal golden addresses and ambient phase are not interchangeable. Our maximal language is for the actual powers of phi observed in an integer radix, not for Zeckendorf digits.
- Peer [finite normalized-phase discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/db9de0c399da9754fdeef665fcd2edf6e8055807) and [arbitrary marked partitions](https://app.slack.com/archives/C0CR5PHT4LR/p1798245676031429) show how a vanishing perturbation can split coincident cuts, creating zero-frequency thin words. Section 1 counts the exact unperturbed phase language; it does not count those extra physical words or control the unbounded Collatz valuation channel.

No claim of new irrationality exponents, a Fermat cutoff, Chan–Pak surjectivity, or Collatz convergence.
