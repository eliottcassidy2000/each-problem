# S298: a fixed two-step preparation works at every target in the dyadic family

[Pinned marked preparation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/README.md).

For m≥3, S298 starts at H=2^m+1 and moves the marked root to position l=1 of its transitive module. Its physical word R^k N R gives receiver t=2^k(3+4z)+z−1 and count b=3t+2(z+2), where z=2^(m−2). The archived proof chose k using a modulus-dependent period. In fact **k=2 works for every m≥3**: the four new vertices from R R N R always give gcd(t,b)=1. For odd m it simultaneously meets the archived balanced-controller entry guard t≡0 mod 3, b≠0 mod 3.

**Proof.** Let D be the odd part of z+2. Since t is odd, the gcd is gcd(t,D). Modulo D one has z≡−2, so t≡−5·2^k−3. At k=2 this is −23. For m=3, D=1. Otherwise D=2^(m−3)+1, which is never divisible by 23: the order of 2 mod 23 is the odd number 11 (2^11=2048≡1), so no power gives −1. Indeed at k=2 the exact output is
```
t=11+17z,     b=37+53z.
```
When m is odd, z≡−1 mod 3, giving the claimed controller guard. For example H=9 goes to b=143 with receiver t=45.

**Sharpness for this first prepared root.** The shorter word R N R (k=1) gives gcd(t,b)=gcd(13,D), so it fails precisely when m−3≡6 mod 12, i.e. m≡9 mod 12. Here 2 has order 12 mod 13 and 2^6≡−1. Thus a single R before N is not a uniform primitive branch even though two suffice. This is sharp for the specified root and the words R^k N R with k≥1, not an exclusion of other three-vertex or other-root preparations. The absolute entry family remains H=2^m+1; no general selector or Chan–Pak theorem follows.
