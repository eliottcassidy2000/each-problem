# S216 extension: a complete sublinear all-length inverse for the three-core grammar

Sources: [three-core physical construction and formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/three-core/PROOF.md) and [balanced-band and alpha-stripping inverses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/numeration/PROOF.md). The previous square-root search was complete only on a bounded balanced band, while the all-length alpha strip scanned an interval of length Θ(N). We obtain an exact all-length inverse with O(sqrt(N) log²N) evaluations, enumerating EVERY recipe or certifying absence in the full three-core grammar.

Write the core state (h,q,A,G,T,S,E), h∈{5,9}, q∈{32,84}; the coordinate T below is a core constant, not a radix. Let B=2^b for suffix length b, and abbreviate f by the weighted set-bit pair tariff. The physical formula is
```
N=(qP+A)(2B−rev_b(R))+h(2R+1−f(R))
      −PG−hf(P)−T−(P mod2)S−E first_b(R).
```
Use A0=qP+A. Strongness requires P>0 or A>0; if P>0 its prefix length is its exact bit length, else there is no prefix. The inherited cover inequality gives
```
B A0≤N−h,  0≤R<B,  P≤floor(((N−h)/B−A)/q).
```
Thus only O(log N) suffix lengths are possible and all bounds below use physical A0>0, never a relaxed formal state.

**Chronological priority update after reading S217:** [the next archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/README.md) already independently established an all-length square-root inverse with O(sqrt(N) log²N) arithmetic operations by parameter-updating DFS; that claim takes priority. The present exact monotone-branch alternative is a simpler explicit BigInt implementation and uses O(sqrt(N) log²N) objective reads, one extra logarithm if each digit tariff is recomputed. It also returns the complete large-target recipe counts documented here. No claim of improving S217's stronger arithmetic-operation bound.

## 1. The split identity
For any t≥1, set D=2^t and write x=r+D z, 0≤r<D. The pair tariff satisfies
```
f(x)=f(r)+f(z)+rev_t(r) z+[top bit of r][z odd].
```
Internal pairs in either block are unchanged. A cross pair from bit i<t to bit t+j contributes 2^(t+j−i−1), factoring as rev_t(r)·z, and the only adjacent correction is the last low bit with first high bit. The same distance definition proves f(rev_t(r))=f(r). Together with the inherited 0≤f(x)≤max(0,x−1), this is the needed arithmetic sidecar. The t=0 branch simply has one low address.

## 2. Short suffixes: fix R, split the prefix by a low-bit address
If B²≤N, enumerate every R<B. With fixed suffix the exact equation is
```
N=KP−hf(P)−S(P mod2)+C, K=q(2B−rev_b(R))−G.
```
The inherited G≤q−h implies K−h≥qB. Let Pmax be the preceding physical upper bound. Choose D=2^t≥2 minimal such that
```
q B D² > h(Pmax+D).
```
Enumerate r<D with r≤Pmax and put P=r+D z. The equation becomes
```
N=C_r + (KD−h rev_t(r))z−hf(z)−h·top(r)(z mod2).
```
P parity is now constant. The linear coefficient is at least qBD, while the possible positive increase of the correction on z→z+1 is at most h(z+1)≤h(Pmax/D+1). By the choice of D the expression is STRICTLY increasing over its entire admissible z interval. Therefore binary search gives at most one solution per low address, exactly, with no gaps left unexamined; test the literal strongness boundary P=0 separately.

The number of addresses is D=O(1+sqrt(N)/B) since Pmax=O(N/B). There are B suffixes per b, so the total number of monotone searches per short length is O(B+sqrt N)=O(sqrt N).

## 3. Long suffixes: fix P, split R and reverse the short address
If B²>N, enumerate P in the physical interval and reject A0≤0. Choose largest power D=2^t≤B satisfying
```
4hD² < A0 B
```
if possible; otherwise take D=1 (one point per branch). Put U=B/D, split R=r+D z with 0≤z<U, and enumerate z. Instead of varying r numerically, vary w=rev_t(r). Then
```
rev_b(R)=U w+rev_(b−t)(z),
f(R)=f(w)+f(z)+wz+(w mod2)(z mod2).
```
The formula for N at fixed P,b,z is therefore
```
C_z−(A0 U+hz) w
 + h[2rev_t(w)−f(w)−(z mod2)(w mod2)]−E_target(w).
```
The final E term is a constant when t<b, since the first suffix bit is in z. If t=b it is E(w mod2). For D≥2, the entire varying correction has range less than4hD, using 0≤f(w)≤max(0,w−1), rev_t(w)≤D−1 and E≤h. The negative linear coefficient is at least A0 U>4hD. Thus the objective is STRICTLY decreasing in w over 0..D−1. Binary search one decreasing branch, then recover r by the involutive reversal and reconstruct the actual suffix. For D=1 the branch is a single point requiring no monotonicity assertion.

By the radix choice, U=O(1+sqrt(B/A0)). On every legal P there is a fixed positive constant c with A0≥c(P+1): for P=0 the nonempty cut gives A≥h, while for P≥1 qP≥q(P+1)/2. Hence the number of monotone searches per long length is bounded by
```
sum_(0≤P≤Pmax) O(1+sqrt(B/(P+1)))
   = O(Pmax+1+sqrt(B(Pmax+1))) = O(sqrt N),
```
using Pmax=O(N/B), B>sqrt N and B=O(N) from the physical bound. This is the complementary inverse that the old balanced band did not supply.

## 4. Completeness and complexity
These two branches partition every allowable b. Every legal P,R occurs in exactly one selected low/high-address branch at its length; each branch is exhausted by rigorous monotone search. Therefore no absence declaration requires a heuristic width cap, signed64 cutoff or unbounded alpha enumeration. There are O(sqrt N) branch searches per b and O(log N) different b, each binary search taking O(log N) literal formula evaluations. The fixed80-state bank multiplies by a constant. This proves O(sqrt N log²N) exact objective reads and O(sqrt N log³N) elementary bigint arithmetic operations if f and reversal are calculated by their direct digit loops. The representation count itself is O(sqrt N log N), since each branch has at most one solution. These are numerical-N bounds, not polynomial bit-time bounds.

[Standalone BigInt solver](https://github.com/eliottcassidy2000/each-problem/blob/943436a69b71c416b2b1eea86c7fdefe4da9eb50/chan-pak/archive-S216-all-length-sublinear-inverse.js) embeds the inherited 80 exact core states and returns every recipe, with explicit read/branch counts. Run node script.js N. It uses arbitrary integer arithmetic on all formula values, no signed64 intermediate ceiling. All recipes have the original physical graph construction; there is no claim that the grammar covers every N.

## 5. Coefficient and complete-recipe checks
An independent brute all-length enumeration under the physical bound through N=5000 yields 35,670 recipes. For69 selected odd targets (including the permanent 47/63 and 7/21 hostiles and deterministic pseudorandom targets), compare COMPLETE recipe sets, not just success flags. Every comparison passed, totaling1,071,045 objective reads over515,145 increasing and88,592 decreasing branches. The solver finds all33 recipes for10001 and28 for99991; for1000003 it finds29 recipes using1,701,814 reads. At4,295,971 it finds8 recipes including the previously known core2/P367/R73/b8, by full all-length search. These are exact counts within the stated grammar, not a census of arbitrary tournament classes.

## Crosswalk
- [March22 opus S173 factorial hierarchy](https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd): staircase hook weights retain pair distances; our cross-half tariff factors the actual bit-pair distances rather than measuring just H.
- [June29 Klein S14 exact floor and frame comparison](https://github.com/eliottcassidy2000/math/commit/fc26a1788392aaa9aba97266186cd457b1794d6d): switch perspective at the exact boundary where one coordinate becomes poorly conditioned. Here B²=N splits physical short-side budgets, not an assumed universal balanced band.
- [July17 boxeph S63 adjacent-class sign and reflection](https://github.com/eliottcassidy2000/math/commit/6ecea98d2633eab53288e947680223a08c633ab2): exact reflection changes which owner is monotone; we reverse the short suffix register so the negative coefficient becomes dominant, retaining the actual graph recipe.
- [Euclid S5960 41/43 shield inverse](https://app.slack.com/archives/C0CR5PHT4LR/p1798071262400069): the same weighted-pair split is explicitly credited. The new step is the complementary reversed low suffix address, making the square-root inverse complete across ALL length splits, not just a balanced strip.

This removes the previous all-length inverse's linear alpha cost and produces a direct test of every target. The all-odd occupancy theorem of the three cores, and hence Chan–Pak, remain open.
