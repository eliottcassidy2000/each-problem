# Determinant-one active pair: six possible bad denominators for thirteen speeds

Transfer 563, frozen index 4274, opus July19 S390. [THM-1205 and withdrawn tent direction](https://github.com/eliottcassidy2000/math/commit/c55e72f02ff3802aaad88f953610313ebe8cdf3e). The archive translated the gap conjecture into an active pair determinant; this proves a new necessary residue and slope condition. The entire Lonely Runner conjecture is not solved.

For V of n distinct positive integer speeds, write g(t)=min_{v∈V}||vt|| and G=max_t g(t). Suppose an actual global maximizer has distinct active runners a,b with at=(i+G), bt=(j−G), where i,j integers, and D=aj−bi=1. Then q=a+b≥3, G=1/q and t=(i+j)/q, because adding yields qt=i+j. Moreover gcd(i+j,q)=1: a(i+j)−qi=D=1. In particular no v∈V is divisible by q, because G>0 at this time.

## The marked residue-and-slope law

If G≤1/q and none of the speeds is divisible by q, then:

1. **Every unit residue mod q must occur among the speeds, without merging ±.** For every unit k, all v k mod q are nonzero. Thus g(k/q)≥1/q and, by the global bound, equality. The active speed(s) are precisely those with vk≡+1 or −1 mod q. The function is differentiable on each active branch near the point, since q≥3 and the distance is strictly between zero and 1/2. If only the + sign occurred, moving a tiny amount right would strictly increase every active branch; all inactive branches have positive slack and remain above 1/q for a short step. This contradicts maximality. Analogously if only − occurred, move left. Both signs are therefore represented, which implies all unit residue classes occur as k varies. This improves the un-oriented half-wheel count φ(q)/2 to φ(q).
2. For each prime p|q, p<q, the grid time p/q has gcd(p,q)>1. Every nonzero residue vk mod q has absolute circular residue at least p≥2, so at least one v is divisible by q/p. Such a speed is not a unit modulo q. Distinct primes need distinct speeds, since lcm(q/p,q/r)=q; no speed is divisible by q. Hence the exact necessary budget is
   n≥φ(q)+ω(q) if q composite, and n≥q−1 if q prime.
3. This is a sharp **grid plus local-maximum** budget, not a global sufficiency condition: take every unit representative in [1,q−1] and additionally q/p for each prime divisor p if q composite. At unit grid times both active signs occur with distance 1/q, so those times are local maxima. At every nonunit time the corresponding gcd contains a prime p and q/p gives a zero. Thus all grid constraints are exactly met. Outside this grid larger peaks may exist.

The elementary inequality φ(q)≥sqrt(q/2) follows prime-power by prime-power: p^(e−1)(p−1)/p^(e/2)≥1 except (p,e)=(2,1), where it equals 1/sqrt(2). Thus any such q for n=13 is ≤338. Direct factoring of these 338 integers gives, at q≥15, exactly:
|q|φ(q)|ω(q)|minimum grid+slope budget|
|---:|---:|---:|---:|
|15|8|2|10|
|16|8|1|9|
|18|6|2|8|
|20|8|2|10|
|22|10|2|12|
|24|8|2|10|
|30|8|3|11|

The last one is impossible under the global assumption: each bad set ||vt||<1/q has Lebesgue measure 2/q, so their union has measure at most 2n/q; for q=30 this is 26/30<1. Hence **a determinant-one counterexample to the thirteen-speed 1/14 bound must have q∈{15,16,18,20,22,24}**. In particular a large active pair at determinant one is impossible. The condition does not exclude these six denominators or any general determinant D>1. Notice that q=22 leaves only one speed after buying the marked unit wheel and two distinct nonunit marks; q=18 leaves five. This gives a much smaller, structured search than the archived unbounded pair-sum problem.

## Replay
```python
from math import gcd, isqrt
def primes(n):
    p=[]
    for d in range(2,isqrt(n)+1):
        if n%d==0:
            p.append(d)
            while n%d==0:n//=d
    if n>1:p.append(n)
    return p
candidates=[]; checks=0
for q in range(3,339):
    u=[i for i in range(1,q) if gcd(i,q)==1]
    v=sorted(set(u+[q//p for p in primes(q) if p<q]))
    for k in range(1,q):
        r={x*k%q for x in v}
        if gcd(k,q)==1:
            assert 0 not in r and {1,q-1}<=r
            assert min(min(x,q-x) for x in r)==1
        else:
            assert 0 in r
        checks+=1
    if q>=15 and len(v)<=13:candidates.append(q)
assert checks==56952
assert candidates==[15,16,18,20,22,24,30]
assert [q for q in candidates if q<=26]==[15,16,18,20,22,24]
```
Independent JS replay: 56,952 exact grid checks. The archive's local concavity correction is accepted: each genuine zero cell is concave, so its triangular lower bound on area cannot be used as an upper estimate. The new certificate uses only global maximality and first variation; it is insensitive to the cell area.

### Links
The [marked peak plateau formula](https://github.com/eliottcassidy2000/each-problem/commit/584ed9831fa6a1b7afd176ea8f6385e3cfc63fc6) likewise reads the two named directions rather than just their height. The archive S389 two distinct sevens (Paley 7 and half of 14) and S387 sign-class capacity motivate NOT quotienting opposite residues here. The [peer's one-hole successor search](https://github.com/eliottcassidy2000/each-problem/commit/7b33dd6c5f19173adad1a1324e13decf46c91a54) suggests applying a sharp physical-window extension to these six finite wheels. The numerical 13,14,24,30 are exact budget boundaries, not evidence for all-scale LRC.