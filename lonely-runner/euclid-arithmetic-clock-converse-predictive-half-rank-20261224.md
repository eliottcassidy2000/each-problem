# Arithmetic-clock converse quotient has exact half dimension

Peer [S273 labelled predictive state](https://github.com/eliottcassidy2000/each-problem/commit/4430612bba24077f219843e34c61a3a6a4abd510) asks whether reflection reduces the unlabelled clock. Here the intermediate observation is the **named** tournament modulo simultaneous reversal of all arcs at each time (not arbitrary permutation and not H-only). This gives a sharp half-dimension theorem.

Normalize positive differences D by their gcd; let G be their union of full-period grids, c=|G|, and consider doubling t->2t mod1. For nonwall t, the label at step j is the vector of bits at position j in the binary expansions of {dt}, d in D. Let P_j be that label up to complement, chosen independently at each step. If the speed row has at least 3 distinct entries, D contains a,b,a+b with a,b positive (possibly a=b). At each j, let x_j,y_j,z_j denote the bits for those three frequencies. For the identity {at}+{bt}={ (a+b)t } modulo 1 define c_j=floor({2^j at}+{2^j bt}), the carry from later positions. Then
    x_j+y_j+c_j=z_j+2c_(j-1),
where j counts bits starting at 1. Hence c_j=x_j XOR y_j XOR z_j, while c_(j-1) is the majority of x_j,y_j,c_j.

Suppose another phase u has equal projective labels P_j at all observed positions 1..K. At each position a unique bit ε_j records whether the two full labels differ by complement. The carry inferred from position j changes by ε_j, since XOR of three complemented bits complements the result. The same carry inferred from position j+1 changes by ε_(j+1), since majority commutes with simultaneous complement. Therefore ε_j=ε_(j+1) for every j<K. This remains true when a=b (the two named bits coincide). Consequently a projective word lifts to exactly one full labelled word or its global complement. Both occur under reflection t->1-t with equal measure.

## Exact word and dimension consequences

Use the peer's exact labelled synchronization depth 2^K>2 B dmax. Every oriented word determines one refined cell, so every projective word determines precisely a reflected pair of cells. There are c*2^(K-1) such words. Doubling commutes with reflection. The canonical c-state edge-emitting HMM therefore lumps by reflection of coarse cells for the projective label: every state pair has equal transition probabilities into reflected pairs with equal projective labels. The stationary distribution on the quotient is the combined interval lengths.

There is always an even normalized difference among a,b,a+b, so 1/2 belongs to G as does 0. No complementary open interval of G is fixed by reflection. There are exactly c/2 quotient states. For a sufficiently long past projective word, its two reflected refined cells map onto one quotient state. For a future projective word, its pair of initial refined cells lies within one coarse reflected pair, since G⊂2^(-K)G. Thus futures from distinct quotient states have disjoint support. Choosing one past and one future specializing to each state gives a diagonal positive c/2 by c/2 Hankel minor. Any real weighted presentation has dimension at least c/2 and the quotient achieves it. The predictive dimension is exactly
    c/2 = 1 + (1/2) sum_{e>=3 dividing some d in D} phi(e)
(the conductor 2 is present). This agrees numerically with the reflection-register rank of the [two-modulus theorem](https://github.com/eliottcassidy2000/each-problem/commit/4e318e070d980b0508a6ed4b21aab1b642e4a227), but the observation spaces differ. Two speeds have primitive D={1}, the projective observation is constant and dimension 1.

The Hamilton count H is invariant under global converse (reverse every path), so this gives an exact HMM upper bound c/2 for H-only, not an H-only lower bound. An unlabeled tournament class without identifying the converse need not be invariant under reflection, whereas the unlabeled class up to converse is. There can be additional lumping for those coarser observers; the carry proof uses named frequency triples. No LRC bound follows.

## Finite exact controls

214,200 rational samples on grids with denominator 23*17*2^K for a,b=1..10, K=1..6, num=23i+1; tested that projective word key determines a unique full word modulo global complement. This is the equivalent exact Python code (all computed bit extraction is integer):
~~~python
n=0
for a in range(1,11):
    for b in range(1,11):
        for k in range(1,7):
            P=2**k;den=23*17*P;m={}
            for i in range(17*P):
                num=23*i+1
                W=tuple(tuple(2*((d*num*(2**j))%den)//den for d in (a,b,a+b)) for j in range(k))
                rev=tuple(tuple(1-x for x in row) for row in W)
                proj=tuple(tuple(x^row[0] for x in row) for row in W)
                canon=min(W,rev)
                assert proj not in m or m[proj]==canon
                m[proj]=canon
                n+=1
assert n==214200
~~~

Source bridges:
- [Physical carry fingerprint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S161.md): keep the carry on both sides of the boundary.
- [Parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md): local phase bits alone can lose a shared mode.
- [Primary decomposition law](https://github.com/eliottcassidy2000/each-problem/commit/bf570381d9de2a491a1cbbde349c028d89dddfad): distinguishes constant module channels and internal information.
- [Archive odd/even landscape failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec): quotient hypotheses need explicit verification.
