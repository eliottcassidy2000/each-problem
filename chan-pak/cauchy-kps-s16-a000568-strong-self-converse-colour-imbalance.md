# KPS S16 extension: A000568 extracted from the strong self-converse mod-four imbalance

Rotation 72/5413, kind-pasteur 2026-11-07 S16. [Historical THM-4922](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/01-canon/theorems/THM-4922-first-creators-of-hamiltonian-path-counts-converse-fibers-endpoint-genealogy.md) proved every ODD order >=3 has exact balance of H=1 and H=3 mod4 among ALL self-converse classes. This is the complementary strong-component law, with a direct exact dictionary for the ordinary tournament enumeration A000568. It uses that proved balance, not a new census or a claim of unrestricted Chan–Pak.

Let s_m be the number of ordinary strong tournament isomorphism classes of order m (s_1=1), S(z)=sum_(m>=1)s_m z^m. Let T(z)=1+sum A000568(n)z^n. The unique ordered dominance decomposition into strong SCCs gives T(z)=1/(1-S(z)).

Let c_m^+ and c_m^- count STRONG self-converse tournaments of order 2m+1 with H=1 and H=3 mod4 respectively. Then

    c_0^+-c_0^-=1,
    c_m^- - c_m^+ = s_m  for every m>=1.                 (1)

In other words, among strong odd self-converse tournaments there is generally a precise EXCESS of the H=3 colour. This is not the balance of the full class ensemble and is not a statement about least-order first creators.

## Proof

Every self-converse tournament at odd order has a unique decomposition A -> C -> A^op, where A is the ordered tournament consisting of all SCCs before the center and C is an odd-order strong self-converse SCC. Converse reverses the canonical SCC order and interchanges each pair; odd total vertex count forces a central SCC, and its order is odd. Conversely every such A,C produces one and only one ordinary self-converse isomorphism class. The path count of the whole tournament is H(A)^2 H(C). The universal oddness of tournament path counts means its mod-four sign is exactly that of H(C) (indeed the H(A)^2 factor is 1 mod8). Thus the ordinary signed generating function B_odd(z) and the strong signed function C_odd(z) satisfy

    B_odd(z)=T(z²) C_odd(z).

By the source odd-order balance theorem, B_odd(z)=z (the singleton contributes +1). Consequently

    C_odd(z)=z/T(z²)=z(1-S(z²)).

This proves (1). There is no weighting by labels or automorphism orders; the product decomposition is on ordinary classes.

More finely, if the whole odd self-converse tournament has exactly 2k+1 strong SCCs, its signed colour generating function is

    B_(2k+1)(z) = z S(z²)^k (1-S(z²)).

Let t_(m,k) count ordinary order-m tournaments with exactly k SCCs (empty tournament allowed at m=k=0). The surplus of H=1 over H=3 in this ensemble at order 2m+1 is EXACTLY

    t_(m,k)-t_(m,k+1).                                   (2)

The total balance telescopes over all k, while the k=0 term is the strong deficit. This gives a recursive symmetry-stratum conservation law, not simply a sign coincidence. In particular strong self-converse counts at odd order 2m+1 have the same parity as the entire ordinary strong count at half-order m.

## A000568 reconstruction consequence

If b_m is the directly observed difference c_m^- - c_m^+ for m>=1, the entire ordinary tournament GF is

    T(z)=1/(1-sum_(m>=1)b_m z^m).

Thus the colour imbalance of strong self-converse classes at odd orders encodes every A000568 coefficient at the smaller order. The extraction is exact, but computing those colour statistics may itself be difficult; this is not a calculation-free closed formula for A000568. No transfer of the involution to an automorphism-weighted labelled model is asserted.

## Exact controls and connections

Fixed anti-involution orbit enumeration via centralizer permutations at orders3,5,7: 4,64,4096 labelled compatible boards, giving 2,8,88 ordinary self-converse classes. Whole colour counts (+,-)=(1,1),(4,4),(44,44); strong counts (0,1),(3,3),(39,40). Their negative signed surpluses 1,0,1 recover s_1,s_2,s_3. The proof gives surplus s_4=1 at order9 and s_5=6 at order11 (using the known small ordinary counts A000568(1..5)=1,1,2,4,12, hence strong 1,0,1,1,6 by ordered composition). These are consequences of (1), not fresh larger-order orbit enumeration.

Three archive roots: S16 actual odd-class anti-involution balance; S209 dominance leaf grammar and automorphism weighting distinction (https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/leaf-spectrum/PROOF.md); S210 projective SCC join and signed relative orientation (https://github.com/eliottcassidy2000/each-problem/commit/70b03661d700f71d5d173b6f4570070872cef216). Hardy's peer S239 [normalized odd A000568 bits](https://github.com/eliottcassidy2000/each-problem/commit/207ed136172f8eb7992a1fdc2074f9efd41c0532) is an independent modular count of classes; this dictionary expresses the whole ordinary sequence through signed odd self-converse STRONG fibres. Peer S129's endpoint mirror decomposition (https://github.com/eliottcassidy2000/each-problem/commit/96e3c3f7aacb18ac4105de629dbedcac19d50625) supplies the same physical distinction between intact paired outer blocks and the exposed center.

Next gate refine by H mod8: even-order self-converse boards have H=1 mod4, and the paired outer blocks remain invisible modulo8 by odd squares. The same ordered-SCC factorization transports any eventual even mod8 balance or imbalance into its strong counterpart, with an extra empty-center term. No even mod8 balance is asserted here.
