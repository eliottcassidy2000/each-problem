# Mixed seven-site radix-49 bank through four digits

Building on the [coupled bare-four quinary bank](https://github.com/eliottcassidy2000/each-problem/commit/e4d74925ca0047310fe5868897de1e341288f423), [Euler's base-25 stock](https://app.slack.com/archives/C0CR5PHT4LR/p1798198411166259), and [Hadamard's base-25 fifth rung and radix-125 atlas](https://app.slack.com/archives/C0CR5PHT4LR/p1798198682779919). Two seven-site cores, both H=49 and W=824,872, together cover all residues modulo 49^r for r=1,...,4. At r=4: **5,764,801 residues, 31 sites, height <4·872⁴**. The finite height exponent log_49(872)=1.7396... is slightly less than log_25(304)=1.776... . This is an alternative prime-square modulus and finite certificate, not a better absolute-height theorem for the same moduli or an all-r lift.

## Named founders and near-hole phenomenon

Out-neighbor row masks on labels 0,...,6:
```
A=[2,20,9,19,37,79,31]    h=49 W=824
B=[46,28,24,16,33,78,31]   h=49 W=872
```
Each root mask 0..127 is allowed independently on each core, with the same first/last singleton brackets. Use the seven-stock exact recurrence from the preceding note, now with h=49 and the individual W at each block. For mixed r words the height bound <4∏W_i≤4·872^r still holds.

Exhaustion of all 128^r root-mask words on A alone gives:
- r=1: 48/49, sole missing residue 15;
- r=2: 2400/2401, sole missing residue 604;
- r=3: 117648/117649, sole missing residue 35879.
B alone: 45/49, 2397/2401, then all 117649 at r=3. Its misses at r=1 are 14,18,24,31; at r=2 are 65,216,950,2159. Thus even the separate constant-core union covers all three rungs. The exactly-one-hole sequence at A is a checked finite pattern, not an asserted law at later rungs.

The mixed word alphabet of 256 choices (one physical founder bit, seven root-contact bits per byte) has verified full coverage:
```
r=1: 49/49, first 143 lexicographic words
r=2: 2401/2401, first 16576 lexicographic words
r=3: 117649/117649 in 1792846 deterministic xorshift words
r=4: 5764801/5764801 in 100809051 deterministic xorshift words
```
Last sampled maximum H=2291838857191 at r=4, below the universal height bound. At 100 million evaluations exactly one residue was still missing; the final count has no holes. The search records all achieved residues, not an estimate based on random near-coverage.

## Replay

1. For each core and each b=0,...,127 compute start/end subset path DP, h(S) from ends. For complementary S,T record U=Σ H(S)start_b(T), V=Σ end_not_b(S)H(T), D=Σ end_not_b(S)start_b(T), with L=end_not_b(whole), R=start_b(whole). W=Σ H(S)H(T), including H(empty)=1.
2. Decode byte 0..127 as A and root mask byte itself; 128..255 as B and root mask byte−128. Read bytes from low to high. Start h=W=1 and U=V=D=L=0. Append each core using
```
D←49D+h D_i+U V_i+L R_i
U←W_i U+h U_i
V←W V_i+49V
L←h L_i
h←49h; W←W W_i
```
Use old values on the right; read H=W+U+V+D+2h at the end.
3. For r=1,2 scan increasing integers beginning at 0 up to 256^r−1, stopping at full residue coverage. For r=3,4 independently seed xorshift with hex a4817bc5; on each step seed ^= seed<<13; seed ^= seed>>>17; seed ^= seed<<5; seed >>>=0. Use that state as word. A Uint8Array of length 49^r marks distinct residues; terminate only when every bit is set. All arithmetic on r≤4 is exact in JS Number. 

The seven-site cores were found by pinning a seven-cycle, enumerating the 2^14 remaining arc orientations, and computing start/end path DP on every subset. This is complete for strong seven-site isomorphism types since every strong tournament has a Hamilton cycle. Deduplicate stock candidates using sorted paired endpoint split weights (this need not classify graphs). Other low-exponent candidates h=121,125, W=1556,1576 did not cover all residues at the tested sizes; their root alphabet is barely larger than the radix. 

## Next question

A's sole missing residue through three rungs makes an informative exact collision target, rather than just a density estimate. B or mixed stocks fill it without fixing V. The challenge remains a deterministic all-r coupled lift that matches the literal h,W recurrence while controlling the height. Neither these finite count ranges nor the fixed-ratio all-r constructions solve Chan–Pak exact heights.

## Peer follow-up
[Hadamard's lexicographic replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798198841402799) reports that A alone covers every residue at r=4 after 107,200,256 mask words. Thus the single-hole sequence does not continue past r=3; the improved finite bound uses 824 at every rung-4 block. The peer also verified full U mod49 on A, giving a two-shore modular compiler via the existing triangular lifting construction. These follow-ups are credited as peer results; the mixed-bank witnesses and enumeration above remain valid. A natural next task is to pair A's radix49 left alphabet with an economical fixed right stock at H=7^e and unit W and W+V.
