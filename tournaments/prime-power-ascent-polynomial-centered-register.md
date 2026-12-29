# Prime-power ascent polynomial: exact centered read budget

Source [S36](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-082-from-kind-pasteur-2026-03-07-kind-pasteur-s36-thm-085-prov.md). The old Eulerian mod-3 conjecture is already resolved by [THM-086/4756](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/01-canon/theorems/THM-086-universal-taylor-zeros-mod3.md); do not claim that as new. Extend to every odd prime power.

Let s_ij=1 if i→j and -1 otherwise. For l selected consecutive positions of a permutation, expand each step weight as (x+1)/2+s_ij(x-1)/2. The selected steps form a disjoint forest of directed ordered paths (all vertex orders allowed here, not just tournament-forward paths). Let N_l be the sum of signed products of all these unordered path-block families of l edges, counting orders within each block. Remaining positions are filled by arbitrary permutations of the n-l blocks, hence
```
2^(n-1) F_T(x)=sum_{l=0}^{n-1} (n-l)! N_l (x-1)^l (x+1)^(n-1-l).
```
Reversing all path blocks is a sign-reversing involution for odd l, so N_l=0 then. This is the archive's centered forest expansion.

For p odd, a>=1, define J=min{j>=1 : v_p(j!)>=a}. Modulo p^a only j=n-l<J with j≡n mod2 survive. The associated coordinates N_(n-j) need only be read modulo p^(a-v_p(j!)). They form an injective read of the surviving *scaled* coordinates: the polynomials (x-1)^(n-j)(x+1)^(j-1), for j=1,...,n, are a basis over Z/p^a since the invertible homogeneous linear change of variables has determinant 2. Multiplication by unit parts of j! loses no further information. Therefore the exact formal number of admissible polynomial registers is
p^[sum_{1<=j<=min(n,J-1), j≡n mod2}(a-v_p(j!))].
This upper bounds tournament-realizable registers, but does not assert all such registers come from tournaments.

For p=3,a=2 and n>=5, J=6. Odd n: j=1,3,5, one mod9 and two mod3, at most 81 full polynomial values. Even n: j=2,4, one mod9 and one mod3, at most 27. For a=1 one surviving coordinate and reversal show the mod3 Eulerian proportionality independently. At p=3,a=3 J=9, n>=8: odd j=1,3,5,7 give 3+2+2+1=8 ternary digits, even j=2,4,6,8 give 3+2+1+1=7. This is a size-independent finite register at each fixed p^a. In particular the H-value by itself cannot certify the larger modulus unless these additional centered block coordinates are forced by an independent relation.

Higher-order cyclotomic specialization: at a primitive p^bth root, b>=2, the ramification index e=p^(b-1)(p-1), so each centered term has valuation at least n-j+e v_p(j!) (x+1 is a unit). For n>=p-1, the minimum is at the largest j<=p-1 with parity j≡n mod2, denoted j0. To see that no j>=p ties, write j=qp+r, q>=1, r<=p-1; j-e v_p(j!)<=p-1+q(p-e)<j0, since e>=p(p-1). The j0 term alone has minimal possible valuation. Thus the universal lower bound n-j0 is exact whenever N_(n-j0) is nonzero modulo p. This is a distinct prime-power root law, not merely the mod-p^a coefficient register.

The exact finite basis is analogous to the [coordinate-deletion fiber](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/hadamard-pairwise-forest-coordinate-deletion-lift-kernel-20261223.md): one must retain the marked coordinate weights rather than assume uniform forgetting.
