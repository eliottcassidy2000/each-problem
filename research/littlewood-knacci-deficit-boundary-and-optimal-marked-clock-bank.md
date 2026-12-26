# k-nacci deficit boundary and optimal literal coordinate reads

Archive pass 778/5413, index 514/raw 515, [Opus S90ar](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6). Let M be the k-nacci companion (first row all 1, subdiagonal 1), h=k+1 and t_n=Tr(M^n). This extends the [exact dyadic trace period](https://github.com/eliottcassidy2000/each-problem/commit/7af2d71fdd4cab920b82a82978d12ffb829810ce). We distinguish the scalar trace triangle, the full matrix-phase observation, and a specified physical entry.

## 1. Exact deficit cutoff

For n≥1 put D(k,n)=2^n−1−t_n. The cyclic binary-word model from [pass 776](https://github.com/eliottcassidy2000/each-problem/commit/e8fcbca3e0578e570405b18cf2668ad23cdc5eca) identifies D with the number of indexed cyclic words containing a marked start 1 followed by k zeros. The all-zero word is excluded from both counts. In particular, D=0 for n<h. For n≥h inclusion-exclusion over the marked starts gives

D(k,n)=Σ_{r=1}^{⌊n/h⌋} (−1)^{r+1} (n/r) binom(n−kr−1,r−1) 2^{n−hr}.

Indeed the r starts must be separated cyclically by gaps at least h; writing their gaps as h plus nonnegative extras gives binom(n−rh+r−1,r−1) compositions. Choose the distinguished start in n ways and divide by r; fill all unforced bits freely. Therefore the archive's experimentally linear diagonal law is exact through n=2h−1:

D(k,k+j)=(k+j)2^{j−1} for 1≤j≤k+1.

At n=2h the first correction is precisely h: D(k,2h)=2h·2^h−h, since simultaneous starts must be antipodal. This is the exact first onset of overlap, not a general cutoff on primes or Hamilton counts. The archive already notices that M^h=2M^k−I is not the scalar iteration x→2x−1; also t_{n+1}/t_n in the universal zone is 2+1/(2^n−1), not exactly 2. Phi²=phi+1 derives from its own polynomial; the spectral trace identity also includes the second eigenvalue.

## 2. Every literal matrix coordinate is a two-phase test mod 2

Over F₂ let u_0,…,u_(h−1) be the standard basis of F₂^h; its even-weight subspace has basis b_j=u_0+u_(j+1), j=0,…,k−1. Cyclic shift σ maps b_j to b_0+b_(j+1) for j<k−1 and b_(k−1) to b_0. So its matrix is exactly M mod 2. In this physical basis,

(M^n)_{ij} mod 2 = 1[n=i+1 mod h]+1[n=i−j mod h], 0≤i,j<k.

The two positions are distinct. Conversely every unordered pair of phases is realized by a literal coordinate: choose a nonzero endpoint as i+1, then the other uniquely determines j. This does not require a basis change of the requested physical matrix.

For odd k≥3 the trace is constantly 1 mod 2. The optimal fixed bank of literal entries recovering the hidden matrix phase n mod h has exactly

ceil(2(h−1)/3)

entries. Regard each selected coordinate as an edge on the h phases. Its reading is the incidence bit of the hidden vertex. Two phase columns coincide exactly when both are isolated, or when they form an isolated two-vertex edge component. Thus a separating bank has at most one isolated vertex and all other components have order at least three. Each connected component of s≥3 vertices uses ≥s−1≥2s/3 edges; the lower bound follows. Attainment: isolate one vertex and partition the other h−1 into groups of three, with a final group of four or five if necessary. Choose a tree on each group. Repeated coordinates cannot improve a separating bank.

With sequential adaptive reads, the exact worst-case budget is h/2 for even h. On the all-negative transcript each test eliminates at most two candidates, so at least ceil((h−1)/2)=h/2 reads suffice and are required in the worst case (a transcript can terminate at a unique surviving phase). Pair off candidates; when a test is positive, one more pair test distinguishes the two using an already excluded or otherwise external phase. After h/2−1 negative tests, distinguish the last two directly using an external phase. This strategy respects no physical coordinate reread. For even k the trace already recovers the phase mod 2, so no additional bank is needed.

## 3. The precise one-bit repair at every higher precision

Let k be odd and a≥2, q=2^a. A complete k-consecutive trace read determines n mod P, P=h·2^{a−2}, by the previous pass. Precisely two possible physical powers remain, M^n and M^{n+P} mod q.

Write E=M^k−I and B=M^{2k}−M^k. By the earlier matrix-order proof,

(M^{n+P}−M^n)/(q/2) mod 2 = M^n E mod 2 if a=2;
= M^n B mod 2 if a≥3.

This uses exact entrywise divisibility. The higher precision result follows from squaring I+4B, which preserves the normalized difference mod 2. Since M^k=M^{−1} mod 2, the separation mask of a coordinate with two-phase support {p,r} is its symmetric difference with its one-step shift: {p,p+1} Δ {r,r+1}. For a≥3 translate this mask by one. Every mask has at most four phases; all unordered pairs are available from the actual coordinates.

**Optimal fixed extra bank: ceil(h/4) literal entries, simultaneously for every a≥2.** The lower bound is the phase coverage bound. To attain it, partition the cyclic phase list into adjacent dominoes {0,1},{2,3},…; pair successive dominoes and select the coordinate having their two starting sites as its phase support. If one domino remains, pair it with an already used domino. The union covers all phases; a common translation also covers all phases. This provides a uniform bank across precisions.

Thus a single fixed coordinate is enough exactly at k=3; for k≥5 it is impossible. At k=3 the entry (i,j)=(0,1) separates all four phases. However, after reading the trace and recovering n mod P, **one adaptively selected entry is necessary and sufficient for every k**: choose a mask containing the known phase. No hidden phase oracle besides that trace read is assumed. One bit of conditional entropy does not imply one universal physical coordinate suffices.

The mod-2 graph bank also admits a clean error/erasure reformulation: two phase columns i,j have distance deg(i)+deg(j)−2·1[ij is selected] (multiplicities if a pair is read through multiple distinct coordinates). Hence correction of e adversarial wrong bits and s reported erasures reduces exactly to a minimum distance requirement 2e+s+1. We do not claim the optimum robust physical bank here.

## 4. Independent replay

Direct matrix powers checked 330,258 coordinate/phase incidences (odd k=3,…,39), and 26,030 higher precision collision entries (k=3,…,13 odd, a=2,…,6). A subset-union dynamic program verified the fixed repair optimum at h=4,6,…,16; every edge bank at h=4 and h=6 (32,832 banks) confirmed the mod-2 optimum. Exact recurrence checked 1,947 deficit entries through the first overlap for k=2,…,60.

```python
from math import ceil
from itertools import combinations
def step(X,q):
    k=len(X)
    return [[sum(r[j] for r in X)%q for j in range(k)]]+X[:-1]
def eye(k):
    return [[int(i==j) for j in range(k)] for i in range(k)]
for k in range(3,40,2):
    h=k+1; X=eye(k); seq=[]
    for n in range(h):
        seq.append(X); X=step(X,2)
    masks=set()
    for i in range(k):
        for j in range(k):
            assert all(seq[n][i][j]==int(n in {(i+1)%h,(i-j)%h}) for n in range(h))
            masks.add(sum((seq[n][i][j]^seq[(n-1)%h][i][j])<<n for n in range(h)))
    if h<=16:
        full=(1<<h)-1
        dp=[999]*(full+1); dp[0]=0
        for z in range(full+1):
            if dp[z]<999:
                for m in masks: dp[z|m]=min(dp[z|m],dp[z]+1)
        assert dp[full]==ceil(h/4)
    if k<=13:
        for a in range(2,7):
            q=1<<a; P=h*2**(a-2); Y=eye(k); X=eye(k)
            for _ in range(P): Y=step(Y,q)
            shift=int(a>=3)
            for n in range(h):
                for i in range(k):
                    for j in range(k):
                        expected=seq[(n-shift)%h][i][j]^seq[(n-shift-1)%h][i][j]
                        assert (Y[i][j]-X[i][j])%q==(q//2)*expected
                X=step(X,q); Y=step(Y,q)
for h in (4,6):
    edges=list(combinations(range(h),2)); best=999
    for s in range(1<<len(edges)):
        codes=[0]*h
        for j,e in enumerate(edges):
            if (s>>j)&1:
                for i in e: codes[i]|=1<<j
        if len(set(codes))==h: best=min(best,s.bit_count())
    assert best==ceil(2*(h-1)/3)
for k in range(2,61):
    h=k+1; t=[k]
    for n in range(1,2*h+1):
        t.append((1<<n)-1 if n<=k else sum(t[n-k:n]))
        if n>=h: assert (1<<n)-1-t[n]==n*2**(n-h)-(h if n==2*h else 0)
```

## Three archive lenses

* [Gilbreath marked span-slope observation banks](https://github.com/eliottcassidy2000/math/blob/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d/research/gilbreath-marked-span-slope-observer-banks.md): named masks turn recovery into a small exact bank rather than a scalar period.
* [Incidence cycle law and clock-pattern circulants](https://github.com/eliottcassidy2000/math/blob/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d/01-canon/theorems/THM-4809-incidence-cycle-law-degree-bound-on-restored-guards-and-clock-pattern-circulants.md): here the phase graph edges are physical coordinate probes; leaf pairs govern indistinguishability.
* [Marked Smith independent phase fault budget](https://github.com/eliottcassidy2000/math/blob/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d/research/ramanujan_marked_smith_independent_phase_fault_budget.md): a fixed bank and an adaptive decision procedure can have genuinely different read costs.

The [common-path joint-edit test](https://github.com/eliottcassidy2000/math/commit/80a8b3ed7cce2a9bb9eb7942abe288491ca16f9f) similarly retains actual marks instead of only a scalar orbit, but concerns tournaments, not these companion matrices. The present exact result is a finite information problem, not a proof of Collatz, Chan–Pak, or a Mersenne-prime statement.
