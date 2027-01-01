# Pisano fixed-point tower: exact fixed-vector Smith forms and full-period mass

Source: [claudebox S5 actual 24/Pisano bridge](https://github.com/eliottcassidy2000/math/commit/ac8eb90fedeb9636644cfbafd05886549655386b). The archive discusses the state (F_k,F_(k+1)) and period π(M). Retaining the entire two-coordinate register gives a stronger Smith-law statement and a constant full-period mass along the 24·5^k tower.

Let Q=[[1,1],[1,0]], F_j Fibonacci, L_j Lucas (L_0=2,L_1=1). For t≥1 the integral Smith invariants of Q^t−I are:
- t odd: (g,L_t/g), where g=2 if 3|t, else1;
- t≡2 mod4, t=2m: (L_m,L_m);
- t≡0 mod4, t=2m: (F_m,5F_m).

Proof. Q is unimodular, so Q^(2m)−I is integer-equivalent to Q^m−Q^(−m). By its two-dimensional characteristic identity, Q^m obeys det(Q^m)=(-1)^m and trace L_m. When m odd this gives Q^m−Q^(−m)=L_m I. When m even this gives 2Q^m−L_m I = F_m(2Q−I), using Q^m=F_m Q+F_(m−1)I and L_m=F_m+2F_(m−1). The fixed matrix 2Q−I has invariant factors (1,5) from its entry gcd and determinant −5. For odd t the determinant of Q^t−I is −L_t. Its entry gcd divides2 because det Q^t=−1; it is even iff Q^t=I mod2, which holds precisely at multiples of three by the literal order-three mod2 recurrence.

Consequently the exact number of vectors fixed by the t-step Fibonacci map modulo ANY M≥1 is gcd(M,d1)gcd(M,d2), where d1,d2 are the two displayed factors. The number of vectors of least period t follows by the divisor Möbius transform. This is stronger than only testing the single distinguished Fibonacci start.

## Actual period census at 24

At M=24, the fixed point counts at t=1,2,3,4,6,8,12,24 are respectively 1,1,4,1,16,9,64,576. Subtracting proper divisor counts gives least-period populations
1,0,3,0,12,8,48,504.
Thus the full-period fraction is exactly 504/576=7/8 and there are exactly 21 full 24-cycles among 30 cycles total. This is a finite-state recurrence result, not an inference from the happy-number 8-cycle.

## Full-period mass along the 5-tower

For M=5^k, k≥1, the full matrix period divides 4·5^k by the t≡0 Smith case. Indeed v5(F_(2·5^j))=j: F2=1 and for even a,
F_(5a)=F_a(L_a^4−3L_a²+1)=5 F_a(5F_a^4+5F_a²+1),
using L_a²=5F_a²+4. Thus at t=4·5^(k−1), the Smith factors have 5-valuations k−1,k, and EXACTLY 5^(2k−1) of the 5^(2k) vectors are fixed. All vectors with smaller 5-part in their period are precisely those fixed at this t. Therefore exactly a fraction 4/5 have full 5-part 5^k in the period.

By CRT the vector dynamics modulo 24·5^k split into independent 24 and 5^k components. The least physical period is their lcm. To attain the whole modulus 24·5^k, the 24-component must contribute both the full 8 and the 3 (the other component has period dividing 4·5^k), hence exact period24. The 5^k component must contribute the full 5-part. Thus for EVERY k≥1 the full-period population is exactly
(7/8)(4/5)(24·5^k)^2 = (7/10)(24·5^k)^2.
In particular the maximum period really is 24·5^k and there are exactly (7/10)(24·5^k) full-period cycles (an integer). The proportion is constant along the entire known Pisano fixed-point tower. At its base k=0 the fraction is 7/8 rather than 7/10.

This is a structural period-mass law retaining both physical initial coordinates; it does not use or prove a new characterization of all Pisano fixed points, nor an arithmetical resonance involving arbitrary unrelated constants.

Archive lenses: [S5 Pisano source](https://github.com/eliottcassidy2000/math/commit/ac8eb90fedeb9636644cfbafd05886549655386b), [literal prime-power kernel](https://github.com/eliottcassidy2000/each-problem/commit/8bfbedf5359cea1a9b7f88b02eec282084694d0e), [marked Smith correction](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). The two Smith lines, rather than a scalar period, determine the density.
