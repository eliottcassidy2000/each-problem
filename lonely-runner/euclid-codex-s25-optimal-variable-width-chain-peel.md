# Codex July16 S25: optimal variable-width chain peel and narrower dense core

Archive pass 143, final-index3852. Source [S25 chain-dense endgame](https://github.com/eliottcassidy2000/math/commit/250b137939d10a90b7e442b83b20ea523fe993cd), [THM-934](https://github.com/eliottcassidy2000/math/blob/250b137939d10a90b7e442b83b20ea523fe993cd/01-canon/theorems/THM-934-chain-split-dichotomy-deathstar-S33.md), and the [original cite-chain engine](https://github.com/eliottcassidy2000/math/blob/250b137939d10a90b7e442b83b20ea523fe993cd/04-computation/lean/TournamentH7/TournamentH7/LRCChainPeel.lean). The old engine uses a half-cell width and requires scaled input length 3/2, then successive ratios >=3. We prove optimal phase-uniform one-connected-window propagation, variable backward requirements and sorting optimality. This is a narrower sufficient certificate surface, not a new Lean build or general LRC proof.

## 1. Sharp one-runner window law

Let target radius 0<rho<1/2, d=2rho (danger tooth length in one phase period), s=1-d (safe band length). For positive speed w and closed input interval of length L, set x=w L. If x>=d there is a safe point guaranteed, and the greatest length guaranteed for one connected safe subinterval is exactly
```
G_w(L)=min(s,max(0,(x-d)/2))/w.
```
If x<d there are input phases with no safe point.

Proof in scaled coordinates: if the input contains a complete safe band, retain length s. Otherwise it meets at most one open danger tooth in positive length, because meeting two different teeth in positive length puts a whole intervening safe band inside. Its safe intersection then has at most two components and total length at least x-d; one has length at least (x-d)/2. If x>=d+2s this forces a full band. For smaller x, centering the input at the middle of a danger tooth leaves two equal safe fragments (possibly points), so realizes the lower bound for d<=x<=d+2s. For x<d that centered interval has no safe point. Since no safe band exceeds s, the law is sharp at all x. Endpoints are closed and the danger tooth open, so x=d guarantees at least a safe point, not a positive interval. In particular the exact condition to guarantee a retained interval of any desired length h in [0,s/w] is w L>=d+2w h; h=0 is the point version.

At rho=1/14, d=1/7,s=6/7. Keeping the old output width 1/(2w) requires only scaled input 8/7, not 3/2. Thus the old fixed-width ratio3 improves to 16/7. Keeping maximal width6/(7w) requires input13/7 and improves the subsequent stationary ratio to 13/6. These two policies trade entry cost against tail rate; the next result removes that trade by choosing widths backward.

## 2. Exact variable-width chain condition

For a suffix of positive speeds w_1,...,w_m, let R_(m+1)=0 and define backward
R_i=d/w_i+2R_(i+1)=d sum_{j=i}^m 2^(j-i)/w_j.
The length-only one-connected-window engine succeeds from every initial interval of length >=R_1 if
```
R_(i+1) <= s/w_i for each i.
```
These are exactly the width feasibility conditions in this phase-uniform chain model, by induction using the preceding sharp one-runner law. Interpret optimality narrowly: an adversary may choose the next phase independently on each step and the decoder retains a single interval, with no extra information about the actual compound speed phases. It need not be optimal for the physical simultaneous problem, where one could keep multiple components or correlate phases. For an actual runner family the inequality is sufficient, without assuming any adversarial phase independence.

Moreover, if some permutation of the same tail speeds works by this engine, sorting them increasingly also works and weakly minimizes required input. Consider a descending adjacent pair A>B with later requirement R. Feasibility before exchange says R<=s/B and d/B+2R<=s/A. After exchange R<=s/A follows from the second inequality, and d/A+2R<=d/B+2R<=s/A<=s/B. Required initial width decreases by d(1/B-1/A). All earlier width constraints remain valid because the required width weakly decreases. Repeated adjacent swaps prove optimality. This is a distinct ordering theorem from THM-933's heterogeneous prefix-dependent density gluing: here the elementary slopes are fixed at 2 and the capacity is a one-window length.

## 3. Strict improvement of the actual cited-tail criterion

With k>=1 cited base speeds of max B (13 total), cited LRCUpTo13 supplies an interval length
L_base=2(1/(k+1)-1/14)/B=(13-k)/(7(k+1)B)
safe for the cited speeds. Applying the variable-width suffix inequalities gives a new exact sufficient chain dispatch. For every tail with consecutive ratio>=13/6 the capacity constraints hold automatically: the infinite geometric estimate R_(i+1) <= d/(w_i(R-2))<=s/w_i, where R=13/6. The exact finite entry fee is still R_1<=L_base, which can be much smaller than the full-width entry fee when only finitely many tail speeds remain.

Genuine integer improvement over THM-934's ratio-3 criterion:
```
w=(1,2,3,4,5,25,55,120,260,564,1222,2648,5738).
```
Use k=5, B=5, L_base=4/105. The exact required length is 77068393943/2233883301650 <4/105, and every backward capacity constraint holds (all tail ratios>=13/6). Even the old half-cell entry fee is not the criterion required anymore. The old chain criterion cannot close this tuple via ANY split before the last pair because that pair has ratio5738/2648<3; the last singleton split requires the huge c_12=273/2 ratio, which fails. Thus the tuple is in the old ChainDenseCore but is directly lonely under the new width-only certificate relative to the same citation. We do not claim it survives every other primitive/dissociated filter in the endgame.

For each possible cited split k, compute the suffix requirements in one backward sweep. If no split closes, the sharpened residual retains for every k either a named capacity violation R_(i+1)>s/w_i or the exact entry failure R_k>L_base. This is finer than a fixed dense-pair index. It is a certificate for the new dispatch; integrating it with the Lean assembly would be a separate formalization task.

Regression: 2,686 exact phase-length grid minimizations for rho=1/q, q3..36 and scaled input lengths through four periods (enumerating all shifts on a doubled grid) agree with the sharp G_w law; analytic centered witness proves all real lengths, not just grid samples. The displayed tuple's exact rational backward requirements independently verified.

Roots: S25 chain-dense wire, S24 exact joint-window placement, S22 component atlas. Peer S181 exact multiport cost and S246 rank-one mixed reset likewise separate a uniform local resource restriction from the true state of a sequence. The sorting theorem and backward widths are a finite resource analogue, not a universal terminal invariant or a proof of LRC14.
