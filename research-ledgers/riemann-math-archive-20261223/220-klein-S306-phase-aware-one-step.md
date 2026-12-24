# Transfer 220/5047 — phase-aware one-step peel and the actual nonaligned obstruction

[Source THM-753/S306](https://github.com/eliottcassidy2000/math/commit/4e498660392669b25ecbd5f3c6b5f917df0e4efd) combines an aligned witness (v>=13 maxP) with an unsafe variance peel, and names the remaining hypothesis H as disc_v<6|G'_P|² at moderate, nonaligned v. We sharpen the clean branch by dropping alignment entirely, and prove the [S305 transfer's variance obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b56e8f02bdd09541182d354cbacb9acc741bb1cc) is genuinely in H, at every maximizing core time. No appeal to a global Lonely Runner theorem is needed for the family.

## 1. One-step phase-aware Lipschitz witness

For a nonempty set P of positive speeds let B=max P and m=M(P)=max_t min_{p in P}||pt||. Let t0 attain m, let d=||v t0+phi|| for arbitrary phase phi on the additional runner of speed v>0.

Then

    max_t min(min_{p in P} ||pt||, ||vt+phi||)
        >= min(m,(v*m+B*d)/(v+B)) = b.

If d>=m use t0. Otherwise move away from the nearest integer in the new runner's phase by exactly (b-d)/v (at d=0 either direction works). Its new distance is b<=1/2. Each old distance decreases by at most B*(b-d)/v, so every old distance remains >=m-B*(b-d)/v=b. This is a literal construction, not a measure estimate. In particular v>=13B and m>=1/13 implies b>=1/14 for *every* phase, aligned or not. For positive d the exact sufficient condition is v(m-rho)>=B(rho-d) if d<rho; if d>=rho and m>=rho no move is needed. More generally one can use an exact one-sided good-interval endpoint in place of the global Lipschitz B. The expression gives a lower bound, not an asserted exact optimum.

## 2. Exact slow-block maximum transfer

For arbitrary integer core S with maximum clearance m<=1/2 and maximizer u, consider cS together with a single unscaled runner of speed 1 and arbitrary phase phi. The preimages t=(j+u)/c, 0<=j<c, are a translated equally spaced grid. The slow runner's closed good arc at level m has length 1-2m. If c(1-2m)>=1, that arc contains at least one preimage regardless of phi. Thus the exact maximum remains m, because cS itself has maximum m and nothing can raise it. All maximizing times are precisely the preimages of core maximizers that also pass the slow test. The proof works for rational or irrational u, and is sharp as a grid-versus-single-arc guarantee. For multiple slow runners the analogous exact criterion is intersection of the preimage grid with their level-m good set; an interval of length >=1/c suffices.

## 3. The specific H obstruction, with exact maximizing times

Let R={1,...,12} minus {6} and S=R union {13}. A finite rational peak evaluation gives:

    M(R)=2/19, argmax R={3/19,16/19};
    M(S)=2/23, argmax S={4/23,19/23}.

The evaluator is complete: at a positive local maximum of the lower envelope of sawtooth distances, an active tent has a half-integer peak or two active linear segments of opposite slopes meet. Their intersection is j/(a+b) for speeds a,b. To see completeness, if no active slope changes at the point and all active slopes have the same sign, one side strictly increases, contradicting a local maximum. By reflection only t in [0,1/2] is needed. The 90 and 106 distinct candidate points are checked exactly in the replay.

Let P_c={1} union cR and W_c={1} union cS for c>=2. Since c(1-4/19)>1 and c(1-4/23)>1, the preceding transfer gives

    M(P_c)=2/19, M(W_c)=2/23, for every c>=2,

even if the slow runner receives arbitrary phase. In particular every true optimizer t0 of P_c has ct0 mod1 equal to 3/19 or 16/19; hence 13c*t0 mod1 is 1/19 or 18/19. **Every true optimum is nonaligned** to v=13c. Also v/max P_c=13/12, so the family is moderate, not isolated. For c even or divisible by 7 it is primitive covering (previous transfer). That transfer proved variance failure for all such c. Thus it literally contradicts the archived moderate/nonaligned H, not merely an unqualified variant of H. However the new phase-aware lower bound at d=1/19 gives b=2/25>1/14, and the true value is 2/23. All 13-speed counterfamilies are strictly lonely; only the proposed certificate fails.

The same geometry gives a count of all maximizing preimages: for each signed optimum u, count those j for which the slow arc contains (j+u)/c modulo one. With zero slow phase this is

    floor(c(1-m)-u) - ceil(cm-u) + 1,

where j automatically lies between 0 and c-1. For c a multiple of 19 the R case has exactly 30c/19 full maximizers (two signed optima), and for c a multiple of 23 the S case has exactly 38c/23, since u is not an integer. This separates actual optimum count from merely giving one witness.

## 4. Three archive connections and peer

* [THM-774/S301](https://github.com/eliottcassidy2000/math/commit/080188e6cddcf8a193b49e965f7d0e449125e791) already identifies S as a finite safe-measure minimizer and gives the Lipschitz lower bound on live mass. Here the same small core yields a new primitive, unbounded counterfamily to the variance observer; no global measure-minimality claim imported.
* [THM-1235/S396](https://github.com/eliottcassidy2000/math/commit/8c00bfad685b5dd6b2139bf17626b5cd304863ce) distinguishes scaling of the contact determinant slack from scale-invariant M. The present mixed dilation preserves exact M despite gcd one; the distinct active optimum denominator 19 marks the nonalignment of the added speed.
* [THM-1650/S144](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215) uses opposing Newton-polygon slopes to identify two branches. Here a real lower envelope uses opposing slopes to certify a finite peak bank; analogy only, not a constant-term theorem.
* [Peer S352 all-phase pair law](https://github.com/eliottcassidy2000/each-problem/commit/14c87eb59bfadb18514d1096287df3c3572dc402) keeps the actual residual arc instead of imposing common half-cell alignment. Our all-phase maximizer lift preserves an actual point, not a pair-intersection probability.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) keeps preimages separate from the quotient; [numerology](https://github.com/eliottcassidy2000/numerology) separates the real denominators 19,23 from unmarked prime echoes; [translations](https://github.com/eliottcassidy2000/translations) records the exact reversible read (peak bank plus phase) and does not infer equality of unrelated problems.

The proper one-step residual is now an actual geometric witness or certified live mass, not the false uniform variance bound. The arbitrary moderate-covering case remains open in this approach.

## Runnable exact replay (196 peak candidates, 23,998 lift points, 288 phase-aware witnesses)

```python
from fractions import Fraction as Q
from itertools import combinations
def norm(t):return min(t%1,(-t)%1)
def clear(W,t):return min(norm(v*t) for v in W)
def exact_peak(W):
    T={Q(j,a+b) for a,b in combinations(W,2) for j in range(1,(a+b)//2+1)}
    T|={Q(j,2*a) for a in W for j in range(1,a+1,2)}
    m=max(clear(W,t) for t in T)
    return m,{t for t in T if clear(W,t)==m},len(T)
R=[i for i in range(1,13) if i!=6]
S=R+[13]
assert exact_peak(R)==(Q(2,19),{Q(3,19)},90)
assert exact_peak(S)==(Q(2,23),{Q(4,23)},106)
def lifts(c,m,u,phase=Q(0)):
    return [(j+u)/c for j in range(c) if norm((j+u)/c+phase)>=m]
checks=0
for c in range(2,100):
    for W,m,u in [(R,Q(2,19),Q(3,19)),(S,Q(2,23),Q(4,23))]:
        for phi in (Q(0),Q(1,7),Q(3,11)):
            L=lifts(c,m,u,phi)
            assert L
            for t in L:
                assert min(norm(t+phi),clear([c*w for w in W],t))==m
                if W==R:assert norm(13*c*t)==Q(1,19)
                checks+=1
# Direct verification of the proposed witness, including nonzero phase
n=0
for W in ([1,2,3],[1,3,5],[2,5,9],[1,2,4,7]):
    M=max(W);m,ts,_=exact_peak(W);t0=min(ts)
    for v in range(M+1,4*M+1):
        for phi in (Q(0),Q(1,13),Q(2,7),Q(5,19)):
            x=(v*t0+phi)%1;d=norm(x)
            b=min(m,(v*m+M*d)/(v+M));sgn=1 if x<=Q(1,2) else -1
            t=t0+sgn*max(Q(0),b-d)/v
            assert min(clear(W,t),norm(v*t+phi))>=b
            n+=1
print('peak candidate checks',196,'lift checks',checks,'Lipschitz checks',n)

```
