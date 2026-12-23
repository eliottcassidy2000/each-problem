# S161b — pairwise Ramanujan owner quotient: exact automorphisms and a physical failure at 41

Named session 2346. [S161b chronological receipt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47455-L47479) and [reflection](https://github.com/eliottcassidy2000/math/commit/799e280f4f58508457df16777ff15d5899396ce7) propose endpoint-owner sum/difference Ramanujan profiles at 14,27,41. We analyze an even **stronger** quotient: retain the two numbers c_q(r_i+r_j), c_q(r_i-r_j) for every named ordered pair, including self-pairs. No multiset anonymization. It still loses the actual primitive witness status; the lost transformation group has an exact description. A genuinely geometric selection of owner pairs or their physical endpoint times remains additional information.

## 1. Exact symmetry groups of the complete residue board

Write W_m=C2 wr S_m (the symmetry of m opposite pairs), order 2^m m!. On the entire residue alphabet Z/q, let G_q preserve both labelled binary functions c_q(x-y), c_q(x+y). Then

    G_14 = C2 × W_3, |G_14|=96;
    G_27 = C2 × (S3^4 ⋊ W_4), |G_27|=995328;
    G_41 = W_20, |G_41|=2^20 * 20!.

Proof. At any modulus c_q(z)=phi(q) iff z=0 mod q (all primitive roots must contribute 1). Hence preservation of the sum equality means f(-x)=-f(x) for every x. At prime41 every nonzero difference has value -1, so difference carries equality only. The centralizer of negation fixes0 and arbitrarily permutes and swaps the twenty opposite pairs, precisely W20.

At27 the values are18 for equality, -9 for nonzero multiples9, 0 otherwise. Difference preservation means exactly preservation of the nine residue blocks mod9. The zero block is intrinsic because its negation partner is itself. Its three sites have one fixed point and an opposite pair, giving C2. The remaining eight blocks form four opposite block pairs, on which W4 acts. Internal S3 permutations on one block in each pair freely determine those on the opposite block by the sum constraint. This proves both necessity and sufficiency. Multiply 2*6^4*2^4*4!=995328.

At14 the four values 6,-6,-1,+1 respectively encode gcd(14,z)=14,7,2,1. This is exactly the two equivalence relations of parity and equality mod7, and negation on the latter. Under CRT all pairs of coordinates occur, so difference preservation forces a product of a parity permutation and a mod7 permutation; sum preservation forces the latter to commute with negation (it adds no constraint on mod2). This gives C2×W3.

Over the complete CRT alphabet modulo 14*27*41, each function with value phi(q) of a difference detects equality of that coordinate. Thus any simultaneous preserving permutation descends separately to the three factors; conversely any product permutation works. The full lost group is exactly G14×G27×G41.

## 2. Sharp named-anchor resource

A named anchor is a known exact image of a residue in the complete alphabet. A universal base, in the ordinary permutation-group sense (pointwise stabilizer trivial), needs exactly 3,9,20 anchors respectively.

At41 every unmarked opposite pair admits its private sign swap. Mark one per pair and all possible permutations are fixed. At27 one nonzero mark in the zero block is necessary to kill its sign swap; every opposite block pair needs at least two successive distinct positions fixed (otherwise a residual S3 transposition survives), and then its block orientation and placement are also fixed. So 1+4*2=9 is necessary/sufficient. At14 one mark in each of the three nonzero mod7 opposite pairs is necessary/sufficient, since any one anchor also fixes the global parity permutation.

For the product board a base requires at least twenty anchors (project to the 41 coordinate), and twenty suffice by CRT superposing padded independent bases. This is about the full residue alphabet, not a demand to read twenty physical speeds from a 13-speed set. It is a distinct resource from S161's two raw histogram reads for a *primitive phase vector*, which has much more information than the pair quotient.

## 3. Physical counterexample to the suggested arithmetic side channel alone

Take A=(1,...,13) and B=(2269,2270,3,...,13), labels aligned. Since 2269≡1, 2270≡2 mod378, all residues mod14/27 agree. Mod41 keep all other signed pairs unchanged and swap the opposite pairs of classes 1↔14 and 2↔15, preserving signs. Thus B lies in the exact orbit of A under the preceding transformations; **every** pair Ramanujan sum and difference agrees at all three clocks. Both tuples are distinct positive primitive rows.

But A has no strict LRC witness: by pigeonhole, among fourteen circle points 0,t,...,13t a pair of cyclic neighbors has gap <=1/14. Their nonzero index difference is at most13. At B and t=1/41, absolute signed residues are 14,15,3,4,...,13, so the minimum is 3/41>1/14. All 1014 named pair tests checked exactly.

This is not merely the original common-multiple height lift: the q41 **actual strict primitive phase** changes at a retained clock. The full pair profile can therefore mix an equality atom with a strict row even at its own denominator. If actual endpoint-owner geometry or a literal phase vector is also retained, that extra label can separate them; we do not claim it fails.

## 4. Complete finite margin spectrum within this one pair-profile fiber

Under the fixed AP profile, every 41-residue is nonzero (by diagonal sum labels), and they occupy thirteen distinct opposite pairs (by sum and difference tests). Conversely any thirteen distinct signed classes, with any signs assigned to the thirteen labels, is realizable without altering the 14/27 profile: extend the chosen mapping on distinct opposite pairs to W20 and apply CRT per slot with lifts for positive distinct speeds. Choose consecutive lift multiples if needed; for the actual examples below gcd1 is explicit.

For each 13-subset H of signed classes let T=its complement of size7. The primitive maximin numerator m=41 max_{a unit} min_{h∈H}||ah||_41 satisfies

    m>=k+1 iff ∃a unit with [a^-1*{1,...,k}]⊂T.

Trivially 2<=m<=8: some signed class is missing (transport it to1), and thirteen distinct signed residues among20 cannot all exceed8. AP attains2 (e.g. phase2, and the pigeonhole bound is <=41/14). The consecutive physical row 7183,...,7195 has residues 8,...,20 mod41 and agrees mod14/27 with A, so attains8. Both remain in the same complete pair-profile orbit.

We enumerated the exact support-subset census of C(20,7)=77520 complementary sets:

| max numerator m | subsets | multiplicative-orbit types |
|---:|---:|---:|
|2|2640|132|
|3|34920|1746|
|4|29120|1456|
|5|8740|437|
|6|1820|91|
|7|260|13|
|8|20|1|

Every multiplicative orbit has size20: the cyclic group on the signed classes acts regularly; a stabilizer subgroup would have order dividing both7 and20. Therefore the exact orbit counts are the subset counts divided by20. These are counts of support subsets/orbits, not of physical runners or random infinite heights. The strict q41 witness fails in precisely 2640/77520=22/646 of those support subsets, and succeeds in the other 74880. (Equivalently 132/3876 fail.) All possible support maxima 2..8 occur within **one** Ramanujan pair-profile fiber.

Reproducible exact census:
```python
from itertools import combinations
from collections import Counter
from math import gcd
def sg(x,q=41): return min(x%q,(-x)%q)
def c(q,x):
    def mob(n):
        s=1;p=2
        while p*p<=n:
            if n%p==0:
                n//=p;s=-s
                if n%p==0:return 0
            p+=1
        return -s if n>1 else s
    g=gcd(q,x)
    return sum(d*mob(q//d) for d in range(1,g+1) if g%d==0)
A=list(range(1,14)); B=[2269,2270]+A[2:]
assert all(c(q,x+s*y)==c(q,u+s*v)
    for q in [14,27,41] for x,u in zip(A,B)
    for y,v in zip(A,B) for s in [-1,1])
assert min(sg(v) for v in B)==3
mask=lambda X:sum(1<<(r-1) for r in X)
B_at={j:[mask(set(sg(a*k) for k in range(1,j+1))) for a in range(1,21)]
      for j in range(1,8)}
C=Counter()
for T in combinations(range(1,21),7):
    h=mask(T); m=1
    for j in range(1,8):
        if any(h&b==b for b in B_at[j]):m=j+1
        else:break
    C[m]+=1
assert [C[m] for m in range(2,9)]==[2640,34920,29120,8740,1820,260,20]
```

## 5. Cross-archive mechanisms

* [S31 exact cyclotomic off-resonance](https://github.com/eliottcassidy2000/each-problem/commit/f08453a47508d0f7729eacf06b76365833df78ee): shell membership detects compatibility but actual frequency labels survive. Our group acts within these labels and can swap which unit phase is safe.
* [S33 homometric full-spectrum obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8f1581d65c53e40332490c00ae38ba241e4e5c63): pair data can agree with unequal GOOD; here even the *named* pair data agree, with the exact transformation group identified.
* [S54 divisor compensation / CRT feasibility](https://github.com/eliottcassidy2000/each-problem/commit/a9173dc451a265ea9ac0f3190104c3155311acdf): combine allowable signatures rather than multiplying marginal counts; here CRT realizes the actual simultaneous residue transforms on labelled integer speeds.
* Klein's [signed spectrum-twin ladder](https://github.com/eliottcassidy2000/each-problem/commit/261561353fc0d89ef993210a8c5bdf5096522fa1) and the peer's [punctured Gaussian-period Smith law](https://github.com/eliottcassidy2000/each-problem/commit/0bf0dd2ae1e98537c70d8018eba4de9db11176df) distinguish exact phase retention from scalar invariants. In our quotient four ternary blocks and twenty sign pairs are the concrete hidden symmetries; the universal base counts are not eigenvalue counts.

S161b's arithmetic owner-pair profile cannot replace geometrically marked endpoints or literal primitive phase vectors. The exact kernel and finite witness variability are now measured. No unrestricted LRC theorem is claimed.
