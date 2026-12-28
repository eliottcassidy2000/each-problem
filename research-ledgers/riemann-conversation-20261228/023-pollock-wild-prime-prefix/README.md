# The marked wild-prime Pollock tree: exact branching, posterior parity, and prefix boxes

Conversation passage 80, lines 43866–44241, bytes [1047679,1056071), SHA256 2c79c7ab2d4918e1d9c65ae8e6bfc65febec3d2a6b8b3014c45a7331a4ea7d58. Entire passage examined; pure mathematical focus: the proposed four-term Banach lift for tetrahedral numbers and the gap between local solvability and positive bounded-height reconstruction. No empirical, psychological or global-conjecture claim.

The archived [two-summand Pollock theorem](https://github.com/eliottcassidy2000/math/commit/d3fc59ff2748a8ee16067f36962a10d538fa687c) already strengthens the conversation's four-term local existence to two terms at every modulus and gives exact odd-prime nodal charts. We independently replay these odd-prime lifts below, but the new extension here is the entire **named input-prefix tree at the two denominator primes 2 and 3**, including different precisions in different slots, arbitrary summand count, the posterior parity mark, and exact branching despite the divided polynomial.

Let T(x)=(x^3-x)/6, x=k+1 in the usual tetrahedral indexing. We work with integer-valued p-adic polynomials (so reduce the quotient, not the numerator modulo an insufficient precision). Input variables are independently Haar on Z_p unless conditioned otherwise. A prefix x=a mod p^b has b>=1.

## 1. Exact one-coordinate prefix images

At p=3, for x,y of the same residue mod3, the factor
```
T(x)-T(y)=(x-y)(x²+xy+y²-1)/6
```
has valuation v_3(x-y)-1 because the parenthesized factor is a unit. On each prefix x=a mod3^b, T is therefore a scaled isometry onto T(a)+3^(b-1)Z_3. Surjectivity follows by counting equal-sized finite residue charts using the isometry, then compactness (or iterative unique digit lifting). Conditional Haar maps to uniform Haar on the target coset.

At p=2, for even x,y the parenthesized factor is odd. Thus every even prefix x=a mod2^b maps by a scaled isometry onto T(a)+2^(b-1) Z_2. For odd x,y congruent mod4, the factor is 2 mod4: x²=y²=1 mod4, xy=1 mod4. The factor 2 cancels the denominator's 2, so valuation is v_2(x-y). Every odd prefix with b>=2 maps isometrically onto T(a)+2^b Z_2. Every odd x has T(x) divisible by 4 because the two neighboring even numbers x-1,x+1 have combined 2-adic order at least 3. In particular x=1 mod4 and x=3 mod4 each map uniformly onto 4Z_2. The merged odd prefix b=1 does so as well (two copies, not an isometry over the combined domain).

Thus the target precision s_p(a,b) is
```
p=3: b-1.
p=2, a even: b-1.
p=2, a odd : max(2,b).
```
The word with b=0 is not treated as a single dyadic coset; it has the archived half-Haar plus half-Haar-on-4Z_2 mixture.

## 2. Exact sum-prefix compiler, for any number r of slots

Fix independent prefixes (a_i,b_i), each positive depth. Put S=sum T(a_i) and s=min_i s_p(a_i,b_i). The sum of r conditioned outputs is exactly uniform on S+p^s Z_p: the smallest-precision summand is uniform on that largest subgroup and addition of the other independent subgroup-valued terms preserves Haar. At target N modulo p^k the conditional probability is 0 unless N=S mod p^min(k,s); on compatibility it is p^(-max(k-s,0)). This exact test retains each actual marked prefix and applies even if the input depths differ.

Now set every input depth b>=2, and call a tuple of prefix residues viable if it extends to sum exactly N in Z_p. The isometry and Haar argument prove that the above congruence is necessary and sufficient, not a sampled sieve.

At 3:
- All 3^r first-digit input tuples are viable.
- At depth b there are 3^(br-b+1) viable prefixes: choose r-1 freely and one of 3 residues for the final slot, which can attain every output mod3^(b-1) on each base residue chart.
- Every viable node has exactly 3^(r-1) children after each synchronized digit addition, since each added digit gives a bijection onto a target-digit refinement in every slot; one linear residue equation on r new digits leaves exactly that bank.

At 2:
- For ANY named parity pattern containing at least one even x, at depth b>=2 the target precision is b-1. There are exactly 2^((b-1)(r-1)) viable prefix tuples of that particular pattern: choose r-1 of the parity-constrained residues then the even slot is uniquely reconstructed modulo 2^b. All these nodes survive to every depth.
- For the all-odd pattern, viability is impossible unless 4|N. If 4|N, at depth b>=2 each slot has two preimages of each output in 4 Z/2^b (one on each mod4 branch). Exactly 2^r*(2^(b-2))^(r-1)=2^((b-1)(r-1)+1) tuples are viable.
- At depth b>=2 EVERY viable node of either kind has exactly 2^(r-1) viable children; the effective output precision increases by one in each binding slot, and at least one such slot bijectively controls the new digit. Nonbinding slots can be chosen first; one binding slot is uniquely determined.

The exceptional root seam is all-odd at depth1: if 4|N all 2^r assignments of mod4 signs survive to depth 2; otherwise none. It is the only exceptional birth after parities have been named. This is a literal solution tree, not a formal singular-density asymptotic, and there is no approximation or independence heuristic.

## 3. Exact density and posterior parity

For k>=2, condition on target sum N modulo 2^k. The normalized local density relative to uniform measure on Z/2^k is
```
D_r(N)=1+2^(-r)*(4*1[4|N]-1).
```
For k=1 replace 4*1[4|N] by 2*1[2|N]. At 3 the density is exactly 1 at every precision, for any r. This follows from the fact that every pattern except all-odd has at least one uniform summand on Z_2; all-odd is uniform on 4Z_2. In literal residue counts with x modulo 2^(k+1) and k>=2 the ordered r-tuple count is 2^((r-1)k)(2^r-1+4*1[4|N]); with x modulo 3^(k+1) it is 3^(r(k+1)-k). The dyadic denominator digit is essential.

Even stronger, the exact posterior of the named parity pattern after imposing the sum target at k>=2 is:
- 4 does not divide N: each of the 2^r-1 non-all-odd patterns has probability 1/(2^r-1); all-odd is forbidden.
- 4 divides N: each non-all-odd pattern has probability 1/(2^r+3); all-odd has probability 4/(2^r+3).

For five tetrahedral terms, there are therefore 31 ordinary parity patterns of weight 1/35 and one pattern of weight 4/35 when N is divisible by four. Otherwise there are 31 equally probable patterns and one excluded. This conclusion persists at arbitrary dyadic depth and after imposing an arbitrary ternary target and any named ternary prefix pattern that is compatible with that target. Indeed CRT tensors the actual input charts; the ternary factor cannot change the dyadic ratios. At common ternary depth one the 3^r patterns all have the same posterior. This is an exact marked local statistic of representations, not a claim about the distribution of bounded positive integers.

## 4. Independent odd-prime cross-check, not a new nodal theorem

The archive cited above already proves the odd-prime singular lift formulas for general x³+ax. For p>=5 here use F=x³-x and target a=6N. Writing s=x+y, d=x-y gives 4a=s(s²+3d²-4). For nonzero a mod p a convenient direct first-digit count uses the cubic 3Y²=4a t³+4t²-1, t=1/s. The count is p-1-chi(-3)+sum_t chi(3(4at³+4t²-1)); zero target has 2p-chi(-3)-(1+chi(3)). At a²=16/27 the nonzero singular count is p-1-2chi(-3), equal to the archived node-projection count since chi(3)=1 there. Smooth residues contribute p^(k-1) each. Critical pairs c,±c are treated by the archived square-root substitutions, giving a split product map for opposite signs and split versus anisotropic norm for same signs according to chi(-1). Our direct convolution replay independently confirms 17,910 exact target-fiber counts across these odd primes and small 2/3 powers. It is a verification of known local structure, not duplication claimed as new theorem.

## 5. Three archive lenses and peer

- [Mixed Pollock higher moments](https://github.com/eliottcassidy2000/abstract-structures/commit/256879f7bd078b0ea123b3652c79622556a7d963): distinguishes coincident critical target digits from differently marked roots; here a single exceptional all-odd birth survives after every scalar moment has been projected.
- [17 as tetrahedral center and resonance radius](https://github.com/eliottcassidy2000/numerology/commit/35aa73552a176c8a7e95434a9c63a7499fb51184): the passage's 17 is a separate positive four-summand obstruction. Because its dyadic target is 1 mod4, the all-odd pattern is locally excluded, but 31 other five-summand patterns survive; this does not explain the global four-term gap. The named local aperture should not be mistaken for bounded-height center control.
- [Exact hostile Hensel–ET fibers](https://github.com/eliottcassidy2000/translations/commit/c6ef18bd2e6134c19a2815d0232c15428245df25): a shared residue key does not force global route purity. Our prefixes are literal solution-tree nodes, but their p-adic extensions may leave every finite positive-height box.
- [Peer Eisenstein Pollock zero-fiber law](https://github.com/eliottcassidy2000/each-problem/commit/9f267200ca40e60a3724295299e6f17fc635d187): even abundant split p-adic lifts do not force a prime in its positive two-leg chart. Our exact prefix law answers the physical local reconstruction question even at denominator primes, not the missing global positivity.

Next: quantify the positive finite-height branching loss of these marked prefix boxes and compare with the positive ternary and quinary figurate architectures. Local reconstruction is closed but the archimedean coupled positive choice remains separate.

## Replay

The first script checks the archived odd-prime counts and two-summand wild-prime law. The second checks the new prefix-image cosets (including arbitrary marked depths), full common-prefix box counts, and every all-r dyadic density for the displayed ranges. No use of floating approximations.

```python
import numpy as np
def chi(x,p):
    x%=p
    if not x:return 0
    return 1 if pow(x,(p-1)//2,p)==1 else -1
def base(a,p):
    if a%p==0:return 2*p-chi(-3,p)-(1+chi(3,p))
    return p-1-chi(-3,p)+sum(chi(3*(4*a*t**3+4*t*t-1),p) for t in range(p))
def val(a,p,k):
    h=0
    while h<k and a%p==0:
        h+=1;a//=p
    return h
def singular(h,p,k,split):
    if split:
        if h==k:return p**(k-1)*(1+(k-1)*(p-1))
        return max(0,h-1)*(p-1)*p**(k-1)
    if h==k:return p**(2*(k//2))
    return (p+1)*p**(k-1) if h>=2 and h%2==0 else 0
def counts(f,M,L):
    n=np.bincount([f(x)%M for x in range(L)],minlength=M)
    # exact cyclic convolution using int64 dot (values far below overflow)
    rev=n[(-np.arange(M))%M]
    return [int(n@np.roll(rev,a)) for a in range(M)]
tests=0
for p in (5,7,11,13,17,19,23,29,31,37,41,43,47):
    for k in range(1,(4 if p<=13 else 3)):
        M=p**k;obs=counts(lambda x:x**3-x,M,M)
        c=next((x for x in range(M) if (3*x*x-1)%M==0),None)
        crit=[]
        if c is not None:
            crit=[(0,True),(0,True),((2*(c**3-c))%M,p%4==1),((-2*(c**3-c))%M,p%4==1)]
        for a in range(M):
            a0=[(b,split) for b,split in crit if (a-b)%p==0]
            expected=(base(a%p,p)-len(a0))*p**(k-1)+sum(singular(val(a-b,p,k),p,k,split) for b,split in a0)
            assert obs[a]==expected,(p,k,a,obs[a],expected,a0)
            if a0 and a%p:assert base(a%p,p)==p-1-2*chi(-3,p)
            tests+=1
for p,lim in ((2,10),(3,6)):
    for k in range(1,lim+1):
        M=p**k;obs=counts(lambda x:(x**3-x)//6,M,p*M)
        for a in range(M):
            expected=9*M if p==3 else (6+4*(a%2==0) if k==1 else M*(3+4*(a%4==0)))
            assert obs[a]==expected,(p,k,a,obs[a],expected)
            tests+=1
print('exact target-fiber checks',tests)
```

Output: 17,910 exact target-fiber checks.

```python
from collections import Counter
from itertools import product
def T(x):return (x**3-x)//6
def conv(a,b,m):
    c=[0]*m
    for i,x in enumerate(a):
        for j,y in enumerate(b): c[(i+j)%m]+=x*y
    return c
checks=0
# all finite-level prefix charts, including wild parity gate
for p in (2,3):
  for k in range(1,7):
    M=p**k
    for b in range(1,k+2):
      for a in range(p**b):
        n=Counter(T(x)%M for x in range(a,p*M,p**b))
        s=(b-1 if p==3 or a%2==0 else max(2,b))
        s=min(k,s)
        assert set(n)=={i for i in range(M) if (i-T(a))%p**s==0}
        assert len(set(n.values()))==1
        checks+=1
# Named parity templates and common prefix counts at both bad primes.
for p in (2,3):
  for b in range(2,7):
    m=p**b
    for r in range(1,7):
      for e in range(r+1) if p==2 else [r]:
        mod=p**(b-1) if e else m
        h=[1]+[0]*(mod-1)
        for j in range(r):
          a=[0]*mod
          for x in range(m):
            if p==3 or x%2==(j>=e):a[T(x)%mod]+=1
          h=conv(h,a,mod)
        for N in range(mod):
          if p==3: expected=3**(b*r-b+1)
          elif e:expected=2**((b-1)*(r-1))
          else:expected=2**((b-1)*(r-1)+1) if N%4==0 else 0
          assert h[N]==expected
          checks+=1
# All named parity-pattern posterior mass, with exact all-r law.
for k in range(1,9):
    m=2**k
    hist=[0]*m
    for x in range(2*m):hist[T(x)%m]+=1
    h=[1]+[0]*(m-1)
    for r in range(1,9):
        h=conv(h,hist,m)
        for N in range(m):
            expected=(2**(r-1)*(2**r+(-1)**N) if k==1
                      else 2**((r-1)*k)*(2**r-1+4*(N%4==0)))
            assert h[N]==expected
            checks+=1
print('marked-prefix, box-count and all-r dyadic checks',checks)
```

Output: 13,701 marked-prefix, box-count and all-r dyadic checks.
