# Transfer 1049 — an elementary completion of the finite search
Source: [S11](https://github.com/eliottcassidy2000/math/commit/40b68c2cef59a9a801794486a029324b4af9d072).
**Theorem.** The only positive integers x,y satisfying x^y=y^{x+1}+(x+2)! are (2,10). The archived code checked x<20,y<200; the following closes the unbounded complement.

If x=1 or y=1 the equation is impossible. For x≥3 and 2≤y≤x, y^{x+1}>x^y: for x≥4, log(t)/t decreases for t≥3 and log(2)/2≥log(x)/x, so x log y≥y log x. For x=3 check y=2,3 directly. Thus y>x. If an odd prime p divides x, then v_p(x^y)≥y>x, while v_p((x+2)!)≤(x+1)/(p−1)<x+1 by Legendre's digit-sum formula. Subtracting forces (x+1)v_p(y)=v_p((x+2)!), strictly between 0 and x+1. Impossible. Therefore x is a power of 2. For x≥4 the binary digit sum of x+2 is two, so v₂((x+2)!)=x. Since y>x, the same subtraction forces (x+1)v₂(y)=x, impossible. Only x=2 remains.

For x=2, y≤3 gives no equality. From y=4 onward, v₂(24)=3<y, hence 3v₂(y)=3, i.e. y≡2 mod4. The only candidate below 10 is y=6 (64<216+24). At y=10 equality is 1024=1000+24. For y≥10 the ratio 2^y/y³ grows strictly, and in fact 2^{y+1}−(y+1)^3 > 2(2^y−y³) since (y+1)^3<2y³. Thus the gap strictly exceeds 24 for y>10.

The 24 is the labeled size-five cyclic symmetry orbit; 1024 is the full five-site binary tournament space. The numerical identity therefore has a unique arithmetic crossing; this proof does not establish a canonical bijection from the other 1000 boards to a 10³ cube. The obstruction is a named prime valuation, analogous to the old factorial-neighbor and least-rung sieves. It is unconditional and does not use any asserted theorem about triangular factorials.
