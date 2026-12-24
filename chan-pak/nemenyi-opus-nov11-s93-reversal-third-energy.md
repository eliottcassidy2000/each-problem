# Opus Nov11 S93: reversal graph at the first nontrivial additive-energy order

Source: [S93 three-quarter exponent / reversal graph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s93_chanpak_wave_20261111/README.md), which proves the r=2 additive energy 6^w via two-evaluation injectivity. This note treats r=3 exactly, and supplies a finite transfer for all fixed r. It does not improve the gcd sum bound or Chan–Pak exponent.

Let G_w={(x,rev_w x):0<=x<2^w}. Define E_r(w) as the number of ordered r-tuples from G_w on each side having equal sums. The difference digit d_i in [-r,r] has multiplicity binom(2r,r+d_i) by Vandermonde. Both sums vanish iff two carries, initialized at (c,b)=(0,0), end at (0,0) after scanning digits from least to most significant:

    (c,b) -> ((c+d)/2, 2b+d), requiring c+d even.

Indeed the first is exact binary-carry division and the second Horner evaluation of the reversed integer. Along an accepting path |c|,|b|<r: backward b bound follows from remaining suffix cancellation, and forward c from the bounded recurrence. Hence E_r(w) is the (origin,origin) entry of a fixed finite nonnegative matrix power on at most (2r-1)^2 states. This provides a rational OGF and exact recurrence for every fixed r, not just a fitted growth law.

## First failure of order-two rigidity

For r=3 the reachable states, all coaccessible, are (0,0), +/-(-1,-2), +/-(1,-1), +/-(2,1). Folding the sign pairs while retaining multiplicities gives the exact 4-state matrix (rows source, columns destination):

    T = [[20,12,0,0],
         [0,0,1,0],
         [0,0,15,1],
         [6,20,0,0]].

Its return series is

    sum E_3(w) z^w = (1-15z-20z³)/(1-35z+300z²-20z³+328z⁴).

For example first-return paths either loop at origin with weight20, or go through the three nonzero states with internal self-loop/three-cycle, then return: first-return series 20z+72z⁴/(1-15z-20z³). This also proves the OGF. First values 1,20,400,8000,160072,3203960,64145800,1284492440. The first extraneous coincidences are exactly the four-digit signed polynomial proportional to (2x²-5x+2)(1+x)=2x³-3x²-3x+2; it vanishes at 2 and 1/2 and respects the digit bound3. The two sign choices give 2*6*1*1*6=72 extra ordered coincidences at w=4.

By Perron-Frobenius (irreducible with self-loops), E_3(w)=Theta(lambda^w), where lambda≈20.03597049399055 is the largest root of x⁴-35x³+300x²-20x+328. In contrast independent coordinate equality has exactly 20^w coincidences. Thus the higher energy is exponentially larger, despite equality at r=2. The two-ended carry records are essential: a one-sided addition table has different collisions.

Roots: THM-5141 reversal cube energy, S245 mirror half-word correction, S237 modular state mixing. This is a precise third-order obstruction to importing the order-two Freiman argument into higher moments; offset-count occupancy remains open.
