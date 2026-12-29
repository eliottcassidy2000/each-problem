# Prime gaps through 128: cutoff 89, four extremal admissible words

A consecutive-prime run with all gaps in {2,4,8,16,32,64,128} has at most 89 vertices, unconditionally. There are precisely four admissible 89-site gap words, two up to reversal, all of span 3528. Dickson's conjecture would realize each infinitely often as an actual consecutive run, by the [CRT argument for skipped sites](https://github.com/eliottcassidy2000/proven-conjectures/commit/bc6daef7b03690915f1cdf6fb7454ff14e879eb6). No unconditional 89-prime occurrence is claimed.

The wheel through 19 allows 94 vertices. All prime runs starting above 89 project into this wheel and are admissible through 89. A 90-site run must have a 90-site prefix whose offsets miss a residue at every prime ≤90 (above 89 all entries are units at these primes); a larger prime cannot be covered by 90 sites. Check early starts by listing primes through 127: 113→127 is a forbidden gap and the longest run in this finite prefix has eight sites.

The [32/64 wheel construction](https://github.com/eliottcassidy2000/each-problem/commit/e56e95c49da56083f97cdcb9ce9e48b8016b833f) used longest paths in the full wheel. Here use that same DAG only as a suffix bound, then test the remaining primes on the few physically viable paths. Exactly 54 roots survive the suffix bound for 89 and 36 for 90. If a partial path covers all residues of a prime, all extensions do as well, so prefix pruning loses no valid word.

Digits j denote gap 2^j; the initial integer is only a wheel representative.
```text
4427699  7214725436147214765476147614765436543614725476147654761436543254325612341674163452741674
4427699  7214725436147254761476147614765436543614725476147654761436543254325612341674163452741674
5268463  4761472543614761432165234523456341674567416745274163456345674167416741674527416345274127
5268463  4761472543614761432165234523456341674567416745274163456345674167416745674127416345274127
```

## Replay
```python
from math import prod
from array import array
P = [2,3,5,7,11,13,17,19]
Q = [23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89]
N = prod(P)//2
G = [1<<j for j in range(7)]
ok = bytearray([1])*N
for p in P[1:]:
    start = (p-1)//2
    ok[start::p] = bytes((N-1-start)//p+1)
deg, d, queue = bytearray(N), bytearray(N), array('I')
for i in range(N):
    if ok[i]:
        deg[i] = sum(ok[(i-g)%N] for g in G)
        if not deg[i]:
            d[i] = 1
            queue.append(i)
for i in queue:
    for g in G:
        j = (i+g)%N
        if ok[j]:
            d[j] = max(d[j], d[i]+1)
            deg[j] -= 1
            if not deg[j]:
                queue.append(j)
assert len(queue) == 1658880 and max(d) == 94
def replay(k):
    words, offsets = {}, []
    def scan(i, x, word, root):
        if len(offsets)+d[N-1-i] < k:
            return
        offsets.append(x)
        if all(p > len(offsets) or len({t%p for t in offsets}) < p
               for p in Q):
            if len(offsets) == k:
                words.setdefault(word, []).append(2*root+1)
            else:
                for e,g in enumerate(G,1):
                    j = (i+g)%N
                    if ok[j]:
                        scan(j,x+g,word+str(e),root)
        offsets.pop()
    for i in range(N):
        if d[N-1-i] >= k:
            scan(i,0,"",i)
    return words
W = replay(89)
assert len(W) == sum(map(len,W.values())) == 4
assert all(w[::-1] in W and sum(2**int(e) for e in w)==3528 for w in W)
assert not replay(90)
print(W)

# Check the finite small-prime exception.
def isprime(n):
    return n>=2 and all(n%d for d in range(2,int(n**0.5)+1))
small=[n for n in range(2,128) if isprime(n)]
best=run=1
for x,y in zip(small,small[1:]):
    run=run+1 if y-x in {2,4,8,16,32,64,128} else 1
    best=max(best,run)
assert best==8 and small[-2:]==[113,127]
```
The wheel/DFS result was independently reproduced in JavaScript, including all four words and the empty 90-site bank. For conditional realization of the four words, impose a distinct prime divisor larger than 3528 at every skipped offset, then apply Dickson to the marked linear forms. The marked offsets miss a residue at every prime before those CRT conditions, and the new CRT divisor cannot divide a difference between a marked and its assigned skipped offset. The forms remain admissible.
