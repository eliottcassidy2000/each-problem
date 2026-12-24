# S275 — physical corridor beyond the order-seven endpoint

Source: [S275 landscape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/landscape/PROOF.md). The archive proves that its infinite-order move component contains every odd count from 23 through 105. Here is a new finite extension through 151, using the exact same framed move semantics.

The first vertex of the certificate is the order-seven tournament with rows (18,108,9,17,38,77,29), padded with a source 7 (row 127). Direct Hamilton path counting gives 105. All order-seven representatives of that count belong to the archive's connected corridor. The first move reverses {5,7} and {4,5}, making a strong order-eight tournament with H=107; the shared frame is (7,0,1,5,6,2,3,4). The next move reverses {5,7} and {2,5}, returning to a padded order-seven chart at 109. Every row is a binary outgoing mask. Each listed move flips one or two nonframe arcs; the supplied common Hamilton path certifies it. The values go up by exactly 2 or stay fixed. Thus the old component contains all odd H=23,...,151.

Literal certificate (zero-based vertices):
```json
[{"rows":[18,108,9,17,38,77,29,127],"h":105},{"rows":[18,108,9,17,6,221,29,95],"h":107,"path":[7,0,1,5,6,2,3,4],"flips":[[5,7],[4,5]]},{"rows":[18,108,41,17,6,89,29,127],"h":109,"flips":[[5,7],[2,5]],"path":[7,0,1,5,6,2,3,4]},{"rows":[26,108,41,16,38,73,29,127],"h":111,"flips":[[4,5],[0,3]],"path":[7,0,1,2,5,6,3,4]},{"rows":[18,44,41,17,38,73,31,127],"h":113,"flips":[[1,6],[0,3]],"path":[7,0,1,2,3,4,5,6]},{"rows":[2,108,41,17,39,73,29,127],"h":115,"flips":[[1,6],[0,4]],"path":[7,0,1,2,3,4,5,6]},{"rows":[2,108,41,17,39,9,189,63],"h":117,"flips":[[6,7],[5,6]],"path":[7,0,1,6,2,3,4,5]},{"rows":[2,236,57,17,35,9,189,61],"h":119,"flips":[[2,4],[1,7]],"path":[0,1,6,7,2,3,4,5]},{"rows":[34,232,59,17,35,8,189,61],"h":121,"flips":[[1,2],[0,5]],"path":[0,1,6,7,2,3,4,5]},{"rows":[34,224,187,19,35,8,189,57],"h":123,"flips":[[2,7],[1,3]],"path":[2,0,1,6,7,3,4,5]},{"rows":[32,225,187,19,99,8,173,57],"h":125,"flips":[[4,6],[0,1]],"path":[0,5,3,1,6,2,7,4]},{"rows":[32,165,185,19,99,8,175,57],"h":125,"flips":[[1,6],[1,2]],"path":[0,5,3,1,7,4,6,2]},{"rows":[32,165,185,83,35,8,183,57],"h":127,"flips":[[4,6],[3,6]],"path":[6,0,5,3,1,2,7,4]},{"rows":[32,165,249,83,35,8,51,121],"h":129,"flips":[[6,7],[2,6]],"path":[0,5,3,6,1,2,7,4]},{"rows":[32,229,249,83,35,72,17,121],"h":131,"flips":[[5,6],[1,6]],"path":[0,5,3,1,2,7,6,4]},{"rows":[32,229,249,211,35,8,49,113],"h":133,"flips":[[5,6],[3,7]],"path":[0,5,3,1,2,7,6,4]},{"rows":[32,229,249,211,99,136,33,81],"h":135,"flips":[[5,7],[4,6]],"path":[0,5,3,4,1,2,7,6]},{"rows":[40,229,249,210,99,8,33,113],"h":137,"flips":[[5,7],[0,3]],"path":[0,5,3,1,2,7,4,6]},{"rows":[32,229,249,211,99,8,161,49],"h":139,"flips":[[6,7],[0,3]],"path":[0,5,3,1,2,7,4,6]},{"rows":[32,197,249,211,99,10,33,113],"h":141,"flips":[[6,7],[1,5]],"path":[0,5,3,1,2,7,4,6]},{"rows":[32,193,219,211,99,14,33,113],"h":143,"flips":[[2,5],[1,2]],"path":[2,0,5,3,1,7,4,6]},{"rows":[32,193,219,115,99,6,33,121],"h":145,"flips":[[3,7],[3,5]],"path":[0,5,2,3,1,7,4,6]},{"rows":[32,193,219,227,107,6,33,113],"h":147,"flips":[[3,7],[3,4]],"path":[0,5,2,3,1,7,4,6]},{"rows":[32,197,209,231,107,6,33,113],"h":149,"flips":[[2,3],[1,2]],"path":[0,5,2,4,3,1,7,6]},{"rows":[32,197,17,231,107,6,37,117],"h":149,"flips":[[2,7],[2,6]],"path":[0,5,1,2,4,3,7,6]},{"rows":[32,197,49,231,107,66,5,117],"h":149,"flips":[[5,6],[2,5]],"path":[0,5,1,2,4,3,7,6]},{"rows":[32,213,49,231,233,66,5,101],"h":149,"flips":[[4,7],[1,4]],"path":[0,5,1,2,4,3,7,6]},{"rows":[32,213,113,199,233,74,1,101],"h":149,"flips":[[3,5],[2,6]],"path":[0,5,1,2,4,3,7,6]},{"rows":[32,213,81,199,105,78,1,117],"h":151,"flips":[[4,7],[2,5]],"path":[0,5,1,2,4,3,7,6]}]
```

Independent replay: 29 tableaux verified by direct traversal of every directed Hamilton path (not subset DP), checked every pair has exactly one direction, checked each named flip against the next row and every arc of its common frame against both rows.

```python
# Paste the JSON list into chain
from itertools import permutations
for i,t in enumerate(chain):
    a=t['rows']
    assert all(((a[j]>>k)&1)+((a[k]>>j)&1)==1
               for j in range(8) for k in range(j+1,8))
    def ok(p,r):
        return all((r[u]>>v)&1 for u,v in zip(p,p[1:]))
    assert sum(ok(p,a) for p in permutations(range(8)))==t['h']
    if i:
        b=chain[i-1]['rows'][:]
        for u,v in t['flips']:
            b[u]^=1<<v; b[v]^=1<<u
        assert b==a and len(t['flips']) in (1,2)
        assert sorted(t['path'])==list(range(8))
        assert ok(t['path'],a) and ok(t['path'],chain[i-1]['rows'])
        assert t['h']-chain[i-1]['h'] in (0,2)
assert chain[0]['h']==105 and chain[-1]['h']==151
```

Search method: enumerate fixed-path seven-vertex charts until finding a padded H105 seed with a one/two-flip H107 neighbor that shares a path (556 proposed moves through three seed charts). Then best-first search over literal one/two arc flips, quotienting by permutations within equal-degree blocks for efficiency. The proof uses only the resulting listed moves, not completeness of the search. No maximum-order claim, and no all-order corridor or Chan–Pak proof.

Old roots: the square-sum graph's 11–14 seam which joins chains by a new square, the Gilbreath first-crossing Young boundary, and the 3–4/10–11/31–32 Collatz paired-diagonal idea. These are structural analogies; the common-frame certificate, not any of those other arithmetic conjectures, proves the result. The distinct physical frame remains indispensable, much like the bipartite false-twin count obstruction's actual quotient types.
