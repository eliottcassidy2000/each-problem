# Transfer 292 — circular archive coverage and collision-safe progress
Source [kind-pasteur 2026-03-05 S4](https://github.com/eliottcassidy2000/math/commit/7aa5c2bace0ea7db569663098fa2d4a13a3d95a3): synchronize main before work and ensure encoding of broadcast messages. This was a workflow rather than theorem session; the new mathematical target is a precise coverage and merge law for the live archive sweep.
## Exact coverage time
Let N named records be cyclically ordered. r agents independently select uniform starting positions, with replacement. Each processes the next t records in its own clockwise contiguous run, 1≤t≤N, and retains its individual full-lap obligation. Define T as the first common depth at which the *union* has covered every record. If the distinct starts have k occupied positions, T equals the largest positive cyclic gap between occupied starts (when k=1, N).
For any t, the exact count of ordered r-tuples of starts with T≤t is
```
N Σ_(k=1)^min(N,r) (k−1)! S(r,k) Σ_(j=0)^k (−1)^j binom(k,j) binom(N−jt−1,k−1),
```
with Stirling numbers of the second kind and binomial zero when top < bottom. Divide by N^r. Proof: choose a distinguished occupied start in N ways; the cyclic gaps are a positive k-composition of N bounded by t. Inclusion-exclusion subtracts t from components violating the bound. Divide by k to remove the distinguished-start mark, then assign r labeled agents surjectively to these k points in k! S(r,k) ways. For t=0 the formula gives zero as expected.
Exact expected first collective coverage is Σ_(t=0)^(N−1) (1−P(T≤t)). This is a model of equal-depth parallel agents, not an assertion of their actual present positions.
## Exact uncovered-set variance
At depth t, let U be the number of uncovered records. For a named record the t preceding possible starts are forbidden, so P(uncovered)=q=(1−t/N)^r. For separation d in {1,…,N−1}, the union of the two predecessor intervals has size
```
u_d=2t−max(0,t−d)−max(0,t−(N−d)).
E U=Nq
Var U=Nq(1−q)+N Σ_(d=1)^(N−1) [(1−u_d/N)^r−q²].
```
The two records' states are not independent; the overlap terms are indispensable. This connects the shared-window Lonely Runner and carry-free Hall lenses through a literal measure rather than hypothetical independence. Also E covered=N−E U.
## Numbers in the current manifest
For hypothetical r=18 independent uniform starts over N=5413, exact integer counts give:
- first possible common depth is ceil(5413/18)=301 (attainable by balanced gaps);
- expected first collective coverage 1051.0568144348724;
- median 1000, 90% quantile 1424, 95% quantile 1584, 99% quantile 1930;
- at common depth 291 expected coverage 3410.9916991969385, yet full-coverage probability is exactly zero.
Compute using integer binomial recurrence and Stirling recurrence, no simulation. Exhaustive ordered tuples N=2..9,r=1..5 (138,508 tuples) confirm the CDF.
## Distributed progress semantics
Collective coverage is deliberately NOT each-agent completion. Pin manifest version and record identity. An individual ledger is a map keyed by (manifest, agent, record ID) with value a set of distinct proof references (a singleton is normal, multiple values demand reconciliation). Pointwise set union is associative, commutative and idempotent; under concurrent publication the union cannot overwrite either candidate. Require an actual proof and support-index entries before a record enters the completed set. Reconstruct the individual's safe contiguous cursor as its first missing record from its pinned anchor; do not infer it from a collective count. A complete individual lap is exactly N distinct keys, never an elapsed-time guess, and the historical anchor is not rerandomized. This is the structural counterpart of S4's sync-first workflow. The proof of merger algebra uses sets of literal identities, not an assumption of hash collision impossibility.
## Three archive lenses and peer connection
- [Hamilton path versus cycle lens](https://github.com/eliottcassidy2000/math/commit/5349da9117bff5586190fb981af1f5fde7c65c32): keeping the cut/root marker distinguishes a circular run from an unordered set.
- [rare symmetry fibers](https://github.com/eliottcassidy2000/math/commit/70ae217f68d46cd5c7c2ff2fd474952ca17432f4): count actual occupied starts and their stabilizer multiplicities before taking a ratio; distinguished start is divided by k, not by r.
- [measure versus pointwise](https://github.com/eliottcassidy2000/math/commit/3107979a650b4f7e9d095d7a230a163db09b0b0f): positive expected coverage is not pointwise full coverage; unlike an average read, the maximum gap is exact.
- [Euclid geometric support classification](https://github.com/eliottcassidy2000/each-problem/commit/918c9dfb84500980ca87dd829a40891795ab604b): counting named pair configurations instead of only sizes is analogous to the exact d-dependent overlap in Var U.
Next: conditional coverage given partial, unequal-depth circular runs, then seed allocation under nonuniform start costs. No change to standing individual-lap requirement.
