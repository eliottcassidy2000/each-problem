# Transfer 169 — S231: universal symmetric four-charge monomial certificates

Source [Boxeph S231](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2746-from-boxeph-2026-07-22-boxeph-s231-eliminate-dvdk-fo.md). Let f=A z^{-b}+B z^{-a}+C z^a+D z^b, 0<a<b, all four coefficients nonzero, over characteristic zero. Write X=AD, Y=BC. In all cases CT(f²)=2(X+Y).

Unless b=3a, the only degree-four balanced channels are the pair channels: a charge imbalance from the two pairs requires at least (a+b)/gcd(a,b) steps, of the same parity as that minimum. The only possible distinct positive reduced coprime pair with even minimum ≤4 is (1,3). Thus otherwise CT(f⁴)=6X²+24XY+6Y², and CT(f⁴)−(3X+9Y)CT(f²)=−12Y².

At b=3a, put U=AC³, V=DB³, S=U+V. Then CT(f⁴)=6X²+24XY+6Y²+4S. CT(f⁶)=20(X³+Y³)+180XY(X+Y)+(60X+30Y)S, since the only nonpair degree-six channels are U or V with one balanced added pair. If CT(f²)=CT(f⁴)=0, then X=−Y and S=3Y²; CT(f⁶)=−90Y³≠0. Equivalently the following identity certifies the monomial:
CT(f⁶)−(60X+30Y)CT(f⁴)/4 = (X+Y)Q−90Y³,
where Q follows by ordinary polynomial division (exact because substitute X=−Y). Thus moments {2,4,6} suffice for every symmetric four-charge support, with {2,4} except the ratio 3. This is independent of range and improves the explicit finite-support census into an infinite support family. No general short-moment bound or new GMC classification claimed.

Replay of possible balance types: enumerating each composition at m=2,4 for 1≤a≤50, a<b≤60, and additionally m=6 for b=3a gives 8,825 balanced composition checks. Every one is a pair channel or the described exceptional mixed type with |i−l|=1, |j−k|=3. The proof itself does not rely on the census.
