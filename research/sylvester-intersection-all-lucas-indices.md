# The full Sylvester–Lucas intersection is finite: two residues suffice

The [dyadic Lucas intersection](https://github.com/eliottcassidy2000/each-problem/commit/83ce97839ec38e96ed42fe2c928ccefd6ab619d9) extends to every index, not by a sharper height bound but by a two-prime sieve. For Sylvester numbers a_1=2 and a_(n+1)=a_n^2−a_n+1 and Lucas numbers L_0=2,L_1=1,L_(k+2)=L_(k+1)+L_k,
`{a_n:n>=1} intersect {L_k:k>=0}={2,3,7}`.
The common values for positive Lucas indices are just {3,7}.

1. Modulo 5, the Sylvester sequence alternates 2,3 because f interchanges both residues. The Lucas residues have period 4: 2,1,3,4 (the starting ordered pair repeats). Therefore any equality uses an even Lucas index.
2. The term a_3=7 gives a_4≡1 mod7 and f(1)=1; hence a_n≡1 mod7 for every n>=4. For an even-index Lucas number, the elementary identity L_k^2−5F_k^2=4(-1)^k would then give 5F_k^2≡−3≡4 mod7, or F_k^2≡5 mod7. The quadratic residues are 0,1,2,4. This is impossible. Equivalently, the even-index Lucas terms never hit 1 modulo 7.

The initial matches are a_1=L_0=2, a_2=L_2=3, a_3=L_4=7. The identity in step 2 follows directly from the Fibonacci and Lucas conjugate-root formulas. The mod-7 condition uses the persistent residue of a past Sylvester prime, not equidistribution of its entire p-adic ball. No assertion about additional Fermat primes is involved.
