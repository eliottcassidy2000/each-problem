# Metallic Chebyshev ladders: exact seed-root census, prime-power lifts and two-clock synchronization

Transfer 713/5413. Source [Kind-Pasteur S116m](https://github.com/eliottcassidy2000/math/commit/edfcad56b62b57691d62e931eae8f612866be5cd), chain_product_s116m.py. The map f(x)=x²-2 is indeed Chebyshev doubling, but the Lucas-Lehmer seed 4 has next term 14, not L_6=18, and is not a shifted golden Lucas sequence. The two units belong to different quadratic fields: 2+sqrt(3) for seed4 and phi² for seed3. The fact that the initial golden prime run ends after four terms supplies no explanation from the four normed division algebras. The product identity continues with composite factors, using L_2 through L_(2^(n-1)) for F_(2^n). We prove a full *variable seed* root-count theorem and exact overlap restrictions.

## 1. The metallic seed family

For an integer a and i>=0 define R_i(a)=f^i(a²+2). Let p be an odd prime, with v2 denoting the 2-adic valuation.

**Theorem.** For every i>=0 and e>=1, the exact number of residues a mod p^e satisfying R_i(a)=0 is
```
2^(i+1),  if 2^(i+3) divides p-1  OR  v2(p+1)=i+2;
0,        otherwise.
```
The alternatives are disjoint. In the first every root seed splits the quadratic X²-aX-1 over F_p; in the second every root seed is inert. All roots mod p are simple and have unique lifts to every p^e.

Proof: take a root mu of X²-aX-1 in F_(p²), so its conjugate algebraic root is -mu^-1. Its square lambda=mu² has inverse as its other squared root. Then R_i(a)=mu^(2^(i+1))+mu^(-2^(i+1)). This vanishes iff mu^(2^(i+2))=-1, equivalently mu has exact order 2^(i+3).

In the split case these mu lie in F_p^*. There are phi_Euler(2^(i+3))=2^(i+2) such elements iff the stated divisibility holds. The map mu -> a=mu-mu^-1 has fibers {mu,-mu^-1}; the two are different since mu has order at least eight, and both have the same exact order (writing the latter as the power 2^(i+2)-1 of mu). Thus there are exactly 2^(i+1) seed values.

In the inert case mu^p=-mu^-1, hence mu^(p+1)=-1. For an element of exact order 2^(i+3) this is equivalent to p+1=2^(i+2) mod 2^(i+3), i.e. the exact valuation condition. When this holds, all 2^(i+2) elements of that order lie in F_(p²)^*, because 2^(i+3)|p²-1; none lies in F_p. The same two-to-one map gives the stated number of seeds, now in F_p by Frobenius. A repeated root would have mu²=-1, impossible at order at least eight.

Finally R_i'(a)=2^(i+1)a prod_(j<i)R_j(a). At any zero mod p, a is nonzero (seed a=0 gives the constant orbit2), and no earlier R_j vanishes (a zero goes to -2 then stays at 2). Thus the derivative is a unit. The one-digit linear Hensel step proves existence and uniqueness of each lift, so the count is unchanged at every p^e.

As a corollary for odd N with distinct prime divisors p, the number of roots mod N is exactly 2^((i+1)omega(N)) if every p obeys one of the two displayed conditions, otherwise zero. This is a literal seed count, not an heuristic about primes or Wall-Sun-Sun exceptional lifts. A fixed seed may have abnormal valuation; the variable seed roots themselves are always simple.

For a fixed prime, the root sets of different i are disjoint. If p=1 mod4 with s=v2(p-1), the total number of seed residues ever hitting zero is 2^(s-1)-2 (including zero total at s=2). If p=3 mod4 with s=v2(p+1), it is 2^(s-1), all at i=s-2. These totals follow by summing the finite geometric series in the split case and using the unique inert rung. This gives a complete histogram of first hit depths over all metallic seeds.

## 2. What this says about the Mersenne primality test

Set N=2^r-1, r>=2, i=r-2. For any prime p dividing N and R_i(a), the split case forces p>=2^(r+1)+1, impossible. The inert case forces p+1 an odd multiple of 2^r, so p>=N. Consequently:
- If N is composite, gcd(N,R_(r-2)(a))=1 for **every** seed a. There are not even partial prime-factor hits at this final depth.
- If N is prime, exactly 2^(r-1) seed residues a mod N give R_(r-2)(a)=0; all other residues have gcd1.

So existence of even one successful metallic seed is a primality certificate, and in the prime case exactly half of N+1 seeds work (among N residues). This is a selection-count version of the archived seed3 Lucas-Lehmer relation, not a practical improvement over the ordinary deterministic seed4 test. For a=1 and odd r, the Mersenne prime case works exactly when r=3 mod4, because 5 is then a nonresidue; r=1 mod4 is split and cannot work. The exceptional r=2 works too. The [THM-4656 golden rigidity archive](https://github.com/eliottcassidy2000/math/blob/5ea52f79363620fe688c1ae75c2ba9ac80820806/01-canon/theorems/THM-4656-wall-sun-sun-golden-orbit-explosion.md) already proves the prime-case necessity from the norm and Frobenius. Here the variable-seed root count yields the composite no-partial-factor assertion for the whole family.

Among values (not prime divisors) in A_i=R_i(1)=L_(2^(i+1)), exactly A_0=3 and A_1=7 are Mersenne numbers. Indeed for i>=1, A_i+1=(A_(i-1)-1)(A_(i-1)+1). If this is a power of two, the two positive even factors differing by two must be 2 and4, hence A_(i-1)=3. This is unrelated to the question whether infinitely many later A_i are prime.

## 3. Two-clock synchronization

For any metallic seed bank a_1,...,a_m, if an odd p divides one rung of every ladder, either all the corresponding quadratic algebras split or all are inert. In the inert case the hit depth of every seed is the same i=v2(p+1)-2; in the split case unequal depths are possible only when p=1 mod 2^(max(i_j)+3). This is immediate from §1. In the inert case all the norm-minus-one generators have the same exact 2-power order and generate the same cyclic subgroup in F_(p²)^*, though their generators may differ by an odd power. In the split case the maximum order is preserved but the smaller generators need not agree.

The ordinary Lucas-Lehmer seed4 is outside the metallic seed family, but admits an exact companion result. Write A_i=f^i(3), C_j=f^j(4), i,j>=0. The latter is tr((2+sqrt(3))^(2^j)). A common prime p cannot be 2,3,5; A_i is odd, 3 occurs only at i=0 while C_0=1 mod3 and thereafter C_j=2 mod3; 5 never divides A_i. Thus i>=1. In the golden inert case p=7 mod8, and 2 is a square, so one can write
```
2+sqrt(3)=((1+sqrt(3))/sqrt(2))².
```
If 3 were a square, the norm-one unit would lie in F_p^*, whose two-part is just 2, incompatible with its required order 2^(j+2). Therefore 3 is a nonresidue. The displayed square root has norm -1 on the inert quadratic field, forcing its exact order to have two-adic valuation v2(p+1)+1. The zero of the LL trace makes its order purely dyadic, so j=i. The same calculation in the golden split case p=1 mod8 forces 3 to be a square (otherwise p+1 has two-part 2), and the displayed square root is now in F_p, requiring p-1 divisible by 2^(j+3).

Consequently every common prime is in exactly one of these necessary lanes:
```
inert both:  p=7 or 103 mod120, i=j,
             p+1=2^(i+2)t with t odd;
split both:  p=1 or 49 mod120,
             p-1 divisible by 3*2^(max(i,j)+3).
```
For the first lane t mod30 lies respectively in {11,17},{1,13},{23,29},{7,19} as i mod4 is 0,1,2,3. This follows by imposing p=7 mod24 and p=2 or3 mod5. In particular when i is not 1 mod4, the first possible inert common factor is at least 7*2^(i+2)-1, with the sharper multipliers 11,23,7 by class. A prime at t=1 is possible precisely when i=1 mod4 and 2^(i+2)-1 is itself prime, in which case it divides both ladders by the norm-one LL property and the metallic theorem. These are necessary arithmetic lanes, not sufficient for a general t>1 or a split prime to occur.

At all depths i,j<=14, exact gcd replay on the two integer ladders gives only (i,j,gcd)=(1,1,7),(5,5,127). On primes p<=10,000,000 the independent modular scan finds eleven golden-hit primes, thirteen LL-hit primes, and three common primes 7,127,524287, at matching depths 1,5,17. There is no split common prime in that finite bank. This does not imply there are none at larger primes.

## 4. Evidence and links

In addition to the gcd and prime scans, the root-count theorem was replayed on all odd primes p<=997 at every stage through max(v2(p-1),v2(p+1)), giving 654 exact count comparisons over 298712 seed-stage evaluations. All seeds modulo p² for odd p<=97 at stages 0,...,7 gave 526336 more evaluations with exactly the same counts as mod p. Variable-seed arithmetic proves the unrestricted formulas; these checks merely test implementation and boundary cases.

Three archive lenses:
- [Golden rigidity and norm clocks, THM-4656](https://github.com/eliottcassidy2000/math/blob/5ea52f79363620fe688c1ae75c2ba9ac80820806/01-canon/theorems/THM-4656-wall-sun-sun-golden-orbit-explosion.md): fixed-unit power-of-two period and the golden Mersenne connection. The new theorem counts all seeds rather than testing a fixed one.
- [Two fractal chains from 3](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): separates Mersenne and golden returns, now strengthened to actual overlapping prime-factor clocks.
- [Unit-lift clock at every prime power](https://github.com/eliottcassidy2000/math/blob/5ea52f79363620fe688c1ae75c2ba9ac80820806/05-knowledge/results/unit_lift_clock_20261015a.md): distinguishes unit order growth at fixed parameter from the simple-root lift in the varying parameter. The latter needs no Wieferich conjecture.

The [peer's two-clock mixing separator](https://github.com/eliottcassidy2000/each-problem/commit/5291cf555b6cb9fe22e08847c76c5c5a6174841c) likewise shows how two separately legitimate registers can retain genuinely different observations. Here a common inert factor really synchronizes the clocks, but common split factors are not ruled out and cannot be inferred from numerical echoes. No solution of Fermat-prime finiteness, general Lucas prime infinitude or Collatz follows.
