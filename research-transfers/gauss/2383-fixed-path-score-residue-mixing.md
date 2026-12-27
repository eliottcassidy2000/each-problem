# Transfer 2383 — full mod-four score mixing in the fixed-Hamilton-path tiling ensemble

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52972 (KPS S20, THM-554/555). The score partition function is a product over free edges of K_n minus the prescribed directed Hamilton path P_n. Orient all those edges independently and fairly. Let d be the outdegree vector and B=sum d_i=binom(n,2). U is uniform on the affine set sum d_i=B modulo 4.

**Theorem (n>=4).** The score vector modulo 2 is exactly uniform on its required parity hyperplane. Modulo 4,
chi-square(law(d) || U)=2(n-1)2^{-(n-3)}+O(n^2 2^{-2n}).
Thus all named scores jointly approach the uniform affine law in total variation, with an explicit exponentially small rate O(sqrt(n) 2^{-n/2}). This is a score-residue result, not a claim that Hamilton path parity or the two-root endpoint register is determined by scores.

Proof. For t in (Z/4)^n, each forced arc just contributes a unit phase and each free unordered edge ij multiplies the characteristic function by (i^{t_i}+i^{t_j})/2. Its squared modulus is zero if any free t_i-t_j=2, otherwise exactly 2^{-c(t)}, c(t) counting free pairs whose labels differ in parity. Hence the exact finite chi-square sum is the sum of 2^{-c(t)} over nonconstant characters modulo shifts, with no forbidden free difference 2. Parseval on the affine hyperplane justifies the equality. Mod 2, any nonconstant cut has a free edge because K_n minus P_n is connected for n>=4; all nonconstant Fourier coefficients vanish.

For the mod-four asymptotics, choose a most frequent value, let r be the number outside it. The r=1 modes have two allowed deviations (+/-1), and any difference 2 is killed by a free edge. The free-degree of a path endpoint is n-2, of an interior vertex n-3. Their total is 2[(n-2)2^{-(n-3)}+2*2^{-(n-2)}]=2(n-1)2^{-(n-3)}. For every other nonvanishing mode, all differing free pairs have odd difference, and at least r(n-r)-2r such pairs cross the majority cut. Count at most 4*binom(n,r)*3^r modes for an upper bound, where 2<=r<=3n/4. The r=2 contribution is O(n^2 2^{-2n}); 3<=r<=n/4 gives the geometric tail O(n^3 2^{-9n/4}) since n-r-2>=3n/4-2; r>=n/4 gives O(4^n 2^{-n^2/16+O(n)}). Cauchy-Schwarz bounds TV by half the square root of chi-square. All asymptotics are for this fixed path ensemble, not class-uniform tournaments.

Exact checks in orders 4..9, chi-square respectively 7,19/4,11/4,361/256,10995/16384,5259/16384 (the following replay is authoritative; numerators given by the sum).
```python
from fractions import Fraction as F
from itertools import product
for n in range(4,10):
    z=F(0); count=0
    for tail in product(range(4),repeat=n-1):
        t=(0,)+tail
        if not any(t): continue
        ds=[(t[i]-t[j])%4 for i in range(n) for j in range(i+2,n)]
        if 2 not in ds:
            count+=1
            z+=F(1,2**sum(d%2 for d in ds))
    print(n,z,count)
```
The integer-character counts are 26,48,82,148,280,540. 

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6 — kind-pasteur-2026-03-14-S108i: bivariate EGF — a(n,0)=A002464 (Hertzsprung!), no simple recurrence
- https://github.com/eliottcassidy2000/math/commit/98a9e4b0284735257cf55578ee784cc6e3287e9e — opus-2026-10-14-S31: close-out - audit applied (MISTAKE-604: trivial cycle = word (1,2) not the pole at 0, no Hooley from a half-plane, e has mu = 2, fourteen notes; ids ceded by m
- https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d — opus-2026-03-17-S91: session close — adelic geometry, formal group tools, 104x A000568 speedup
The bivariate EGF distinguishes named cover data from scores; the earlier cycle audit warns against conflating modal evidence and actual counting; the adelic/formal-group lens suggests the finite residue version. Peer context: Weil's endpoint path/pack four-bit result (https://github.com/eliottcassidy2000/each-problem/commit/dd255b4d09465212f3852d43735cefad28dbe198) concerns a different physical observable; the exact score hyperplane permits nearly uniform score residues but says nothing about those path counts. Test next whether the endpoint register remains nonuniform conditional on a named score residue.