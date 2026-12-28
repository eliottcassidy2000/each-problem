# Convo passage 54 — dual Eisenstein square rails, squarefree mimicry

Read full lines 26,958–27,628. Source connects the four sandwich addresses, ANS parity coding, Collatz halving-symbol credit, centered hexagons from the paired cubic floors, and the 23→13 square norm. The following extends the last square transition to an exact dual operation, and audits which odd composite tables mimic the prime identity.

## Paired cubic floor identity is really a squarefree identity

For odd n=2r+1, take q=2j+1 with 0≤j<r and x=(n−q)/2. Since x³+(n−x)³ is a multiple of n, complementary fractional parts sum to one unless n|x³, in which case both vanish. Directly,
floor(x³/n)+floor((n−x)³/n)+1
  = (n²+3q²)/4 + 1[n|q³].
Thus every odd squarefree n, prime OR composite, has exactly the source's centered-hexagon equality (the correction is always zero). For general n=Πp^e, the correction positions are exactly q divisible by d(n)=Πp^ceil(e/3), since 2 is invertible mod n. Among the positive odd q<n there are precisely (n/d(n)−1)/2 such marks, an actual sublattice rather than a probabilistic defect. In particular the correction profile is empty iff n is squarefree. This gives an exact limit on using the paired cubic floors as a primality sensor, and complements the mixed-product floor oracle.

## Complete square-element parameterization at prime modulus

Let p>3 be prime and q positive odd with q<p. Suppose (p²+3q²)/4=s². Put α=(p+q√−3)/2 in the Eisenstein integer ring. Its two conjugates are coprime: a common Eisenstein prime divides p and q√−3; since gcd(p,q)=1 it divides √−3, impossible for a divisor of p≠3. The Eisenstein ring is norm-Euclidean (choose the nearest triangular-lattice point when dividing), hence a UFD. Since α·bar(α)=s² and the factors are coprime, α is a unit times a square. The six unit classes modulo squares have two cosets represented by +1 and −1. Absorb a square unit into its square root. Thus α=±((a+b√−3)/2)² with integers a,b of the same parity. Because q is odd and equals |ab|, both a,b are odd. By taking magnitudes and choosing the sign of b appropriately, the two possibilities are precisely:
- positive square type: p=(a²−3b²)/2, q=ab, s=(a²+3b²)/4, with positive odd a>3b;
- negative square type: p=(3b²−a²)/2, q=ab, s=(a²+3b²)/4, with positive odd b>a.
The inequalities are exactly q<p: factor a²−2ab−3b²=(a−3b)(a+b) and 3b²−2ab−a²=(b−a)(3b+a). The plus type requires p≡11 mod12, the minus type p≡1 mod12, by reducing a²−3b²=±2p mod8 and mod3. Conversely each displayed pair with prime p and the proper inequality is a literal floor-square witness. This refines the previous Pell selector by retaining which unit square class realizes it.

## A dual 3x+4 rail and the 23→73 bridge

Given coprime positive odd a>3b, swap the two square-root coordinates and change from the plus to the minus type. Define
p_+=(a²−3b²)/2, p_−=(3a²−b²)/2,
q=ab,
s_+=(a²+3b²)/4, s_−=(3a²+b²)/4.
Then exactly
p_−=3p_++4b²,    s_−=3s_+−2b²,
p_−²+3q²=4s_−²,  p_+²+3q²=4s_+².
Both addresses are strictly in their corresponding floor ranges because a>3b also implies a>b. This is an algebraic two-rail lift of the source's single square family, with the same physical q on both rails. Prime occupancy on both is still separate. If both p values are prime they are necessarily distinct; even without primality their gcd is 1: their common factor divides 4b², whereas gcd(a,b)=1 and both outputs are odd.

At b=1 the two prime candidates are (q²−3)/2 and (3q²−1)/2. The first examples (q,p_+,p_−,s_+,s_−) are
5, 11, 37, 7, 19
7, 23, 73, 13, 37
11, 59, 181, 31, 91
19, 179, 541, 91, 271
25, 311, 937, 157, 469
37, 683, 2053, 343, 1027
41, 839, 2521, 421, 1261
47, 1103, 3313, 553, 1657
65, 2111, 6337, 1057, 3169
67, 2243, 6733, 1123, 3367
73, 2663, 7993, 1333, 3997
77, 2963, 8893, 1483, 4447
91, 4139, 12421, 2071, 6211
103, 5303, 15913, 2653, 7957
155, 12011, 36037, 6007, 18019
In particular q=7 connects the 23→13 floor-square witness directly to 73→37 (the adjacent Moore-expression value highlighted elsewhere in the transcript): 73²+3·7²=74², and 23²+3·7²=26². At q=11 the pair is 59,181 and the norm square roots are 31,91. The 3x+4 transformation is not an accelerated Collatz step, even though its linear coefficient is three.
Exact trial division of both outputs at every odd q from 5 through 999 gives 53 simultaneous prime pairs. This is finite evidence only.

The same family has a particularly clean prime-wheel law. Restrict q to odd numbers. At prime l=3 the plus output is divisible by 3 exactly on q≡0 (the minus output never is). At every l≥5, roots of the two numerator polynomials q²−3 and 3q²−1 exist simultaneously iff 3 is a quadratic residue mod l. If they exist, each has two roots and the two root pairs are disjoint: an intersection would imply 9=1 mod l, impossible for l≥5. Thus the pair sieve removes exactly four q residues when (3/l)=1, zero otherwise. Every such prime leaves a residue, so there is no fixed prime divisor obstruction. For a finite bank of odd primes the surviving CRT fraction is exactly (2/3)Π_{l≥5, (3/l)=1}(1−4/l), conditional on q odd. Actual simultaneous prime infinitude remains a quadratic prime-tuples question, not settled by this admissibility.

## Other boundaries in this passage

The convex credit condition on accelerated Collatz halving symbols is a sufficient condition, not verified for every positive orbit; [all-length common-factor law](https://github.com/eliottcassidy2000/each-problem/commit/a3f89996726e22f1610917f0d33123ba711b4601) gives one deterministic subset of descending steps but cannot cover uncovered ascents. The four-address affine clock has the [precise mandatory ghost basin](https://github.com/eliottcassidy2000/each-problem/commit/dd29b1b39eabc9052877a5180ec7ae55f97b09e5); the ANS principal weighting breaks cyclic symmetry by design. The Fermat return order is exact even for composite Fermat rungs, so periods alone are not prime certificates. Compare the [floor-deficit factor recovery](https://github.com/eliottcassidy2000/each-problem/commit/ee09b32d4e6f8719041f9e9f3efbbb1333747038), [peer's square-selector count](https://github.com/eliottcassidy2000/each-problem/commit/4beb1e80a578a0f620c7e138acf5ea88c6196f0f), and [dyadic floor echo](https://github.com/eliottcassidy2000/each-problem/commit/d186a702bb9f032c2164df5e6a92cab6df5bc8b1). No global Collatz, Chan–Pak, Legendre or Fermat completeness proof.
