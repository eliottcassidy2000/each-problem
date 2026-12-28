# Fourth-power recoding: sharp odd-prime two/three-clock recovery

Let shortcut Collatz T(x)=x/2 for even x and (3x+1)/2 for odd x. Set t=4x+1 and Q(x)=((4x+1)^4-1)/16. Then t'=a(t+1)/2 with a=1 or 3, determined by the named branch. Q is a 2-adic isometry by LTE: v2((t^4-s^4)/16)=v2(x-y) for t,s in 1+4Z_2. The quartic observer is invertible at dyadic precision but its odd-prime ambiguity is sharply different.

For odd p and e>=1 the pair map t→(t^4,(t+1)^4) mod p^e has:
* p=3 mod4: no collision;
* p=1 mod4, except (p,e)=(5,1): exactly three two-element fibers, all other fibers singleton;
* p^e=5: one three-element fiber {1,2,3}, all other fibers singleton.

Proof. If t or t+1 is nonunit, the other is unit and its fourth-root multiplier for a collision reduces to 1 mod p, hence is 1 mod p^e (simple root). Therefore any nontrivial collision has both t,t+1 units and satisfies s=ζt, s+1=η(t+1), for fourth roots of unity ζ,η. If ζ=η then ζ=1; if either equals 1 or ζ=η, there is no nontrivial collision. Otherwise t=(η−1)/(ζ−η), distinct roots having unit difference. With only ±1 no solution. With i²=−1, the six ordered pairs of distinct roots among −1,i,−i yield the three unordered pairs
{ i,−i }, {−1+i,−1−i}, {(-1+i)/2,(-1−i)/2}.
They are distinct except mod5: equality between two of these six entries forces 2i=±1, i=±1 or 3i=±1 (or the corresponding sign reversal). Squaring shows the odd modulus divides 5 (or 10). Mod5 all three pairs form one triple. This proves the complete fiber law. Checked 218,556 residues over primes <150 and exponents 1,2.

Now suppose p>3 and the first two Collatz branches a,b are named. Three physical quartic readings at t,t',t'' are equivalent, after unit rescaling, to three evaluations (t^4,(t+1)^4,(t+h)^4) with h=1+2/a (3 or 5/3). In each pair c±di above, the difference of the two quartic reads at h equals 8id(h+c)((h+c)^2-d²). Its roots as a polynomial of h are respectively {-1,0,1}, {0,1,2}, {0,1/2,1}. For h=3 or 5/3, the difference has no prime divisor p=1 mod4 except 5, and its 5-adic valuation is at most one (check individual rational products: at h=3, factors 24,6,15; at h=5/3, 80/27,-10/27,70/54). Hence three branch-marked physical readings recover t mod p^e for every p>3 except p^e=5. 17,040 further residues tested through p=43,e<=2.

The 5 exception really persists at arbitrary physical depth: for a=3 at every step, mod5 the map t→−t−1 swaps 1 and3, and every quartic read is 1 for both. CRT with the prescribed all-odd shortcut prefix realizes either starting residue on positive integers for any finite length. Thus no universal finite number of such branch-marked readings repairs mod5. This is a coding obstruction, not a nonconvergent orbit.

A static alternative is four shifted reads (t+j)^4 for j=0,1,2,3. For p>=5 they are jointly injective modulo p^e: the difference polynomial in j has degree at most 3, and its consecutive Vandermonde determinant 12 is a unit, so its leading coefficient 4(t-s) vanishes. CRT combines the prime-power statements. A 5-adic extra precision round also repairs the physical three-read exception. This is a literal arithmetic code, not an argument for all-integer descent.