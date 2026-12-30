# True all-time negative-collar owners: exact post-exit overshoot law independent of their descent CLT

Extends the [conditional true-owner cooling CLT](https://github.com/eliottcassidy2000/each-problem/commit/3f3df3c6bc22228b931833fd4d7cd397704f63b6). Use q∈[Q,2Q) in any fixed odd dyadic progression, k→∞, k<=ln(Q)/200, x=2q8^k−5 and y=2q9^k−5. Condition on the genuine event O that no smaller positive source EVER visits y (equivalently any site of the marked corridor). Previous work proves O has proportion >.457−o(1) and uniform symmetric-difference approximation by a short ternary mask.

Let τ be the first strict drop below x after y, in shortcut steps. If it lands at v, set Z=log₂(x/v); ignore the negligible event with no drop in a fixed sufficiently large linear clock. The joint limit conditional on O is
    ((τ−(g/μ)k)/sqrt(k), Z) ⇒ (G,Z∞),
where g=log₂(9/8), μ=1−log₂(3)/2, σ=log₂(3)/2, G∼N(0,σ²g/μ³), and G and Z∞ are independent. The limiting overshoot Z∞ lies in [0,1] and has an explicit regenerative distribution.

## Ladder increments and the overshoot formula

Let X take values 1 and 1−a with equal probability, a=log₂3, and S_j=sum of j such increments. Let T_1=min{j>=1:S_j>0} and Y=S_(T_1), the first strict ascending ladder height. Positive drift ensures T_1 finite; indeed the tail P(T_1>n)<=P(S_n<=0)<=ρ^n where ρ=E[2^(−X/2)]=(1+sqrt(3))/(2sqrt(2))<1. Here Y∈(0,1], because only the +1 increment crosses. Its distribution is nonarithmetic: it assigns positive mass to 1 (an immediate positive step) and 2−a (one negative then one positive), whose ratio is irrational by unique factorization of 2 and3. Strict successive new maxima therefore have i.i.d. ladder heights with mean m=EY>0, and the crossings of any positive level b are the renewal crossings of these heights.

The classical [Blackwell nonlattice renewal theorem](https://msp.org/pjm/1953/3-2/pjm-v3-n2-p03-p.pdf) yields the limiting excess law
    P(Z∞>u)=E[(Y−u)_+]/m,  u>=0.
For clarity, condition on the last renewal value s<=b: the crossing event with excess >u has kernel P(Y>b−s+u). Integrating this bounded monotone, compactly supported kernel against renewal measure and applying Blackwell by upper/lower step approximations gives the formula. Thus the limiting excess has a density P(Y>u)/m for almost every u and is continuous; E Z∞=E Y²/(2m). This is not an exponential or uniform model.

## Independence from descent time

For large deterministic level b, stop first at level b−b^(1/4). By the first-passage CLT, its centered time divided by sqrt(b) has the same Gaussian limit as the crossing of b; the shift b^(1/4)/μ is negligible at this scale. Conditional on the past, the remaining height is between b^(1/4)−1 and b^(1/4). Strong Markov gives a fresh random walk, and the nonlattice renewal limit is uniform over that interval because its lower end tends to infinity. Thus the conditional limiting law of the final overshoot is the same equilibrium excess, independently of the early time and path. The additional crossing time is O_p(b^(1/4)) uniformly: at C b^(1/4) steps with C>1/μ fixed, the positive drift walk exceeds the remaining threshold with probability tending to one by a Chernoff bound. Hence the rescaled full crossing time differs from the early one by o_p(1). This proves the product limit.

## Transfer to genuine integers, including the height perturbation

The proof of the physical owner CLT gives a period 3^L 2^(N+d)=o(Q) for any fixed linear parity horizon N=Ck and L=floor(.6 lnQ) as before. Its true-owner exceptional set is o(Q). Hence the parity-word law through N conditional on the actual owner event has total variation o(1) from iid fair bits. Fix the finitely many prescribed dyadic exit bits. The free-word starting height w0 is affine in q, with its multiplicative ratio to y fixed by these bits. Thus b(q)=log₂(w0/x)=gk+c_d+o(1) uniformly in q, with c_d determined by the named finite prefix. This stronger deterministic-barrier approximation, not merely O(1) variation, is useful for overshoots.

Prior to descent the total logarithmic affine correction is <=N/(3x ln2)=o(1), so all physical barriers lie within ε_Q=o(1) of b0=gk+c_d for a deterministic ε_Q. Couple the pure walk at level b0−ε_Q to the physical crossing. If its excess exceeds 2ε_Q, this single crossing crosses both lower and upper barriers and is the actual first descent; the physical excess differs from the walk excess by at most 2ε_Q. The probability of the exceptional small excess tends to zero by the continuous renewal limit, and the event with no crossing by N has probability o(1) for C>g/μ. The finitely many initial exit steps are negligible for the time CLT. This proves the joint physical limit and its independence even after conditioning on true owners.

## Quantitative new landing predictions

A count of first ascending paths through n=800 with exact integer sign decisions gives
    EY ≈ .7247907453,
    EY² ≈ .6232990076,
    E Z∞ ≈ .4299854901,
    P(v/x < 3/4 | O) → P(Z∞>log₂(4/3)) ≈ .4626304057.
Tail probability of the first-ladder truncation is bounded by ρ^800<10^(-12); decimal sums are numerical evaluations of explicit logarithms, not a simulation. The exact analytic distribution is the expectation formula; the following replay computes the moments by summing the finite first-hit word counts.

```python
from collections import Counter
from math import log2,sqrt
N=800; a=log2(3); u=log2(4/3)
D={0:1}; mass=mean=second=tailint=0.
for n in range(1,N+1):
    E=Counter()
    for o,c in D.items():
        for j in (o,o+1):
            if 2**n>3**j:
                y=n-a*j;w=c/2**n
                mass+=w;mean+=w*y;second+=w*y*y
                tailint+=w*max(0,y-u)
            else:E[j]+=c
    D=E
print(mass,mean,second,second/(2*mean),tailint/mean)
print('remaining',sum(D.values())/2**N,'Chernoff upper bound',((1+sqrt(3))/(2*sqrt(2)))**N)
```

This sharpens the earlier first-passage CLT to an independent landing-height distribution. It remains a typical statement within a positive physical fraction of the named family, not a bound on every trajectory or a proof of Collatz. The exceptional late outgoing behavior remains a separate target.
