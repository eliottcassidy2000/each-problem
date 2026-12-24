# Block-conductor Parseval factorization and an infinite primitive DC spread class

Rotation 3691, [klein S264](https://github.com/eliottcassidy2000/math/commit/8bd872092f34a7a7d98c865844773f93660f9e8e), [THM-680 full source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-680-per-ruler-liveness-floor.md). The source adds the positive defining pair line to the main Fourier term, then isolates signed off-line cancellation. Here sum larger entire relation subgroups before taking any bounds, using an exact shared-conductor read. This gives a genuinely unbounded explicit primitive DC spread family at margin 1/10, not a proof for all spread families.

## 1. Exact block CRT theorem (any modulus and finite number of speeds)

For integer q>=2 and symmetric closed band h(r)=1[d<=r mod q<=q-d], let p be uniform mod q. Partition the speed labels into disjoint nonempty blocks B. Effective local order

    m_B=lcm_{i in B} q/gcd(q,v_i)

divides q and the block safe indicator depends only on p mod m_B. Let

    D=lcm(1, {gcd(m_B,m_C): B != C}),
    g_B=gcd(D,m_B),
    f_B(r)=#{0<=t<m_B: t=r mod g_B and every i in B safe}/(m_B/g_B),
    r in Z_D.

Then the EXACT live fraction is

    LM/q = (1/D) sum_{r=0}^{D-1} product_B f_B(r).

Proof: conditional on p=r mod D, each block coordinate t_B ranges over m_B/g_B lifts. Every choice of block coordinates compatible with r automatically satisfies all pairwise CRT compatibility constraints, since gcd(m_B,m_C) divides D. The generalized CRT gives one joint residue modulo lcm(D,m_B over all blocks), with the same number of lifts mod q for every such tuple. Thus block readouts are independent CONDITIONAL ON the named residue r. Unconditional product is valid only when D=1 or if the specific f_B have suitable decorrelation. This formula is exact even for non-squarefree q and common nonunits. Complexity ~sum_B |B|m_B + D*number of blocks, rather than q*number of speeds.

Fourier interpretation: the direct sum of the exact local kernel subgroups, L_B={k supported in B: k dot v=0 mod q}, is a subgroup of the full relation kernel. Its total signed weight is product_B E f_B, because each local relation sum is the entire local safe fraction. The rest of the Fourier sum is exactly E(product f_B)-product E(f_B). This sums complete cancellation fibers, not just single pair lines. For two blocks the residual is exactly the covariance of the named conductor functions. A true lower-bound certificate needs only OffLine_signed > -baseline, not the two-sided absolute bound.

## 2. Useful finite-conductor lower bound, no Fourier coefficients

For i in B let r_i=(q/gcd(q,v_i))/gcd(q/gcd(q,v_i),D). Conditional on p=r mod D each coordinate cycles through r_i equally spaced sites. At threshold c=d/q (use the literal band, or directly a real threshold c), its OPEN danger arc has length 2c and contains at most ceil(2c*r_i) of these sites. If r_i=1 the coordinate is fully determined; first check those anchored constraints at r. For remaining coordinates,

    f_B(r) >= 1 - sum_{i in B, r_i>1} ceil(2c*r_i)/r_i

whenever every fully determined coordinate is safe. Identical signed residue classes v_i==±v_j mod q need be counted only once. If the right bound is strictly positive for all blocks at at least one r, the pair-sum ruler is live and M(V)>=c. This is an a priori certificate built from actual finite local orders, not the unknown LM. For rational noninteger cq the danger formula is still exact since safe is ||v_i p/q||>=c; taking d=ceil(cq) handles the same threshold.

## 3. Infinite, actual primitive DC spread example

Let m1=45045 (the odd part of Q=360360), m2=P,m3=R distinct primes >=17, neither dividing m1. Put q=8 m1 P R. Take block speeds v=q/(8m_j) * a with

    A1={1,8,9,8m1-1},
    A2={1,8,9,11},
    A3={1,3,5,7},

and one anchor q/8. The first block's 1 and 8m1-1 speeds sum to q. There are 13 distinct positive speeds: differing blocks have incompatible membership at P or R; within each coefficients distinct, and anchor is distinct. The row is primitive since the three coefficient-one speeds have gcd gcd(PR,m1R,m1P)=1. Divisibility covering for every d=2,...,14 holds because the second block's coefficient-eight speed equals Q R. It is spread (no eight-term AP): if an AP8 step is nonzero mod P, at most one term is zero mod P since P>=17, yet only the four block-2 speeds can be nonzero mod P. If the step is zero mod P but the residue is nonzero, all terms must be in that four-speed block. Thus every AP8 term must be divisible by P. Apply the same argument for R, leaving only four block-1 speeds and the anchor, impossible.

This is a literal one-anchor shared conductor, not fictitious independent CRT: local block orders are 8m1,8P,8R,8; D=8. Condition on r=1 mod8, the anchor phase is 1/8 and safe at c=1/10. Every other residual order is >=17 (block-1 order at least m1/9=5005). For integer r_i>=17, 4ceil(r_i/5)<r_i (17..20 direct and >20 by ceil(x)<x+1). Each block has four or fewer rows, so every conditional block safe fraction is positive. Exact CRT factorization gives

    M(V) >= 1/10

for EVERY such P,R, with unbounded diameter. The argument never bounds an unsigned Fourier sum.

At P=17,R=19 the actual q=116396280; V=(323,2584,2907,116395957,855855,6846840,7702695,9414405,765765,2297295,3828825,5360355,14549535). Exact conditional counts at height 1/10:

|r mod8|B1 (den45045)|B2 (den17)|B3 (den19)|anchor|
|--:|--:|--:|--:|--:|
|0|21022|10|10|0|
|1|21021|7|7|1|
|2|21021|6|6|1|
|3|21021|5|6|1|
|4|21028|4|5|1|
|5|21021|5|6|1|
|6|21021|6|6|1|
|7|21021|7|7|1|

Consequently LM/q=75077/1662804, LM=5255390, vs product of unconditional block means 2785415/53209728. Actual outer coupling is negative; the baseline is not an unconditional lower bound. Only 360656 local t visits needed, compared with 116396280 full-ruler visits.

## 4. The symmetric absolute criterion can reject a very live spread ruler

Take q=101, V={1,100} union {101*2^k+1:0<=k<=9} union {22702680}. Last speed is divisible by Q=360360 and all speeds are ±1 mod101; the row is primitive via 1, DC via the last speed, spread since a nonzero AP step mod101 cannot stay on two residues for eight terms, and the +1 residue quotient is 0, powers of two, and one exceptional integer. An AP8 even with the exceptional value removed has at least a four-term consecutive run from the old power set, which has no four-term AP. Exact AP8 check also performed.

At d=8 (>=q/14) the live density is beta=86/101, but the single defining-line baseline is beta^12≈0.14525. OffLine_signed=beta-beta^12≈+0.70623, so the *absolute* criterion |OffLine|<beta^12 fails spectacularly despite 86 live multipliers. The full equal-signed-class block sum already equals beta. This shows why adding all exact local fibers and retaining the negative tail only is crucial; it doesn't refute the sufficient inequality in the source.

## 5. Exact replay and source bridges

1,000 exact random controls: seed 680264, q uniform 3..179, 2..9 speed rows chosen in [1,2q), threshold d uniform 1..floor((q-1)/2), random partition into at most three nonempty blocks. Factorization equals literal LM/q every time. Reproducible core:

```python
from math import gcd,lcm
from fractions import Fraction as F
from itertools import combinations
from functools import reduce
def crt(V,q,d,blocks):
    orders=[lcm(*(q//gcd(q,V[i]) for i in B)) for B in blocks]
    D=lcm(1,*(gcd(a,b) for a,b in combinations(orders,2)))
    fs=[]
    for B,m in zip(blocks,orders):
        g=gcd(m,D); n=[0]*g
        for t in range(m):
            if all(d<=V[i]*t%q<=q-d for i in B):n[t%g]+=1
        fs.append([F(n[r%g],m//g) for r in range(D)])
    return sum((reduce(lambda x,y:x*y,(f[r] for f in fs),F(1))
                for r in range(D)),F())/D

M=[45045,17,19];q=8*M[0]*M[1]*M[2]
A=[[1,8,9,8*M[0]-1],[1,8,9,11],[1,3,5,7]]
V=[q//(8*m)*a for m,arr in zip(M,A) for a in arr]+[q//8]
B=[list(range(i,i+4)) for i in [0,4,8]]+[[12]]
assert crt(V,q,(q+9)//10,B)==F(75077,1662804)
```

- [Whole-fiber interpolation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/congruence-grid-whole-fiber-interpolation.md): independent local sheets must be gated by the shared fiber. Here the gate r is exact CRT conditional independence, not interpolation degree.
- [Closed grid to synchronized CRT factorization](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s155-closed-grid-to-crt-factorization.md): retain the named composite clock (here full D=lcm pair gcds, not just the shared squarefree primes) before declaring prime choices independent.
- [Wheel prime versus thirteen orthant units](https://github.com/eliottcassidy2000/numerology/blob/main/13/wheel-prime-and-orthant-floor-unit-count.md): wheel divisibility and actual named runner constraints separate; the single Q R speed certifies DC, while three different coefficient-one directions certify primitivity. Numerical juxtaposition, no transfer of the orthant theorem.
- Peer Kaczynski S278's named collision endpoints omit precisely the unnamed remainder at fixed order; our shared conductor similarly identifies the specific overlap needed for a full exact block product. Noether's S293 primitive context warns why local positive fractions must be multiplied only after the shared label is retained; the actual example has a nonzero negative coupling.

Unrestricted spread DC remains open: arbitrary rulers need not split into small block orders or have a manageable shared D. The theorem identifies one exact signed-cancellation route and a concrete infinite class, not the global LRC bound.
