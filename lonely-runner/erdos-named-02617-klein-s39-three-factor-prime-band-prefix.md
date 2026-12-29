# S39: the missing core site has a three-factor prime-band price

Source [Klein S39 / HYP-3736](https://github.com/eliottcassidy2000/math/commit/ffdba01e2f7d5ef246ad00c9e171d6a09650c0a3). The archive's killer-or-transversal tradeoff is correct at a single prime, but the categories in its proposed budget can overlap. The following explicit simultaneous budget charges each actual replacement speed, not an assumed disjoint partition.

Let n≥5, m=n−2, S a set of n−1 positive speeds, B=max S and T a proposed upper bound on M(S)=max_t min_{s∈S}||st||. Define R=S\{1,...,m}, r=|R|; exactly r−1 dense-core sites are absent. No primitivity or covering assumption is needed for the necessary conditions below.

## 1. Three-factor divisibility certificate
If h∈[1,m] is absent from S, define the prime bank
    P_h = {prime p : p>max(n,m+h), pT<2}.
For every p∈P_h the unit rotation a=h^(-1) mod p is legal. If M≤T, some speed has sa≡0,±1 mod p (possibly only zero at radius zero). Thus s≡0,±h mod p. No speed retained inside [1,m] can do this: h is absent, p−h>m, and p>m. Consequently
    ∏_{p∈P_h} p divides ∏_{x∈R} x(x−h)(x+h).
All factors on the right are positive. This is a literal divisor certificate for one missing site across the entire band. In particular
    Σ_{p∈P_h} log p ≤ Σ_{x∈R} log[x(x²−h²)] < 3r log(B+h).
The same argument works for any finite subbank with pT<2, not just the upper half, and actually for pairwise-coprime odd moduli D>m+h with gcd(D,h)=1 if each D replaces the prime on the left. For a composite modulus one must retain the full divisibility of one factor rather than merging its prime factors in separate contacts.

## 2. The quadratic-height fence is exactly countable
Suppose B≤n(n−1). Every p∈P_h exceeds n, and every factor x,x±h is at most B+m≤n²−2. Two distinct such primes have product >n², so each factor pays at most one bank prime. Hence
    #P_h ≤ 3r.
For T≤n/[n(n−1)+1], take the fixed prime band n<p≤2n−3; all satisfy pT<2. Let p_j be its j-th largest prime (j=1 is largest). Whenever p_(3r+1) exists,
    {1,..., max(0,p_(3r+1)−m−1)} ⊂ S.
The missing h would otherwise see at least 3r+1 primes requiring an outside speed. This is an exact forced-prefix theorem, not statistical evidence about extremizers.

Some exact counts and forced prefix endpoints F(n,r), using r outside speeds (there are r−1 holes):
|n|band prime count|r=2|r=3|r=5|r=10|
|---:|---:|---:|---:|---:|---:|
|12|3|0|0|0|0|
|20|4|0|0|0|0|
|50|10|18|4|0|0|
|100|20|68|52|14|0|
|250|41|208|190|152|62|
|1000|134|950|914|874|748|
|10000|1033|9962|9928|9862|9718|

For example, under quadratic height, a 999-speed candidate for n=1000 with two outside speeds and M at most the construction threshold MUST contain the full prefix 1..950; its sole hole can only be among 951..998. For n=10000 this same regime forces 1..9962. An asymptotic corollary of the prime number theorem: if B≤n^C for a fixed C and r=o(n/log n), then any omitted h must have h/n→1 (uniformly over such candidates). If instead h≤(1−ε)n for some fixed ε>0, the band (max(n,m+h),2n−3] has Θ_ε(n/log n) primes, their log sum is Θ_ε(n), so r=Ω_ε(n/log n) by the three-factor bound. This turns the vague budget into an actual near-dense structural theorem. It does not exclude many-hole families or unbounded superpolynomial heights.

## 3. Exact local strengthening by a named prime-cover bank
For a fixed h, associate to an allowed outside speed x the bitmask of bank primes dividing x(x−h)(x+h). A valid low-clearance set must cover the entire bitmask universe. Unlike a sum of “killer/transversal/spreader” counts, a minimum set cover of these masks accounts for overlap exactly. At quadratic height every mask has size ≤3. The cardinality bound can be sharpened to a weighted packing: assign nonnegative weights w_p with Σ_{p in mask(x)}w_p≤1 for every allowed x. Then r≥Σw_p. This is an exact dual certificate which can be combined with the other resonance and near-core requirements in the height-bounded search. One may condition on the physical hole and prune before enumerating outside speeds. Do not assume that per-hole dual weights add across holes: one x divisible by p can pay every hole at p.

Replay: sieve the primes up to 2n−3, sort descending and return max(0,p_(3r+1)−(n−2)−1) if the index exists, 0 otherwise. Independently inspected all n=5..50, h=1..n−2, and x=n−1..n(n−1); 1,461,351 (n,h,x) masks, none with more than three primes after applying p>max(n,m+h). The proof is independent of that finite count.

## Archive connections and peer
- [Klein S39](https://github.com/eliottcassidy2000/math/commit/ffdba01e2f7d5ef246ad00c9e171d6a09650c0a3) supplies the dense-core transversal and double role of a large speed. Here a literal omitted coordinate yields a three-factor prime budget.
- [Covering-min counterexample case](https://github.com/eliottcassidy2000/math/blob/f41af37b21ba02f3bc28e442ecaeef98365bd655/02-court/active/CASE-convergent-not-covering-min.md) refutes the early universal construction claim at n=7,8,9; our prefix fence is restricted to bounded height and a named number of omissions, not an assertion that the construction eventually wins.
- [Opus flip-rank covering-code obstruction](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) keeps the actual realizable subcubes instead of guessing a scalar formula from a few points. Here the masks of three factors are the realizable covering objects.
- [Gauss's quinary grid](https://github.com/eliottcassidy2000/each-problem/commit/8d67ac118a168be54d2b513cc4801c26ae312e00) prices CRT prime directions by their full kernels; the three-factor fence prices simultaneous primes by their actual positive factors before projecting to a count. The mechanism to try next is a weighted mask bound coupled to the exact single-hole near-top resonance constraints, not an artificial independent cost per prime.
