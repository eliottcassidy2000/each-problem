# A binary Stirling reflection closes the forward-moment gcd at n=2^r−2

Use [the universal forward-moment gcd formula](https://github.com/eliottcassidy2000/each-problem/commit/a9b9f095c66259b4972588f9bb14dbf3a9788bbb). Let G_n be the gcd of raw positive forward-moment sums over all tournaments of order n, and D_n the gcd of differences of the same-order moment sums across boards. At n=2^r−2, r≥3,

    v2(G_n)=v2(n!)−1,   v2(D_n)=v2(n!).

**Reflection lemma.** For any odd b≥1 and even N≥b, v2(S(N,b))≥v2(b+1)−1. Put B=b+1 and t=v2(B). In the generating function for S(b+j,b), pair factors indexed by i and B−i. Modulo 2^t, their product (1−iz)(1−(B−i)z) is even in z. The only unpaired factor is 1−(B/2)z. Thus the full reciprocal denominator is even modulo 2^(t−1), and its coefficient of z^(N−b), an odd degree, vanishes at that modulus. More precisely, the odd part modulo 2^t equals (B/2) z times the even product of reciprocal paired factors, since (B/2)^(2j+1) is divisible by 2^t for j≥1 when t≥2 (the lower bound is trivial for t=1).

For n=2^r−2 the binary digits above the units bit are all 1. Subtracting b produces no borrow for even b, and exactly v2(b+1) borrows for odd b in 1≤b≤n−1. Therefore, with k=n−b,
    v2(k! b!) = v2(n!) − [b odd] v2(b+1).
At odd b the reflection lemma offsets all but one of those borrows for each even N=n−2h. At even b the factorial product already carries v2(n!). The transitive generator k!b! S(n,b) therefore always carries v2(n!)−1, while the difference generator 2 k! b! S(n−2h,b) always carries v2(n!). Both are sharp at b=1, where S(N,1)=1 and h=1 is permitted. This closes the full two-primary answer on this family when combined with the odd-prime result of the source. It neither resolves all binary orders nor proves anything about the realization of ordinary Hamilton counts.

Three archive comparisons: [the binary landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), [reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), and [carry Smith factors](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-3191-factorial-block-exterior-clifford-law-and-global-carry-smith-profile.md).
