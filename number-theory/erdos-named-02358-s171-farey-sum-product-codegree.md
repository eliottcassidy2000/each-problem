# S171 — exact sum/product Farey incidence for neighboring odd sums

Named rotation 2358: [source S171](https://github.com/eliottcassidy2000/math/commit/f7336ad4af81e85634d81cdfebbf6031c172fc95), whose executable summand/multiplicand synthesis places a primitive Farey packet p/q on both its antidiagonal p+q and its hyperbola pq. The source samples the two fibers separately; the following counts their *joint* incidence and its cycle obstruction.

## Theorem (local common-product codegree)

Let L>=4 be even and define P(s)={ab: 1<=a<b, a+b=s, gcd(a,b)=1}. Write L=2^alpha D, D odd. Then

    |P(L-1) intersect P(L+1)| =
        #{d | D : d>1 and gcd(L^2-1,d^2-1)=1}.

For each accepted divisor d, put e=L/d. The common product is

    m=((L-1)^2-(e-d)^2)/4
     =((L+1)^2-(e+d)^2)/4.

Both unordered factor pairs are recovered from their sum and absolute difference. Distinct d give distinct m. In particular the maximum possible codegree for fixed D is tau(D)-1, and when L-1 and L+1 are both prime, that maximum is attained.

Proof: write x=b-a for the smaller sum and y for the larger. The two sums are odd so x,y odd positive, and y²-x²=4L. Hence ((y-x)/2)((y+x)/2)=L, two positive factors of opposite parity. Their odd factor d divides D and their even factor e equals L/d. Conversely x=|e-d|, y=e+d. These are positive odd integers; if d=1 the product is zero, while for d,e>=2 both satisfy x<L-1 and y<L+1. Thus the reconstructed factors are positive and distinct. For odd s, gcd((s-x)/2,(s+x)/2)=gcd(s,x), since both divide s and division by 2 is invertible mod s. Hence the first primitive condition is gcd(L-1,e-d)=1; the second is gcd(L+1,e+d)=1. In the respective moduli d is a unit and de=±1. Multiplying the difference or sum by d proves equivalence to gcd(L²-1,d²-1)=1. Uniqueness: x,y determined by m, so the two factors and their parity distinguish d. If both neighbors prime, d lies strictly between 1 and L-2, so cannot be ±1 modulo either prime. This proves the formula.

The definition allows numerator 1 (as in a Farey packet); excluding it as in the source's nontrivial multiplicand count changes only L=6 for this consecutive-sums theorem: the smaller factor at sum L+1 is (d-1)(e-1)/2, equal to 1 exactly at d=3,e=2, and the smaller factor at L-1 cannot be 1 for d>1,e>=2 (check de-1-|d-e| >=4).

## An all-height obstruction and the twin-prime echo

The actual bipartite graph of sum fibers and product fibers is simple because sum and product determine the two roots. Yet it is not tree-like: the neighboring sum nodes have unbounded codegree. In fact there are arbitrarily large L with codegree >= c log L for an absolute c>0.

For K>=3 put M=lcm(1,...,K+1) and L=2M³. For every odd 3<=d<=K, d divides D, and (d-1)(d+1) divides M², which divides L. Hence gcd(L²-1,d²-1)=1. We get at least floor((K-1)/2) distinct common products, all exact. Also log M=O(K), directly from the binomial-coefficient bound: lcm(1,...,n) divides lcm(1,...,ceil(n/2))*binom(n,floor(n/2)). Any maximal prime power above ceil(n/2) has a unique occurrence in the numerator interval, none in the denominator, and at most one valuation increment is needed. Iteration gives log M=O(n). Thus this family has the claimed logarithmic codegree, and the selected pair of sum nodes alone supports Omega((log L)^2) distinct four-cycles. In contrast L a power of two has no common positive product at all.

For twin prime centers L the exact codegree is tau(oddpart L)-1, while no primality is needed for the logarithmic lower construction. This offers an arithmetic measure of mutual incidence but is NOT a proof of infinitely many twin primes nor a characterization of twin primes: composite neighbors can also realize the full codegree (e.g. L=8, vacuously, and L=30 is a genuine twin example). More meaningful composite nonempty example: L=24 gives neighbors 23 and 25, only d=3, gcd(575,8)=1, hence full codegree 1. The examples distinguish primality from joint compatibility.

## Controls and links

For L=4,6,...,3000: 1499 center checks, 1,825,411 primitive pair occurrences across the two boards (counting repeat appearances across adjacent centers); every literal intersection equals the divisor prediction. 186 saturated centers, 1313 strict, all 82 twin-prime centers saturated. Maximum codegree 15 first at L=2310. For L=18 the two common products are 60 and 70; for L=30 the three common products are 168, 198, 210.

Reproduce in Python:
```python
from math import gcd
def board(s):
    return {a*(s-a) for a in range(1,(s+1)//2)
            if a<s-a and gcd(a,s-a)==1}
def predicted(L):
    return {((L-1)**2-(L//d-d)**2)//4
            for d in range(3,L+1,2)
            if L%d==0 and gcd(L*L-1,d*d-1)==1}
for L in range(4,3001,2):
    assert board(L-1)&board(L+1)==predicted(L)
```

Historical mechanisms: [S130 homogeneous Farey mutation](https://github.com/eliottcassidy2000/each-problem/commit/8eaa8f7dedf8a5ad83ac7e0bc7023a0d5fba2334) shows normalized p+q versus pq preserves risk orders differently; [S54 prime-atom compensation](https://github.com/eliottcassidy2000/each-problem/commit/a9173dc451a265ea9ac0f3190104c3155311acdf) insists on individual forbidden primes rather than aggregate signs; [S169 canonical gap-d carry](https://github.com/eliottcassidy2000/each-problem/commit/ce8f988aa767d268bca12f9b1dc34113ea07028c) distinguishes a canonical code from actual physical transitions. The local odd divisor is the canonical code here, and a shared-product cycle is a physical simultaneous lift. [Opus S147](https://github.com/eliottcassidy2000/each-problem/commit/b548ca43ba7815bb133f8faa03404f25358076fd) uses the analogous difference-of-squares factor seam for square-sum graph four-cycles. Here the exact primitivity sieve and the sum adjacency constraint are different. S171 source also discusses polygonal and Goldbach bounded-arity models: this counts an exact two-operation seam, not their representation counts. Actual LRC Farey packets additionally require a speed set and exact Farey excess; no LRC, Goldbach or Pollock proof follows. Next test: classify all nonempty saturated composite centers and test the joint incidence when p and q are restricted by a physical LRC mutation template.
