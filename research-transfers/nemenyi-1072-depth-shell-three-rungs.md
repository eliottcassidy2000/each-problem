# Transfer 1072 — the first three sites of each odd-part depth layer
Source: [S92y](https://github.com/eliottcassidy2000/math/commit/7fcf408085526efda72df62898c27513c873fab0).
Let D_d(n) be the contribution to nT(n)−P(n) from odd partitions with exactly d nontrivial vertex cycles (each ≥3); it is a rational Burnside layer, not a number of classes. For d≥1 put
A_d=(3d)2^{(3d²−d)/2}/(3^d d!).
Then D_d(n)=0 for n<3d, and
D_d(3d)=A_d,
D_d(3d+1)=2^d A_d,
D_d(3d+2)=A_d[2^{2d}+(3d+2)2^{3−2d}/5].
In particular the new 5-cycle substitution at the third site is present at every depth and cannot be inferred from a central binomial or Euler totient.

Proof. A nontrivial partition λ with moved support m, d cycles and f=n−m fixed points contributes m·2^{E}/(f!∏ a^{m_a}m_a!), E=Σ(a−1)/2+Σ_pairs gcd(a,b)+fd+binom(f,2). This is Burnside's fixed-root subtraction. At n=3d all d cycles are 3; the exponent is d+3 binom(d,2)=(3d²−d)/2. At n=3d+1 the same partition gains one fixed point, adding d orbit bits. At n=3d+2, all3 plus two fixed points adds 2d+1 bits and denominator2, hence factor2^{2d}. The only other profile has one 5 and d−1 threes. Its internal exponent is d+1+3 binom(d−1,2)+(d−1)=(3d²−5d+6)/2. Compared with all3 at activation, the moved support factor is (3d+2)/(3d) and centralizer ratio 3d/5. This gives exactly the second term. 

The ratio of the substituted 5-cycle contribution to the two-fixed-point contribution is (3d+2)2^{3−4d}/5: a rapidly attenuating but exact correction. For d=1 the three rungs 2,4,12 are the actual full deficits; for d≥2 they are individual shells only. At n=7 the half-deficit excess 6 is not simply the new 7-cycle term: the latter contributes 8 to D, whereas the total difference from twice the central binomial is 12. Earlier activated layers shift as well. This explains why numerical φ(7) agreement does not extend by totients.
