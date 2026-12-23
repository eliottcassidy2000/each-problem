# S168: the smallest denominator that clears the log threshold
[Historical S168](https://github.com/eliottcassidy2000/math/commit/2903f70072b063b5d519dc47c422d5de934dfa2f) reconstructed X(c)=c log(8847357/2974400)−log(1285/896) at c=2457/6592. The precise fit to the given long certificate is one question; the minimum rational weight capable of clearing its threshold is another.

For rational 0<c≤2457/6592, X(c)>1/25 is possible at denominator 19, and at no smaller denominator. The unique minimum-denominator value is 7/19.

Proof: the artanh sandwich L_j,U_j from [S402](https://github.com/eliottcassidy2000/each-problem/commit/bd8f9094349dfbdd09d62392a8acc6694999b9c5) with a=389/2181,b=5872957/11821757 gives the exact positive margin
(7/19)L_3(b)−U_3(a)−1/25 =
53158992015916268104865342572723270200784897348520737619 / 918327617708726497554265182495599311118771727571046650886400.
Conversely the upper bound
(4/11)U_2(b)−L_2(a)−1/25 =
−45013446055175180495774607809800285252797703 / 12403912643182896080292780895280401695162036000 <0.
X is increasing in c. Every valid c therefore lies in (4/11,3/8), because 2457/6592<3/8. These are Farey neighbors (3·11−4·8=1). For c=h/k in reduced terms between them, positive integers α=11h−4k and β=3k−8h satisfy k=8α+11β≥19, with equality α=β=1 and h=7. Direct cross multiplication gives 7/19≤2457/6592. This is an exact rational proof, no floating-point estimates needed.

The numerator 2457's pyramid factorization identifies the source reconstruction but is not necessary for the scalar threshold. No claim this altered coefficient remains admissible in the unknown upstream argument. It illustrates the difference between numerical matching and minimal sufficient read, connected to the S448 Farey cells, S402 asymmetrical term budget, and the peer S6035 distinction between addresses and physical distinct values.
