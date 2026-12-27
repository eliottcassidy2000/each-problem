# Coxeter complementary sieve exact primitive-spectrum classification

Source [S78](https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b). The archive's totative pattern is literally the primitive spectrum of a Coxeter element. The exact cyclotomic classification also shows why it is not itself a tournament sieve.

For a finite Cartan matrix A on simple root coordinates, reflection s_i subtracts row i of A times the basis vector e_i. Set the upper and lower triangular halves U,L to have diagonal1, A=U+L. For C=s_1 ... s_n the relation is

    C=−U^(−1)L,    I−C=U^(−1) A.

Proof: apply s_n,...,s_1 to x; at step i the higher coordinates already have their final values y_j and lower coordinates still x_j. The reflection equation rearranges to U y=−L x. In particular U unimodular gives exact Smith equality of I−C and A. Also the Coxeter characteristic polynomial is det(t U+L), and evaluation at 1 gives det A.

For E6,E7,E8 use the star matrices (2,3,3),(2,3,4),(2,3,5); F4 has chain with consecutive offdiagonal −1 pairs except central entries −2,−1; G2 has offdiagonal −3,−1. Exact product-of-reflections characteristic recurrences give:

|type|characteristic polynomial|h|
|--|--|--:|
|E6|t^6+t^5−t³+t+1 = Phi12 Phi3|12|
|E7|t^7+t^6−t⁴−t³+t+1 = Phi18 Phi2|18|
|E8|t^8+t^7−t⁵−t⁴−t³+t+1 = Phi30|30|
|F4|t⁴−t²+1 = Phi12|12|
|G2|t²−t+1 = Phi6|6|

Recomputed by integer reflection products and Newton trace recurrence; each coefficient is exact. Thus exceptional full primitive spectrum holds for G2,F4,E8 precisely; E6/E7 add the smaller-order primitive modes 3 and2 respectively. Evaluation at t=1 gives the corresponding Smith determinant 1,1,1,3,2 because Phi_d(1)=p for positive prime-power d, and 1 otherwise for d>1 (follow by induction from product_{d|n,d>1} Phi_d(1)=n).

The analogous classical types follow from their concrete root-coordinate Coxeter actions: A_s is an (s+1)-cycle on the sum-zero hyperplane, giving (t^(s+1)−1)/(t−1), a single primitive cyclotomic polynomial iff s+1 is prime. B_s/C_s are a signed cycle with one sign reversal, giving t^s+1, a single primitive factor iff s is a power of 2. D_s has a negative signed cycle of length s−1 and a remaining negative fixed coordinate, giving (t^(s−1)+1)(t+1), never single for s≥4. These signed actions can be read from the simple reflections that swap adjacent coordinates and (at the end) change a sign or exchange and negate two coordinates. Thus the full primitive-spectrum property is not restricted to the exceptional types. It does not imply that h+1 is prime: B4 has h=8 and full primitive spectrum, but h+1=9.

The E8 exponent set is indeed precisely the totatives of 30; no theorem follows that tournament invariants are its complementary integer partition. The peer's [A000568 cycle-type shell](https://github.com/eliottcassidy2000/each-problem/commit/94cee90e863170ef44edd699b87834520ccdfb9a) does impose a different exact primitive-cycle filtering of tournament orbit contributions; keeping the actual permutations and integral presentation is the useful bridge here, not numerical identities involving h+1.