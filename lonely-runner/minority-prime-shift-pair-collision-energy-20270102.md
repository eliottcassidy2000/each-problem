# Minority prime-shift repair by pair collision energy

Transfer 2484. Source [KPS S31ad](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1315-from-kind-pasteur-2026-06-22-kps-s31ad-gamma-trick-closes.md), [gamma-trick reflection](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/the-gamma-trick-closes-the-14-covering-residual-by-apex-periodicity.md) and [honest residual status](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/lrc14_honest_status_reduced_not_proved_kps.md). Prior prime-apex theorem deals with b<p outside a p-divisible core. This transfer extends to some genuine minority cores (more outsiders than shifts), using actual physical collision energy and without an independent-phase assumption.

## Pointwise collision gate

Fix prime p, core A entirely divisible by p, and b outsiders none divisible by p. At a generic witness t for strict core clearance 1/(2p), each outsider v blocks exactly one named shift j(v) among t+j/p, j=0,...,p-1. Let n_j be the blocker multiplicities. If every shift is blocked, there are p positive n_j summing to b (so b>=p) and

    E(t)=sum_j binom(n_j,2) <= binom(b-p+1,2).

Convexity proves the sharp upper bound: moving one unit from a smaller bin >1 to a largest bin increases E, until only one bin exceeds one. Consequently any t with E(t)>binom(b-p+1,2) gives an empty bin and an actual strict witness.

## Whole-period exact mean and interval tariff

For a pair u,v of outsiders let g=gcd(u,v), a=u/g, c=v/g. Their named blocked indices coincide precisely when some j has both bad at t+j/p. These events are disjoint at generic t. Integrating over the unit circle shows the exact identity

    mean 1{j(u)=j(v)} = p * mu{||ut||<1/(2p), ||vt||<1/(2p)}.

For the centered interval indicator of width 1/p, its nonzero Fourier coefficients have absolute value at most 1/(pi |l|). The collision's pair integral contains the constant 1/p^2 plus mixed Fourier modes with frequencies (c l,-a l), l!=0. The absolute value of their sum is <=1/(3ac) by sum_{l>=1}l^-2=pi^2/6. This estimate follows justifiedly from L2 approximation by trigonometric polynomials and the absolute convergence of the matched terms. Hence the mean collision >=1/p-p/(3ac).

The actual pair collision function is periodic with T=1/(p g). Indeed because p does not divide g, shifting t by T permutes all p named bins by the same residue g^{-1} modulo p: adding T differs from that named shift by a multiple of 1/g, which does not affect either outsider. For any interval I of length L>0, a 0-1 periodic indicator of mean mu has discrepancy <=T mu(1-mu)<=T/4: remove whole periods, and for a remaining arc of relative length r use max(0,r+mu-1)<=intersection<=min(r,mu). Therefore the average collision on I is at least

    1/p - p/(3ac) - 1/(4 p g L).

Summing yields a literal sufficient condition: if I is a strict core-witness interval and

    binom(b,2)/p - sum_pairs [p/(3ac)+1/(4 p g L)] > binom(b-p+1,2),

then some generic t in I has E above the all-bins-covered cap (strict integral inequality), and one of its shifts is a strict witness for the whole board.

For p=7, b=7,8,9,10 the uniform independent benchmark exceeds the pointwise cap; the respective margins are 3,3,15/7,3/7. At b=11,12 it does not, so this gate cannot be extrapolated to those lanes. At b=10, for example, if every reduced pair product ac>=1000 and every pair gcd satisfies g L>=100, the total error is at most 45*(7/3000+1/2800)<3/7. Thus a 3-runner p-divisible core plus ten such outsiders is strictly lonely (conditional only on the stated core interval); arbitrary outsiders are not claimed to meet these inequalities. The two scales matter: the reduced product governs the mean, the gcd the interval discrepancy.

## Higher moments and exact failure mode

Let E_r=sum_j binom(n_j,r), so E_1=b. Exact inclusion-exclusion gives empty bins p-b+E_2-E_3+...+(-1)^b E_b. An odd truncation yields a lower bound, e.g. p-b+E_2-E_3. For independent uniformly distributed blocker labels its expected value for p=7,b=11 is 24/49>0, whereas b=12 yields -3/49. For b=12 the fifth-order truncation has positive independent mean. These are benchmarks for actual higher-order phase tests, not independence assumptions about real runner labels. The pair gate above avoids assuming any third-order law.

## Exact controls

Enumerate p=3,5,7, b=p..p+5 occupancy compositions: all positive-bin vectors obey the cap, and equality occurs at one bin b-p+1 and all others one (1100 positive compositions checked). Verify the collision-energy identity by actual piecewise-constant phase cells for p=3,5,7 and all coprime-to-p distinct speeds through 35. There were 1089 exact pair integrals. The period T follows from the exact permutation proof, not the check. No global LRC(14) claim; small-ratio and low-gcd actual minority cases remain.
