# A marked exponent trie and what the Rule 90 shadow loses

Neither result proves that 78,557 is the smallest Sierpiński number. The first is necessary for finite prime covers, the second concerns one fixed guard set. The third explains exactly which information is left after sampling the exponent rail along a Sierpiński triangle.

## 1. A depth-sensitive lower bound

Take a finite covering system of odd prime divisors of k·2^n+1. A guard prime q that occurs is assigned one exponent class modulo ord_q(2), because 2 generates a cyclic subgroup. Suppose k+2^m=p is prime, put e=−m, and set d=ord_p(2). The covering system covers every integer after periodic extension. At e the only possible prime guard is p, because a positive power of 2 clears the denominator and leaves p. In particular p must occur.

Let r^a exactly divide d, a>0. Let P be the common period and W its prime-to-r part. Restrict the exponent line to e+Wj. Each guard either misses this fiber or gives one congruence j mod r^b, where b is the r-adic valuation of its order. Think of these classes as nodes in the tree that reads base-r digits from the low end. Two nodes are nested or disjoint. Drop duplicate or contained classes until the surviving classes are disjoint, retaining the only class that contains j=0. That class is the depth-a leaf for p.

At each of the a levels on the marked ray there are r−1 off-ray sibling subtrees, each requiring at least one leaf. The required guard primes are distinct. In particular, for 1≤b≤a:

    # {guard primes with r^b dividing their order} ≥ 1+(a−b+1)(r−1).

The proof counts just the sibling branches beginning at or below depth b, plus p. The retained leaf count on the whole fiber is 1 mod (r−1), by the elementary full r-ary tree identity. Equality in the b=1 bound forces a single leaf at the root of each off-ray sibling subtree. This is a restriction on covers, not a proof that the eligible primes cannot exist. Counts for distinct r cannot in general be added.

For k=24737, the existing signed-address witness p=155809 at e=−17 has order 77904=2^4·3^2·541. A finite cover needs ≥5 primes of even order, ≥4 of order divisible by 4, ≥3 by 8, ≥2 by 16; it also needs ≥5 of order divisible by 3 and ≥3 by 9. For k=21181, p=268456637 at e=−28 has order 2²·7·9587737, so the required even-order count is at least 3. This refines the local bound of [the existing signed-fiber note](https://github.com/eliottcassidy2000/math/blob/ee601c9f503fcb066c8493fa3b0a25152cb930f9/research/sierpinski-five-candidates-large-order-fiber-cover-bound.md).

The count is sharp as a marked-fiber statement. In the [78,557 cover](https://github.com/eliottcassidy2000/each-problem/blob/main/sierpinski-78557/full-period-36-cover-classification.md), on n=3 mod 4 the mod-3 bands 1 and 2 are filled by 7 and 13. The last band is split mod 9 into 0,3,6 by 37,73,19. Thus there are 5 leaves on the marked ternary depth-two fiber. The unique guard at n=27 is 37. The four-by-nine address board classifies 144 legal assignments with these seven primes: order-2 and order-4 guards must fill three columns, since the remaining guards have total capacity at most 14 cells in the two residual columns otherwise. In the last column the 3- and 12-order guards fill two distinct ternary bands; the three remaining guards must each fill a different cell of the last band. The choice count is 2·2·3·2·3!. This atlas and its fixed-guard minimality were already recorded in the classification linked above; they do not exclude other guard sets.

## 2. Reading the dark phases of the 36-column shadow

The [earlier exact arithmetic census](https://github.com/eliottcassidy2000/math/blob/ee601c9f503fcb066c8493fa3b0a25152cb930f9/research/sierpinski-78557-exact-arithmetic-rule90-shadow-fiber.md) finds 30 odd classes of k with the same second Rule 90 image, one actual seven-guard cover and 29 aliases. For each alias record the set of uncovered exponents n in [0,36). Counting a *whole fiber* as one query gives these exact hitting numbers:
- Mod 4: all four fibers required. The separate fibers hit 16,16,16,8 aliases.
- Mod 9: two fibers required; 16 unordered pairs work, including {0,1}. The separate fibers hit 14,15,14,15,15,14,20,15,14.
- Counting individual phases instead: the minimum is 7, with witness {0,1,2,3,4,5,10}; there are exactly 40,000 optimal phase sets. Two mod-9 fibers consume eight phase reads, so two grouped queries are not two bits.

A compact exhaustive replay is to reuse the census in the linked arithmetic note, reading each surviving k's zero entries from the arithmetic coverage word before taking Rule 90. Mark the 29 false classes by bits 0..28. For each phase i form hit[i] by setting the bits for aliases dark at i. OR hit[i] over i in each fiber; test all fiber subsets in cardinality order. For the individual test enumerate ascending combinations of 0..35, carrying the OR forward; stop at the first cardinality that yields OR = 2^29−1 and count all there. This uses arithmetic coverage, not parity of the surviving image. The [clock note](https://github.com/eliottcassidy2000/math/blob/ee601c9f503fcb066c8493fa3b0a25152cb930f9/research/sierpinski_78557_rule90_width36_clock_20261213.md) explains why the nine-state address cannot be reconstructed from the eventual binary clock alone.

## 3. Rule 90 occupied cells cannot hide a missing odd-period class

Over ages 0≤t<2^h a site x is occupied in the sheared single impulse iff x is a bitwise submask of t. Uniform sampling among the occupied sites is therefore h independent digit choices (t_i,x_i) ∈ {(0,0),(1,0),(1,1)}, each equally likely. For odd M>1 the Fourier factor at (a,b) mod M is

    [1 + e_M(a·2^i) + e_M((a+b)·2^i)]/3,  e_M(u)=exp(2πiu/M).

At a nonzero frequency pick a nonzero one of a,a+b. In any block of L=ceil(log₂ M)+1 steps its centered residue must reach absolute magnitude ≥M/4, since below M/4 it doubles without wrap. At that step the factor has modulus ≤(1+√2)/3 = ρ, by grouping the corresponding phase with 1. All others have modulus ≤1. Hence the total variation from uniform on (Z/M)² is ≤(√(M²−1)/2)ρ^floor(h/L) by Plancherel and Cauchy–Schwarz. The exponent marginal satisfies the same estimate with √(M−1). Thus an odd-period uncovered set has the same limiting frequency on the triangle as on the exponent line. At modulus 2^s M the first s digits fix the dyadic pair; the remaining digits, independently, give the same odd mixing after translation and multiplication by the unit 2^s. The dyadic marginal is not uniform (the exponent bits are Bernoulli 2/3), but every dyadic exponent class has positive limiting weight. The argument concerns a prescribed finite set of periodic guards, not a primality claim.

The archive's [marked K4 overlap](https://github.com/eliottcassidy2000/math/blob/ee601c9f503fcb066c8493fa3b0a25152cb930f9/research/rule90-k4-sierpinski-overlap-gram-sharp-energy.md) supplies the same three admissible digit states and an integer overlap count. Here those states are used to measure *absolute residue coverage*, not the XOR of cover hits. This is the information that separates the actual cover from its binary shadow.
