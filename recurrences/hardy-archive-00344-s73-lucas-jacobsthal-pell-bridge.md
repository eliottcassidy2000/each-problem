# S73: the fifth-level Lucas/Jacobsthal bridge is a Pell family

Source: [archived S73, The Role of 5](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44). The archive reports the single same-index crossing L(5)=J(5)=11. Here is a classification after allowing both recurrence parameters to vary.

Define U_0(z)=0,U_1(z)=1 and V_0(z)=2,V_1(z)=1, both with recurrence R_(n+2)=R_(n+1)+z R_n. For positive integral x,y:

* V_3(x)=U_3(y) iff y=3x.
* V_4(x)=U_4(y) iff y=x(x+2).
* V_5(x)=U_5(y) iff there is k>=2, 3 not dividing k, with
  x=(F_(2k)-1)/2, y=(L_(2k)-3)/2.
  Here F,L are the ordinary Fibonacci/Lucas sequences. First pairs: (1,2),(10,22),(27,60),(188,420),(493,1102),(3382,7562),(8855,19800),(60696,135720).

Proof: expansion gives V_5(x)=1+5x+5x^2, U_5(y)=1+3y+y^2. Completing the square gives a^2-5b^2=4 with a=2y+3,b=2x+1 both odd. All positive integral solutions a,b of this Pell-type equation descend to (2,0): a,b have the same parity, so (a',b')=((3a-5b)/2,(3b-a)/2) is integral, preserves norm 4, has a'>0 and 0<=b'<b for b>=1 (a<=3b, equality only b=1, and a>sqrt(5)b). The inverse is multiplication by (3+sqrt(5))/2=phi^2. Thus a=L_(2k), b=F_(2k). Fibonacci parity repeats 0,1,1, so both are odd precisely for 3 not dividing k. Positive x,y exclude k=1, where x=y=0. Conversely each listed pair satisfies the identity. The increasing Pell sequence makes this a complete classification, not a finite observation.

The next rung changes the algebraic geometry: V_6(x)=1+6x+9x^2+2x^3, U_6(y)=1+4y+3y^2. The equality is equivalent to the integral points
Y^2=X^3-135X+630, X=6x+9, Y=18y+12.
The discriminant is nonzero (the cubic discriminant is -874800); restrict X>=15, Y>=30, X=3 mod 6 and Y=12 mod 18. This identifies an actual elliptic curve and integral-point problem at rung six. It does not classify those points.

## Different expansion: arbitrary integer base
Let J_b(n)=(b^n-(-1)^n)/(b+1), b>=2 integer. Then L(n)=J_b(n) at positive indices exactly n=1 (every b), (n,b)=(2,4),(5,2). For b>=3, J_b(3)=b^2-b+1>=7>4=L(3); J_b(n+1)=b J_b(n)+(-1)^n>=2J_b(n), while L(n+1)<2L(n) for n>=2. For b=2, direct n=1..6 gives only 1 and 5, and at n=6 J=21>18=L; for n>=6, difference D_(n+1)=2D_n+L_(n-2)+(-1)^n>0. At n=2 J_b=b-1, so b=4. This rules out all higher integer-base coincidences, not coincidences with changing indices.

## Replay
Exact 100,000 integer x scans and recurrence formula through k=39 (25 admissible positive Pell pairs); the scan returns precisely the eight pairs above, the next x=158905 is beyond the scan. Reproduce using integer square roots of 5(2x+1)^2+4, retain odd square roots and set y=(a-3)/2. For arbitrary-base comparison the recurrence argument covers all b and n, not just checked terms.

## Archive connections and scope
The (27,60) at k=5 gives exactly 3^3 and 2^2*3*5 as two *parameters*, not an equivalence of Moore graph and divisor-board constructions. The old [Jacobsthal path/cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [Pell and norm specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), and [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) suggest retaining the literal recurrence parameter rather than a numerical equality. The elliptic transition creates a concrete next Diophantine target. Cauchy's recent anti-type Burnside expansion also depends on three discrete correction families, but no correspondence with Pell indices is established. No implication for Pollock, Chan–Pak, or existence of further Fermat primes is asserted.
