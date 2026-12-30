# Complete arbitrary-horizon smaller-root meeting test via the minimum inverse receipt

**Proved elementary algorithmic result, exact finite records.** We do not bound the required meeting horizon for all positive integers. The time complexity is polynomial in the numeric horizon (or unary encoding) and in the bit length of the target. It is not a claim to decide Collatz.

The [ratio-crossing decoder](https://github.com/eliottcassidy2000/each-problem/commit/9d201b57ea90770192fa7c8ae912b5d1c6912cca) selects a canonical source for one terminal and the new all-prefix variant allows contacts anywhere on that observed phase. The following removes the restriction to a ratio crossing or capped minimum-root phase altogether. In particular it gives complete exact exclusion certificates for the existence of **any** smaller root meeting a specified positive integer within two arbitrary bounded shortcut clocks.

## 1. Minimum inverse receipt

Use T(x)=x/2 if even and (3x+1)/2 otherwise. For every y>=1 and integer L>=0 define

    m_L(y)= min { z>=1 : T^j(z)=y for some 0<=j<=L }.

The set is nonempty (z=y,j=0) and finite at fixed L (each inverse site has at most two predecessors). Let z be its minimum, and choose one actual path of length N<=L attaining the minimum. **Every vertex on that path is >=z**, since a smaller intermediate vertex would itself be a shorter admissible root. This argument covers all inverse histories, including those originally having a drop, without choosing a phase language.

If z<=L, direct enumeration of these L small seeds and their first L iterates suffices. If z>L and N>=1, the first letter must be odd (an even step would give a smaller root). Write n for the number of odd steps. By the same affine product identity as before,

    2^N y / 3^n = z prod_odd_sites (1+1/(3v_i)).

All v_i>=z>L>=n. The product is at most (1+1/(3z))^n <= 1/(1-n/(3z)). Therefore the **entire normalized carry of the minimum receipt** satisfies

    0 <= 2^N y/3^n-z <= n/(3-n/z) < n/2.

Thus for each clock pair 1<=n<=N<=L, an eligible minimum root z>L lies in a rational interval of length n/2, centered at the explicitly known q=2^N y/3^n. Enumerate every integer in [q-n/2,q], restricting to odd z>L and z<current best, and simulate it for N steps. Retain those whose actual terminal is y and actual odd count is n. No smaller root is missed: the minimum path itself has precisely those properties. One may discard a candidate as soon as an intermediate vertex is below it, since such a candidate cannot be the smallest admissible root. For N=0 use y directly. For n=0,N>0 no minimizing path exists, since the first step decreases.

The number of candidates is O(L^3) and direct receipt verification uses O(L^4) shortcut/arithmetic operations on O(L+log y)-bit integers per target. Exact interval endpoints use the integers

    lo = ceil((2*2^N*y - n*3^n)/(2*3^n)),
    hi = floor(2^N*y/3^n).

If L=0 the result is y. This is a complete minimum solver without traversing the exponential reverse tree. It is polynomial in (L, log y) in the bit model. It would not be polynomial in log L when the horizon itself is given in binary without a bound.

## 2. Two-sided short join and a strong-induction certificate

For a fixed input x define

    J_L(x)= min_{0<=i<=L} m_L(T^i(x)).

Then J_L(x) is exactly the least positive integer z whose orbit meets the orbit of x, with both shortcut clocks <=L. In particular J_L(x)<=x, it is nonincreasing as L increases, and if it is strictly smaller than x we can return both literal integer tapes and their common vertex. Querying each actual target costs O(L^5) arithmetic operations overall, polynomial in L and the binary length of x. Early termination is legal if one only wants a smaller-root witness, not the minimum.

All roots outside the fixed-point bank J_(h(x))(x)=x are certified equivalent to a smaller integer. If h is a fixed polynomial in ceil(log_2 x), this true-orbit descent-or-join bank is decidable in P. Strong induction makes the residual bank universally sufficient. For x>1000 and h(x)>=ceil(log_2 x)+1 it is contained in the all-prefix/final-crossing owner bank: every smaller root and contact from the short ratio compiler is admitted, and any strict drop is itself a meeting with a smaller integer.

The results do not prove any fixed h exhausts the residual bank. They do not assume independent branches or infer common futures from equal residues.

## 3. Actual finite minimum-join census

Define the least two-clock horizon r(x)=min{L:J_L(x)<x}, x>1, whenever finite. For the initial interval through 1,000,000, I computed r(x) by an independent ascending census up to L=250. At each target maintain the minimum time among all *strictly smaller* initial seeds, along with a seed realizing it. When examining x, query all its target times before inserting its own records. Thus each candidate cost is max(i,j), and minimizing gives the exact finite horizon. The maximum simulated integer was 28,495,741,760, comfortably below the exact integer range of the JS replay.

Number of seeds x>1 with r(x)>L:

| X | L=20 | L=30 | L=40 | L=60 | L=100 | L=150 |
|--:|--:|--:|--:|--:|--:|--:|
|100,000|766|311|162|51|4|0|
|1,000,000|7568|3126|1523|440|54|5|

Records through one million (all clocks measured in shortcuts):

| x | r(x) | smaller root | clock from x | clock from smaller | landing |
|--:|--:|--:|--:|--:|--:|
|2|1|1|1|0|1|
|3|4|2|4|0|2|
|7|7|5|7|0|5|
|27|59|23|59|0|23|
|703|81|628|81|0|628|
|35655|135|29405|135|0|29405|
|270271|161|190615|161|2|428885|
|362343|165|323434|165|0|323434|
|401151|167|268556|167|0|268556|

In particular x=401151 has NO smaller root joining at any pair of clocks each <=166, even with arbitrary initial translation and arbitrary intervening drops on the smaller path. The independent minimum-receipt decoder confirmed that exclusion using 2,802,517 interval candidates, 16,256,919 shortcut verifications, and the small-seed bank. At 167 there is the direct certificate shown in the table. The four 100-step survivors through 100,000 are 35655,37503,60975,77671, all independently excluded by the minimum decoder at 100. These are finite lower bounds for *all* short joins, not bad Collatz orbits.

For an example of the opposite effect, x=56255 has ordinary shortcut first drop at 124, but smaller root 37503 reaches it in one shortcut. Also x=270271 saves three steps by a true asynchronous meeting in the record table. The cutoff is not simply the usual first-descent time.

The earlier special [raw-square horizon 32](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-first-shared-raw-square-survivor-length-32.md) concerns two prescribed fresh square-marked arms. This new decoder is for the unmarked smaller-root existence test, NOT a substitute for those two simultaneous square constraints.

## 4. Replay (Python integer arithmetic)

```python
def T(x):
    return (3*x+1)//2 if x%2 else x//2

def minimum(y,L):
    best=y; clock=0
    for z in range(1,min(L,best-1)+1):
        v=z
        for j in range(L+1):
            if v==y and z<best: best,clock=z,j; break
            v=T(v)
    p3=[3**i for i in range(L+1)]
    for N in range(1,L+1):
        a=(1<<N)*y
        for n in range(1,N+1):
            p=p3[n]
            lo=max(L+1,(2*a-n*p+2*p-1)//(2*p))
            hi=min(best-1,a//p)
            lo += 1-lo%2
            for z in range(lo,hi+1,2):
                v=z; k=0
                for i in range(N):
                    k+=v%2; v=T(v)
                    if v<z or k>n: break
                else:
                    if v==y and k==n and z<best: best,clock=z,N
    return best,clock

def join(x,L):
    v=x; best=x; report=(0,0,x)
    for t in range(L+1):
        z,j=minimum(v,L)
        if z<best: best,report=z,(t,j,v)
        v=T(v)
    return best,report

# Exhaustive inverse-minimum checks, independent of the ascending census:
# assert join(401151,166)[0]==401151 
# assert join(401151,167)[0]<401151
# (The complete decoder used the equivalent early-exit variant for exclusions.)

def census(X,L):
    seen={}; hist=[0]*(L+2); mx=0; records=[]
    for x in range(1,X+1):
        y=x; path=[]; best=L+1; witness=None
        for i in range(L+1):
            got=seen.get(y)
            if got is not None:
                j,z=got
                if max(i,j)<best: best,witness=max(i,j),(z,i,j,y)
            path.append(y)
            if y==1: break
            y=T(y)
        if x>1:
            hist[best]+=1
            if mx<best: mx=best; records.append((x,best,witness))
        for i,y in enumerate(path):
            if y not in seen or i<seen[y][0]: seen[y]=(i,x)
    return hist,records
```

Stopping each path on reaching 1 does not alter the minimum-two-clock census: subsequent values are 2 and 1. For x>2, the smaller roots 1 and 2 already occur at time zero; for x=2 the least horizon is directly 1. All assertions about exclusion refer to two-sided bounded time, not to infinite predecessor minima.

## 5. Related mechanisms

* [Long first-meeting fast-pair ascents](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-long-first-meetings-after-fast-pair-ascent.md) give genuine arbitrarily late joins after long ascent; the algorithm instead answers whether ANY smaller join exists by the finite cutoff.
* [Shared-seed raw-square horizon 32](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-first-shared-raw-square-survivor-length-32.md) keeps two actual marked landings; a minimum over unmarked joins cannot certify those marks.
* [Clock holonomy / common-future proof](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_clock_holonomy_20261007.md) separates the two finite clocks from a ROOT proof. Here the entire uncertainty is precisely the required horizon.

The [fixed-clock ratio-crossing collision at depth 34](https://github.com/eliottcassidy2000/each-problem/commit/48559db9c79cf5793dd0649b9bff915b81d2fa4f) illustrates why actual clocks and root intervals matter. Here no injectivity premise is needed; the minimum property makes the candidate interval small even when several true roots exist.
