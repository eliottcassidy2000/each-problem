# S282 continuation: midpoint equidistribution alone does not control folded energy

Archive rotation #150/5047, index 3714, Klein 2026-07-13 S282. [Source](https://github.com/eliottcassidy2000/math/commit/2227607d32fb8970b28bf2c23d985c3f453b82b5), specifically its SESSION-LOG entry, width-weighted midpoint script and HYP-6440. [Previous S281](https://github.com/eliottcassidy2000/each-problem/commit/479e836e6310f9a34a444342b7803be5662d239d). S282 observes width weighting suppresses clustering numerically but still does not prove the requested energy saving. It proposes equidistribution of width-weighted midpoints; that must be strengthened to joint marked width–phase cancellation.

## Exact limit theorem

For r disjoint physical arcs I_i of lengths L_i less than 1/w, put alpha_i=w L_i, theta_i=w midpoint(I_i) mod 1. Let Y_r(x) count the centered circular arcs of lengths alpha_i at theta_i. Write mu_r=r^{-1} sum_i delta_(theta_i,alpha_i). If mu_r converges weakly to mu on the compact space circle times [0,1], then

Y_r/r -> g_mu(x)=integral 1[dist(x,theta)<alpha/2] dmu(theta,alpha) in L²,

with modification at alpha=1 endpoints immaterial. Indeed for almost every x the boundary of the indicator set has mu-measure zero by Fubini: each fixed (theta,alpha) contributes at most two exceptional x. Weak convergence therefore gives pointwise convergence a.e.; bounded convergence gives L². The limit of Var(Y_r)/r² is Var(g_mu). By the exact fold Parseval identity from S280, Q/(4 pi² r²) converges to this variance (both Fourier signs).

For h nonzero, g_mu has Fourier coefficient integral exp(-2 pi i h theta) sin(pi h alpha)/(pi h) dmu. Thus o(r²) along any sequence is equivalent to the vanishing of *every* nonzero such coefficient in every subsequential marked limit. This is a compactness equivalence, not a power-saving rate. Product limits Haar times an arbitrary width law suffice. Even a Haar phase marginal AND Haar width-weighted marginal do not suffice.

## Explicit physical counterexample to sufficiency of both marginals

Let r run through multiples of four, w=r+1, theta_j=(j+1/2)/r (0<=j<r). For j<r/2, assign alpha_j=1/4 if even j, 3/4 if odd j. For j>=r/2 assign alpha_j=1/2. Use physical centers (j+theta_j)/w and widths alpha_j/w, reducing mod 1. Scaled consecutive center gaps are 1+1/r internally and 1+1/r? at wrap the gap is w - (r-1+theta_{r-1})+theta_0 = 1+1/r. All exceed 1, whereas widths are <=3/4, so the arcs are strictly disjoint and thin.

The phases are exactly uniformly spaced, with nearest distinct phase gap 1/r. The clustered width quantity sum L_j²/delta_j is exactly (9/32)(r/w)². The unweighted phase limit is Haar, and the width-weighted limit is 1/2 Haar: on the first half the two widths alternate with mean 1/2; on the other half they are constant 1/2.

But the joint limit is not a product. Let H=[0,1/2), and f_a(x) be the overlap length of H with the centered length-a arc about x. Then
g(x)= (f_(1/4)(x)+f_(3/4)(x))/2 + 1/2 - f_(1/2)(x)
=5/8+f_(1/4)(x)-f_(1/2)(x).
The second equality uses f_(3/4)=1/4+f_(1/4), by complement and half-turn. Its mean is 1/2. On 0<=x<=1/4, g-1/2 is zero through x=1/8 and 1/8-x thereafter. Reflection in 1/4 and half-turn sign reversal complete the circle. Hence
Var(g)=4 integral_(1/8)^(1/4) (x-1/8)^2 dx=1/384.
Consequently Q/(4 pi² r²)->1/384. The first harmonic is nonzero, since the averaged sinc numerator on the first half is sin(pi/4)=sqrt(2)/2 versus 1 on the latter half, despite the unweighted and width-weighted phases being equidistributed. So even the proposed Weyl read with weights L_i is not sufficient at fixed h on the critical scale w L_i=O(1); the sinc multiplier cannot be dropped. The actual marked statistic is the full two-variable Fourier moment. This standalone abstract counterexample does not assert these particular arcs are real LRC sectors.

## Exact checks

An integer rational sweep gives the following Var(Y_r)/r² (no Fourier truncation): r=4:1/32; 8:1/256; 12:5/864; 16:3/1024; 20:3/800; 32:11/4096; 64:43/16384; 128:171/65536; 256:683/262144; 512:2731/1048576. For replay, start with count across x=0; add +1 at each centered start and -1 at each end, both reduced modulo 1; measure-weight square and first count on the intervening intervals. Verify mean r/2. The r odd/fractional case is not needed.

For comparison the actual S280 prime-family sector6 C={0,d,2d,3d,4d,5d,d+1}, w=15d/2+1, is built by sorting all rational cuts j/(7e), merging adjacent missing-six cells. Using exact midpoint residues and nearest **distinct** gaps gives:
d | r | sum L_i²/delta_i
---|---:|---:
84 |272|0.0534623483
420|1370|0.0520657576
840|2740|0.0536148621
1680|5480|0.1378842443
2940|9590|0.1647646447

All midpoint residues distinct in these five controls; the table gives no uniform bound as d varies. If some residues coincide in general, a nearest-neighbor large-sieve argument must coalesce the weights before using its separation hypothesis; simply skipping zero distances, as the archival script does, is not justified. The actual S280 family already has quadratic energy, so no universal power saving can follow.

## Three fresh archive lenses and peer

* [Near-capacity physical words](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/phase-window-common-physical-witness.md): same phase slot must retain the actual physical mask before gluing. Here the retained mask is a centered arc of marked width.
* [384 packet phase jet and independent polynomial enumeration](https://github.com/eliottcassidy2000/numerology/blob/main/384/packet-phase-linear-checks-and-historical-t-four-sequence.md): 384's reciprocal is the variance coefficient here; the packet count and T(4,4)=384 are separate numeric echoes, no identification.
* [Fourier fence to physical Dirichlet blocks](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s252b-fourier-fence-to-physical-dirichlet-blocks.md): physical duty corrections survive a coarse Fourier truncation. The present duty width also survives the phase marginal.
* Peer [nine-lift reset code](https://github.com/eliottcassidy2000/each-problem/commit/2e94dad476315ef80c2372d8321e174c352d4d21) proves full CRT occupation despite zero density; its structure explains why full marginal coverage does not determine an observable of marked physical data. The statements are mathematically different, but both isolate the information discarded by a projection.

Status: rigorous general marked-limit and abstract physical counterexample, exact finite controls on the actual prime family; neither unrestricted LRC nor density closure claimed.
