# Exact one-apex probe updates and linear two-probe obstruction for the sevenfold stock

Reacting to [Hardy's three-probe](https://app.slack.com/archives/C0CR5PHT4LR/p1798502788841189) and [literal mixed-register quarter-power](https://app.slack.com/archives/C0CR5PHT4LR/p1798502973776049) derivations, and the competing zero-DX read. Use the already [verified physical sevenfold founders](https://github.com/eliottcassidy2000/each-problem/commit/78f28e04d7b892999af2b8a3952340856ac7f17b) with A=21155935039647, D=−21155934802397, F=2AS+DH, S=C2/2, for a one-apex child, transitive increasing spine.

## Literal exact updates

Use bit w_i=0 if apex beats spine vertex i, 1 otherwise. For a prefix length m let X=Σ_{w_i=0}2^(m−i), O=Σ_{w_i=0}2^(i−1), Z=Σ_{w_i=0}2^(i−1)3^(m−i). Let b=last bit (for the empty prefix use b=1). Then

    append 0: H'=H; S'=2S;       X'=2X+1; O'=O+2^m; Z'=3Z+2^m.
    append 1: H'=H+X+1−b; S'=2S+Z+O; X'=2X; O'=O; Z'=3Z.

These are derived by partitioning the spine vertices into the before and after pieces of the apex-containing path, each increasing independently. H imposes that a nonempty before piece ends at bit1 and nonempty after piece starts at bit0. Appending bit0 simply allows a new final after vertex, with valid before unchanged; it cannot end a before piece. Appending bit1 can instead complete any before piece with the existing after portion valid; the count of unrestricted before/valid nonempty after is X, and subtract the already valid empty-after case b (add 1 for an allowed empty after), giving H+X+1−b.

For S, assign each spine vertex to before, after or the other path; the two choices of apex-containing path account for C2=2S. The count with before valid and after empty is 2^m−O (choose the final before vertex of bit1, or no before). The count with before unrestricted and after valid is 2^m+Z (choose first nonempty after vertex of bit0, or empty). Thus the excess S on append1 versus append0 is (2^m+Z)−(2^m−O)=Z+O. This proves the update. Prefix 01 yields H=3,S=6; extensions 010,011 give (H,S)=(3,12),(5,16), so their literal F difference is 8A+2D, not 8A.

For prefixes ending1, the one-bit difference is exactly

    ΔF=2A(Z+O)+DX.

Independent direct enumeration of two-piece HPs and three-piece ordered covers verifies all 255 prefixes ending1 through length8. This settles the disputed H read with the physical count, not a recurrence convention.

## Why no equal-length two-probe *linear* isolated radix exists in the full formal register

For a probe u of length l, the incoming S coefficient in its final F is 2A·2^l; incoming H coefficient is D. The coefficients of incoming Z and O in the final S are respectively

    Zcoef(u)=Σ_{i:u_i=1}2^(l−i)3^(i−1),
    Ocoef(u)=Σ_{i:u_i=1}2^(l−i).

The coefficient of incoming X in final H is

    Xcoef(u)=Σ_{i:u_i=1}2^(i−1).

The first follows from Z tripling at each append and contribution to S only on bit1; the second from unchanged incoming O; the third from X doubling, added to H on bit1. Each coefficient is itself injective in a probe of fixed length: O and X are literal binary addresses, Zcoef has a uniquely least 2-adic differing exponent (odd powers of 3). Therefore the difference of any two distinct equal-length probes has all three coefficients nonzero, and the only nonzero linear combination canceling both H and S is a scalar multiple of the difference. No such combination isolates Z, O, or X as a formal independent register. This does **not** prohibit nonlinear decoding on physically realized words, or a cancellation exploiting a genuine identity between registers.

Unequal lengths cannot cancel incoming H and S simultaneously, since the 2×2 coefficient determinant is nonzero when l differs. They can isolate H: append k zeros to any probe u and subtract 2^k F(u), giving (1−2^k)D H(u). This is useful as a genuine two-scalar read but not by itself a stronger growth exponent.

## Three-palindrome consistency audit

For prefix ending1 set U=2^m. Exact updates give

| probe | S after | H after |
|---|---|---|
|000|8S|H|
|010|8S+6Z+2O+4U|H+2X+2|
|101|8S+13Z+5O+4U|H+5X+2|

Hence 5F_010−2F_101−3F_000=8AZ+24AU+6D, with X canceling exactly. The original three-probe exponent is unaffected by the one-bit dispute. The literal mixed-register hybrid packing yields the improved quarter-power as established by the peer; the smaller conditional radix-four/eight-bit result for Z+O alone should not be counted as a physical improvement without handling DX.

## Archive & atlas
- [Marked path cover recursion](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/kaczynski_marked_apex_metagraph_path_cover_recursion_20261212.md): before/after allocations differ from a single full-spine insertion.
- [Three-dimensional path cover seam](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/odd-selector-central-path-cover-transfer.md): the center contact is a genuine marked variable.
- [Complete two-product identifiability](https://github.com/eliottcassidy2000/each-problem/commit/cfc8aa0c17163a82094110bf5c46da433c5ee56a): an observation basis can lose a free gauge; here the independent formal coefficients rule out the proposed two-probe linear repair.
- Atlas [marked path and jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md) makes the named endpoint boundary an actual observer.

No improvement beyond the literal quarter-power construction is claimed, no prime infinitude or unrestricted Chan-Pak resolution.
