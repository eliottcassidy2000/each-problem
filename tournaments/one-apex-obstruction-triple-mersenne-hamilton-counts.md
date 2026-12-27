# A one-apex obstruction for triple-Mersenne Hamilton counts

Gauss's [one-apex construction of ordinary Mersenne counts](https://github.com/eliottcassidy2000/each-problem/commit/a8b368acc5b68a8a7f2fd89cce20deeb1f59164e) raises a distinct question: can the same strong carrier realize every 3(2^r−1)? No: it already misses 93 at r=5, although a strong complete tournament with two apices realizes 93.

## Only two orders need testing

Encode the apex arcs by a binary word w on the forward transitive chain, length m. Strength implies the first bit is 1 (otherwise the first chain vertex is a source) and the last is 0 (otherwise the last chain vertex is a sink). These conditions also suffice by the spanning cycle.

For each out-to-in pair of chain positions i<j, an odd cycle through the apex uses an even subset of the j−i−1 intervening vertices. All odd cycles meet the apex. Thus H=1+∑[2^(j−i−1)+1[j=i+1]], over those pairs, by the complete odd-cycle formula. The far pair gives H≥1+2^(m−2) if m≥3. Also H≤2^m, since every cycle is determined by its chosen nonempty chain subset and the odd cycles use even-sized subsets, of which only 2^(m−1)−1 are nonempty. For target 3(2^r−1) with r≥2 this forces m∈{r+2,r+3}.

Count using two registers. Scan the word from left to right, with p the binary value of the prefix already read and b its preceding bit (initially both 0). At a zero add p+b to H, which starts at 1; then append the bit to p. Thus the r=5 failure is a complete 96-word check, not a cutoff at some maximum order.

| r | witnesses at m=r+2 | witnesses at m=r+3 |
|---|---:|---:|
| 2 | 3 | 0 |
| 3 | 0 | 0 |
| 4 | 1 | 2 |
| 5 | 0 | 0 |
| 6 | 0 | 0 |
| 7 | 0 | 0 |
| 8 | 0 | 0 |
| 9 | 0 | 2 |
| 10 | 0 | 0 |
| 11 | 2 | 0 |
| 12 | 2 | 2 |
| 13 | 0 | 2 |
| 14 | 0 | 2 |
| 15 | 2 | 0 |
| 16 | 0 | 2 |
| 17 | 0 | 0 |
| 18 | 0 | 0 |
| 19 | 2 | 0 |

```python
def h(w):
    p=b=0
    out=1
    for c in map(int,w):
        if not c: out+=p+b
        p,b=2*p+c,c
    return out

def candidates(r,m):
    return [w for k in range(2**(m-2))
              if h(w:="1"+format(k,f"0{m-2}b")+"0")==3*(2**r-1)]

assert all(not candidates(5,m) for m in (7,8))
```

## A strong complete counterpoint

At order seven use out-neighbor bitmasks (62,88,2,100,44,70,21), vertices 0 through 6 and bit j meaning an arc to j. The Hamilton cycle 0,2,1,4,3,5,6,0 proves strength. Deleting vertices 1 and 6 leaves the transitive order 0,4,3,5,2. Direct enumeration of its 7! orderings gives 93 Hamilton paths. Thus the smallest number of vertices that must be removed to make *this witness* transitive is exactly two: one is impossible by the one-apex exclusion above. Further explicit strong witnesses for r=6,7,8, respectively, have out-neighbor bitmasks (126,236,192,4,206,28,168,41), (40,61,297,256,237,264,175,47,211), and (480,493,273,5,235,268,428,300,24), verified by Hamilton subset DP and reachability.

This answers the one-apex question negatively. It neither rules out a general strong construction for the remaining exponents nor concerns primality. The [old completeness border](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a) reminds us to distinguish a forbidden value from a restricted-carrier obstruction. [Zeckendorf path fugacity](https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a) explains why a scalar evaluation need not predict realizability. The [metagraph adjacency audit](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) motivates keeping a named graph alongside its Hamilton count.
