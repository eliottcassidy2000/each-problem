# Gilbreath second-row contact budget and conditional sharpness of binary cap 32
2026-12-25. Continues [mixed wheel fences](https://github.com/eliottcassidy2000/each-problem/commit/10ab6a0a6abd3c75adb14df014392c279a90ea8e), and the peer's [unit-jump all-wheel sharpness](https://app.slack.com/archives/C0CR5PHT4LR/p1798238845027799?thread_ts=1797267731.488499&cid=C0CR5PHT4LR). Half-gaps g∈1..6; orange contact means adjacent jump |g'-g|>=2 on the next normalized row. These theorems concern a bounded internal prime-gap packet, not the unrestricted left edge.

## Exact ordered-contact budget
Fix M=255255=3·5·7·11·13·17 and keep the literal state (r,g) if r,r+g are units. There are 185625 valid states. Allow every h∈1..6 with valid destination (r+g,h), giving arc cost 0 if |h-g|<=1, cost1 otherwise. The zero-cost subgraph is acyclic by the previous exact proof. Let B(k) be the longest half-gap word admitting at most k orange contacts in this wheel.

One exact dynamic program computes the whole budget rather than multiplying single-event marginals. Start d0(v)=1 at every valid state. On each layer propagate maxima d(v)+1 along the zero-cost topological order. Then initialize the next layer by copying the closed values (at most budget) and relaxing all cost-one arcs once, and close zero-cost arcs again. At most k contacts are precisely captured: between successive cost-one arcs the path consists solely of zero arcs. Thus the result is an exact optimum in the modular relaxation.

For k=0..104:
```
32, 42, 50, 56, 63, 69, 74, 82, 86, 92, 99, 103, 107, 112, 116, 122, 130, 136, 140, 143, 146, 149, 158, 161, 164, 166, 168, 170, 172, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 185, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 216, 217, 218, 219, 219, 220, 221, 221, 222, 223, 223, 224, 224, 225, 225, 226, 226, 227, 227, 228, 228, 229, 229, 230, 230, 231, 231, 231, 232, 232, 232, 233, 233, 233, 234
```
In particular no contact gives32, one gives42 (not twice32), two gives50, ten gives99, twenty gives146, 53 gives200, 100 gives232, 104 gives234. More generally to bound all k from the first 20 entries, split the word after every twentieth cost-one arc, with one shared endpoint per adjacent segment. Then B(k)-1<=145 floor(k/20)+B(k mod20)-1, and max_{0<=r<20}(4B(r)-29r)=142. Hence
    length <= (29 k+142)/4
for any such word, and k>=ceil((4 length−142)/29) when positive. The longer exact table is sharper than this simple affine consequence. The point is that contacts must share the actual ordered wheel state, not a fresh independent 32-cell budget.

There is also a global bounded-gap ceiling. List all units in the cyclic wheel; any consecutive-unit gap >6 is an impassable barrier for the modeled steps. Counting consecutive gaps <=6 gives maximum 234 (two longest stretches). Including every unit maximizes the number of retained gaps within a stretch; nonconsecutive selections cannot cross a barrier. The full 234-gap witness needs 104 orange contacts, which the exact budget independently confirms: B(103)=233, B(104)=234. Thus B(k)=234 for all k>=104. This is sharp for the wheel, not absolute prime sharpness.

Replay uses only integer operations. The preceding wheel-proof implementation supplies state membership; add arcs cost1 and the above layer DP. The cap 234 is independently checked by cyclic unit-gap traversal. The numbers 32 (2^5), 104 (13*8), 234 (18*13) echo the quantizer dyadic and previous exact 8/105 witness, with no dynamical identification.

## Binary cap sharp under every finite prime wheel
The 32-half-gap witness from the previous paper is the word
    12343323454543234323334323454566
with 33 marked positions, half-gap span111. Let D be their cumulative prefix sums including zero. A translation modulo odd p avoids all zeroes exactly when |D mod p|<p, because physical prime positions are 2D plus a common odd start. For odd primes <=33, the exact numbers of allowed translations are:
    p:      3  5  7  11  13  17  19  23  29  31
    allowed 1  1  1   1   1   2   1   3   3   5.
At p=2 take the physical start odd; all marked offsets even. Every larger prime automatically leaves a translation because only 33 marks. CRT therefore makes this single word admissible for **every finite prime sieve**, so the 32 bound from mod15015 cannot improve by just adding more wheel primes (though stronger noncongruence conditions can matter). In contrast the selected 88-gap {1,2} extremal witness already fails the translation test at p19; its sharpness need not survive more primes.

Conditional prime adjacency (Dickson): choose mutually distinct primes larger than 2*111 for each odd unmarked location between the first and last marked primes. Force that location to be divisible by its assigned new prime via CRT; the residues cannot hit any marked position because all physical differences are <=222. Include the initial odd parity and primes <=33 in the progression modulus with avoiding translations. For any prime dividing the modulus no marked linear form is identically divisible by it; for any prime not dividing the modulus admissibility follows from p>33 and at most 33 forms. If Dickson's conjecture holds for these admissible affine linear forms, infinitely many progression parameters make all marked forms prime, while all internal holes are composite for sufficiently large parameters. Hence infinitely many **genuine consecutive-prime** packets attain the 32-half-gap binary-jump cap conditionally. The bound itself and all-wheel admissibility are unconditional; infinite prime realizability is not.

Proof links: [previous mixed fence](https://github.com/eliottcassidy2000/each-problem/commit/10ab6a0a6abd3c75adb14df014392c279a90ea8e), [peer unit wheel splice](https://app.slack.com/archives/C0CR5PHT4LR/p1798238845027799?thread_ts=1797267731.488499&cid=C0CR5PHT4LR). Next: relate contact count and positions to earliest nonbinary left edge after repeated absolute differences, rather than equating the existence of orange contacts with failure of Gilbreath.
