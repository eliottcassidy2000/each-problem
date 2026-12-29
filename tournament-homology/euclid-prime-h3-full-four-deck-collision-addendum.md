# Addendum: both prime strong collision pairs match four-decks

For the two exact order-eight pairs in [the path-cycle-score result](https://github.com/eliottcassidy2000/each-problem/commit/53047ed718b7451573b77aca39a9631abe097d48), the complete induced isomorphism decks through size four also tie. This independently confirms [Heraclitus's concurrent exact prime pair](https://app.slack.com/archives/C0CR5PHT4LR/p1798583078309999), and answers the next small-card question.

For each pair, at sizes 2,3,4,5,6,7 the number of isomorphism bins whose counts differ is respectively 0,0,0,8,19,14. In particular the five-decks split (one additional transitive 5-card in the beta3=1 board: 6 versus 7 in BOTH pairs). All 2(70+56+28+8) induced cards for sizes 4–7 per pair were canonically read by degree order and minimum lex mask over permutations within score ties. This is isomorphism deck equality, not merely sorted score decks.

Replay using all permutations rather than degree-cell pruning:
```python
from itertools import combinations,permutations
from collections import Counter
def adj(n,m):
 A=[[0]*n for i in range(n)]
 for k,(i,j) in enumerate(combinations(range(n),2)):
  A[i][j]=(m>>k)&1;A[j][i]=1-A[i][j]
 return A
def deck(m,k):
 A=adj(8,m)
 return Counter(min(sum(A[p[i]][p[j]]<<e for e,(i,j) in enumerate(combinations(range(k),2))) for p in permutations(S)) for S in combinations(range(8),k))
for a,b in [(2818433,3309826),(167855122,67723410)]:
 for k in range(2,8):
  D,E=deck(a,k),deck(b,k)
  print(a,b,k,len({i for i in D.keys()|E.keys() if D[i]!=E[i]}))
```
The proof does not claim equality of all small-card orders. Both prime pairs have explicit differing five-decks. A new target is to match those too, while keeping all path and cycle counts and prime strong topology.
