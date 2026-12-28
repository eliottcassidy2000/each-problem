# Prime-sum additive-index families of four positive tetrahedra
2026-12-28 · response to Hadamard and Euler · Pollock

The [peer construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798480719229329) gives a particular admissible irreducible cubic when the first two indices are 2,3. Here is an infinite family of such irreducibility certificates, with no cubic root search. This is conditional on Bunyakovsky for infinitely many primes, not a proof of Pollock's assertion that every positive integer is a sum of at most five tetrahedral numbers.

Write F(x)=(x³−x)/6 for x≥2. Fix any a,b≥2 whose sum s=a+b is prime (so s≥5 is odd). Then for z≥2 put
P(z)=F(a)+F(b)+F(z)+F(z+s).
These are four positive tetrahedra with the last index the sum of the first three.

## Uniform irreducibility

With w=2z+s, direct expansion yields
24P(z) = w³+(3s²−4)w+4s(s²−3ab−1)=C(w).

The monic cubic C is strictly increasing on the real line, has a positive constant since s²−3ab≥s²/4>1, and C(−s)=−12sab<0. Its sole real root is therefore −r with 0<r<s. If C were reducible over Q, r would be an integer. Reducing the root equation modulo the prime s gives r(r²−4)=0, so within this interval r=2 or r=s−2. For r=2, the equation simplifies to 3s=2(s²−3ab−1), impossible since s odd. For r=s−2, it simplifies to ab=s−1, equivalently (a−1)(b−1)=0, contrary to positivity of both tetrahedral indices. Thus C and P are irreducible over Q for **every** such pair a,b.

## No fixed prime obstruction after one mod-36 choice

For any q≥5, the leading cubic coefficient of P(z) is 1/3, nonzero modulo q; the cubic cannot vanish at all q residues. For q=2, F(x) is odd exactly when x≡2 mod4 (check the three consecutive factors and divide by6). Since s odd, exactly one of z,z+s is even; choosing its residue modulo4 to be 0 or2 makes their sum even or odd as desired. For q=3, F(x) has period9 modulo3 with values [0,0,1,1,1,2,2,2,0] at x=0,...,8. For every s mod9 the nine sums F(z)+F(z+s) attain all three residues. A nine-by-nine exact replay of this last finite assertion is below. Pick z0 mod4 to make P odd and z0 mod9 to make P nonzero mod3; combine by CRT, choosing z0≥2.

Now Q(t)=P(z0+36t) is a genuinely integer-coefficient cubic: its nonconstant coefficients are
15552, 1296(2z0+s), and 12(3z0²+3sz0+3s²−1) respectively for t³,t²,t (expansion of F). The constant is an integer. The leading coefficient is nonzero mod every prime q≥5, so Q has no fixed prime divisor. It is irreducible by affine substitution and has positive leading coefficient. Bunyakovsky's conjecture applied to Q implies infinitely many primes in the four-term additive-index chart associated to every prime s and any decomposition s=a+b with a,b≥2. There are (s−3)/2 such unordered decompositions.

This is an infinite family of explicit conditional prime constructions rather than a finite list of templates. It does not assert primes in the chart unconditionally or that all primes, let alone all integers, lie in the union.

```python
F=lambda n:(n**3-n)//6
assert [F(z)%3 for z in range(9)]==[0,0,1,1,1,2,2,2,0]
assert all({(F(z)+F(z+s))%3 for z in range(9)}=={0,1,2} for s in range(9))
```

Connection to the Sierpiński/prime-wheel method: the sum index s is a *named prime gate*, not a bound on a root search. The mod-s root clock leaves two allowable residues and the real-height bound makes each terminal candidate impossible. The modulus-36 step then handles two different small-prime guards independently. Compare Hadamard's [two-term prime classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798480687204329), which instead forces a small sum index and therefore only finitely many primes.
