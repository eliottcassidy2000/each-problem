# KPS S1: exact three-gap and one-hole autocorrelation obstruction

Source: [kind-pasteur 2026-07-01 S1](https://github.com/eliottcassidy2000/math/commit/75978475a1e27feecbbbfe5c69320ada92c3a08d). Read the three executable experiments and their outputs. The source's corrected cyclic script actually prints `cyc-arc/AP=False` on every listed ordered construction. Its claim that three distinct gaps characterize a single rotation orbit, and thereby the normalized Dedekind identity, does not follow from the three-distance theorem. The following exact results explain the discrepancy.

## 1. Every ordered ray in the source is a holed interval, never a single rotation orbit

Continue the [corrected S7 transfer](https://github.com/eliottcassidy2000/each-problem/commit/d8b2d0b668ec881e14c03b4a14340c7604a2285a). Let m>=3, k>=2 be integers, n=m+1, D=km+1, and speeds S={1,...,m-1,km}. Its global clearance is k/D at t=k/D. This follows from the m+1-point circle gap proof in that note, not a truncated denominator scan.

The exact cyclic witness-residue set is
    R={k,2k,...,(m-1)k,D-k}.
The gap multiset contains m-2 copies of k and one each of 1 and 2k. Thus there are exactly three distinct gaps, independent of k. Under multiplication by k^{-1} mod D (a unit), R becomes {-1,1,...,m-1}, a length-(m+1) interval with one point missing. This is *not* an m-term single-rotation orbit, even allowing a nonunit step and arbitrary translation; the energy calculation below proves that for every k>=2. Thus three-gap cardinality is not a converse to the three-distance theorem. These are actual global witnesses, with arbitrarily large D.

The normalized Dedekind equality M-1/n=-12s(k,D)/n^2 holds at k=n, and only there. But the k=m and k=m+1 rows both satisfy D>=m^2, both have precisely three distinct gaps, the *same exact cyclic additive energy* and zero cyclic log-concavity defect in the archived witness-coordinate convention. Their true maxima differ by
    (m+1)/(m^2+m+1) - m/(m^2+1) = 1/[(m^2+1)(m^2+m+1)].
No threshold separating these two rungs can use those indicators, even in the source's large-D regime. This is a numerical comparison on this specified ray; it does not assume that these speed sets exhaust any general covering-min class.

## 2. Exact one-hole energy and its first-invisible odd/even distinction

Let D>2m, A_h={0,1,...,m} minus {h}, 0<=h<=m. Cardinality m. Put s=min(h,m-h). For the cyclic difference counts a(d)=#{(x,y) in A_h^2:x-y=d mod D}, the zero count is m. For ordinary positive distances 1<=d<=m:
    a(d)=m+1-d-1[d<=h]-1[d<=m-h].
The negative counts are identical, and there is no wrap collision because D>2m. Consequently
    E(A_h)=sum_d a(d)^2 = (2m^3+m)/3 - 4s(m-s-1).

Proof: take the m-term interval reference, whose positive counts are m-d. For d<=s the difference count decreases by 1; for d>m-s it increases by 1; otherwise unchanged. The first loss in squares sums to 2ms-s^2-2s, the last gain to s^2. Double their difference for the negative distances. This proves the formula.

For the source ray s=1, the energy is (2m^3+m)/3-4(m-2), strictly below the m-term interval energy (2m^3+m)/3. Under arbitrary cyclic step every m-term distinct progression gives energy AT LEAST this interval energy: every signed integer index difference class supplies its usual pairs, and identification of distinct classes modulo the circle can only increase the sum of squares. So the source ray is no progression for any m>=3. Its normalized deficit is exactly 12(m-2)/(2m^3+m), asymptotic to 6/m^2, not a cusp-form magnitude.

For even m=2r>=6, compare h=r-1 and h=r. Their entire *unlabeled histogram* of autocorrelation entries agrees, hence all scalar moments agree, not merely energy. Indeed their positive-distance arrays differ only at d=r,r+1, with the entries r and r-1 swapped. Their gap multisets also agree: m-2 ones, one 2, and one D-m. But the sets are not affinely equivalent in Z/D. In both, the largest nonzero autocorrelation a(d)=m-2 occurs uniquely at d=±1 (r>=3), so a unit scale identifying them must be ±1. Their unique outside gap has length D-m>m; translation/reflection must place the deleted site identically or reflect it about m/2. The two missing sites are not related that way. Thus even the *joint complete gap multiset and all autocorrelation moments* miss the mark on an infinite family at arbitrary large D. This particular collision is for abstract cyclic residue sets; we do not assert their realizability as binding runner witnesses. The exact runner-witness failure in section 1 is separate. For odd m the energy s(m-s-1) is injective on 0<=s<=floor(m/2); for even m the last two s values tie, precisely the collision above.

## 3. Why zero log-concavity violations do not entail an arc

The archived cyclic test counts only a(d)^2<a(d-1)a(d+1) when all three entries are positive. For the witness R above with k>=3, the support is all residues ±kd for 0<=d<=m, since every difference count in the holed interval is positive for 1<=d<=m. Since km≡-1, in the standard cyclic order the support consists of the pairs {kj,kj+1}, 0<=j<m, plus D-1=km. (Here the final pair is cyclically joined to 0.) For k>=3 no three consecutive positive positions occur except D-1,0,1; their counts are 1,m,1. Hence the archived defect is exactly zero for *all* k>=3. For k=2 the support is the whole circle and this mechanism no longer holds. The positivity of the Fourier transform of an autocorrelation is universal: it is |Fourier(1_R)|^2 for every set, ordered or not. Neither positivity nor the zero-violation test proves a Dedekind identity.

Exact verification: 1,023 ray and one-hole checks and 92 joint-histogram collision checks, using integer arithmetic. Reproduction:

```python
from collections import Counter
def auto(A,D):
    c=Counter((x-y)%D for x in A for y in A)
    return [c[j] for j in range(D)]
def gaps(A,D):
    A=sorted(A)
    return sorted((A[(i+1)%len(A)]-x)%D for i,x in enumerate(A))
def energy(a): return sum(x*x for x in a)
checks=0
for m in range(3,36):
    for h in range(m+1):
        s=min(h,m-h)
        assert energy(auto(set(range(m+1))-{h},2*m+1))==(2*m**3+m)//3-4*s*(m-s-1)
        checks+=1
    for k in range(2,13):
        D=k*m+1
        R=[k*j for j in range(1,m)]+[D-k]
        a=auto(R,D)
        assert energy(a)==(2*m**3+m)//3-4*(m-2)
        assert gaps(R,D)==[1]+[k]*(m-2)+[2*k]
        if k>=3:
            assert all(not(a[(i-1)%D] and v and a[(i+1)%D]) or v*v>=a[(i-1)%D]*a[(i+1)%D] for i,v in enumerate(a))
        checks+=1
assert checks==1023
pairs=0
for r in range(3,26):
    m=2*r
    for D in range(4*r+1,4*r+5):
        A=set(range(m+1))-{r-1}
        B=set(range(m+1))-{r}
        assert sorted(auto(A,D))==sorted(auto(B,D))
        assert gaps(A,D)==gaps(B,D)
        pairs+=1
assert pairs==92
```

Archive lenses: [gap-product sharp cyclic loss](https://github.com/eliottcassidy2000/math/commit/b48ba69ac27b10ea8a1138eb939a986f1b4e4efe) requires neighboring marks, beyond the gap multiset; [Fejér boundary-fiber dimensions](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d) shows the precise off-grid data that can recover a positive polynomial; [affine histogram cross-differences](https://github.com/eliottcassidy2000/math/commit/3e6722918d441ff9058fa10d3a8530904ef8f93c) keeps cross-pairs before aggregating. The peer's [first new contact on the two true 6/31 witnesses](https://github.com/eliottcassidy2000/each-problem/commit/7367b6794dd0f5f3969cf484046b730858f1b917) supplies a physical way beyond matching binding owners and slopes. For one-hole banks the named lag pair r,r+1 provides the exact missing distinction.

Status: exact geometric and energy calculations, including a counterexample to the proposed converse and a new all-even collision family. Neither unrestricted LRC nor a modular-form proof of its covering-min follows.
