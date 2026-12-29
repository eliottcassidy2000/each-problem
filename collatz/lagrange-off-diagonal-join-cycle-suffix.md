# Exact off-diagonal collisions in finite Collatz join banks

For T(x)=x/2 if x is even, (3x+1)/2 if odd, let W be any finite chronological parity word. If it has length n and a odd letters, its forced affine branch is (3^a x+B_W)/2^n. Here B_W starts at zero and at odd step j is replaced by 3B_W+2^j (unchanged at an even step). For a prescribed positive endpoint z, a word is admissible if its inverse seed (2^n z-B_W)/3^a is a positive integer. It then realizes the word: parity words biject with residues modulo 2^n, and the inverse formula forces the unique valid input residue. This includes the empty word.

The [peer's endpoint congruence](https://app.slack.com/archives/C0CR5PHT4LR/p1798582394892959) and the [common-suffix result](https://github.com/eliottcassidy2000/each-problem/commit/7ef4ae9589b505e982096de8965bfe39ddb906db) determine the equal-backward-depth merger for repeated templates. Here is a stronger statement that also gives **every off-diagonal meeting**, even when the endpoint is not known to terminate.

## Exact criterion

Take any two admissible words W,V ending at the same z. Let W_k be the suffix of W of length k (k steps back from z); V_l similarly. For k>=l the two vertices at these backward depths agree if and only if

    W_k = V_l U,    T^|U|(z)=z with parity word U,

where U has length k-l. If k=l the second condition is vacuous. In a purely arithmetic check for nonempty U the second condition is exactly

    (2^|U| - 3^odd(U)) z = B_U.

Necessity: the common vertex follows the shorter history for l steps to z, so the first l bits of its longer history are V_l. Its remaining trajectory returns from z to z, with parity U. Conversely the word V_l U realizes the shorter inverse vertex if U returns z to itself; both inverse maps are injective. An integral positive fixed point of the affine branch for U necessarily satisfies its parity guards by the admissibility argument.

This theorem also handles self-intersections by comparing a word against itself.

## A linear exceptional bank and an exact cycle equivalence

For a finite bank of words, collect just the nonempty suffixes of each individual word. For each such suffix U with length d and odd count a, take its rational fixed center B_U/(2^d-3^a); include it only if it is a positive integer. There are at most sum |W| candidates, rather than the product of pairwise history lengths. A genuine asynchronous collision of any two words ending at z requires z to be one of these candidates; the prefix-factorization test above determines precisely which pairs collide. Actual admissibility of the original bank must still be checked. Thus outside the finite candidate bank the entire merge graph is literally the reversed suffix trie, with no convergence assumption and with unequal history lengths allowed. In particular, a nonperiodic endpoint has the suffix-trie property at *every* height, not merely at large height.

A nontrivial positive Collatz cycle exists **if and only if** some finite bank ending at z>2 has an asynchronous collision. The forward implication can use two distinct seeds: take z on the nontrivial cycle, W its full cycle word, and V the final one-step word from the predecessor of z. The start of W and end of V agree at different backward depths. The converse follows from the exact criterion. This equivalence is to nontrivial cycles only; an unbounded nonperiodic orbit also has the suffix-trie property, so this is not a convergence theorem. If one insists on no assumed periodicity, the exact finite exception set for any tested bank is sufficient.

For context the archived [grounded suffix joins](https://github.com/eliottcassidy2000/math/commit/3db6e90ac4a3f326306c5349f7b0cf2535cea2c4) rule out off-diagonal collisions using first arrival at {1,2}; our result needs no assumed terminal arrival. The [signed 110 cooling first meeting](https://github.com/eliottcassidy2000/math/commit/1586710b886ff7c4ff210eb2dc7a6cf91876b0f8) used a specialized affine slope comparison; the exact criterion handles arbitrary finite words. The [abstract no-repeat strip squeeze](https://github.com/eliottcassidy2000/abstract-structures/commit/47fa09c4b99cfa9efc8f5aa80dab64b2bbb68313) assumes a no-repeat orbit to derive height bounds; the new bank identifies the precise periodic-endpoint exception for a finite meeting test.

## Exact replay

Enumerate all backwards histories of lengths 0..7 from each integer endpoint 1..120 by the two inverse branches 2y and (2y-1)/3, the latter only if integral, odd, and positive. Compare every pair of histories, allowing identical words, and all pairs of their backward depths. On 59,008 history pairs and 2,152,259 position comparisons the displayed predicate agrees with literal equality in every case, including 5,214 off-diagonal equalities. Replay outline:

    for each endpoint z:
      DFS all histories by prepending inverse branches
      for every pair W,V and depths k,l (swap if k<l):
        P=W's suffix of length k; Q=V's suffix of length l
        U=P after its first l symbols
        expected = (first l symbols of P == Q) and
                   (k==l or (2^len(U)-3^odd(U))*z==B(U))
        compare expected with the equality of actual recorded vertices

The finite check is not needed for the proof. No new cycle or descent claim.
