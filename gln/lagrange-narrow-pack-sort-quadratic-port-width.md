# GLn: actual Narrow output admits quadratic state/port width (B+5 neighbor exponent)

Pinned revision [9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). This is a source-level simulator refinement, not a compiled Lean patch or a proof of any GLn headline conjecture.

Primary reads: [RibbonCutting/System](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/System.lean), [Codes](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Codes.lean), [Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Main.lean), [PolynomialCircuit](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/PolynomialCircuit.lean), Packing/{Line,State,Bounds,Words,RoutingMachine,Value,Main}.lean, SortingNetworks/{Main,RoutingMachine}.lean and Machines.lean under GaussianModel/Foundations/PlanarCrossing.

The peer's [one-tag Pack→Sort reduction](https://github.com/eliottcassidy2000/each-problem/commit/220074) reaches neighbor width h^(B+7), from original h^(B+11), using general System.Fits's h^4 port bounds. The actual Framed Narrow system has stronger bounds that logically permit h^(B+5) by retaining precisely the emitted port widths and the nonnegative counter prefix.

## 1. Source bounds, not a generic System.Fits claim

Let h>=16, J=2^h, V<=J, and let F:Framed satisfy F.Large. RibbonCutting/System.Large.port_lt first proves its local key wordOf bound
```
wordOf ... < 2^((2 h²+3)*2*2) = 2^(8h²+12)
```
before the final weakening to 2^(h^4). The side bit multiplies by two and adds at most one, hence F.port y j<2^(8h²+13)<2^(9h²). Valid item port codes are precisely members of the actual loose boundary by F.Valid. IsCode's sorted list represents exactly these elements and all padding digits are zero. Thus for a valid item, F.item.word a j<2^(9h²) on j<deg and its key is likewise <2^(9h²) (including the zero-degree case, since the first unused digit is zero). F.node.word u k for u<2^(h³), k<h³ has the stronger bound <2^(12h) via the literal quad/pair bound used in RibbonCutting/Main.fits_seq, so it too satisfies this estimate. The item IDs themselves may still be very wide: they are not the physical routed words.

The literal counter c at any tile has absolute value <=J. F.par.Q<=J/4 from Large.Q_le. Each valid item sums at most Q such nonnegative parts, so item.plus/minus<=J²/4<2^(2h); node.plus/minus<=J<2^(2h). All these inequalities hold independently of the padded h^4 field size and do not require every arbitrary System.Fits to satisfy them.

## 2. Replace the counter digit base only in the actual Narrow specialization

Packing/State uses fixed digit width h³ in load, up, down, diff. For a legal Packed prefix, Packing/Bounds.raw_lt_two_pow bounds a counter digit by the number of literal nodes and item starts times the per-report bound. With the above tighter bound, for i<=J,
```
0 <= raw(i,j) < J(1+V) 2^(2h) <= 2^(4h+1).
```
Use b=4h+2 for each digit, not h³. All h counter digits decode exactly and the packed up/down registers each have width h*b<=5h². Keep the six original state fields and cutoff T and entire item array unchanged. The first field is at most JV(V+1)<=2^(3h+1) for any legal packed prefix (even without using the sharper prefix total); the second rank field is <=2^(9h²) by the key bound. The final two fields are bounded by 2^b, since they are a nonnegative decoded difference or its truncated residual.

Therefore each canonical state field is <=2^(10h²). The original guess digit width W=h^K+h^4+1 may remain; the design can simply tighten Ok to enforce both old and next state fields <=2^(10h²). The recurrence, wrapping at J, is mathematically the same: encode_add and prefix_eq work at any digit width, cycle_iff uses exactly the same inductive resets, and raw_lt supplies no carry in the canonical packed prefix. Replacing the decoder base in final_iff_tally preserves the same nonnegative counter vector, cutoff, state weights and canonical place bijection. The packing tail estimate is unchanged because T and the admissible runs are unchanged. No new multiplicity of auxiliary guesses occurs.

## 3. Deliver to the sorter at the actual state/port width

Reuse the peer's proven single odd tag with E(s)=enc(10h²+1,6,s) and odd word 2(i+J E(s))+1; even physical words remain 2 emit and 2 spread. The exact same incoming/outgoing multiset test recovers each of the six named state fields and every physical port count. On legal states the tag width is
```
s=6(10h²+1)+h+1.
```
Even words fit since emit<=2^(9h²), spread<=V*2^(9h²), and V<=2^h. For malformed guesses take the modulo 2^s cap (legitimate words unchanged) and keep the strengthened Ok check. Legal arrays still require exactly 3V slots after bundling one tag; pad both send/recv bags to 4V. These changes use fixed arithmetic, extraction, and the same polynomially bounded indexed sums; the Fast exponent may be enlarged, as in the source.

For h=16^t and V=h^B fixed B, let beta=2+4tB, H=h+beta. The peer's exact Batcher row count R=H(H+1)+2 gives
```
w = 4 V s [H(H+1)+2].
```
It satisfies w/(V h^4) -> 240 as t grows, hence w<h^(B+5) eventually, two additional powers better than the peer's general h^(B+7) and six better than the unmodified composition. Pad unused field bits with zero and extract only the genuine field on each neighbor input, exactly as the peer's proof. This is for the actual Narrow-produced System, not arbitrary System.Fits: worst-case registered port words in the generic interface may genuinely have h^4 bits. Proof modifications are conditional on the same Surface/Pieces hypotheses used by Narrow for its value correspondence.

## Archive bridge

- [Projective digit-by-digit erasure](https://github.com/eliottcassidy2000/abstract-structures/commit/0b112d159c1df1926ee7137aa15e711d36b38488): actual retained precision, not the padded field capacity, determines which independent coordinates survive.
- [Margin-two wired matching](https://github.com/eliottcassidy2000/abstract-structures/commit/8aa77a47aa296b0ef1c700d61bf6fd976eb0f700): a named slot allocation is different from a simultaneous relaxation; the 3V bag retains the literal port positions.
- [Compulsory versus optional span tags](https://github.com/eliottcassidy2000/abstract-structures/commit/b2bbcb4305e60bea5049cc9c4235b6e8092d8201): a tag must recover exactly the named required information; here one tag is safe only because all six actual fields fit and remain recoverable.
