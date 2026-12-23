# Exact prefix rigidity for synchronizing different fixed-root continuation seeds

Rotation 30 / base 1263. Source [prime-packing inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_packing_inverse_20261116/README.md), §1 and §4. **Priority:** this next archival packet already gave the square-root split inverse for its fixed-root binary family. Pass29's inverse applies also to the crossed-triangle parity term c(z mod2) and produced the new arithmetic witnesses for the second prescribed prime pair; the common low/high splitting method is credited here to the archive.

The source proved that no two literal addresses of one fixed seed share a continuation under its length-band hypothesis. Here the question is whether changing among a finite collection of seeds can create new synchronized digits at later times. An exact cross-seed rigidity theorem says it cannot create new offsets beyond ones that already exist at a finite seed-prefix interface.

## Physical register and exact address

Use the source's additions S (ordinary sink) and N (near-sink beating only the retained root), with H the count, g=H(T-root), E,O the weighted parity coordinates. Initially O=E+g. Read operations b_i=0 for S,1 for N in chronological order; a terminal word of length L>=1 ends in N. Let b_-1=1. The transfer gives

    O_i-E_i = g b_(i-1),
    E_(i+1) = 2 E_i + g(b_(i-1)-b_i).

Thus terminal output is

    E_L = 2^L E + g x,
    x = 2^(L-1)-1 - sum_(i=0)^(L-2) 2^(L-2-i) b_i,

with 0<=x<2^(L-1). The terminal order bit is fixed at 1 and x encodes every other operation in complemented chronological order. The empty word has x=0 and E unchanged. Crucially g is an odd positive integer, by the odd Hamilton-count law.

## Cross-seed synchronization theorem

Take two seeds T_1,T_2 initially O_i=E_i+g, same g (otherwise their complete continuations can never agree), and terminal words w_1,w_2 with L_2>=L_1. Their full continuation registers agree iff there exists a terminal prefix v of w_2 of length m=L_2-L_1 (empty allowed) such that

    continuation(T_2 after v) = continuation(T_1)
    and w_2 = v w_1.

The prefix is unique at a given m. If w_1 is empty this simply says the already-read word is a seed-reaching prefix.

Proof for L_1>=1. Equality of E registers gives

    g(x_2-x_1)=2^L1(E_1-2^m E_2).

Since g is odd, c=(E_1-2^m E_2)/g is an integer, and x_2=2^L1 c+x_1. The address bounds say c>=0 and c<2^(m-1) for m>=1 (for m=0 they force c=0). In the binary expression for x_2 the lowest L_1-1 bits are exactly x_1 and bit L_1-1 is zero. Under complemented chronological encoding that zero makes operation m-1 of w_2 an N, so the first m operations form a terminal prefix with its address c, and the remaining L_1 operations are exactly w_1. The prefix has E'=2^m E_2+g c=E_1. It has O'=E'+g and unchanged g, so full continuations agree. When m=0 equal x gives identical words and equal seed E. Converse follows directly by composing the exact same suffix on identical continuation data. This proof uses the actual address order, not just an abstract interval overlap.

## Finite seed-bank consequence

At any equal continuation, the difference of final Hamilton counts is exactly the original count difference between T_1 and the prefix-extended T_2. Indeed both S and N update H by either zero or 2E, independent of H itself, and the entire E,O,g sequence is matched by the same suffix.

For two fixed positive E registers there are only finitely many possible prefix lengths m with 2^m E_2<=E_1 and at most one address per length. When 2E_2>=g, the prefix bands are disjoint and at most one length can work (including empty). A finite bank of seeds therefore has only finitely many possible synchronized count differences, each arising from a verified finite seed-prefix interface. No new difference can be created by arbitrarily long, different literal address tails once the complete terminal continuations are required to coincide. This sharpens the fixed-source no-stable-digit argument to a fixed finite bank with variable lengths.

It does not forbid constructing new seeds as a function of target, changing roots, adding other arcs, or using coincident scalar H with different continuations. A prefix-compatible seed pair may retain a small nonzero difference at arbitrary heights, as the synchronized seeds from earlier sessions indeed can. What is prohibited is the spontaneous appearance of additional synchronized offsets solely by changing the length and the address once two fixed seed registers are given.

## Synthetic literal transfer check

Enumerate all terminal binary words up to length 8 (including empty) for E_1,E_2 in [1,9] and g in {1,3,5,7}; group by final (E,g), then compare each coincident pair. The exact identity proof implies the low-to-high read prefix condition independently of any tournament realizability of these synthetic integer seeds. For actual source masks the same result applies because their g is odd and the physical transitions give exactly these integer updates. The proof needs no probabilistic assumption on addresses or the terminal count distribution.

Three archive lenses: (1) the 7/23 punctured Hamming–Golay perfect-code charts supply all abstract low digits but no physical synchronized terminal source; (2) the interleaved 721/723/725/727 square has additive H increments 2,4 but nonzero E increments, so it cannot evade the theorem via its scalar square; (3) Leech's absence of norm 2 and coverage of higher even norms is a different existence theorem that would require a continuation-preserving decoder. Cauchy's [S176 exact minimal one-apex continuation states](https://github.com/eliottcassidy2000/each-problem/commit/4c16d34f0052dd3c97cedd73a7e7cbc7c0f43703) distinguishes regular-language modular state reachability; here the equality of integer terminal states is much more rigid. No claimed transfer to global shtuka or Chan–Pak.
