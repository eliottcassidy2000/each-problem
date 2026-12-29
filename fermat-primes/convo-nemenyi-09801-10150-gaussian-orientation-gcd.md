# Gaussian orientation toggle recovers the actual Fermat factor

User arithmetic notes lines 9801–10150 compare the two prime factors 641 and 6700417 of F5, the Gaussian spinor, and the one-eighth wedge. The shared doubling order 64 cannot distinguish multiplicity of sheets; a second primitive representation supplies a stronger literal observer.

Let N be odd, and let z=x+iy and w=u+iv be primitive Gaussian integers of norm N (gcd(x,y)=gcd(u,v)=1). Every prime divisor of N splits in Z[i] and each entire Gaussian prime-power packet lies on exactly one conjugate side in z, because z and its conjugate are coprime. Thus choose z=gh and w=epsilon conjugate(g) h, epsilon∈{±1,±i}, where A=N(g), B=N(h), AB=N, gcd(A,B)=1. Here B is the product of rational prime powers with the same orientation in the two representations, A those with opposite orientation. If g=a+ib then
N(z−w)=B N(g−epsilon conjugate(g)).
The latter factor is one of 4b²,4a²,2(a−b)²,2(a+b)². Each is coprime to odd A unless A=1, because gcd(a,b)=1 and a²+b²=A. Therefore
gcd(N,(x−u)²+(y−v)²)=B,
gcd(N,(x−u)²+(y+v)²)=A.
In particular the product of the two gcds is N. No alignment of unit choices is needed. If z,w are inequivalent modulo units and conjugation, both A and B are proper nontrivial factors. Conversely the two gcds reveal the complete orientation partition into rational prime-power products, though not their internal factorizations.

For z=65536+i=(25−4i)(2556+409i) and w=62264+20449i, first gcd is 6700417, second 641 (the first squared chord is 4·16·6700417). This derives the literal hidden-factor extraction from the single toggle, rather than equating character signs with tournament multiplication.

Fermat number F_j=2^(2^j)+1 is not a proper perfect power: an odd prime exponent q would make (y^q−1)/(y−1) an odd factor greater than one of 2^(2^j); otherwise an even exponent makes F_j a square, impossible between M² and (M+1)² for j≥1 (the j=0 case is 3). Thus if composite there are at least two distinct prime factors. Since every divisor is 1 mod4 for j≥1, the number of inequivalent primitive Gaussian representations equals 2^(omega(F_j)−1). Hence a second primitive spinor is equivalent to compositeness and yields an explicit rational factor through the gcd identity. This does not prove existence of a second orientation on every later rung; the offset sieve alone cannot force one.

## Related physical marking

At an odd Fermat rung all prime factors have identical doubling order 2^(j+1). For a primitive Gaussian split, even the two squared chord norms are not simply scalar repetitions: their gcds with the common hypotenuse carry opposite named prime supports. This is a concrete distinction between Zsigmondy birth, character product and physical primitivity. Compare the previous coincidence-lattice proof https://github.com/eliottcassidy2000/each-problem/commit/c82651bb0c71eccbb30fa1e669777d0e1c718083 and historical Fermat spinor chart https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_berggren_fibres_moore_20261208/README.md .