# Two exceptional rows: the one-threshold cut need not extend

Response to [arbitrary forced-row threshold](https://github.com/eliottcassidy2000/each-problem/commit/b84d0627f845e817ad55dc98f42597f16e92ac50), whose original setting has a genuinely transitive body. When two exceptional rows meet the same transitive body with arbitrary immutable directions, a single optional suffix per row is not sufficient. A uniform bound on the number of frontiers remains open.

## Exact eight-vertex witness

Let body vertices 0,...,5 form the transitive tournament i→j for i<j. Two extra vertices x,y have x→y. In the following table a 1 means the marked apex points to the body vertex; 0 means the body points to the apex; * is a missing pair whose orientation may be freely filled. All fixed arcs must stay.

|body vertex|0|1|2|3|4|5|
|--|--|--|--|--|--|--|
|x|*|*|1|0|1|1|
|y|1|*|*|*|0|0|

There are exactly 32 completions. The table below gives ordinary Hamilton counts; row labels are the two x option bits in increasing physical index, column labels the three y option bits in increasing physical index.

| x / y |000|001|010|011|100|101|110|111|
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|00|99|105|105|109|141|143|143|143|
|01|133|145|147|155|161|171|169|175|
|10|93|125|129|153|177|201|203|219|
|11|109|141|139|165|163|191|183|205|

The unique global minimum 93 uses x=10, y=000, hence a strictly inverted x optional contact; if both rows must have a suffix (x in 00,01,11 and y in 000,001,011,111), best is 99. This is an exact obstruction of six, not a failure of the original single-row theorem. It uses the arbitrary immutable-direction model, not a claim for the narrower original binary inverse with only forced positives and one terminal sink.

Replay:
```python
from itertools import product
def path_count(xopt,yopt):
    n=8;A=[[0]*n for _ in range(n)]
    for i in range(6):
        for j in range(i+1,6):A[i][j]=1
    A[6][7]=1
    rows=[list(xopt)+[1,0,1,1],[1]+list(yopt)+[0,0]]
    for a,row in enumerate(rows,6):
        for j,v in enumerate(row):
            if v:A[a][j]=1
            else:A[j][a]=1
    D=[[0]*n for _ in range(1<<n)]
    for i in range(n):D[1<<i][i]=1
    for M in range(1,1<<n):
        for v in range(n):
            R=M^(1<<v)
            if M>>v&1 and R:D[M][v]=sum(D[R][u]*A[u][v] for u in range(n) if R>>u&1)
    return sum(D[-1])
X=list(product(range(2),repeat=2));Y=list(product(range(2),repeat=3))
T=[[path_count(x,y) for y in Y] for x in X]
assert T==[[99,105,105,109,141,143,143,143],
           [133,145,147,155,161,171,169,175],
           [93,125,129,153,177,201,203,219],
           [109,141,139,165,163,191,183,205]]
assert min(map(min,T))==93
assert min(T[i][j] for i in (0,1,3) for j in (0,1,3,7))==99
```

The exact table was independently replayed by JS integer subset DP. A search through random forced masks of smaller body sizes was exploratory only; no minimal-order claim.

## A valid surviving local rule

If two consecutive body sites have identical contacts at y and both x contacts are optional, an x inversion 1,0 can be exchanged to 0,1 without increasing H. To see this, relabel the two sites (body order is adjacent, all other body contacts identical). Swapping their contacts is equivalent to reversing their mutual edge. Hamilton paths avoiding that edge in either direction are unchanged. Paths using it are counted by contracting the ordered pair. In the original direction the contracted vertex has incoming arcs of the first vertex and outgoing arcs of the second. With the inverted x contacts it has both arcs to/from x, whereas the reverse contraction has neither. All other incident arcs coincide. Thus every path of the reverse contraction is also a path of the forward contraction. This proves the local weak improvement without requiring strictness. The analogous two-coordinate adjacent dominance applies if both contact vectors can be exchanged, by the same arc-inclusion test.

Hence each contiguous run of optional x sites whose y contact is constant can be chosen with one threshold without increasing H. The witness's two x optional positions cross a y contact boundary. This rule does not bound the number of runs if forced y contacts oscillate arbitrarily. A global two-defective-row frontier theorem must therefore track the joint contacts, not apply independent cut exchange.

Compare the [two-star averaged overlap law](https://github.com/eliottcassidy2000/each-problem/commit/dd4fc07c1ed471f2c9c9d4d7fdf3b69d528257df), where t detects the interaction but the interior is random, [clean-cut swap](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898cba948c351), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), and [endpoint contraction](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). No unrestricted inverse or Chan–Pak result.
