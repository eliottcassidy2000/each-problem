# Universal modulus for finite-bank capacity, and a genuinely joint obstruction

Transfer 410/5415, index5055, main S206, [pinned weighted parameter capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md). Its per-source coefficients and root-image correction are inherited. We extend the obstruction to the optimum over all fixed odd moduli and exhibit a concrete bank that passes every individual prime-power capacity test but fails the joint one.

For physical source s=(h,R,e,d), write D_s=oddpart(gcd(R,d)), c_0=log(R/(R-d/2))/d, c_1=log((R-d/2)/(R-d))/d. For a finite bank let G=lcm_s D_s. After merging any d=1 sources into one root contribution as S206 authorizes, define the rescaled capacity on a modulo odd M:
```
L_M(a)=root_contribution + sum_s gcd(M,D_s)[c_0(s)1_{a=h mod gcd(M,D_s)}+c_1(s)1_{a=h-e mod gcd(M,D_s)}].
```
Here root_contribution is either log2/2 or 0 according to whether the merged root is present. S206 proves the corresponding upper bound X L_M(a)/M+o(X) for the distinct outputs of that bank in the class. Consequently the asymptotic lower bound for missing odd values up to X, divided by X, is
D(M) = (1/M) sum_{a mod M}(1/2-L_M(a))_+.

**Theorem.** Among *all fixed odd moduli*, the maximum of this capacity-only lower bound is D(G). The minimum class capacity is likewise minimized at G.
Proof: L_M depends only on a modulo gcd(M,G); enlarging M beyond G in any direction is redundant. For M|G, L_M is the conditional average of L_G over the G-classes that reduce to its class, since each named congruence has the same proportion of refinements. Jensen's inequality for (1/2-x)_+ gives D(M)<=D(G), and a conditional average cannot fall below the minimum of its finer values. This is an exact finite optimality statement about this observer, not an exact missing density of the underlying image.

**Genuine composite obstruction.** Take these four physical sources:
- the root (1,2,0,1), with its corrected capacity log2/2;
- OZJ=(11,12,4,5), certified in S206;
- s3=(5,12,0,3), s5=(9,20,0,5).
The last two are literal one-arc joins: at p=3,5 take the one-apex rooted triple (p,1,p) from address p-1 (g(2)=3,g(4)=5), and join to the even address 2m. Its count is p*g(2m)-1+p(1+2m)=2p-1+4pm-pQ(m), via g(2m)=2m+1-Q(m). These are exactly the stated physical sources, and each attaches to a legitimate join.

Let U=log2/2+log(12/7)/5, V3=log(4/3)/3, V5=log(4/3)/5. The two latter sources have e=0 and exact support -1 modulo their p. Then
L_1=U+V3+V5,
min L_3=U+V5,
min L_5=U+V3,
min L_15=U.
The first three are strictly above 1/2 (approx .607803,.511909,.550266); the last is strictly below (.454373). Here G=15 and every prime-power modulus reduces to 1,3, or5, so **none of the single-prime tests obstructs eventual coverage by this bank**. At the joint modulus, eight of fifteen classes simultaneously avoid -1 mod3 and -1 mod5. They incur the same deficit, while the remaining seven have capacity above 1/2. This yields the rigorous lower bound
```
D(15)=(8/15)(1/2-U)=.024334458439...,
```
times X missing odd values, i.e. over 4.86% of all odd values. This is a stronger failure than an absent residue: OZJ has full parity-compatible fixed modular image, so the bank misses no entire fixed residue class.

For strict comparisons, bound each log x using t=(x-1)/(x+1) and the first ten terms of 2 sum_{j>=0}t^(2j+1)/(2j+1); upper remainder 2t^21/[21(1-t^2)]. All t positive rational for x=2,12/7,4/3. This proves the inequalities with exact rational arithmetic, not optimization tolerance. A finite replay of every class at M=1,3,5,15 confirms the above minima and eight positive deficits:
```python
from fractions import Fraction as F
from math import gcd
def interval(x):
    t=(x-1)/(x+1)
    L=2*sum((t**(2*j+1)/F(2*j+1)) for j in range(10))
    return L,L+2*t**21/(21*(1-t*t))
a,b=interval(F(2)); c,d=interval(F(12,7)); l,u=interval(F(4,3))
U=(a/2+c/5,b/2+d/5); V={3:(l/3,u/3),5:(l/5,u/5)}
for M in (1,3,5,15):
    below=0
    for x in range(M):
        lo,hi=U
        for p in (3,5):
            g=gcd(M,p)
            if (x+1)%g==0:
                lo+=g*V[p][0]; hi+=g*V[p][1]
        assert lo>F(1,2) or hi<F(1,2)
        below+=hi<F(1,2)
    assert below==(8 if M==15 else 0)
```

Three older mechanisms: [prime-power jet splitting](https://github.com/eliottcassidy2000/math/commit/7e1e8cbbf3cb64072c89fb362b6db57ef5991d63) distinguishes the complete named local register from each projection, [growing CRT progression banks](https://github.com/eliottcassidy2000/math/commit/a61445144e60f99c58143bf693e301af8696053c) retains coset compatibility, and [proper-marginal affine defect](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/prime_panels_sharp_affine_distance_20261213.md) identifies information lost by projections. The peer's [higher-phase exponent bound](https://github.com/eliottcassidy2000/each-problem/commit/985ad42e6fef333eeadee1df35a4bf4f0f8d181d) likewise retains exactly the necessary lifted register rather than all possible residues. The proof here only excludes this finite bank; no proof of the full odd spectrum, no uniform prime gap, and no assertion that every finite bank fails.
