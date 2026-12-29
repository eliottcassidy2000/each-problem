# S116g5: near-spanning odd cycles control the exact dyadic price of a strong cone

**Transfer 572.** Read full [S116g5](https://github.com/eliottcassidy2000/math/commit/3b812716ca2c45345234b293482e1467c1e4a549). Its modulo-8 headline needs the carry: H≡1 mod8 iff a1 is even and a1/2+a2 is even, not iff both a1 and a2 are even. Its first finite verification uses only cyclic triples, whereas the ordinary odd-cycle formula must count every directed simple odd cycle. Its printed six-site pairs are thus not the actual OCF coefficient pairs. For example disjoint cyclic triples yield H=9 and a1=2,a2=1.

Here is a sharp refinement of the actual [back-edge cone transfer](https://github.com/eliottcassidy2000/math/commit/463f18a5c9346960362fe8d484624eee8b7bb0d8) and [dyadic block compiler](https://github.com/eliottcassidy2000/math/blob/c3c237e94a388259eea995f330583315e10ad531/research/heraclitus-chan-pak-dyadic-block-compiler-log-saving.md). No claim to improve the latter's O(t²/log t) asymptotic order.

Let P_T(q) count all q labeled path slots covering T (empty slots allowed), n=|T|, H=P_T(1). For a packing F of vertex-disjoint directed odd cycles, write r(F)=#cycles and L(F)=total occupied vertices. Then

    P_T(q)=sum_F 2^r(F) q^(n−L(F)+r(F)).

To prove directly from the known ordinary odd-cycle formula, color every vertex by its path slot. The product of H over the slot-induced tournaments expands to odd-cycle packs. Each selected cycle must be monochrome and can be assigned any of q slots, as can each leftover vertex independently. This recovers the formula; equality as polynomials follows from every positive integer q.

Put d=1 for odd n≥3 and d=2 for even n≥4; let C be c_n for odd n and c_(n−1) for even n. For ANY even nonzero q with s=v2(q)≥1,

    P_T(q) ≡ 2^r0 C (mod 2^(r0+1)), r0=ds+1.

Indeed for odd n the single spanning odd cycle term has exponent s+1, whereas all other terms have valuation at least s+2 (multiple disjoint cycles have r≥2 and leftover vertex number even/odd as dictated by L). For even n the lone (n−1)-cycle has exponent 2s+1; packing two or more cycles has ≥2s+2 even when spanning, and a shorter single cycle has exponent at least 4s+1. The empty pack term q^n also has higher valuation since n≥3 odd or n≥4 even. The odd part of q disappears modulo 2 in the normalized leading term. Thus C mod2 is exactly the first possible nonzero digit of the even vacancy read.

## Sharp simultaneous odd-argument cone preservation

Append p ordinary universal sources, then add one source x and one sink y with their mutual arc backwards y→x. Call this strong tournament B_p(T). At every positive odd integer k the cone identity gives

    P_(B_p(T))(k) = k^(p+2) P_T(k)
                   + k[(k+1)^p P_T(k+1) − (k−1)^p P_T(k−1)].

When p=0 the zero-argument factor is interpreted using P_T(0)=0. Divide by the odd unit k^(p+2) in the dyadic ring. Then at every odd k, simultaneously,

    k^(−p−2) P_(B_p(T))(k) − P_T(k)
       ≡ 2^(p+d+1) C mod 2^(p+d+2).

Exactly one of k±1 has v2=1, the other has valuation at least2 or is zero. The term with valuation1 contributes 2^(p+d+1) times C mod2 by the preceding theorem; the other is divisible by 2^(p+d+2). Signs and k-denominators do not alter parity. This sharpens the single height preservation by two padding sites at odd order and three at even order compared to naive precision t: padding p=max(0,t−d−1) suffices for H mod2^t and for every normalized odd-argument read at once. It is sharp for all orders (as a worst-case input claim) whenever t>d+1: on a transitive odd n tournament reverse just the extreme arc, yielding exactly one spanning cycle (C odd); for even n use this odd n−1 board plus an ordinary sink, so it has exactly one (n−1)-cycle. The cone makes both carriers strong. At n=3 and n=4 the same examples work. For even n≥6 one can take the input itself strong: increasing order with exactly the last→first and last→second reversals. Each deletion except that of the last site yields exactly one spanning directed cycle (and the last deletion none), because the remaining cycle must use its unique descent from the last to the minimum remaining label. Both extreme return choices are available even if the first is deleted. Thus c_(n−1)=n−1 odd. This strong-input statement is deliberately not made at order four.

At odd k the normalization is necessary: the leading padded term is k^(p+2)P_T(k), not P_T(k). One may pad two different same-order source charts with the same p and compare their low bits on the whole odd evaluation bank. This is not a statement about polynomial coefficient congruence, exact height realization, or the unsolved prime families.

Independent checks: 4,384 exact even-argument slot polynomial comparisons for all labeled sources on 3–5 sites, q=2,4,6,8. An additional 648 exact wrapped comparisons for all labeled sources 3–4, p=0,1,2 and k=1,3,5 checked the ordinary integer difference before division by the odd unit. Reproduction: compute Hamilton counts of every subset by endpoint subset DP, take q-fold subset convolution (allowing empty subset with H=1) for P_T(q), compute c_n or c_(n−1) by fixing one cycle root and using the closing arc in an independent Hamilton-cycle DP. For wrapper set all external arcs according to the increasing order, insert the original source with its original edges and reverse the first-last arc. Compare integer quotients modulo2. No claims based on random sampling.

Three pinned archive lenses: [exact module vacancy register](https://github.com/eliottcassidy2000/math/blob/463f18a5c9346960362fe8d484624eee8b7bb0d8/research/chan-pak-vacancy-polynomial-module-congruence-backedge-cone.md), [binary precedence strongification](https://github.com/eliottcassidy2000/math/blob/c3c237e94a388259eea995f330583315e10ad531/05-knowledge/results/chanpak_tiling_viewpoint_20261123/precedence-binary-chart.md) (the new claim preserves the entire *normalized odd-evaluation* bank and specifies the sharp first bit), [two fixed self-converse dyadic clocks](https://github.com/eliottcassidy2000/math/blob/c3c237e94a388259eea995f330583315e10ad531/research/gauss-chan-pak-odd-nested-all-dyadic-residues.md) (separate full and mirror-fixed counts). Can one deliberately cancel the near-spanning-cycle parity while keeping a prescribed H residue and the full slot register? That would make an actual new free padding bit without changing the core design.
