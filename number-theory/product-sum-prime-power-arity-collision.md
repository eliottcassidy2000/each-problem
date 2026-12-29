# Product-sum target spectra: first prime-power collision and stretched-exponential fibers

**Status:** proved, independently audited (archive transfer 1612). Source [Codex S365](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59975-L59985), [archived computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/natural_operation_graphs_s365.py). We study unordered positive integer tuples with sum=product=z; arity K>=2. No inference about open Chan–Pak or Fermat-prime conjectures.

## 1. Complete target spectrum and graded split graph

Every unordered nonunit multiplicative partition C of composite z with >=2 parts yields exactly one such tuple: append z−sum(C) ones. This quantity is nonnegative because xy>=x+y for x,y>=2 and induction after merging. Conversely stripping ones recovers C. Thus there is *no further defect filter at a fixed target*. The full target count is the ordinary multiplicative partition count minus one (the singleton). The arity is

    K(C)=z−sum_{c in C}(c−1).

Splitting factor xy into x,y increases K by (x−1)(y−1). The unique maximum is the prime-atom multiset, Kmax=z−sum_{p|z}v_p(z)(p−1). Minimum nontrivial arity comes from a two-part partition, and is z−p−z/p+2 for p the least prime divisor (among a<=sqrt(z), a+z/a decreases). The minimum is unique. No defect of arity occurs along a strict refinement chain; collisions are necessarily incomparable.

The counting invariant is independent of which distinct primes are used, depending only on the exponent multiset. Hence strict record targets for total fiber number must use the initial primes with weakly decreasing exponents: a gap or inversion can be replaced by a smaller integer of the same count. The record census at z<=100000 exhausts 2,411,541 nontrivial cores: z=24 is the first with six, 90720 has 3680 (largest total in that range). Maximum same-arity multiplicity in the range is 36, at z=80640, K=80584. The first ambiguity is z=36,K=26, cores (2,2,9),(6,6).

For small targets with at least two cores the complete nontrivial arity multisets through 36 are:
```
8: 4,5
12: 6,7,8
16: 8,10,11,12
18: 9,11,13
20: 10,13,14
24: 12,15,16,17,18,19
27: 17,21
28: 14,19,20
30: 15,19,21,23
32: 16,22,23,25,26,27
36: 18,23,25,26,26,28,29,30
```
Notably 24 and 32 tie in complete total richness, but 24 is earlier. This differs from fixing a cutoff on arity.

## 2. Sharp first collision on every prime-power rail

Let z=p^a for any prime p. Multiplicative partitions are precisely ordinary integer partitions of a into exponent parts i>=1. Put
    c_i=(p^i−1−i(p−1))/(p−1)^2.
Then c_1=0,c_2=1,c_3=p+2,c_4=p²+2p+3, and c_{i+1}=p c_i+i. The loss of arity from the atomic maximum is (p−1)^2 sum c_i.

**Theorem:** every arity fiber on p^a is a singleton for a<2p+4 (among realized arities); at a=2p+4 there is exactly one nonsingleton fiber, of size two. Its two exponent partitions are (2 repeated p+2 times) and (3, 1 repeated 2p+1 times). The common arity is p^(2p+4)−(2p+4)(p−1)−(p−1)^2(p+2). For p=2 this is z=256,K=244; for p=3 it is z=59049,K=59009.

**Proof:** Assume two distinct equal-loss exponent partitions of a<=2p+4 and cancel their common parts. Let k be the largest remaining part. One side contains c_k; the other contains only smaller parts and has total weight at most a c_{k−1}/(k−1). Indeed c_i/i strictly increases for i>=1 because the increments c_{i+1}−c_i=(p^i−1)/(p−1) strictly increase. For k=4, the bound is <c_4 by 3c_4−(2p+4)c_3=(p−1)^2. For k>=5, a/(k−1)<=p<c_k/c_{k−1}. Thus k<=3. If k=2 equal loss forces equal numbers of twos and hence ones, contradiction. If k=3, the other side needs at least p+2 twos, consuming 2p+4 atoms. Equality forces exactly one triple against p+2 pairs and all remaining parts ones, with no common canceled parts. This proves threshold and uniqueness.

## 3. Maximum ambiguity is exp(Theta_p(sqrt(a)))

A naive repeated copy of the first collision gives only floor(a/(2p+4))+1 different cores at one arity. There is a much stronger independently selectable packet construction. For any k>=3 compare:
- A: one exponent part k+1 plus (p+1)k−1 ones;
- B: p exponent parts k plus k parts 2.

Both have atom count (p+2)k and equal loss, by c_{k+1}=p c_k+k c_2. Here an exponent part 1 means a prime factor p, rather than a unit in the final product-sum tuple. Use the r disjoint pairs of high labels {3,4},{5,6},...,{2r+1,2r+2}. Total cost is (p+2)r(r+2). Choose A or B independently for each packet and pad the unused atoms with exponent ones. Each choice is readable from its unique high exponent labels, so there are 2^r distinct multiplicative partitions at exactly the same arity.

Writing M_p(a) for maximum arity fiber size at p^a, for r>=1 and (p+2)r(r+2)<=a we have M_p(a)>=2^r. Conversely M_p(a)<=number of integer partitions of a. The generating product at e^(-t) gives log partition(a)<=a t+sum_{l>=1}1/[l(e^(tl)−1)]<=a t+ζ(2)/t. Choose t=1/sqrt(a). Thus log M_p(a)=Theta_p(sqrt(a)) as a→infinity. The constants are explicit: r=floor(sqrt(1+a/(p+2))−1), and upper bound (1+π²/6)sqrt(a). This proves an asymptotic capacity law on every prime-power rail, despite its initially injective arity projection.

## Exact replay

```python
from collections import Counter
def cores(n,m=2):
    if n>=m: yield (n,)
    for d in range(m,int(n**0.5)+1):
        if n%d==0:
            for rest in cores(n//d,d): yield (d,)+rest
best=0
mult=0
total=0
for z in range(2,100001):
    h=Counter(z-sum(x-1 for x in C) for C in cores(z) if len(C)>=2)
    t=sum(h.values()); total+=t
    if t>best: best=t; print("record",z,t)
    if h and max(h.values())>mult: mult=max(h.values()); print("multiplicity",z,mult)
assert total==2411541 and best==3680 and mult==36
```
Recursion chooses the smallest remaining factor; a nontrivial smallest factor cannot exceed sqrt(remaining product), so enumeration is complete, without cutoff on arity. Independent check through 200 confirmed first 36 and 40 ambiguity. The all-order theorem and packet construction passed a separate proof audit.

Historical connections: [corrected summand-graph/Zeckendorf frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/summand-graph-fermat-zeckendorf.md) retains local additive parent structure (not its superseded depth claims); [Lucas summand chain](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lucas-summand-graph-zeckendorf-geometry.md) is a contrasting named factor/summand packet; [divisor Dynkin Euler product](https://github.com/eliottcassidy2000/math/commit/513eb4081e625c5a3323c46968ec3763c52046ae) suggests keeping the prime exponent vector. The [peer binary macro digit convolution](https://github.com/eliottcassidy2000/each-problem/commit/c7c819400b03bf05079de81e6a443b9515647e8d) uses independent local choices with no carry alias. Here the packet choices deliberately give the *same* scalar loss but retain different named exponent labels.
