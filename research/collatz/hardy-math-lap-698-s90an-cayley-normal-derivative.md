# Transfer 698 — exact Cayley normal derivative of Collatz and the marked infinity boundary

Source [S90an](https://github.com/eliottcassidy2000/math/commit/87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa). Its actual Cayley identity tanh(log n/2)=(n−1)/(n+1) is exact. Some analogies are not identities: tanh at integer multiples of complex arctanh(2) is real when defined (e.g. tanh(2 arctanh(2))=4/5); bounded coordinates do not imply bounded physical quantities. Use shortcut Collatz T(n)=n/2 at even n and (3n+1)/2 at odd n.

## Exact normal derivative theorem

Use y=1/(n+1), so the archived Cayley coordinate is 1−2y. The forward rules are
E(y)=2y/(1+y), O(y)=2y/3.
In particular O contracts toward y=0, which represents infinity, not the Collatz terminal cycle.

For any finite forward parity word w of length L, j odd steps, define C_w by starting C=0, and at step i (zero-based) setting C←3C for odd, C←C+2^i for even. Then
T_w on y: F_w(y)=2^L y/(3^j+C_w y).
C_w>=0. The exact sharp Lipschitz constant on the positive-integer parity cylinder for the word is 2^L/3^j in the usual distance of y (equivalently Cayley distance). Indeed for two distinct inputs y,z:
|F_w(y)-F_w(z)|/|y-z| = 2^L 3^j /[(3^j+C_w y)(3^j+C_w z)].
The bound is approached by two distinct unbounded positive starts in the cylinder, since each word fixes exactly one residue mod2^L. Thus forward Cayley contraction for the full physical cylinder is equivalent to j/L>log_3 2, the reverse of ordinary multiplicative descent. Equality cannot hold for L>0 by unique prime factorization.

Proof of word formula: writing n_i+1=z_i, an odd step sends z to 3z/2, an even step to (z+1)/2. Induction gives 2^i z_i=3^{j_i} z_0+C_i. Taking reciprocals gives the formula. For the parity-bijection claim, by induction a word of length L fixes a residue mod2^L, and changing the initial start by 2^L changes T^L by 3^j, which is odd, so the two extensions select the two lifts mod2^(L+1).

## Marked compactification

Let X be the closure of {(1/(n+1), n): n positive integer} in [0,1/2] × Z_2. The second coordinate is interpreted 2-adically. Every finite n point is isolated, and every (0,z), z in Z_2, is a limit of positive n in compatible residue classes tending to infinity. There are no other points. The map T extends continuously via the parity-dependent formulas above on the first coordinate and the shortcut formula on Z_2. On the boundary {0}×Z_2 it is conjugate to the full one-sided binary shift by the infinite parity register, since the finite parity bijections are compatible under prefix restriction. The cylinder normal derivative toward y=0 is exactly the word multiplier already computed. This compactification realizes every finite binary word on positive integers, but boundary itineraries may remain boundary-only (the all-odd 2-adic point -1 is one instance). It is not a computational universality proof for the actual positive-integer dynamics.

Even if we stop the map at 1 (changing an isolated point), the compactification has at least two distinct fixed boundary points, (0,0) and (0,-1). No metric on this space can make the extension a strict Banach contraction. This distinction is compatible with the earlier basin-depth metric, which is defined only on a known rooted component and omits the entire boundary.

## Quantitative 7/4 conditional descent certificate

Suppose an actual positive trajectory has n_i>=6 throughout steps i=0,...,L, and write j for its count of odd departures. Without any randomness assumption, each odd departure multiplies y by 2/3 and each even departure multiplies it by at least 7/4 (since y<=1/7). Therefore
y_L/y_0 >= (7/4)^(L-j)(2/3)^j.
If j<=4L/7+D for some real D>=0, this is at least
(343/324)^(L/7) (8/21)^D.
As y_L<=1/7, if
L > 7 log( ((n_0+1)/7) (21/8)^D ) / log(343/324),
these hypotheses are incompatible. Thus a uniform finite additive debt bound on prefixes forces entry into {1,...,5} and convergence, with an explicit finite time budget. Conversely any nonabsorbed positive trajectory must have unbounded excess j−4L/7, since every start <=5 reaches 1. This is only a conditional equivalence-style obstruction, not a proof that every positive orbit has bounded debt. The constant comes from the actual y-step, not a random parity model.

## Replay

Exhaust all 65,534 word cylinders of levels 1..15 by starts 1..2^L. Verified 917,506 exact affine prefix identities, and one-to-one parity encoding at every level.

```python
checks=0
words=0
for L in range(1,16):
    seen=set()
    for n0 in range(1,2**L+1):
        n=n0
        a=C=0
        a=1
        den=1
        bits=[]
        for i in range(L):
            b=n%2
            bits.append(b)
            if b:
                n=(3*n+1)//2
                a*=3
                C*=3
            else:
                n//=2
                C+=den
            den*=2
            assert den*(n+1)==a*(n0+1)+C
            checks+=1
        seen.add(tuple(bits))
    assert len(seen)==2**L
    words+=len(seen)
assert (words,checks)==(65534,917506)
```

## Cross-links and boundary

[Exact heptagonal basin and height-contraction obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cc220884de2d6114cf3707de9a740a877486b5a8) distinguishes basin from total domain; [physical information and cluster dimension](https://github.com/eliottcassidy2000/each-problem/commit/19a4fefdf44aaba93c94efd59a0060bc9b325f14) preserves the named parity cylinder; [Long nested generic-fiber tree](https://github.com/eliottcassidy2000/each-problem/commit/5a1a73bd801b615c4a249261eaa41ba7d256484e) similarly preserves each extension before forgetting marks. Lagrange and Heraclitus' actual-root-4 winding upper bounds are complementary rather than interchangeable: those count inverse prefixes, this normal multiplier controls forward distances on a named cylinder. No unrestricted convergence, nonconvergence or universality asserted.
