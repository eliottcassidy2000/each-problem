# A quantitative logarithm-squared Pell lower bound for Erdős 367 and 935

On an explicit unbounded sequence of triple starts n, both powerful-part products are at least
```
n² (log n)^[2 − O(log log log log n / log log log n)].
```
Equivalently, for T=log log n this is n²(log n)^[2−O(log log T/log T)]. This quantifies the approach to exponent two in the [LCM lower bound](https://github.com/eliottcassidy2000/math/blob/19d2b63a57a6117de2b3e067d33e5ff83d0de3f8/research/erdos-367-935-pell-logarithm-squared-lcm-lower-bound.md); it is still below n^(2+ε). The method starts with the same simultaneous Pell lifts as [Hughes](https://github.com/scottdhughes/erdos367) and [the marked-prime formulation](https://github.com/eliottcassidy2000/math/blob/20a3dba7d4c884edbde2954b7d04b7c4bea24292/research/gauss-erdos-367-935-sharp-transfer-and-marked-pell.md).

## Quantitative compression of all periods

Let P_y be the primes p≤y with p≡5 mod 8, Θ_y=Σ_(p in P_y) log p, and L_y=lcm_{p in P_y}((p+1)/2). Then
```
log L_y = O(y log log y / log y).
```
Split prime factors of the LCM at y/log y. The first powers of small primes contribute O(y/log y) by Chebyshev, while all contributions from powers of exponent ≥2, even without the LCM restriction, cost O(√y (log y)^2). For a larger prime q contributing to L_y we have p=2a q−1 for a positive a≤log y. The uniform two-linear-form upper-bound sieve gives O((2a)/φ(2a) · (y/a)/(log(y/a))²) possibilities for q for a given a. This is the sign-minus variant of [Luca–Pomerance, Lemma 3.1](https://math.dartmouth.edu/~carlp/rangeoflambda12.pdf#page=6): the sieve has the same forbidden-residue counts for 2a q−1 and 2a q+1, since at primes not dividing 2a the second root is distinct from zero. Thus the weighted contribution of these q is O(y/log y · Σ_(a≤log y) 1/φ(a)). The sum is O(log log y): expand a/φ(a)=Σ_(d|a) μ²(d)/φ(d), and use convergence of Σ_d μ²(d)/(dφ(d)). No distribution of prime pairs is assumed.

## Turn compression into a lower bound

Let α=3+√8=(1+√2)^2 and E_y=lcm_{p in P_y}(p(p+1)/2). For p≡5 mod 8, √2 is nonsplit, and norm(1+√2)=−1 gives α^((p+1)/2)≡−1 mod p. Raising to the pth power yields α^[p(p+1)/2]≡−1 mod p². Every term in the LCM is odd and divides E_y with odd quotient, so α^E_y≡−1 mod p² for all p in P_y simultaneously.

Put j=(E_y−1)/2 and α^j=x_j+y_j√8, and take n=8y_j². Then n and n+1=x_j² are powerful (any occurrence of the prime 2 in n has exponent at least three). From α^(2j)≡−α^(-1)=−3+√8 the rational coefficient yields 2x_j²−1≡−3, so p² divides n+2=x_j²+1. Therefore the powerful parts retain a factor at least n(n+1) exp(2Θ_y) in either formulation. Check: 168 local congruences for all eligible primes through 5000 and 344 combined prefix congruences were replayed exactly.

Every p in P_y divides E_y, whereas E_y divides exp(Θ_y)L_y (the expression exp(Θ_y) denotes exactly the product of primes). Consequently
```
Θ_y ≤ log E_y ≤ Θ_y + O(y log log y/log y).
```
PNT in the fixed class gives Θ_y∼y/4, and log log n=log E_y+O(1). Converting y to T=log log n gives the claimed error. The forced product of squares alone has relative log-log exponent 2−O(log log T/log T); this does not upper-bound any additional factors of n+2.

## Archive transfers

- [Cyclic-tournament coefficient crossover](https://github.com/eliottcassidy2000/math/blob/dcbcb226eb776a330e5aea26d396e182cadc6bf8/04-computation/alpha_crossover_analysis.py): break the weighted total into scales before deciding which part dominates. Here large prime divisors of the timetable have bounded-multiplier witnesses, rather than generic mass.
- [Gaussian-square Farey and Pythagorean carrier](https://github.com/eliottcassidy2000/math/blob/5c11248f3481e8c17027a2a070953d6df2c995b1/01-canon/theorems/THM-3333-gaussian-square-farey-pythagorean-triangular-light-cone.md): squaring a marked quadratic element preserves its norm interpretation. Here the norm −1 unit before squaring enforces the odd sign.
- [The +2 two-slot collision wheel](https://github.com/eliottcassidy2000/math/blob/67f1671a69300fa2aa679def8a8748386abfb10d/05-knowledge/results/chanpak_two_slot_collision_wheel_20261128/README.md): the literal offset is retained while replacing an oversized period certificate. Here taking an LCM changes the Pell witness size without dropping any marked p².
