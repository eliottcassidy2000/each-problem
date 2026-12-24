# Codex S278: optimal dynamic restoration of the nonlinear OR-canary quotient

Source [S278/HYP-3151](https://github.com/eliottcassidy2000/math/commit/73f0c4270f12c86f060af60143bb09eed8744956) treats the K4 fixed-path class map (a,b,c)→(a OR c,b OR c); static class preservation has no affine substitute. [S276](https://github.com/eliottcassidy2000/each-problem/commit/a3a187e2220a076f8766625a0fa6868ec9e35e6b) audited minimum class cover, and [S277](https://github.com/eliottcassidy2000/each-problem/commit/a32756babaffe443ec99e58ebd1850fa3962ac93) showed that preserving two moments does not ensure Markov lumpability. What amount of destroyed information is needed to restore the dynamics, not merely a scalar class?

## Model and theorem

Use k live bits x in {0,1}^k, r canary bits c in {0,1}^r, k,r>=1, output q(x,c)=x when c=0, otherwise q=top (all ones). With x=top all states output top, even c=0. For k=2,r=1 this is exactly the S278 K4 fixed-path cube label projection. Higher k,r are abstract Boolean quotient extensions, not claimed tournament realizations.

Uniformly flip one of the k+r bits at every step. The coarsest strongly lumpable refinement of the output partition is
* k>=2: retain (x,h), h=|c|. Exactly 2^k(r+1) states, of which r*2^k+1 refine the original top fiber.
* k=1: retain total Hamming weight |x|+|c| (r+2 states).
* If flip coordinates are separately marked, every original state is distinguished, for all k,r. Thus exact marked dynamics need the whole k+r-bit word.

In both unmarked and marked cases, r rounds of refining by one-step successor classes are necessary and sufficient; the original partition alone is not lumpable except r=0. For the actual K4 cube, a single-step observable transition distribution recovers all eight states, even when flips have no labels. The nonlinear static map's five-state fiber is not a dynamic state.

## Proof

For k>=2, retaining (x,h) is sufficient: flips of each x coordinate have probability 1/(k+r); canary flips increase h with probability (r-h)/(k+r) and decrease it with probability h/(k+r). The output is determined by this state. This is exactly a product of the live hypercube and a canary birth-death chain.

Necessity is witnessed by shortest exit from the collapsed output top to a non-top output label:
* if x!=top and h>0, the first possible exit is at time h, unique earliest label x. Its probability is h!/(k+r)^h, from the h! orders of flipping all active canaries.
* if x=top, the first possible exit is at h+1. Earliest labels are precisely the k immediate neighbors of top, each with probability (h+1)!/(k+r)^(h+1).
Because k>=2 the support has either one or k labels, so the first-hit time and support determine x,h in every collapsed state. All non-top initial labels already determine their state (c=0). The one state x=top,h=r is identified by no possible exit through time r; all other collapsed states exit by time r. Hence sequences of output distributions through r distinguish every (x,h). Conversely identical (x,h) have identical successor-state transitions. Any lumpable refinement must preserve all these finite-horizon output laws, so the quotient is minimal. Necessity of r rounds follows from comparing the top x with h=r and h=r-1: neither can exit by time r-1, and the latter can exit at r. This uses output-path distributions, not an approximation to entropy. At k=1 there is only one non-top label, occurring only at all-zero word. Full-coordinate permutation acts transitively on each Hamming-weight shell, and distance to that one label separates every shell. Exactly the same argument yields r+2 states and r rounds.

For coordinate-labeled flips, a deterministic word of toggles reaching the unique original all-zero state distinguishes any two distinct initial states: translation by that word is injective, and output zero has a singleton fiber. Moreover time<=r is sufficient for any pair already sharing output, by the marked shortest-exit words. When x!=top, those words identify the active canary set (and earliest label x); when x=top, they identify the active canary set and live bit toggled. The sole top/all-canaries-active state has no exit by r and is unique. At k=1, two different words at the same Hamming distance from zero can be distinguished by their minimal toggle sets; at distance r+1 the word is uniquely all ones. Necessity of r still follows from the top pair above.

## Exact K4 one-step table

Use bits a,b,c, class labels T at 000, + at 100, - at 010, S for the other five. In order (T,+,-,S), neighbor-count rows for the S fiber are:
```
c only     (1,0,0,2)
ab         (0,1,1,1)
ac         (0,1,0,2)
bc         (0,0,1,2)
abc        (0,0,0,3).
```
Each row is unique. A naive four-class kernel cannot reproduce its own one-step laws from all representatives, and refining only by the canary c does not suffice. An optimal worst-case finite sidecar inside top needs at least ceil(log2(r*2^k+1)) bits in the unmarked k>=2 case; at k=2,r=1 this is 3 bits, rather than a single canary. The global restored state count is much less than the full 2^(k+r) for r>=2, because only canary weight matters when flips are unmarked.

## Exact replay

For every k,r from 1..5, compare equitable refinement using either unordered neighbor classes or marked arrays. All 50 refinement cases meet the count and depth formulas, including k=1. Minimality proof above covers arbitrary k,r.
```python
def refine(k,r,marked):
    n=k+r; N=1<<n; top=(1<<k)-1
    p=[top if (z>>k) else z&top for z in range(N)]
    rounds=0
    while True:
        mp={}; nxt=[]
        for z in range(N):
            v=[p[z^(1<<i)] for i in range(n)]
            if not marked:v.sort()
            key=(p[z],tuple(v))
            nxt.append(mp.setdefault(key,len(mp)))
        if len(set(p))==len(set(nxt)):return len(set(p)),rounds
        p=nxt;rounds+=1
for k in range(1,6):
    for r in range(1,6):
        assert refine(k,r,False)==((r+2 if k==1 else (r+1)*2**k),r)
        assert refine(k,r,True)==(2**(k+r),r)
```
The extra state count is forced by an explicit observable first-exit event. Static target-function constancy and transition-observable constancy are mathematically different requirements. No proof of LRC or realization of all generalized Boolean cubes as tournament metagraph slices is claimed.
