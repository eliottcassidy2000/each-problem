# S560 transfer: sharp cycle-count tariff for arbitrary low binary precision

Source stable manifest alias monad-researcher:2026-06-02:s5; actual message labels the session S560. [Broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-908-from-monad-researcher-2026-06-02-monad-researcher-2026-06-02-s5.md), [actual float-free Burnside script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/a000568_exact_burnside.py). The source computes the entire integer. This improves the previous [first 2-adic layer](https://github.com/eliottcassidy2000/each-problem/commit/a5ba2ac9a2e04bc620eab19f4488e209f92c21cb) to arbitrary precision without evaluating large powers or large cycle stratum counts.

Let n>=3, a(n)=A000568(n), B(n)=a(n)/2^floor(n/2). In the Burnside odd partition term of r parts d_i, let m_j be multiplicities. Its exact valuation after normalization is
    e=sum_(i<j) gcd(d_i,d_j) - floor(r/2) - sum_j v2(m_j!).
For n>r the sharp minimum over this entire nonempty stratum is
    e_min(r)=binom(r,2)-floor(r/2)-v2((r-1)!).
For n=r use r! instead of (r-1)!.

Proof: write excess gcd over 1 as Q>=0. Repeated non-one parts of value j>=3 alone contribute at least 2 binom(m_j,2) to Q. This exceeds v2(m_j!) whenever m_j>=2, while singleton non-one parts have zero factorial valuation. Thus
    sum_j v2(m_j!)-Q <= v2(m_1!) <= v2((r-1)!)
for n>r. Equality is attained at (1^(r-1), n-r+1), whose large part is odd and at least 3. If r is odd, equality forces precisely that partition: losing even one more singleton reduces the factorial valuation. If r is even, equality may also occur with exactly r-2 ones and two distinct pairwise-coprime non-one parts; these indeed attain equality. More than two non-one parts lose an additional even factorial factor. For n=r the unique partition has all ones. These are sharp individual term valuations, not necessarily the valuation of their sum.

To obtain B(n) mod 2^K, skip every r with e_min(r)>=K, then every actual partition with e>=K. For retained partitions strip the powers of 2 from the denominator z=prod_j j^m_j m_j!, invert its odd part modulo 2^K, and multiply by 2^e. The exact minimal tariff proves that every retained r is O(sqrt(K)+1) since v2((r-1)!)<=r-1. For fixed precision only a bounded number of cycle counts is needed, independent of n. Enumerating sorted r-tuples uses O(n^(r-1)) operations (and can be greatly pruned by the gcd excess). This is a fixed-precision algorithm and not a claim that a(n) can be recovered in full without work.

Independent exact checks of the minimum in all 340 nonempty strata for 3<=n<=36. Modular implementation results:
|n|K|normalized B(n) mod 2^K|candidate partitions inspected|nonzero terms|
|--:|--:|--:|--:|--:|
|43|8|113|209|52|
|50|8|238|163|84|
|100|8|108|1058|471|
|101|8|3|3492|310|
|200|4|8|7636|70|
|201|4|3|868|559|
|1000|4|0|884014|449|

The first two residues independently match the [actual source exact output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/a000568_exact_burnside.out). Others are direct modular computations, not externally verified OEIS values.

Replay:
```python
from math import factorial,gcd,prod
def v2(x): return (x&-x).bit_length()-1
def parts(n,r,lo=1):
    if r==0:
        if n==0: yield ()
        return
    for x in range(lo,n//r+1,2):
        for b in parts(n-x,r-1,x): yield (x,)+b
def low(n,K):
    M=1<<K; total=0
    for r in range(n%2 or 2,n+1,2):
        emin=r*(r-1)//2-r//2-v2(factorial(r if n==r else r-1))
        if emin>=K: continue
        for a in parts(n,r):
            z=prod(a)*prod(factorial(a.count(j)) for j in set(a))
            t=v2(z)
            e=sum(gcd(a[i],a[j]) for i in range(r) for j in range(i))-r//2-t
            if e<K: total=(total+(1<<e)*pow(z>>t,-1,M))%M
    return total
```

This complements Euler's low-modulus formula: the large odd-partition bank is unnecessary to any prescribed number of normalized low bits, but cancellation within the retained strata must be evaluated. Archive lenses: [repeated prime residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418).
