# Exact extremizer and runner-up for a single long chord, every n>=7

This strengthens Parmenides's eventual collar winner to an explicit sharp all-order threshold using the [rational parity transfer](https://github.com/eliottcassidy2000/each-problem/commit/4e0ce57f12bd0c656763266be796707dd6a5084e). For every n>=7 the unique maximizing chord is 1->n. Exactly the two chords 1->n-1 and 2->n tie for second. The single-chord problem is completely local, not the k>=2 matching comparison.

Put a=i-1,b=n-j,g=j-i-1>=1; n=a+b+g+2. Let P_t=P_t(2), with P_0=P_1=P_2=1 and P_t=P_(t-1)+P_(t-2)+P_(t-3). Set S_a=sum_{t<a}P_t and E_a=sum_{l=2}^{a+1}(-1)^l P_(a+1-l), so S_0=E_0=0. The generating functions of P,S,E have common denominator 1-z-z²-z³ and respective numerators 1-z², z(1+z), z(1-z). Thus all three satisfy the same positive recurrence from index 3.

Let U_g,V_g,W_g be the three positive u=+1 gap coefficients for neither, one, both boundary singleton. Their common denominator is 1-z-3z²-3z³-2z⁴, numerators respectively (1+z)(1-z²),1-z²,z+z²+2z³. Their sequences start U=[1,2,4,12,32], V=[1,1,3,9,23], W=[0,1,2,7,16]. The exact Hamilton correction C=H'-P_n is
 T(a,b,g)=S_a S_b U_g+(P_a S_b+S_a P_b)V_g+P_a P_b W_g,
 Q(a,b,g)=P_a E_b+E_a P_b-P_a P_b(g+2[g odd]),
 C=T+Q.
Indeed the u=-1 parity residuals 0,1,g combine with the sign of the boundary length sum; the deletion of an old odd interval costs 2 P_aP_b exactly when g is odd.

## A strict slide lemma
For a>=1 define Delta(a,b,g)=C(a-1,b,g+1)-C(a,b,g), i.e. move the left chord endpoint outward one step with n fixed. We prove Delta>0 under either (g>=4) or (a>=2). Here a,b are integer collar sizes.

For g>=4 it suffices to check a=1,2,3 and b=0,1,2, because Delta has the positive Tribonacci recurrence separately in a from index 4 and b from index 3. Write B=Delta T and R=Delta Q. For these nine pairs, R>=-4 for EVERY g>=1 directly from the displayed linear-plus-parity formula (P_a>=P_(a-1), and the even/odd constants checked from P=[1,1,1,3],S=[0,1,2,3],E=[0,1,0,1]). The nine B sequences have B_g>=6 at g=4,5,6,7; the minimum across the nine pairs is respectively 6,12,34,88. Every B satisfies B_g=B_(g-1)+3B_(g-2)+3B_(g-3)+2B_(g-4) at g>=4, since the three numerators have degree at most 3. Hence B_g>=6 for all g>=4 and Delta>=2. The two positive recurrences propagate this strict sign to all a,b.

For g=1,2,3 and a>=2 use seeds a=2,3,4, b=0,1,2. In order g=1,2,3 these nine rows of Delta are
 a=2: [4,6,16], [6,16,38], [8,26,60];
 a=3: [8,10,24], [8,20,46], [12,34,72];
 a=4: [12,14,40], [14,36,86], [20,62,136].
All strictly positive, propagating in a from 5 and b from 3. This finite table is arithmetic from the given recurrences, not a tournament enumeration.

## Extremal theorem
If n>=7 and some collar has size >=2, slide that endpoint outward, strictly increasing H. If both collars are <=1 and at least one is positive, then either g>=4 or (a,b,g)=(1,1,3); the latter has Delta(1,1,3)=2. Hence every nonoutermost chord has a strictly improving outward slide. By reflection the same argument applies to either end. Every chord other than (a,b)=(0,0),(1,0),(0,1) reaches one of the latter two by strictly increasing slides. The two latter are converses of one another, so their counts tie. Thus the unique maximum and exact two-way second place follow.

At n=4 all three long chords tie; at n=5 the maximizing collars are (0,1),(1,0),(1,1); at n=6 they are (0,0),(0,1),(1,0),(1,1). Therefore the threshold 7 for eventual unique outermost winner is sharp. These orders follow by direct substitution, not extrapolation. An independent finite run of the correction formula through n=80 agrees with the maximum and second-place statement; the recurrence proof makes it all orders.

For the asymptotic gap, let rho solve 2rho+rho²+2rho³=1. The runner-up/max ratio tends to rho(2+rho)=1-2rho³, while max H is asymptotic to c_G rho²/(1+rho)² rho^(-n), c_G=(1-rho²)/(rho(2+2rho+6rho²)). This agrees with Parmenides's independent path renewal result; the finite-slide proof is stronger in this single-chord sector.

Archive lenses: [marked reversals](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [reciprocal/product gap](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8).
