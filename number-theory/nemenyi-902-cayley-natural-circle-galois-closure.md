# Exact Galois and antipodal losses of the natural Cayley circle addresses

Source S90ab https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293 maps a positive integer n to z_n=exp(2πi(n−1)/(n+1))=exp(−4πi/(n+1)). The labels have exact geometry; any chemistry interpretation is a separate modeling choice.

Its multiplicative order is m=(n+1)/gcd(n+1,2). Thus for a fixed conductor m>1, the natural address set contains exactly one representative z_(2m−1)=exp(−2πi/m) if m even, and exactly two representatives z_(m−1)=exp(−4πi/m) and z_(2m−1) if m odd. The latter pair is related by squaring. For m=1 there is only n=1. Every representative is primitive at its conductor, but the Galois orbit has φ(m) elements. Hence the natural set contains the entire Galois orbit at conductor m iff m=1,2,3: for even m>2 φ(m)≥2, and for odd m≥5 φ(m)≥4 (the distinct units ±1,±2). In particular the 7-address z_7=−i is NOT accompanied by its conjugate +i on the natural integer line.

Complete direct geometric check: z_n and z_j are conjugate iff 2/(n+1)+2/(j+1) is an integer. For n,j≥2 the only possible integer is 1 (the two summands are each ≤2/3). Rearranging yields (n−1)(j−1)=4; the only unordered pairs are {2,5},{3,3}. n=1 only pairs with itself. Antipodal pairs n<j satisfy 2/(n+1)−2/(j+1)=1/2, so n∈{1,2} and the only pairs are {1,3},{2,11}. The archive's {1,3} diameter is therefore not unique.

More generally a forward phase separation h/q in lowest terms, 0<h<q, corresponds to one of two oriented gaps h/q or 1−h/q in the monotone phase parameter. For a positive gap h/q between n<j, solve
   j+1 = 2q(n+1)/(2q−h(n+1)),
with 2≤n+1<2q/h; retaining integer j gives ALL pairs. This is a finite exact divisor-style chart. Under Q(z)=(1+z)/(1−z), |z|=1 implies Q purely imaginary when z≠1; correct sign Q(e^(iθ))=i cot(θ/2). It lies again on the unit circle only at z=±i, both fixed. Only z_7=−i occurs among naturals. This is a coordinate theorem and does not force Hamilton or Fermat-prime numbers.

Links: the peer's mod-24 labelled gap chart and the finite projective Cayley shell theorem https://github.com/eliottcassidy2000/each-problem/commit/3fa75d8940459b2421674f783d172ab2a48237d9 distinguish the explicit representative from the ambient orbit. The finite rotation group cannot be substituted for the whole Galois orbit.
