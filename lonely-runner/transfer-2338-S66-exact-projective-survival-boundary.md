# S66 transfer: exact projective distance to the survival failure halfspace

Read [session S66](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52664), the pinned [HYP-2705](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2705-lrc14-apex-gibbs-propagator-synchronizer.md), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-apex-gibbs-propagator-synchronizer-codex-s66.md), [exact source script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_fs_synchronizer_gibbs_codex_s66.py) and its output. The new result gives the *best possible* geometric failure radius for a specified histogram and linear expectation, not an arithmetic bound on the physical correlated phases.

## Exact projective optimization

For a finite probability vector p, scores c_i in [a,b] with a=min c_i,b=max c_i, and threshold a<tau<mu=sum p_i c_i, consider positive-amplitude rays sqrt(p_i), sqrt(q_i). Their Fubini–Study angle is d=acos(sum sqrt(p_i q_i)). Complex phases cannot increase the modulus of the overlap, so the nearest violating complex vector may always be chosen phase aligned. The score expectation is the *quadratic* observable <psi,diag(c)psi>, rather than a linear functional on amplitudes.

Define w_i(l)=1+l(c_i-tau), F(l)=sum p_i/w_i(l), 0<=l<=1/(tau-a), using the lower-semicontinuous endpoint convention (0/0=0 for a zero p_i, positive/0=infinity). The exact minimum distance to {q : c dot q<=tau} is

**d_min = acos sqrt(min_l F(l)).**

Proof: for l below the upper endpoint and any violating q,
(sum sqrt(p_i q_i))^2 <= (sum p_i/w_i)(sum w_i q_i) <= F(l).
Continuity gives the same endpoint bound. F is convex since its second derivative is sum 2p_i(c_i-tau)^2/w_i^3; F'(0)=tau-mu<0. If its minimum lies in the interior, F'(l)=0. Put Z=sum p_i/w_i^2. The identity Z=F+lF' gives Z=F at that minimizer. The law q_i=p_i/(F w_i^2) has mass1, weighted mass sum w_i q_i=1, and therefore score exactly tau. Cauchy is equality. If the minimum is at l=1/(tau-a), all coordinates with c_i=a have p_i=0. On the other coordinates define the same q. The one-sided derivative <=0 yields Z<=F; distribute the leftover 1-Z/F arbitrarily on the min-score coordinates. Again the weighted mass is1, so the score is tau and the overlap bound attained. This handles all reference support degeneracies. At tau=a the answer is acos sqrt(sum_{c_i=a}p_i); below a the violating set is empty. If mu<=tau the reference itself violates.

In particular any rational l in the indicated interval supplies an exactly checkable certificate: squared overlap greater than F(l) implies the score exceeds tau. Only the score-level aggregated histogram is required; named coordinates with the same c can be coalesced without loss for this specific quadratic observable.

## Range-only comparison and contractivity

For a normalized state psi and phi, any diagonal c expectation difference is bounded by (b-a) sin d_FS, not merely the norm of a linear functional applied to amplitudes. Indeed TV(p,q)<=sqrt(1-(sum sqrt(pq))^2) by Cauchy on (sqrt p ±sqrt q), and the latter is <=sin of the complex-ray angle. The gap-only radius asin((mu-tau)/(b-a)) is sharp when only the gap is specified: choose binary endpoint distributions symmetric around one half.

There is a strictly stronger sharp bound with both means fixed:
d_min >= asin sqrt((mu-a)/(b-a)) - asin sqrt((tau-a)/(b-a)).
Map state i to a Bernoulli bit with success probability (c_i-a)/(b-a). Cauchy separately for its two output fibres shows affinity cannot decrease under this channel. The two output means lie in [0,1], so their angle is the displayed difference or larger. Equality is attained by distributions supported on the two endpoint values. The same Cauchy proof for any stochastic channel gives the exact nonexpansion of the probability-amplitude angle under the IID death chain. This nonexpansion is not a quantitative physical mixing result.

## Exact seven-packet examples

Use c=(0,1,1,1,1,0,-4). From fully missed depth six, two and three IID uniform draws give aggregated laws on scores (1,0,-4) respectively (30,18,1)/49 and (300,42,1)/343, by the source recurrence. They have expectation 26/49 and 296/343. For tau=0, write their masses as A,B,D. The root solves A/(1+l)^2=4D/(1-4l)^2, so l=(sqrt A-2sqrt D)/(4sqrt A+2sqrt D) and F*=B+(2sqrt A+sqrt D)^2/5. In these two examples:
* r=2: F*=(211+4sqrt(30))/245, d_min approximately 0.2240208576 rad. A rational certificate uses l=7/48, F=366/385, i.e. sin^2 d<19/385.
* r=3: F*=(1411+40sqrt(3))/1715, d_min approximately 0.3789534361 rad. l=43/200 gives F=167864/194481, i.e. sin^2 d<26617/194481.
The range+means-only radii are 0.1522446329 and 0.2973366896 rad respectively. The actual floor gate is tau=(13-k)/7, not zero; substitute that threshold in the same exact formula only if the reference expectation exceeds it. For example r=2,t=6 at k=10 gives tau=3/7 and d_min approximately 0.05680438, whereas at k=9 the reference itself is below the floor. At r=3,t=6,k=9 (tau=4/7), the radius is approximately 0.19114094. Thus a nonnegative currency certificate does not imply floor safety. Real physical profiles must still be shown to meet the appropriate overlap threshold.

One sign correction in the source Gibbs analogy: when E=max(0,-currency), exp(-beta E) at low temperature selects *zero* obstruction, not the positively charged offending depth. To select the largest obstruction one needs exp(+beta E) or energy -E. The rational death-chain ledger itself is unchanged.

## Exact replay

For the three scores (-4,0,1), all 231 three-part compositions q of denominator20 and l in {1/6,1/9,1/20,1/31}, set tau=c·q and p_i=q_i w_i(l)^2/sum q_j w_j(l)^2. Whenever q is nonconstant in score, mu>tau because w^2 is strictly increasing. Then F'(l)=0 and squared maximal affinity is exactly reciprocal sum q_i w_i^2. 912 nontrivial cases checked using integer arithmetic; 12 constant score cases skipped. Reproduction:

```python
count=0
for i in range(21):
    for j in range(21-i):
        k=20-i-j; q=(i,j,k); c=(-4,0,1); t=k-4*i
        for L in (6,9,20,31):
            D=20*L
            w=[D+20*z-t for z in c]
            assert min(w)>0
            S=sum(x*b*b for x,b in zip(q,w))
            M=sum(x*b*b*z for x,b,z in zip(q,w,c))
            if 20*M<=S*t: continue
            assert sum(x*b for x,b in zip(q,w))==20*D
            assert sum(x*(20*z-t) for x,z in zip(q,c))==0
            assert 20*D*D<=S
            count+=1
assert count==912
```

This sharpens the projective component of HYP-2705 exactly, and is independently algebraically audited. It does not assert the existence of an arithmetic phase map with the required overlap, an upper bound for actual LRC correlation, a quantum speedup, or an unrestricted LRC proof.
