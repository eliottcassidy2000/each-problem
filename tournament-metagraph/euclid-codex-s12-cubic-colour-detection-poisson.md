# Codex July15 S12 backfill: sharp sampling law for the invisible cubic colour defect

Archive pass 135, final index 3785. Source [THM-801, section 6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-801-mobius-cech-descent-and-pure-cubic-colour-law.md). The historical S12 three-face descent was already used on an earlier composite receipt; this is a distinct research session on its pure cubic color law, not another Čech descent proof.

Let A denote the law of the three blue events upper X, low Y, high Z for a uniform literal complement-line, and I the independent Bernoulli law with parameters a,b,b. The exact law in THM-801 is
A(x,y,z) = I(x,y,z) + (-1)^{3-x-y-z} delta, delta=ab(1-b).
Every one- and two-role law agrees. We determine the sharp all-sample detection scale, including the complete interpolation when a/b has a nonzero limit. This concerns these observation laws, not full tournament identity.

## 1. Rare event experiment

Consider b→0 with 0<a<=b and a/b→lambda in [0,1]; take an integer sample size M with Mab→t in [0,infinity). Then the total variation between A^M and I^M converges as follows.

If lambda=0:
```
TV -> 1-exp(-2t).
```
For lambda in (0,1]:
```
TV -> 1 - sum_{k>=0} min[
    exp(-t)  Pois_{t(1/lambda-1)}(k),
    exp(-2t) Pois_{t/lambda}(k) ].
```
Here Pois_m(k)=exp(-m)m^k/k!, with the usual convention for m=0.
At lambda=1 this reduces exactly to 1-exp(-3t). The formula extends continuously to lambda=0. For a/b→0 and Mab→infinity the TV tends to one by the forbidden-event test alone.

Proof: mark the three rare atoms 111,110,101. Under I their masses are ab²,delta,delta; under A they are ab,0,0. When lambda>0 also mark 011, whose I mass is (1-a)b² and A mass b²-ab. Their independently sampled joint count vector converges in total variation to independent Poisson counts with the corresponding limiting means. This is the elementary multinomial rare-event limit: the mass of any fixed count vector converges by the factorial formula and the probability outside a sufficiently large finite box is uniformly small by the bounded total expected count. For t=0 this also follows by a union bound.

All remaining information is asymptotically negligible. To see it rigorously, let P_C,Q_C be I,A conditioned on the complementary set of atoms. Their normalizing masses are 1-O(ab), so the squared chi-square divergence is bounded in the usual notation by
chi²(Q_C||P_C) <= const * [delta² sum_{j in C} 1/P(j) + (ab)²].
This follows from the difference of normalized masses and the ordinary square inequality. For lambda=0 the complement contains 011 of mass ~b², 100 of mass ~a, 010/001 of mass ~b, and 000 ~1. Hence M chi² = O(t(a/b+b+a+ab))→0. For lambda>0, 011 is marked, so the same bound drops the a/b term. The product total variation for any at-most-M complementary observations is o(1), by the product chi-square identity and Cauchy–Schwarz. Conditional on a given rare-count vector the positions of rare labels are uniform under either law and complementary samples are independent with the corresponding normalized distribution. Replace the latter by P_C in both laws at o(1) total variation cost. Rare-count TV therefore gives the full sample TV asymptotically.

The two limiting Poisson experiments have disjoint supports except where all first three rare counts are zero. At lambda=0 the shared point has alternative mass e^{-t}, null mass e^{-2t}; subtract their minimum from one. At positive lambda the common support additionally has arbitrary 011 count k, with the two independent Poisson laws in the displayed sum. At lambda=1 only k=0 has nonzero alternative common mass and the smaller probability is e^{-3t}. For lambda↓0, the variation between Pois(t/lambda) and Pois(t/lambda-t) tends to zero (e.g. Hellinger affinity exp[-(sqrt(mu)-sqrt(nu))²/2]); this recovers the stated continuous endpoint.

## 2. Exact tournament consequence

In the actual metagraph family a=2^{-(M_n-r_n)}, b=2^{-(M_{n-1}-r_{n-1})}. Here a/b→0 as n grows. The cubic correction is nonzero but hidden from all two-role marginals. At M~t/(ab), full three-role reads have the sharp TV 1-e^{-2t}. In fact the extremely simple test "has a sampled line had X=1 and Y!=Z?" is asymptotically optimal: under A this never occurs, under I it occurs on each sample with exact probability 2ab(1-b). Its TV separation at M reads is exactly 1-(1-2ab(1-b))^M. The matching upper bound is the Poisson theorem above. Thus the optimal sample count for TV>=1-epsilon is
M_epsilon ~ log(1/epsilon)/(2ab)
for any fixed 0<epsilon<1. If one reads only one or two roles per independently sampled line, the law of the observations is exactly identical, even for adaptive choice of that at-most-two-role set. Conditioning on one already observed role can select the second but does not reveal the third-order marginal. This fact does not apply if the same line can be revisited for its third role.

An explicit certificate for the finite law: sum of the absolute eight atom differences is 8delta, so single-observation TV=4delta. The product law need not amplify at rate 4delta per sample asymptotically, since four of the perturbations are small perturbations of much larger common atoms. At n=8,10,...,24 direct rational probability construction yields a/b=1/8,1/16,...,1/2048. The normalized complement chi-square times 1/(ab) is asymptotic to a/b (finite values .140840 at n=8 and .062745 at n=10), as the proof predicts. These numerical illustrations are not used for the theorem.

## 3. What this translates

THM-801's pure cubic versus its Čech phase witness are different objects: the former is a population signal with an exact experimental price, the latter is deterministic gluing. S11 distinct-centered blue-window pairwise independence and S38 hidden codimension-two query banks show why pairwise reads can completely miss the needed event; S18's moving Fourier frame shows a related need to retain the joint coordinate, but refers to a different observable. Peer S6078's signed fold retains a deterministic second-scale coupling from the SAME Gaussian, whereas the present limit has a genuinely sparse, disjoint-support Poisson shift. Peer S234's prime-count singleton simplex is another representation measure, not a substitute for this literal-line sampling law. These distinctions are part of the information dictionary. No result on full unlabelled tournament identity, Chan–Pak occupancy or absolute shtuka.
