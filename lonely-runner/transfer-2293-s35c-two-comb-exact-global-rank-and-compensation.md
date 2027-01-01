# S35c transfer: sharp two-comb compiler, true global rank and joint-compensation certificate

**Scope.** Every three-hole AP base B=[1,13] minus {a,b,c}, all distinct integer replacements 14<=r<s, threshold 1/14. The true first and second minima over the whole infinite two-tail bank are certified. A separate exact joint-comb theorem applies on any rational interval reservoir. Neither is an unrestricted LRC(14) claim.

## Sources and distinctions

Read the actual [THM-544](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-544-lrc14-two-replacement-ap-tail.md), [script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_two_replacement_ap_tail_theorem_codex_s35.py), and [corrected output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_two_replacement_ap_tail_theorem_codex_s35.out). THM-544 already proves no row below Q=426/35035, using 24,824 fixed smaller tails and 400,090 finite pairs; it explicitly calls the displayed minimum a finite minimum, not globally optimized. Its sorted-arc correction is retained. See also [THM-1094](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-1094-exact-two-comb-component-theorem.md) and [THM-2440](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-2440-sharp-two-comb-centred-window-radius.md) for the already established sharp single-comb tariff 6/(49 w), distinct from the coarse 2/(7 w) of the source.

[THM-576](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-576-lrc14-cap-is-pairwise-avoidance.md) already records the minimum two-comb global safe mass 66/91 at {1,13}. [The comb-resonance reflection](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/07-reflections/comb-resonance-cap-floor-doublet-one-singular-series.md) gives the common sinc coefficients. We do not claim priority for these known pieces. The additions below are the full sharpened rank and compensation bank, direct Bernoulli expression and finite proof of both joint mean extrema, and explicit joint primitive on common-gcd scale.

## 1. Improved all-height compiler

For a strictly safe reservoir G with measure M and c interval components, the centered primitive of a radius-1/14 danger comb has oscillation 6/49. Thus the exact mass inequality is

    |G intersect D_r| <= M/7 + 6c/(49r).

The integral proof, including reflection and endpoints, is in [S34 transfer](https://github.com/eliottcassidy2000/each-problem/commit/b55b0ce14cb4ea4060ca66dec60ac2c5e15f96a4) (also known in THM-1094/2440). For the three-hole bases, subtract the two bad-comb masses by the union bound, without any independence:

    F_B(r,s) >= 5M_B/7 - 6c_B/(49r) - 6c_B/(49s).

Fix any target T with 5M_B>7T. For all ordered r<s such that r>=R_B, we have F_B>=T, where

    R_B = ceil(12c_B / [7(5M_B-7T)]).

For each r in [14,R_B), compute G_{B,r} exactly by clipping to the safe teeth of r. Let M_{B,r},c_{B,r} be its mass and component count. When 6M_{B,r}>7T, the same sharp one-comb inequality proves F_B>=T for every

    s >= S_{B,r}=ceil(6c_{B,r}/[7(6M_{B,r}-7T)]).

The two cutoffs leave only the exact finite pairs r<s<S. All 286 bases and all fixed-tail slacks are positive at all three thresholds below. This is an infinite certificate, not an arbitrary finite height benchmark.

For exact computation after fixing r, there is no need to sort all s-teeth. On common denominator D=safe post-r endpoint grid (with 14|D), let L=sum(u-l) grid width. As in S35 and S35b,

    psi_D(x)=7(min(v,D/14)+max(0,v-13D/14))-v, v=x mod D,
    F_B(r,s)=[6Ls + sum(psi_D(sl)-psi_D(su))]/(7Ds).

First clipping r by safe teeth in the integer grid lcm(D_base,14r), then using this exact primitive at post-r endpoints avoids the source's wrapped-arc sorting trap. The independent audit instead clipped BOTH clocks directly with exact rational intersections, and agreed.

## 2. Three exact threshold certificates

    threshold         fixed r rows     finite pairs    below    maximum R           maximum S (active)
    426/35035         8429             23218           0        107 (4,5,6)         112 (4,6,10;r=80)
    1/50              10014            42165           18       145 (4,6,10)        223 (4,6,10;r=50)
    4271/210210       10092            43300           23       147 (4,6,10)        233 (4,6,10;r=50)

All counts are raw admitted candidate pairs, all base triples and rows primitive because ten distinct speeds in [1,13] cannot all share any nontrivial divisor. The first threshold uses 23,218 pairs instead of the source's 400,090.

Here is the complete set of all-height rows below 1/50, in strictly increasing order, with actual old drop-6 mouth survivor O as well as total F and new mass N=F-O. (The named old reservoir is U, total 7/858.)

    rank | holes;r,s | F | O | N
    1 | 4,6,10;20,46 | 50189/3223220 | 1/364 | 20667/1611610
    2 | 4,6,10;30,46 | 116588/7252245 | 1/364 | 386657/29008980
    3 | 2,6,10;17,50 | 258277/15315300 | 0/1 | 258277/15315300
    4 | 4,6,10;19,20 | 135691/7987980 | 5/924 | 1401/121030
    5 | 2,6,10;17,20 | 27/1547 | 1/364 | 1/68
    6 | 4,6,10;17,50 | 133877/7657650 | 0/1 | 133877/7657650
    7 | 4,6,10;20,23 | 115393/6446440 | 1/364 | 97683/6446440
    8 | 4,6,10;23,30 | 1067839/58017960 | 1/364 | 908449/58017960
    9 | 4,6,10;17,30 | 28537/1531530 | 1/364 | 3743/235620
    10 | 2,6,10;17,40 | 37/1980 | 1/364 | 718/45045
    11 | 4,6,10;19,40 | 30011/1597596 | 1/840 | 93697/5325320
    12 | 4,5,6;19,21 | 6191/326040 | 5/924 | 939/69160
    13 | 6,8,10;16,20 | 32531/1681680 | 7/858 | 1447/129360
    14 | 4,6,10;19,50 | 773207/39939900 | 5/924 | 92847/6656650
    15 | 2,6,10;17,30 | 14912/765765 | 1/364 | 563/33660
    16 | 4,5,6;17,19 | 25241/1293292 | 0/1 | 25241/1293292
    17 | 4,6,10;20,42 | 2081/105105 | 7/858 | 2447/210210
    18 | 4,6,10;19,30 | 39542/1996995 | 5/924 | 114943/7987980

Consequently the source's finite minimum is the unique **true global** minimum over every integer r<s. The unique global second distinct value is (4,6,10;30,46), 116588/7252245, with exact gap 1/1980. All 18 rows have the central hole 6. The distribution of hole triples is (4,6,10):11, (2,6,10):4, (4,5,6):2, (6,8,10):1. Only two preserve all four old intervals; 16 damage them and three have zero old survivor. The smallest pair has gcd2, and among this entire below-1/50 set 14 pairs have gcd1, three have gcd2 and one gcd4. Thus even these extremal rows do not arise exclusively from large common gcds or a single replacement multiplier.

## 3. Exact physical compensation: only four old-survivor reads are needed

Any row has F=N+O, 0<=O<=7/858. If N<Q then necessarily F<Q+7/858=4271/210210. The third certified scan above covers every such row, even at unbounded height. There are 23 below that total threshold but only four with N<Q:

    holes;r,s | F | O | N
    4,6,10;19,20 | 135691/7987980 | 5/924 | 1401/121030
    6,8,10;16,20 | 32531/1681680 | 7/858 | 1447/129360
    4,6,10;20,42 | 2081/105105 | 7/858 | 2447/210210
    4,6,10;30,42 | 25609/1261260 | 7/858 | 15319/1261260

All four compensate: F>Q. In all OTHER rows, new mass alone is already >=Q. Thus the compensation decomposition that needed ten old-survivor reads for one replacement needs only four at the two-replacement threshold. This does not claim a monotonic "more replacement means easier" general theorem.

The proof of coverage is particularly simple: use the total cutoff at Q+7/858 to find every potential new-mass exception; outside that cutoff F>=Q+7/858 implies N>=Q, regardless of old damage. Within the finite bank, calculate old survivor directly on the same two physical combs, not as a product of two separate survivor fractions.

## 4. Exact common-gcd two-comb mean and centered primitive

For r=gp and s=gq, p<q coprime and positive, let J_{p,q}(x) be the joint good indicator (both |p x| and |q x| distances to integers >1/14). Let rho=integral_0^1 J. Denote by B2(x)=x^2-x+1/6 the second Bernoulli polynomial on [0,1), periodized.

The bad comb's nonconstant Fourier coefficient is c_n=sin(pi n/7)/(pi n); c_0=1/7. Orthogonality in the two-comb intersection selects frequencies qk and -pk exactly. Both functions are in L2 and the pairing series is absolutely summable by Cauchy–Schwarz; the surviving products are O(1/k^2). The product-to-sum identity and absolutely convergent B2 Fourier series give

    rho(p,q)=36/49 +
       [B2(frac((p-q)/14))-B2(frac((p+q)/14))]/(p q).

Thus, unlike a product of two independent marginals, the exact joint mean depends on the signed residue pair and the primitive ratio. At p or q divisible by 7 the two B2 terms coincide, recovering 36/49.

For any distinct coprime p<q the sharp universal bounds are

    66/91 <= rho(p,q) <= 11/14,

with equality only at (1,13) and (1,2) respectively. The first extremizer and value are already known from THM-576; the following compact finite proof establishes both independently. Fold p-q and p+q modulo14 to x,y in [0,7], of the same parity. The B2 difference numerator is (x-y)(x+y-14) over196. Even grid residues allow absolute difference at most48/196=12/49, odd residues at most36/196=9/49. If pq>=26, the lower bound 36/49-12/(49pq)>=66/91 follows; equality at pq26 is impossible since (1,26) and (2,13) both give 19/26. If pq>=5, the upper bound 36/49+12/(49pq) is strictly smaller than11/14. The remaining cases are the 36 coprime distinct pairs with pq<=26, which can all be checked by the displayed integer formula; the unique equality pairs are as stated.

Define the actual centered primitive on the common-gcd period:

    H_{p,q}(z)= integral_0^z [J_{p,q}(x)-rho(p,q)] dx,

extended periodically. For any disjoint interval reservoir G with endpoints (l,u), exact joint survival is

    measure(G intersect {J_{p,q}(gt)=1})
       = rho(p,q)*measure(G)
           + (1/g) sum_{(l,u)} [H_{p,q}(g u)-H_{p,q}(g l)].

This is the marked two-clock analogue of S35's exact residue coefficient. H is piecewise linear with rational coefficients because all comb teeth have rational endpoints, and for rational reservoir endpoints the numerator correction is a periodic function of integer g, with period dividing their denominator lcm. Its oscillation is at most rho(1-rho) (the total positive variation over one period, equal to the total negative magnitude). Hence an exact uniform bound

    |F-rho M| <= c*rho(1-rho)/g.

This gives a controlled finite cutoff on every shape ray (r,s)=(gp,gq) when rho M exceeds the desired target. It does NOT provide a uniform product of marginal survival ratios. For the specific above finite banks the joint bound alone prunes zero extra pairs at Q and only two at 1/50, so we do not present it as the practical source of the 23,218-count reduction. Its value is preserving the actual ratio and endpoint carrier when the gcd becomes large. For further exact metagraph masks from S32, each of the seven nonempty masks of a triple hole is disjoint; integrate this same joint indicator on each separately instead of multiplying two measured one-clock marginals.

## 5. Reproducible exact scan

Python 3, integer grid and rational comparisons only. This verifies the complete threshold counts with the primitive for s, then calculates compensation at Q+U, and independently establishes the joint mean extrema with 36 small-product pairs.

```python
from itertools import combinations
from fractions import Fraction as F
from math import gcd,lcm,ceil
Q=F(426,35035)
U0=F(7,858)
def grid(C):
    D=lcm(*(14*v for v in C))
    W=sorted({0,D}|{((14*k+s)%(14*v))*(D//(14*v))
        for v in C for k in range(v) for s in (-1,1)})
    I=[]
    for l,u in zip(W,W[1:]):
        if any(14*min(v*(l+u)%(2*D),-v*(l+u)%(2*D))<=2*D for v in C):continue
        if I and I[-1][1]==l:I[-1]=(I[-1][0],u)
        else:I.append((l,u))
    return D,I
def clip(D,I,r):
    E=lcm(D,14*r);q=E//(14*r);J=[]
    for a,b in I:
        l=a*(E//D);u=b*(E//D)
        for k in range(l//(14*q),u//(14*q)+1):
            x=max(l,(14*k+1)*q);y=min(u,(14*k+13)*q)
            if x<y:J.append((x,y))
    return E,J
def mass(D,I):
    return F(sum(u-l for l,u in I),D)
def value(D,I,s):
    def psi(x):
        u=x%D
        return 7*(min(u,D//14)+max(0,u-13*D//14))-u
    L=sum(u-l for l,u in I)
    P=sum(psi(s*l)-psi(s*u) for l,u in I)
    return F(6*L*s+P,7*D*s)
def scan(T):
    fixed=pairs=0;low=[]
    for H in combinations(range(1,14),3):
        D,I=grid([v for v in range(1,14) if v not in H])
        M=mass(D,I);c=len(I)
        assert 5*M>7*T
        R=ceil(F(12*c,7)/(5*M-7*T))
        for r in range(14,R):
            fixed+=1
            E,J=clip(D,I,r);Mr=mass(E,J);c2=len(J)
            assert 6*Mr>7*T
            S=ceil(F(6*c2,7)/(6*Mr-7*T))
            for s in range(r+1,S):
                pairs+=1;f=value(E,J,s)
                if f<T:low.append((f,H,r,s))
    return fixed,pairs,sorted(low)
a,b,l=scan(Q)
assert (a,b,len(l))==(8429,23218,0)
a,b,l=scan(F(1,50))
assert (a,b,len(l))==(10014,42165,18)
assert l[:2]==[(F(50189,3223220),(4,6,10),20,46),
               (F(116588,7252245),(4,6,10),30,46)]
a,b,l=scan(Q+U0)
assert (a,b,len(l))==(10092,43300,23)
U=[(3828,3861),(4147,4212),(19812,19877),(20163,20196)]
needs_old=[]
for f,H,r,s in l:
    if 6 not in H:o=F(0)
    else:
        E,J=clip(24024,U,r);E,J=clip(E,J,s);o=mass(E,J)
    n=f-o
    if n<Q:needs_old.append((H,r,s,f,o,n))
assert len(needs_old)==4 and all(f>=Q for H,r,s,f,o,n in needs_old)
print(needs_old)
def rho(p,q):
    x=(p-q)%14;y=(p+q)%14
    return F(36,49)+F(x*x-14*x-y*y+14*y,196*p*q)
bank=[(rho(p,q),p,q) for p in range(1,27) for q in range(p+1,27)
         if p*q<=26 and gcd(p,q)==1]
assert len(bank)==36
assert min(bank)==(F(66,91),1,13) and max(bank)==(F(11,14),1,2)
assert sum(x[0]==F(66,91) for x in bank)==sum(x[0]==F(11,14) for x in bank)==1
```

Independent confirmation used exact direct clipping for every admitted pair (all three thresholds), including the global first/second and all four compensation exceptions; also independently derived the joint mean formula, checked the small-product extrema and the primitive oscillation argument. This is an exact all-height result in the specified two-replacement bank only.

## Next direction

For three incoming clocks, the individual-comb union bound replaces 5/7 by 4/7, but the correct joint period read is a shared primitive on their gcd-normalized triple. Pairwise mean and separate minima cannot supply its full phase. The mask representation from S35b, coupled with the exact joined tooth intervals as in the present proof, gives a maintainable finite certificate for that next bounded stratum if its base and fixed-tail denominator slacks stay positive. Failure of any one slack is a precise obstruction to that compiler, not evidence for a counterexample to LRC.
