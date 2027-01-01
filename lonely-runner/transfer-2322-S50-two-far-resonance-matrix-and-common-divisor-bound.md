# Transfer 2322 — complete two-far resonance matrix and uniform large-common-divisor direct coverage bound

## Source and question

Read [codex June20 S50, HYP-2679/T918](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53544-L53578). Its exact finite curvature scan uses B={0}+six distinct speeds in [1,14], then two outsiders, and finds that the maximum full-coverage row does not maximize curvature. The arriving THM-548 proposes the decorrelated limit (2p2−p1)/49. Here we solve every distinct fixed rational resonance slope exactly for all 3,003 bounded bases, and extend to a uniform direct bound for *all* two outsiders with sufficiently large common divisor, regardless of normalized ratio.

## 1. Exact curvature decomposition and pair matrix

For 0≤sector≤6, let C_ab(s,t) be the time on y∈[0,1] satisfying {a y}∈[s/7,(s+1)/7), {b y}∈[t/7,(t+1)/7). Assume a,b>0 coprime, a<b. Write R(r)=j(j−7), j=r mod7 in {0,...,6}. Define
```
W_ab(s,t)=R(at−bs)−R(a(t+1)−bs)
           −R(at−b(s+1))+R(a(t+1)−b(s+1)).
C_ab(s,t)=1/49+W_ab(s,t)/(98ab).
```
Proof: the Fourier coefficient of a sector interval is the difference of its two endpoint exponentials divided by 2πik. In the integral of the product the only nonconstant matched harmonics satisfy ak+bl=0, hence k=bh,l=−ah. Their product gives the four endpoint exponentials divided by 4π²ab h². This series is absolutely convergent. The identity Σ_{h≠0} exp(2πihx)/(4π²h²)=B2({x})/2 evaluates it, and B2(j/7)=1/6+R(j)/49. The constant cancels in the double difference. In particular if either slope is divisible by seven, W=0 entrywise. This is an exact joint law, not independence of the correlated phases.

For a fixed B let q_s and q_st denote the measures where the exact missing set is {s} or {s,t} (1≤s<t≤6). Then p1=Σq_s,p2=Σq_st. At a physical x, the mixed coverage difference Δ2=p0(B+u+v)−p0(B+u)−p0(B+v)+p0(B) has:
* −1 if exactly one sector is missing and both extra speeds hit it;
* +1 if exactly two are missing and the two new speeds hit the two in either order;
* 0 otherwise.

For u=aM,v=bM and M→∞, partition x by the fixed core word; the corresponding two-clock Haar limit is therefore
```
I∞=(2p2−p1)/49 + J_ab/(98ab),
J_ab=Σ_{s<t} q_st(W_ab(s,t)+W_ab(t,s))−Σ_s q_s W_ab(s,s).
P∞=p0+2p1/7+I∞.
```
The latter is the full coverage Haar limit. Thus the proposed decorrelated quantity is precisely the constant term, while the finite named singleton/pair mask masses carry the exact resonance correction. The same proof works for every fixed core, beyond the bounded enumeration below.

## 2. All ratios from a finite residue register

For fixed B, W and J only depend on the pair of residues mod7. Since the raw and full expressions are symmetric in a,b, use unordered residues. A pair with both residues zero cannot be coprime; there are 27 other unordered residue pairs. For each one, the extremal deviation over positive distinct coprime slopes occurs at the minimum product ab if the correction has the appropriate sign, and otherwise its supremum/infimum is bounded by the constant term; the constant term is actually attained with one slope divisible by seven. This is an exact finite reduction of the *entire* ratio bank.

The minimal products by (r,s), 0≤r≤s≤6, are:
```
0:  --  7 14 21 28 35 42
1:       8  2  3  4  5  6
2:          18  6 22 10 26
3:             30 12 15 39
4:                44 20 52
5:                   60 30
6:                      78
```
For example residue pair(1,1) has slopes1,8, not coincident1,1. Compute the table by enumerating coprime 1≤a<b≤78 with ab≤78; every entry has a witness of product≤78, so any lower-product contender is in that finite bank. The equal-slope pair is excluded throughout, as it represents a single repeated outsider.

## 3. Exact extremal census of all bounded bases

Use D=7*lcm(1,...,14)=2522520. The union of all possible core walls has 448 nonempty consecutive intervals. For every B={0}+six-subset[1,14] (3,003 bases, including nonprimitive ones), accumulate interval lengths as integer counts of each exact missing mask; divide by D for probabilities. Row reduction uses 27 residue pairs, so there are 81,081 exact core/ratio cases, plus the decorrelated baseline already included in the residue-zero cases.

The global Haar curvature maximum is
```
1663/45864  (unique)
B={0,1,2,4,7,9,13}, slopes1,2.
```
The global minimum −179/27440 occurs at B={0,2,3,4,5,6,7}, slopes1,8, and its doubled core {0,4,6,8,10,12,14}, with the same slopes. The decorrelated extremal values alone are 401/19208 and 3/3430, so neglecting marked resonances misses the actual extremizers.

The direct full coverage extrema across the same entire ratio bank are
```
max 5441/22050 at B={0,1,2,3,4,5,6}, slopes3,5
                and its doubled core {0,2,4,6,8,10,12};
min 22531/493920 at B={0,1,3,8,9,10,14}, slopes1,8 (unique).
```
In particular, the largest limiting curvature and the largest limiting full coverage have genuinely different core and slope. The full maximum is comfortably below the archived cap9=1979/4004.

## 4. Uniform finite common-divisor bound

This does not require the ratio a/b to stay fixed as M grows. For an arbitrary periodic indicator h of mean μ, a centered primitive of h−μ has oscillation at most μ(1−μ): its total positive variation over the period is exactly that number. Thus on any fixed core run [l,u] of constant missing mask, the error between ∫h(Mx)dx and μ(u−l) is at most μ(1−μ)/M. This applies to disconnected named fast-cell events as well.

Let n_S count maximal contiguous runs with exact missing mask S, and n1,n2 their totals by size. For curvature, the indicator probability on a singleton is C_ab(s,s)≤1/7; on a double it is C_ab(s,t)+C_ab(t,s)≤2/7. For full coverage, singleton union and double assignment both have μ≤2/7. Thus
```
|I_M−I∞|≤(6n1+10n2)/(49M),
|P_M−P∞|≤10(n1+n2)/(49M).
```
Use the actual per-core maximum Haar values from section 3 and the exact run counts on the same wall grid; the worst curvature threshold for I_M<1/20 is M≥1765 (core7,8,9,11,13,14), and the worst full threshold for P_M<cap9 is M≥110 (core9,10,11,12,13,14). Both are uniform over ALL coprime distinct slopes, not only a finite ratio scan.

## 5. Sharper exact quadratic certificate

Keep the exact indicator means instead of the preceding worst-case envelope. For a residue pair let t=1/(ab), so 0≤t≤1/p, p the minimal product in the table. Each named missing-set indicator has mean (U_S+V_S t)/98. For singleton curvature U=2,V=W_ss, sign negative; for full singleton union U=26,V=−W_ss, sign positive. For a double U=4,V=W_st+W_ts, sign positive. Missing-zero full contribution is p0, with zero error. For each named missing mask with n_S runs, sum n_S μ_S(1−μ_S). The resulting signed mean H and nonnegative error coefficient E take the exact form
```
H=(H0+H1*t)/(98D),
E=(E0+E1*t+E2*t²)/98²,
E0=Σ n_S U_S(98−U_S),
E1=Σ n_S V_S(98−2U_S),
E2=−Σ n_S V_S².
```
Compute H0,H1 by weighting U,V with signed core integer mask masses (and add 98 times the missing-zero mass for full coverage). The upper bound is H+E/M.

For target c/d, multiply M(H−c/d)+E by the positive integer 98²Dd to get a concave quadratic Q=Q0+Q1 t+Q2 t², where
```
Q0=M*(98d H0−c 98²D)+dD E0
Q1=M*98d H1+dD E1
Q2=dD E2.
```
It is strictly negative throughout [0,1/p] iff both endpoints are negative and, when Q2<0,Q1>0,Q1*p<−2Q2, also 4Q0Q2−Q1²>0. This is exact integer arithmetic; relaxing the discrete products to a real interval can only make the bound stronger to certify.

Applying the 81,081-case scan to this quadratic test gives:
```
FULL P_M<1979/4004 for every M≥63,
CURVATURE I_M<1/20 for every M≥411.
```
At M=62 and M=410 respectively the relaxed certificates each have exactly one failed core/residue row (at its right endpoint t=1/2):
```
kind B positives       slopes p  H0       H1       E0      E1     E2
full 9,10,11,12,13,14  1,2    2  32997876 4465884  191864  41632 -11448
curv 7,8,9,11,13,14    1,2    2   4448310 7797470   51144  31772 -12340
```
These are sharp thresholds of this *certificate*, not counterexamples to the actual inequalities below those thresholds. Since H is below each cap on the entire relaxed interval, increasing M preserves the strict quadratic certificate.

This is a finite-complete uniform theorem on every seven-site bounded core B and every outsider pair with gcd(u,v)≥63. It closes that large-common-divisor part of the two-far branch even when the reduced ratio itself changes without bound. It does not handle all small-gcd pairs, arbitrary unbounded earlier cores, or all LRC(14).

## 6. Independent audit

A second explicit sector-interval implementation verified the joint matrix for every coprime 1≤a<b≤20 and all 49 sector pairs, independently optimized the complete residue bank on all 3,003 bases, checked both raw and full Haar extrema, verified the run-count error bounds and integer cutoffs, and independently replayed the complete sharp 81,081-row refined quadratic test. No Fourier extrapolation or numerical sampling beyond these finite exact registers is required.
