# Canonical inverse of the compact sign-flip tower (KPS Nov10 S22)

Source [THM-5130(B,C,F1)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md). Its sign-flip levels have distance delta=1 or 2. We restrict to the compact levels i=1,m=0 (a=delta+1), retain all four physical coordinates, and solve the unknown-symbol arithmetic inverse exactly. Larger gadgets with i>1 or m>0 are excluded from this inverse theorem.

Put alpha=2^delta+1, gamma=3^delta+2^delta. The level map on (r,M,h,E) is
r'=-r,
h'=r+2^(delta+1) M,
E'=r+alpha M-h,
M'=alpha(h+r)+2 gamma M-E.
For a physical pair with two selected vertices, M>=2h (THM-5130 F1). The result also applies to any seed satisfying that inequality, even if it has a different selected-set size.

## Unknown-symbol decoder

Given a candidate output with h'+r'>0,
delta=1 exactly when 8(E'+r')>=5(h'+r'), otherwise delta=2,
for every output of a compact level from a base with h>0,M>=2h.

Proof: E'+r'=alpha M-h. At delta1, the difference 8(E'+r')-5(h'+r')=4M-8h>=0. At delta2 it is -8h<0. The label is forced by a literal physical half-bound, with a strict separation on one side. Equality allowed on delta1. This is not a congruence test or a heuristic based on approximate slopes.

After deciding delta, the integral inverse is uniquely
r=-r', M=(h'+r')/2^(delta+1),
h=r+alpha M-E',
E=alpha(h+r)+2 gamma M-M'.
Check exact integer division and physical necessary bounds; every successful forward reapplication reconstructs the given state. For a finite explicitly known seed bank with |r|=1, M>=2h, h>=1 and 0<=E<=h, compact history membership is decidable exactly by this backward peel: at each stage stop successfully if the state is a seed, else peel the unique forced label, rejecting if any necessary condition fails. Every step decreases h since h' >=8h-1>h. Thus O(log h') arithmetic steps, and if a seed is reached the reconstructed word gives literal witnesses. No need to assert that an arbitrary arithmetically admissible predecessor is a physical pair. Different seeds may occur along one history; uniqueness refers to the continuation symbols, not underlying physical graph identity.

## Exact mixed-word integral lattice

In order (r,M,h,E) the matrix is
[[-1,0,0,0],[alpha,2gamma,alpha,-1],[1,2^(delta+1),0,0],[1,alpha,-1,0]].
Determinant -2^(delta+1). Both 3x3 quotients on (M,h,E) have identical reduction mod2,
K=[[0,1,1],[0,0,0],[1,1,0]].
Its image is the plane second coordinate zero, its kernel span(1,1,1) misses that plane, so every positive power has rank2. Full mixed product has rank3 mod2 because r acts by a unit and the lower block product is K^length. Its determinant is a power of two, so integer Smith factors for ANY nonempty compact history are
**1,1,1,2^{sum(delta_j+1)}**.
The single large dyadic defect accounts for every new level even though delta can vary. This does not claim the lattices for different words coincide, nor that all vectors in an integral image have physical witnesses. With the explicit inverse, nested same-word integrality is decidable by repeated exact division.

Independent exact replay: start from 12 transitive selected-pair states delta0=1,2 and m0=0..5, iterate every binary compact history through depth10, compare decoded symbols and recovered state at every level: 24,552 checks, all exact. The determinant and mod2 rank argument proves all longer products without enumeration. Historical roots: S22 sign-flip pair, S226 wild determinant-8 graft, S232 marked stabilizer receiver. Kaczynski's canonical strong-graft inverse and Hadamard's fixed-score moving handoff both retain the actual interface; the new inequality identifies one's compact tower symbol even when only arithmetic state is provided. The unrestricted seed problem and Chan-Pak remain OPEN.
