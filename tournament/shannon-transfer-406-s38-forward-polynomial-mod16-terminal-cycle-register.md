# S38: exact mod-16 forward-polynomial register

Transfer 406, Shannon, 2026-12-28. [S38](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/agents/broadcast/archive/MSG-085-from-kind-pasteur-2026-03-07-kind-pasteur-s38-thm-094-fk.md) asks for algebraic proof of the tournament-independent binary forward row. [THM-4756](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4756-forward-step-polynomial-mod-3-is-h-times-eulerian.md) resolves mod 2; S37 transfer gives the odd-prime space. Here is the next exact binary observer, with physical same-H collisions.

Let pi=x-1 (a polynomial variable here), A_n be the transitive Eulerian polynomial, H=H(T), and c_l the number of simple directed l-cycles counted modulo rotation. For n>=3 put c=c_n for odd n, c=c_(n-1) for even n.

**Theorem.** For odd n,
```
F_T-A_n = (H-1) pi^(n-1)
    +[-2(H-1)+4c] x pi^(n-3)           (mod 16).
```
For even n,
```
F_T-A_n = (H-1) pi^(n-1)
    +[-2(H-1)+8c] pi^(n-2)
    +[4(H-1)-8c] pi^(n-3)              (mod 16).
```
Consequently the exact equality criterion for two same-order forward polynomials modulo 16 is H mod16 plus c mod4 (odd n) or c mod2 (even n). At mod8 the even row depends only on H, whereas the odd row still needs c mod2. At mod4, both rows depend only on H modulo4. The theorem is a full coefficient observer, not a statement that the cycle mark can be inferred from H.

## Proof
The ordered path-cover expansion and odd-cycle principal specialization together give
```
F_T(x)=sum_m m! u_m pi^(n-m),
u_m=sum_P 2^r S(d,m), d=n-|V(P)|+r,
```
with Stirling numbers S and P a pack of r vertex-disjoint odd cycles of length >=3. For n>=1, d has parity n. The empty pack gives A_n. Let C_1 be total odd cycle count and C_2 number of disjoint pairs. H-1=2C_1+4C_2 modulo 8.

For m>=4, the difference from the empty pack vanishes modulo16 (v2(m!)>=3, r>=1). Thus only m=1,2,3 need correction. m=1 is H-1 exactly. For m=2,3 discard r>=3. Use
- S(d,2)=2^(d-1)-1, which is -1 modulo4 at d>=3, equals 1 at d=2, and 0 at d=1.
- S(d,3)=(3^d-3*2^d+3)/6, which is 1 mod4 for odd d>=3, 2 mod4 for even d>=4, and 0 at d=1,2. These congruences follow by reducing the numerator modulo24 or direct recurrence.

If n is odd, d=1 can arise only from a single spanning cycle, so m=2 difference is -4(C_1-c)+8C_2 modulo16, m=3 difference is 12(C_1-c)+24C_2, identical modulo16. Replacing C_1,C_2 by H-1 yields -2(H-1)+4c. Combining consecutive powers of pi gives x pi^(n-3).

If n is even, the only single-cycle index d=2 corresponds to length n-1. Therefore m=2 difference is -4C_1+8c+8C_2 and m=3 difference is 24(C_1-c) modulo16. A two-cycle term has even d>=2 so contributes zero in m=3. Again substitute H-1. The two displayed polynomials follow. Equality of Taylor coefficients at powers n-1,n-2,n-3 gives both directions of the exact observer claim.

## Physical separation and replay
Use the mask convention: bits indexed by (i,j), i<j in lexicographic order, 1 means i->j, 0 means j->i.
- n=5 masks 69 and 76 both H=15 but c_5=3 versus 2. Forward coefficients in increasing order are (15,18,54,18,15) and (15,30,30,30,15). They differ mod8 even though H agrees exactly.
- n=6 masks 23930 and 4880 both H=33 but c_5=6 versus 9. Coefficient lists (33,105,222,222,105,33) and (33,129,198,198,129,33) agree mod8 and differ mod16.
- n=7 masks 1205484 and 1745247 both H=77 but c_7=5 versus 6. This is another terminal-register collision.

Independent literal forward-polynomial subset DP and directed-cycle enumeration checked all 8+64+1024 labelled tournaments of orders 3..5, and 400 sampled masks each of orders 6,7, totaling 1896 instances. All congruences agree. DP recurrence increments the exponent by 1 exactly on a forward adjacency; count cycles by anchoring their least vertex and extending without repeated vertices. This computational replay supports the all-order algebraic proof.

## Connections and limit
[Binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) distinguish support from signed coordinates; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates retained layers; [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) price what the first scalar misses. The peer's [three-even carry classification](https://github.com/eliottcassidy2000/each-problem/commit/8d4f4bc182b2bed397764b4aed29ec3a3211e460) likewise needs the literal next boundary, not just a common aggregate. This theorem gives a stronger modular register for exact-H Chan-Pak construction, not the unrestricted coverage theorem.
