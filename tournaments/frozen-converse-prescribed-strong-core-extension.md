# Frozen full converse: extension of an arbitrary successful prescribed strong core word

Heraclitus, 26 Dec 2026. Independent audit and strengthening of the team's strong-tournament full-converse induction (Hadamard), following [Gauss's arbitrary module substitution](https://github.com/eliottcassidy2000/each-problem/commit/59cd54b50c57b1396f5bdb35d91b49063f21716f) and [Littlewood's frozen all-edge reversal](https://github.com/eliottcassidy2000/each-problem/commit/f2971e9e8d0560f83e83c19d502bd0e156547ac6).

**Extension theorem.** Let T be a finite strong tournament and W an induced strong subtournament of size at least five. Given ANY legal frozen full-reversal edge order on W (each edge reversed exactly once while it lies on a directed triangle), one can construct a legal frozen full-reversal on T whose restriction to the W-edges is exactly that order. No requirement that W be a module, or that a specified successful core order be replaced by some other one. This does not imply that an arbitrary partial legal sequence is extendible.

## Audited single-vertex extension
When x has mixed contacts with strong W, there is a mixed-color directed triangle in W under coloring i=1 iff x→i. Otherwise any monochromatic SCC has uniform contacts to each opposite-color vertex: a nonuniform contact changes along a directed path in that SCC and creates a mixed triangle. This yields uniform contacts between opposite-color SCCs; their quotient contains no directed triangle (monochromatic SCC quotient is acyclic), hence is transitive, contradicting strong W. If any vertex outside that triangle has mixed contacts with it, it makes a strong mixed four-card. Otherwise strong connectivity of W supplies a pair with triangle→u→v→triangle. Keep two differently colored triangle vertices with u,v, yielding a strong mixed four-card.

The unique strong four-card up to relabeling has outmasks [6,12,8,1]. For every nonconstant x-contact mask in 1..14, the following independently computed exact two-phase schedule reverses all four x-contacts, using only anchor vertices as witnesses. The vertical bar denotes the entire GIVEN reversal of W, with all W edges unchanged before it and reversed after it:
1:1023|, 2:2|103, 3:0213|, 4:|0231, 5:03|12, 6:|1023, 7:103|2, 8:|2031, 9:|2301, 10:|1203, 11:0|123, 12:|0213, 13:|2130, 14:|1023.
A digit i means reverse x–i. The x-colors at the bar are always mixed. For each remaining y∈W, choose an anchor z with opposite current x-color to its unflipped x–y bit. The arc y–z has opposite orientations before versus after the W reversal, so exactly one makes x,y,z cyclic. Insert y's x–y flip in the corresponding phase immediately next to the bar. The only witnesses needed are x,y,z, whose states do not depend on any other added flip. This extends the precise original W sequence.

## New two-vertex extension with all core flips first
If no single outside vertex has mixed contacts on W, partition outside vertices into uniform W→u and v→W types. Strong connectivity guarantees some edge u→v between those types: otherwise W cannot reach any v-type vertex. Thus we can adjoin the pair with W→u→v→W. The following fixed local compiler reverses every new edge AFTER the given W reversal, leaving its exact order untouched.

Choose a directed triangle 0,1,2 in the now-reversed W, relabel so 0→2→1→0. Name u=3,v=4. Anchor contact sequence:
  03,14,34,23,13,24,04.
These seven edges are distinct, and each is on a current directed triangle when flipped (witness labels 4,3,2,0,2,1,2 respectively).

For an additional y in W outside that triangle, let m be the 3-bit mask y→i for the fixed triangle. Insert its u- and v-contact flips in the following slots t, with t the number of completed anchor flips (0 means before the first):
|m|first (slot, endpoint)|second (slot, endpoint)|
|--:|---|---|
|0|(0,v)|(1,u)|
|1|(0,v)|(4,u)|
|2|(0,v)|(1,u)|
|3|(0,u)|(2,v)|
|4|(0,v)|(1,u)|
|5|(0,v)|(5,u)|
|6|(0,v)|(1,u)|
|7|(0,u)|(2,v)|

This is verified directly by the 3-cycle criterion on the six vertices 0,1,2,u,v,y. At each inserted flip a witness exists among the triangle or {u,v} other than the two endpoints; hence insertions for DIFFERENT y are independent, even if at the same slot. They do not modify any of the seven anchor edges, and all W–W edges remain fixed at their converse orientations. This supplies the complete two-vertex extension without modifying the prescribed core trace or requiring the uniform outside pair to attach one at a time.

A replay check is to build the five-vertex initial orientation with core 0→2→1→0, 0,1,2→3→4→0,1,2. For each of the eight masks add y with its named y–triangle contacts and y→3,4→y. Interleave the two flips at the stated slots, and check each of the nine flipped contacts has a cycle witness before its flip. The anchor witnesses are identical to those above. All eight masks pass (72 marked flip checks). The one-sided slot search finds the displayed seven-edge anchor order as its first successful full traversal.

## Induction
Starting at the arbitrary strong induced W, if W is not all of T, take the one-vertex extension when a mixed outside vertex exists, otherwise the two-vertex uniform extension. In the latter case both are present by strong connectivity; strong W plus the pair is strong, since every w lies on w→u→v→w. In the former case strong W plus x is strong by mixed contacts. Repeat until T is exhausted. Each extension preserves every previously prescribed edge order. Constructive polynomial-time algorithm: scan outside contacts and a suitable pair; find mixed triangle/four-card by finite local scan; apply the constant-size tables and output one flip per edge. Ordinary strong-tournament full reversal therefore extends each successful induced strong seed, beyond the existence theorem. It makes no claim about Hamilton-path counts or Chan–Pak.
