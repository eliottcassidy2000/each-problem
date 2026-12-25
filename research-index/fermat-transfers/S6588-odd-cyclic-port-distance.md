# Odd equal cyclic ports give a distinct exact dyadic phase law

Source: [equal cyclic ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cyclic_triangle_dyadic_parity_register_20261202/README.md). Transfer 653/7425, base 1886.

For m,m'>=s>=5 of the same odd parity and distinct, the balanced cyclic Hamilton count h satisfies
 min(s,v2(h(m)-h(m'))) = min(s,5+v2(m-m')).
The source proved the even case with 4 instead of 5. Moreover for opposite parity, v2 difference is exactly 3 (provided both >=s>=5). Thus parity is read first mod16, then the odd shore has one more lost precision bit.

Proof follows the archive formula. Put e=2+v2(m-m'), D=min(e,s). For each F_m(r)=r!S(m,r), inclusion-exclusion/LTE gives difference divisible by 2^D. Mod 2^s, F2=-2, F3=z=3^m+3, F4=8-4z. For r>=4 all factors divisible by 8; every triple-product difference divisible by 2^(min(e,s)+6), hence cannot disturb the answer. The r=1 term is constant. Summing r=2 and r=3 terms and substituting F4 gives the polynomial P(z)=39z³−174z²+204z−24 mod 2^s. Thus the difference factors as (z-z') times [39(z²+zz'+z'²)−174(z+z')+204]. For odd m,m', z,z'≡6 mod8; each square and product is 4 mod16, z+z'≡4 mod8, so bracket≡8 mod16. LTE gives v2(z-z')=e, proving the claimed min rule. For opposite parity, the full count modulo 16 is 9+P(z), since r>=4 vanish. With odd m, z≡6 mod8 and this gives 9 mod16; for even m, z≡4 mod8 (3^even≡1 mod8), giving 1 mod16. This establishes the mark. The even result is the prior proof, not reasserted for arbitrary sizes.

Replay: recurrence F_{m+1}(r)=r(F_m(r)+F_m(r-1)), F_0(0)=1, exhausted m 35,37,39,41,43,45 and m'=m+2k, k=1,...,8 modulo 2^30: all 48 odd valuation differences give the increment 5. This is an exact modular phase carrier rather than realization of any Chan–Pak target.
