# Archive 3614 — exact marked sector-transfer charges, two/three-step unbounded tails

Source [Klein S252](https://github.com/eliottcassidy2000/math/commit/b566f2aaf9a961e63ac0d29d92dc4802341bfd17), July 11, frozen index 3614. Read actual THM-713, its computation source, THM-701/710/711. The historical Lean core landing is reported by the archive; this pass is a separate mathematical proof. The source establishes finite-box k=8 cubic and k=9 quadratic rows but leaves the unbounded tail. Here we give new explicit **all-height lacunary subclasses** for both, independently of those finite boxes or any unproved base occupancy extremality.

## 1. Actual anchored occupancy transfer

E contains 0 and distinct positive offsets. Sector s=[s/7,(s+1)/7), s=0..6. M_E(t) is the set of empty bins, excluding bin0 which is always hit. N=|M|. For any f on {0,...,6} write F_f(E)=∫f(N_E(t)) dt and Tf(n)=((7−n)f(n)+n f(n−1))/7 (Tf(0)=f(0)). THM-710's factorial eigenlaw follows, but T is the independent fast-bin average, not a physical equality at finite speed.

Let K_s(y)=|[0,y]∩[s/7,(s+1)/7]|−y/7−(6−2s)/98, periodically extended. This is the continuous centered primitive of 1_sector_s−1/7. Define B_M(y)=(f(n−1)−f(n)) Σ_{s∈M} K_s(y), with B_empty=0. Partition slow t into actual constant-M slabs [a,b]. Then for any positive integral w outside E,

**F_f(E∪{w}) = F_Tf(E) + Q_f(E,w)/w**,
Q_f=Σ_slabs [B_M(wb)−B_M(wa)].

This is exact by integrating the conditional change when w hits a missing bin. At each event only named old offsets that cross sectors change M. Sum endpoint terms as jumps across the cyclic partition; simultaneous crossings may be resolved in any order. Each positive e crosses 7e times, including cyclic seam. The mass correction is a finite sum of rational periodic charges in w, period dividing 7 lcm(nonzero E), and can be reconstructed by one physical read per residue if F_Tf(E) known. This retains the actual occupied-bin register rather than estimating all seven miss-count probabilities separately.

For one crossing from s to s+1 mod7, let H be occupied bins of all other offsets, including the persistent zero anchor, and M^−={1,...,6}\(H∪{s}), M^+={1,...,6}\(H∪{s+1 mod7}). Define C_f as the maximum of |B_{M^-}(i/7)−B_{M^+}(i/7)| over s=0..6, all H⊆{0,...,6} containing 0, i=0..6. Piecewise linearity in y makes this finite bank exact for each local transition, even if some transitions are not physically realized. Consequently |Q_f|≤7 C_f Σ_{e∈E} e, valid globally and with no extra factor for number of moment coordinates.

## 2. The explicit lacunary rungs

Actual archival f3(n)=1−2n/3+17n(n−1)/90−n(n−1)(n−2)/45, f2(n)=1−2n/3+n(n−1)/6. Both majorize g(n)=1[n=0]+(1/3)1[n=1]. Exact local charge bank yields

7 C_f3=7 C_f2=4/7,
7 C_Tf3=7 C_Tf2=24/49,
7 C_T²f2=144/343.

See reproducible finite enumeration below (15,680 local controls).

**k=8 cubic row**: take ANY six-element anchored core A, then two positive integral offsets w1,w2 such that w1≥41 Σ A, w2≥41 Σ(A∪{w1}). No diameter bound on the old core. Since N_A≥1 and P(N_A=1)≤6/7 (the phase of any named positive offset lies in bin0 for exactly 1/7 of t, where N_A≥2), the exact transformed values
T²f3=[1,25/49,94/441,16/245,17/735,19/441,4/49]
give F_T²f3(A)≤(6/7)(25/49)+(1/7)(94/441)=1444/3087.
The threshold cap9=1979/4004 exceeds this by 46771/1765764. Both physical peels contribute at most (4/7+24/49)/41, leaving positive margin 43739/72396324. Thus F_f3(E)<cap9 on this entire unbounded class.

**k=9 quadratic row**: take ANY six-element anchored core A and THREE successive w_i, each ≥62 times the sum of all prior offsets. The transformed vector T³f2=[1,199/343,290/1029,36/343,17/343,17/147,104/343] has maximum over n≥1 exactly 199/343. cap10=55/91 exceeds it by 108/4459. The three chronological physical errors total at most (4/7+24/49+144/343)/62=508/(343·62); remaining margin 46/138229. Hence F_f2(E)<cap10 on this entire class.

In either case an asymmetric exact conductor uses Σ_i 7 C_(T^{last-i} f) Σ(previous)/w_i < the indicated margin. Ratios 41 and 62 are the smallest integers satisfying these particular bounds, not physical sharp thresholds. This proves actual finite-speed subclasses, not just limiting distributions. In particular there is no need to enumerate arbitrary old six-cores. One far element with seven/eight tightly correlated old offsets and multiple comparable high slopes remain outside this proof.

## 3. Source precision on majorant selection

The archived text calls cubic {1,3,6} the unique vertex tight at n=1, but its own table has quadratic {1,2,3} also tight at n=1. The cubic is not universally the better physical bound: their difference is (m3−m2)/45, which receives negative contribution from n=2, zero at n=3, positive at n≥4, not only n=5,6. On the ACTUAL base-seven digit rail E={0,1,7,7²,...,7⁶}, the seven nonzero sector reads are independent uniform digits. Hence m2=30(5/7)^7, m3=120(4/7)^7, gain=−25178/2470629. The quadratic is strictly tighter. This is an explicit example, not just independent sampling as an unsupported surrogate. It does not contradict the archived finite-box cap checks. Both rows are valid pointwise majorants; taking the minimum is always safe.

## Verification and reproduction

The exact 15,680 local transition-knot evaluations and 300 independent rational physical sweeps on moderate-size actual old cores (seed 3614, 60 per transformed f) verify all charges and bounds. The proofs of the hierarchical cases above use the uniform constants and therefore apply beyond those sweeps.

```python
from fractions import Fraction as F
f3=[F(1),F(1,3),F(2,45),F(0),F(1,15),F(1,9),F(0)]
f2=[1-F(2*n,3)+F(n*(n-1),6) for n in range(7)]
def T(f): return [((7-n)*f[n]+n*f[n-1])/7 for n in range(7)]
def K(s,y):
    return max(0,min(F(1,7),y-F(s,7)))-y/7-F(6-2*s,98)
def B(M,y,f):
    n=M.bit_count()
    return (f[n-1]-f[n])*sum(K(s,y) for s in range(1,7) if M>>s&1) if n else 0
def C(f):
    return max(abs(B(126&~(H|(1<<s)),F(i,7),f)
                  -B(126&~(H|(1<<((s+1)%7))),F(i,7),f))
               for H in range(1,128,2) for s in range(7) for i in range(7))
for f,k in [(f3,2),(f2,3)]:
    for j in range(k):
        assert C(f)==F(4,49)*F(6,7)**j
        f=T(f)
```

## Cross-branch dictionary

- [Self-dual dyadic cover marked tiling](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/self-dual-dyadic-cover-and-marked-tiling.md) separates the 64 phase read from the temporal update: the same warning here applies to missing-bin labels versus the scalar N. The finite charge depends on M, while T descends to N only *after uniform averaging*.
- [Pressure score shell dictionary](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s148-pressure-score-shell-dictionary.md) distinguishes signed named differences from the collapsed pressure score. Our centered primitive jump is the corresponding exact signed owner correction.
- [Pascal distance and five-point Burnside class](https://github.com/eliottcassidy2000/numerology/blob/main/20/20261219-euclid-pascal-distance-and-burnside-three-cycle-count.md): retain the second bit and the selected three-cycle instead of collapsing to a numeral. The degree-three majorant is wider than degree two, but the base-seven digit rail proves that an extra moment need not improve the bound. Analogy not equivalence.
- Peer [Hadamard S5929](https://github.com/eliottcassidy2000/each-problem/commit/12c46149ed61cedc5c3496b692f363e0715512b7) isolates the payment for aggregating marked height scales; our charge sums each named crossing once, then uses nested physical scale separation. Peer Cauchy's S89 [paired-path contraction](https://github.com/eliottcassidy2000/each-problem/commit/30ea6436290a390225a38639df7381da316cc08d) gives the analogous warning that mean preservation alone does not preserve covariance.

Open: the comparable-scale high clusters and one-fast/tight-old cores need an additional arithmetic inequality. No unconditional S3/LRC conclusion, no repair of false THM527A strict supply by this step, no new Lean build.
