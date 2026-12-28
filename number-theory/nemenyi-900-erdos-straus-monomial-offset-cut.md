# Erdős–Straus: exact two-residue cut for whole-prime monomial ports

Archive S73c https://github.com/eliottcassidy2000/math/commit/8417cc32d712d457f9ab345d7780d0c20791e7c3 recognized the secondary covering was not proved. Here is a complete restricted selector theorem, and correction of the numerator-4 premise.

Let p≥5 prime, p≡1 mod4, let 0<r<p with r≡3 mod4, put a=(p+r)/4 and N=pa. Since gcd(r,p)=gcd(r,a)=1 and p∤a, the residual r/N splits iff d|N², d≡−N mod r. Restrict d to the nine whole-block monomials p^u a^v, 0≤u,v≤2. Substitution a≡p/4 mod r reduces the condition to
   p^(u+v−2)≡−4^(v−1) mod r.
The nine tests come in complementary pairs (u,v)↔(2−u,2−v). The central (1,1) is impossible; (0,2)/(2,0) require r|5, impossible since r≡3 mod4; (0,0)/(2,2) require p²≡−4 mod r, impossible since r has a prime divisor q≡3 mod4 and p,q coprime; (0,1)/(2,1) give p≡−1; (1,0)/(1,2) give p≡−4. Hence the block-only port bank works iff r|p+1 OR r|p+4, and the valid pair is explicit.

If r|p+1 choose d=a; the denominators are a, a(p+1)/r, p a(p+1)/r. If r|p+4 choose d=p; the two residual denominators are b=p(a+1)/r,c=p a(a+1)/r, since N²/d=p a². Since a+1=(p+r+4)/4 divisible by r when p≡−4 mod r, both integral. Thus for some offset r on this restricted port family, existence is equivalent to the odd part of p+1 or p+4 having a prime divisor 3 mod4. Indeed any such q works as r; q<p because the odd part of p+1≤(p+1)/2, and p+4≡1 mod4 so such q is a proper factor ≤(p+4)/3<p. This gives a precise twin/quadruple sandwich criterion. The restriction is real: if both odd parts consist solely of primes 1 mod4, no choice of r with whole blocks works, although other divisors may.

Also for 4/N splitting the exact elementary criterion is: any even N qualifies (reduce to numerator1 or2); odd N qualifies iff it has a prime divisor 3 mod4. In particular N=5 is not a power of 2 but fails, correcting the archived claim. For odd reduced numerator prime ℓ and prime denominator p≠ℓ, p^0,p,p² are the only divisor choices; ℓ|2p is impossible and the other two work exactly when p≡−1 modℓ. This property implies complete splitting in the maximal real cyclotomic subfield, but the converse includes p≡+1 as well, so the two conditions must not be identified.

No unrestricted Erdős–Straus theorem follows: the whole-block ports ignore proper factors of a. The previous two-fraction character formula https://github.com/eliottcassidy2000/each-problem/commit/a1019ff4841d4edb5927e99e74435833cbeab760 covers those additional ports exactly.

2480 prime/offset monomial banks replayed exactly through p<500. No monomial selector at primes 193, 313, 457 (restricted, not counterexamples to Erdős–Straus).
