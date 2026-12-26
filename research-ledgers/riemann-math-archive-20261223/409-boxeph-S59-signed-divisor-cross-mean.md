# Transfer 409 — exact signed divisor frame means: opposite pricing can be a net credit

Sources: [Boxeph S59](https://github.com/eliottcassidy2000/math/commit/79fad6094af1ed4d17faff3551e27ede4c8ec9cb), [owner baseline LEM-030](https://github.com/eliottcassidy2000/math/blob/79fad6094af1ed4d17faff3551e27ede4c8ec9cb/01-canon/theorems/LEM-030-owner-imbalance-baseline.md), [THM-892 invariant mean](https://github.com/eliottcassidy2000/math/blob/79fad6094af1ed4d17faff3551e27ede4c8ec9cb/01-canon/theorems/THM-892-invariant-mean-qs-closed-form.md), [literal section endpoint and smallest-owner convention](https://github.com/eliottcassidy2000/math/blob/79fad6094af1ed4d17faff3551e27ede4c8ec9cb/04-computation/lrc14_hyp6994_resonance_test_boxeph_S25.py). S59 correctly refuted inverse symmetry and the baseline cap, and measured three negative frame means. The sign of the net price is NOT universal, even with literal seven-runner section endpoints: exact rational unit-average arithmetic yields positive, negative and zero examples. Negation symmetry survives.

## 1. Kernel accounting: retain the omitted finite-grid zero mode

Let P>=2; the endpoint marks are (p_i,eps_i,owner_i) on Z_P, sum eps_i=0. Put S_e(n)=sum_(i:owner_i=e) eps_i exp(2pi i n p_i/P), sigma_e=S_e(0). In the THM-892 normalization,
```
Q(w)= (pi^2/P^2) sum_(n!=0) csc²(pi n/P) |sum_e S_e(nw)|².
D_e(w)= (pi^2/P^2) sum_(n!=0) csc²(pi n/P) |S_e(nw)|².
cross(w)=Q(w)-sum_e D_e(w).
```
The signs and the n=0 omission are essential. With B2(x)=x²-x+1/6 and t={w(p_i-p_j)/P}, the exact finite-grid kernel is
`2 pi^2 [B2(t)-1/(6P²)]`.
Indeed its mean over the full discrete P-grid is zero by the Bernoulli multiplication formula; taking the discrete second difference or DFT gives exactly the nonzero cosecant weights. Thus
`cross(w)=2 pi² sum_(i,j:owners unequal) eps_i eps_j [B2(t)-1/(6P²)]`.
Equivalently put K(t)=t(1-t). Since the ordered cross-sign sum is -sum_e sigma_e², the precise baseline is
`cross(w)= -(pi²/3)(1-P^-2) sum_e sigma_e² - 2pi² sum_cross eps_i eps_j K(t)`.
A mean-zero fluctuation on the unit group must be centered at the **actual unit mean**, not at the continuous mean of K. Subtracting 1/6 inside the K sum already accounts for the constant baseline, so it must not be counted again. For Q itself the endpoint total zero lets one drop the constant; for the individually imbalanced D_e one cannot. This explains the small finite-grid correction in comparing the archived LEM-030 formula directly with spectral evaluation.

## 2. Unit average in one Bernoulli divisor transform

For a difference Delta mod P let d=gcd(Delta,P), q=P/d (q=1 for Delta=0), and R(q)=product_ell|q (-ell)=mu(rad q) rad q, with R(1)=1. A uniform unit w maps wDelta/P to the uniform reduced residues modulo q (the unit projection Z_P^* -> Z_q^* is onto). The Bernoulli multiplication formula and inclusion-exclusion give
```
sum_(u mod q, gcd(u,q)=1) B2(u/q)
 = (1/(6q)) product_(ell|q)(1-ell),
E_w B2({w Delta/P}) = R(q)/(6 q²).
```
For q=1 use B2(0)=1/6. This yields the actual frame debit or credit directly:
`E_w cross(w)/pi² = sum_cross eps_i eps_j [d² R(P/d)-1]/(3P²).`

No Fourier floating point arithmetic is needed. Moreover one can compute the ledger without naming every pair: for h|P let C(h) be the squared sums of signs on residue fibers mod h minus the squared sums on (owner,residue) fibers. Then C(h)=sum_cross eps_i eps_j 1[h|Delta]. Recover the gcd-class sums T(d) by reverse divisor subtraction C(d)-sum_(e>d,d|e|P)T(e). The rational mean is sum_d T(d)(d²R(P/d)-1)/(3P²).
This is a signed cross-owner counterpart of THM-892's Jordan-spectral expression, using O(M tau(P)+tau(P)^2) small integer operations (apart from divisor generation). Since the input pairs are ordered, there is no factor of two missing.

In an abstract disjoint-owner endpoint grid with prime P every cross difference is nonzero and of full order P; hence mean/pi²=(1/P+1/P²) sum sigma_e²/3, positive whenever any owner is imbalanced. That example alone would not establish physical seven-runner realizability. The following literal section scan does.

## 3. Real section data prove all three prices

Take E a seven-element positive integer speed set, P=7 lcm(E). On each open cell between successive breakpoints k/(7e), use the seven-section occupancy. R_s is the set of cells with precisely six occupied sections and s missing. Record each entering endpoint +1, leaving -1, with owner the smallest speed whose boundary coincides there, exactly the source convention.

- Balanced E={12,15,20,21,28,30,35}, s=0: mean/pi²=-1975559/6482700 (matches the archived -3.01 after multiplying by pi²).
- Two-owner E={1,2,3,4,5,36,60}, s=0: -18029/31752 (matches -5.60).
- E={1,2,3,4,5,6,60}, s=0: **+106717/264600**, approximately +3.9806 after multiplying by pi².
- The smallest seven-speed set E={1,...,7}, section s=1, already yields a positive mean. Here P=2940 and the entire endpoint bank is (2268,+1,5), (2310,-1,2), (2415,+1,4), (2436,-1,5). Mean/pi²=92611/12965400. There are 364 positive frames out of 672. Inversion fails on 560 frames: w=11 and w^-1=1871 give respectively -11408669/12965400 and +551251/12965400 in units pi².
- E={1,...,6,9}, section s=3, P=1260, has the four endpoints (260,+1,9),(270,-1,2),(990,+1,2),(1000,-1,9). Both owner totals are zero, yet the cross has **exactly zero mean with 160 positive and 128 negative frames**. Its extrema in units pi² are -832/441 and +520/441. Thus not even the zero-baseline stratum is sign-definite, regardless of any multiplicative cap.

An exhaustive audit of all 330 seven-subsets of [1,11], all seven sections (2,277 nonempty), gives **944 positive means, 1,207 negative, and 126 zero**. These are counts of named sections, not independent samples. 201 nonempty sections have zero owner-imbalance baseline but positive cross at one of the explicit coprime frames {1,5,11,13,17,19}. S59's identity positive mass minus negative mass=phi(P)*mean remains true, but its net price can be a debit, a credit, or zero. The sample's 3 negative means do not generalize.

There is one additional exact symmetry: reflection t->1-t maps R_s to R_(6-s), sends endpoints p->-p and signs eps->-eps, and preserves the smallest-owner labels. Since the kernel is even, crosses agree at every w for the two named sections. Together with w->-w, this reduces seven section computations to four and each even unit representation to a half-bank. Inversion is still a separate and false symmetry.

## 4. Exact replay in integer/rational arithmetic

```python
from math import gcd,lcm
from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations
from sympy import divisors

@lru_cache(None)
def mr(q):
    p=2;r=1
    while p*p<=q:
        if q%p==0:
            r*=-p
            while q%p==0:q//=p
        p+=1
    return -q*r if q>1 else r

def endpoints(E):
    P=7*lcm(*E);own={}
    for e in sorted(E):
        for p in range(0,P,P//(7*e)):own.setdefault(p,e)
    cut=sorted(own)+[P];out=[[] for _ in range(7)]
    marks=[]
    for a,b in zip(cut,cut[1:]):
        occ={((e*(a+b)*7)//(2*P))%7 for e in E}
        marks.append(next(iter(set(range(7))-occ)) if len(occ)==6 else -1)
    for j,p in enumerate(cut[:-1]):
        u,v=marks[j-1],marks[j]
        if u!=v:
            if u>=0:out[u].append((p,-1,own[p]))
            if v>=0:out[v].append((p,1,own[p]))
    return P,out

def ledger(P,pts):
    N=Counter();sig=Counter()
    for a,x,i in pts:sig[i]+=x
    for a,x,i in pts:
        for b,y,j in pts:
            if i!=j:N[(a-b)%P]+=x*y
    mean=F(sum(c*(mr(P//gcd(d,P))*gcd(d,P)**2-1) for d,c in N.items()),3*P*P)
    return mean,N,sum(v*v for v in sig.values())

def cross(P,N,w):
    return F(sum(c*(P*P-1-6*((w*d)%P)*(P-(w*d)%P)) for d,c in N.items()),3*P*P)

def mean_divisor(P,pts):
    h=divisors(P);C={}
    for d in h:
        x=Counter();y=Counter()
        for a,e,o in pts:x[a%d]+=e;y[(o,a%d)]+=e
        C[d]=sum(v*v for v in x.values())-sum(v*v for v in y.values())
    Z={}
    for d in reversed(h):Z[d]=C[d]-sum(Z[e] for e in Z if e%d==0)
    return F(sum(v*(d*d*mr(P//d)-1) for d,v in Z.items()),3*P*P)

for E,s,m in [
    ((12,15,20,21,28,30,35),0,F(-1975559,6482700)),
    ((1,2,3,4,5,36,60),0,F(-18029,31752)),
    ((1,2,3,4,5,6,60),0,F(106717,264600)),
    (tuple(range(1,8)),1,F(92611,12965400)),
    ((1,2,3,4,5,6,9),3,F(0))]:
    P,ps=endpoints(E);z,N,S=ledger(P,ps[s])
    U=[w for w in range(1,P) if gcd(w,P)==1]
    V={w:cross(P,N,w) for w in U}
    assert sum(V.values())/len(U)==z==m==mean_divisor(P,ps[s])
    assert all(V[w]==V[P-w] for w in U)
    if E==tuple(range(1,8)):
        assert sum(V[w]!=V[pow(w,-1,P)] for w in U)==560
        assert sum(v>0 for v in V.values())==364
    if E==(1,2,3,4,5,6,9):
        assert S==0 and Counter((v>0)-(v<0) for v in V.values())==Counter({1:160,-1:128})
        assert min(V.values())==F(-832,441) and max(V.values())==F(520,441)
counts=Counter();zpos=0
for E in combinations(range(1,12),7):
    P,ps=endpoints(E)
    for s,pts in enumerate(ps):
        assert sorted(((-p)%P,-sig,own) for p,sig,own in pts)==sorted(ps[6-s])
        if not pts:continue
        m,N,S=ledger(P,pts)
        assert mean_divisor(P,pts)==m
        counts[(m>0)-(m<0)]+=1
        if not S and any(cross(P,N,w)>0 for w in (1,5,11,13,17,19) if gcd(w,P)==1):zpos+=1
assert counts==Counter({-1:1207,1:944,0:126}) and zpos==201
```

## Three archive lenses; active supporting layers

- [Pollock vertical-word Gaussian information windows](https://github.com/eliottcassidy2000/math/blob/2742ef0ee0a3a41c9bc1e19f0c101bf52208a74e/05-knowledge/results/pollock_vertical_word_total_variation_information_windows_20261210.md) separates the cost-weighted distribution from raw word frequency. Here positive and negative frame masses can have different counts while the net is a signed arithmetic weighted mean. Can the next character bank price the entire cross law without a presumed sign?
- [Golay 89-state pants seam](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/golay23_89_torsion_pants_minimal_gluing_erdos_20261212.md) keeps a hidden marked residual even when a total charge cancels. Zero owner totals in the four-endpoint example are precisely an insufficient register. Can a smaller integer boundary quotient reconstruct every cross mean?
- [Zeckendorf aliquot permutohedron mod 7](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md) prices literal disjoint anchor intervals before composing packing polynomials. Here the signed boundary fiber subtraction likewise must precede the unit average. Is there an analogous conflict-polynomial residue aggregation?

Consulted the [signed edge-orbit defect card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/signed-edge-orbit-defect/archive-notes.md), [seven-sector numerology archive](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md), and [Dirichlet GRH signed triangle translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md): explicitly retain a finite principal-mode correction and do not infer any prime cancellation theorem. The peer's [named ascent covariance](https://github.com/eliottcassidy2000/each-problem/commit/0926482e6ab3bf0ca236a599dfdbaa758c44a66c) likewise adds a boundary inner product that aggregate overlaps lose. The [private-middle four-cycle/long-cycle comparison](https://github.com/eliottcassidy2000/each-problem/commit/143b3d133c91d4ae204697cf2d713755d4fb6db8) suggests testing whether equal divisor coincidence spectra, which guarantee equal first frame mean, can have arbitrarily different higher signed frame moments on actual endpoint clusters. This transfer establishes first-moment scope, not unrestricted LRC or a distributional limit.
