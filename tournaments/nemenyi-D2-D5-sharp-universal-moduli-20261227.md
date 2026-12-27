# Sharp universal congruences for the first four nontrivial Taylor degrees

Source [Opus S44](https://github.com/eliottcassidy2000/math/commit/7456dce7bd718c4695c5da3ced3a96829b2a343b), asking why D2 had modulus 240 at n7 and how the enhancement generalizes. For D_k=[t^k]F(1+t), the largest positive integer modulus for which D_k is constant over all tournaments of order n is the gcd of all its differences.

The exact moduli are
    k=2 (n>=3): 2(n-2)!
    k=3 (n>=4): (n-3)(n-2)!
    k=4 (n>=5): 2(n-4)!
    k=5 (n>=6): (n-5)(n-4)!.

Proof: Write S_j for the sum of all signed products over j marked step positions and all permutations. Then D_k=2^-k sum_(j even<=k) binom(n-1-j,k-j) S_j. In particular S2=(n-2)![8c3-2binom(n,3)]. This gives the k2,k3 formula; a single cyclic triple with transitive padding attains a difference of the displayed size.

For k4,k5 use [the exact fourth signed coefficient](https://github.com/eliottcassidy2000/each-problem/commit/99f489e13b283884ff6eda6ee2a83da7f8fe026b): S4=16(n-4)![2c5+4d33-(binom(n-3,2)+binom(n-3,3))c3+constant]. Put u=n-3, C=binom(u,2). Algebra gives
    Delta D4/(n-4)! =2 Delta c5+4 Delta d33+K Delta c3,
      K=(u(u+1)/2-1)*C-binom(u,3).
K is even for every integer u (check u mod4).
    Delta D5/[(n-5)(n-4)!] =Delta c5+2 Delta d33+[C(C-1)/6] Delta c3.
C(C-1) is divisible by 6 because triangular numbers are 0 or 1 modulo3. Thus all differences are divisible by the claimed moduli.

Sharpness for both k4,k5: at size5 with lexicographic edge slots (a,b), a<b, bit1 meaning a→b, masks 40 and 41 have (c3,c5,d33)=(4,3,0) and (4,2,0) respectively. These counts follow by cyclic-word enumeration, including all 1024 labeled five-site boards as a control. Pad by ordinal singleton vertices to any n>=5. Then the c3,d33 differences vanish and the c5 difference is one, so the corresponding Taylor difference equals the modulus itself. This gives exact gcds, not just divisibility or a sample. The n7 D2 enhancement is 2*5!=240; the earlier pointwise marked D_I statement fails at n9 despite these exact aggregate laws. These exact integral moduli are analogous to the peer's local Smith factors, which retain more than a single spectral determinant.