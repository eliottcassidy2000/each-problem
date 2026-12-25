# Transfer 263/5047 — Exact shared-conductor contraction for exception sheets

Source [Opus S299 / THM-761](https://github.com/eliottcassidy2000/math/commit/b1773eefb46039d3709dcbcf7710b56dbc71402a). The archive correctly retracts S297's global finite cutoff, q<=25, and the 0.097 far-margin claim. Its sheet union bound handles up to six exceptions when their individual caps fit, but leaves deep gcd entanglement and >=7 exceptions open. We give an exact contraction of the gcd part, valid for arbitrary phases, and sharpen the original elementary cap. No Lean build or unrestricted Lonely Runner result.

## 1. Sharp open-arc count

Let V=cP union W, with an available core phase t0. All sheets t_k=(t0+k)/c preserve that core phase. At a fixed threshold 0<lambda<1/2 put theta_i=w_i t0/c; we actually allow arbitrary real theta_i. The i-th row forbids k when ||theta_i+w_i k/c||<lambda. Let d_i=c/gcd(c,w_i) be its reduced period. Its distinct phase points modulo one are a translated uniform d_i-grid. For D points at phase alpha, the number strictly inside the danger arc is exactly
    b(D,alpha)=ceil(D(lambda-alpha))-floor(D(-lambda-alpha))-1.
These integers represent distinct residue classes modulo D, because the open interval length 2lambda D<D. The maximum over alpha is ceil(2lambda D), including when 2lambda D is integral. Thus at lambda=1/14 the true cap on the c sheets is (c/d_i) ceil(d_i/7), not (c/d_i)(floor(d_i/7)+1) when 7|d_i.

For r<=6 coprime exceptions, a sheet is guaranteed whenever r ceil(c/7)<c. The last possible union-bound failure over c>=2 is 1,2,3,8,15,36 respectively (1 denotes no failure). For c=7q with q>=1, the inequality holds. Otherwise write c=7q+s, 1<=s<=6; failure requires (7-r)q<=r-s. This proves the cutoff table for all c. Six unit rows are therefore uniformly safe already at c>=37, not 43. As an inhomogeneous same-slope interval cover this is sharp: choose maximal-size blocks of ceil(c/7) consecutive sheets and translate them to cover the circle whenever their total size is at least c. We do not claim arbitrary translations can always be realized by distinct physical exceptions at a prescribed core optimum.

## 2. Exact common-conductor formula

Write R=lcm(d_1,...,d_r), dividing c. For every prime p|R, let e_(2)(p) be the second-largest of the valuations v_p(d_i), counting repetitions and using zero if r=1. Define m=product_p p^e_(2)(p). Set D_i=d_i/gcd(d_i,m). Every prime can occur in at most one D_i, so the D_i are pairwise coprime and product D_i=R/m. Conditional on a residue z modulo m, write k=z+m j. On j modulo R/m the i-th phase advances by w_i m/c, reduced denominator D_i. Since those denominators are pairwise coprime, CRT exactly separates the residue choices on this fiber, without any probabilistic independence assumption. The full number of simultaneously safe sheets is
    (c/R) sum_{z=0}^{m-1} product_i [D_i - b(D_i,theta_i+w_i z/c)].
Proof: for fixed z the phase progression is a permuted uniform grid of D_i points. Independently choosing one safe residue mod D_i fixes a unique j modulo R/m by CRT. Multiply the counts on this z and sum, then account for the c/R repeated periods. This algorithm uses m shared residues, not c physical sheets; m may be large, so no universal small-height bound is claimed.

D_i=1 precisely when d_i|m. Every uncollapsed row with D_i>=2 has at least one safe residue for lambda=1/14 (ceil(D_i/7)<D_i). Hence existence of a free sheet is **equivalent** to existence of a shared residue z at which all the collapsed rows are safe. All other rows can be filled back in, by CRT, regardless of their phases. This reduces an arbitrary number of exceptions, not only six.

## 3. Recursive private-prime peeling

Equivalently, for any current row family remove row i whenever d_i fails to divide R_others=lcm_{j!=i} d_j. A fixed satisfying residue for all other rows can be varied along k=k0+R_others j, without changing any other phase. Row i samples a uniform grid of size d_i/gcd(d_i,R_others)>=2, so at least one choice is safe. This proves the equivalence of feasibility before and after removal; back-substitution constructs a witness. Repeat until no row with a private highest prime-power exponent remains. The terminal family's periods each divide the lcm of the others (or are 1). Removing a row cannot destroy a different row's private exponent, so the terminal row set is independent of the peeling order: any subfamily with no eligible row is preserved by every deletion sequence (within that subfamily no row can be eligible in a larger family). Thus there is a unique largest such subfamily. At general lambda the same proof works whenever ceil(2lambda D)<D for the residual private grid size D.

In particular, pairwise coprime proper reduced periods d_i>=2 give at least product_i(d_i-ceil(d_i/7)) safe residues mod R, for any phases. This handles arbitrarily many highly noncoprime exceptions without inspecting their shared phase offsets. The gcd-entangled core with no private highest exponent is a genuinely different remaining burden, and the common-conductor sum handles it exactly but not necessarily cheaply.

## 4. A physical seven-exception family beyond the sum cap

Let c=2*3*5*7*11*13*17=510510, choose P={1,...,6}, W={c/p : p in {2,3,5,7,11,13,17}}. The resulting 13 distinct speeds are primitive, since the omitted prime factors make gcd(c,W)=1. Each reduced period is a different prime, so the free sheet bound is independent of all phases. The sharpened union cap already sums to 861907/510510>1, yet the exact product guarantees at least 66528 safe sheets =144/1105 of c at every core phase. At t0=1/7 the scaled six-speed core is strictly safe for lambda=1/14. Consequently these actual thirteen speeds have lonely witnesses. Replacing the primes by arbitrary distinct pairwise coprime integers >=2 gives the same all-phase existence proof. This example does not rely on divisibility-complete status and is not a claim about arbitrary seven-exception families.

## 5. Archive and peer bridges

- [Base-42 three-channel encoding](https://github.com/eliottcassidy2000/math/commit/aa8cf9d67749538db82945618fd7b0c3c49701ba) is an older literal CRT decomposition. Here private prime-power coordinates act as independent choices only *after* fixing the common conductor. The base-42 numerical echo is not a complexity or compression bound.
- [15 ramified product / eigenvalue CRT](https://github.com/eliottcassidy2000/math/commit/eca69d305859831803f2d4f2dcb5e28674658281) separates the 3 and 5 arithmetic directions; our prime-conductor factorization is an exact product, not an identification with those quadratic fields.
- [Composite auto-safe lemma](https://github.com/eliottcassidy2000/math/commit/8326272d3a1e24a9030b8dffae656dbcebe403ae) removes nonunit rows by a particular unit-residue test. The new operation instead removes unique maximal conductor contributions by a free sheet choice, keeping every actual phase on the shared conductor.
- [Boxeph's named two-comb gain compiler](https://github.com/eliottcassidy2000/each-problem/commit/c16b4eeaed772ca4e5d475b3cf0748e0004bffe5) calculates joint overlap without forgetting gain. Our finite sheet formula is its discrete CRT counterpart: if private parts separate, all higher intersection queries factor conditionally; when shared residual is large there is still a joint phase problem. No independence of raw runner rows.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). The reversible translation is a sheet address into a shared-conductor mark and mutually coprime private coordinates; existential peeling is reversible by witness back-substitution but does not preserve counts. The 7-clock and 37 cutoff are exact arithmetic here, not evidence for a global covering classification.

## 6. Exact replay

3,200 random rational-phase shared-conductor count checks and 3,200 independent existential comparisons, with 760 row removals on 552 instances. An additional 4,949 sharp open-arc cap checks. Fractions and integers only; all-scale results above are proofs rather than extrapolation.

```python
from fractions import Fraction as F
from math import gcd,lcm,ceil,floor
from random import Random

def dist(x):
    x=x%1
    return min(x,1-x)
def bad(D,alpha,lam):
    return ceil(D*(lam-alpha))-floor(D*(-lam-alpha))-1
def factor(n):
    p=2
    while p*p<=n:
        if n%p==0:
            e=0
            while n%p==0:e+=1;n//=p
            yield p,e
        p+=1
    if n>1:yield n,1
def shared_core(ds):
    m=1
    for p,e in factor(lcm(*ds)):
        exps=[]
        for d in ds:
            x=0
            while d%p==0:x+=1;d//=p
            exps.append(x)
        exps.sort(reverse=True)
        m*=p**(exps[1] if len(exps)>1 else 0)
    return m
def free_count(c,W,theta,lam):
    ds=[c//gcd(c,w) for w in W];R=lcm(*ds);m=shared_core(ds)
    D=[d//gcd(d,m) for d in ds]
    assert lcm(*D)==R//m and __import__('math').prod(D)==R//m
    total=0
    for z in range(m):
        total+=__import__('math').prod(d-bad(d,a+F(w*z,c),lam) for d,w,a in zip(D,W,theta))
    return total*(c//R)
def brute(c,W,theta,lam):
    return sum(all(dist(a+F(w*k,c))>=lam for w,a in zip(W,theta)) for k in range(c))
def peel(c,W,theta,lam):
    # existential compression; each removed row has a private prime-power excess
    rows=list(zip(W,theta))
    removed=0
    while rows:
        ds=[c//gcd(c,w) for w,a in rows]
        i=next((i for i,d in enumerate(ds) if lcm(*(ds[:i]+ds[i+1:]))%d),None)
        if i is None:break
        R=lcm(*(ds[:i]+ds[i+1:]));D=ds[i]//gcd(ds[i],R)
        if ceil(2*lam*D)>=D:break
        del rows[i];removed+=1
    return rows,removed
if __name__=='__main__':
    rng=Random(299);checks=peels=0;number=0
    for i in range(3200):
        c=rng.randrange(2,151);r=rng.randrange(1,13)
        W=[rng.randrange(1,5*c+1) for _ in range(r)]
        theta=[F(rng.randrange(0,100),rng.randrange(1,100)) for _ in W]
        lam=F(1,14)
        n=free_count(c,W,theta,lam)
        assert n==brute(c,W,theta,lam);checks+=1
        rows,k=peel(c,W,theta,lam)
        if k:peels+=1;number+=k
        w=[w for w,a in rows];a=[a for w,a in rows]
        assert bool(n)==bool(brute(c,w,a,lam))
    print('exact counts',checks,'existence replays',checks,'instances peeled',peels,'rows peeled',number)
    for c in range(2,100):
        for d in range(1,c+1):
            true=max(bad(d,F(j,14*d),F(1,14)) for j in range(14))
            assert true==ceil(F(d,7))
    print('sharp individual caps',sum(range(2,100)))
    for r in range(1,7):
        fail=[c for c in range(2,100) if r*ceil(F(c,7))>=c]
        print(r,fail,'last',max(fail,default=1))

```
