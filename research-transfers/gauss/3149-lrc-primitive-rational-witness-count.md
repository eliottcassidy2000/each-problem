# Rational witness tables: a primitive-denominator census

Source [S12](https://github.com/eliottcassidy2000/math/commit/7bd052cd7de73427c69af4b84701526f55566a02) implements exact rational witness and live-region gates. For a fixed bank and rational positive threshold, its closed safe subset G in (0,1) is a finite disjoint union of closed intervals [a_i,b_i], allowing singleton components. Adjacent intervals sharing an endpoint must first be merged. Let K be component count and L=sum(b_i-a_i).

At denominator d (not necessarily reduced) the exact count is
 A(d)=sum_i (floor(d b_i)-ceil(d a_i)+1).
All summands are nonnegative because a_i<=b_i. This includes zero-length components without adding fictitious interval mass. If B(d) counts reduced witnesses of exact denominator d, disjoint partition by reduced denominator gives A(d)=sum_{e|d}B(e), hence B(d)=sum_{e|d} mu(d/e)A(e). In particular the least denominator is the first d with B(d)>0; no brute scan of numerators is needed. The residue correction A(d)-dL is periodic modulo lcm of the endpoint denominators, and |A(d)-dL|<=K.

Summing primitive counts through Q yields
 sum_{d<=Q}B(d)= L*(sum_{d<=Q}phi(d)) + O(K Q(1+log Q)).
Indeed |B(d)-L phi(d)|<=K tau(d), and summing tau counts positive pairs with product<=Q. The elementary Möbius formula phi(d)=sum_{e|d}mu(e)d/e gives sum phi=3Q²/pi²+O(Q log Q) by sum integers and the absolutely convergent series sum mu(e)/e²=1/zeta(2). So positive live measure yields quadratic rational-witness abundance with explicit endpoint error; a finite tight set has only finitely many reduced denominators even though each exact rational witness reappears on every multiple grid.

Threshold dispatch can therefore preserve both ordinary positive-mass and zero-mass tight rows without identifying them. This is a certificate census for fixed banks, not completeness of an LRC family list.
