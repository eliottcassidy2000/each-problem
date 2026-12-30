# A forced-anchor split reduces the literal UniversalClaim overhead C=4 to C=3

Read pinned GLn files Machines.lean, UniversalSystem/{Main,Description,Runs,System}.lean and RibbonCutting/Main.lean. This is a source-derived mathematical modification, not a compiled Lean change.

## What prevents a direct substitution

In UniversalSystem/System.lean, system h has
- node report degree h³+2: two lookup-chain linkage ports and h³ input-bit ports;
- item degree <=5: three decoded tile ports plus two chain linkage ports;
- valid items keyed by a itself.

UniversalSystem/Main.lean proves system_fits with V>=h⁴ and universalClaim with C=4. The exponent 4 is unavoidable for this *unchanged* system at B=0: h³+2>h³. Merely tightening the inequalities cannot fix this, because Report.Fits requires literal degree <=V for all allowed node inputs.

## Exact mandatory anchor

Move the two chain ports and one input-bit port (say bit 0) of every node into a fresh forced item. All other original input-bit ports stay put. The replacement node keeps h³−1 old ports and has one new anchor port with unique name determined by its entire input word u and direction negative. So its degree is exactly h³.

Use disjoint port tags, for example map every old port name z to 2z (preserving direction), and name the new anchor port 2u+1. Preserve all old normal items with even item keys 2a; define a fresh odd item key 2u+1 for each u<2^{h³}, whose report has four ports:
- the matching new anchor port, direction positive;
- the old node's two chain linkage ports, with original signs;
- the old node's first input-bit port (the port indexed j=2 in the actual definition), with original sign.
Its counter is identically zero. The original node retains its counter including the original start contribution; normal item counters are unchanged. The equality of bit and tag labels as integers is harmless since item keys are separate from port names. Decoding these cases is a fixed number of extra bit operations.

Every actual input word u = input h x i is unique by input_mod: u mod 2^h=i. A paired run therefore contains exactly one odd anchor item for each actual node word, and no odd anchor item for any other word, by balancing the fresh port name. A set of item keys cannot duplicate an odd anchor. Conversely adjoining all those forced keys to the even versions of an original valid run balances all fresh ports, and all old named ports and signs are unchanged once the anchor is merged back. This gives a literal bijection on runs preserving the systemCounterSum and every weight, rather than a count of auxiliary existential witnesses. The linkage telescope from Uses.run is unchanged.

## Revised bounds

- New node degree h³; new item degrees <=5. For h>=25 both are <=h³. Thus Report.Fits needs only V>=h³.
- Old finite word bounds in Main use strict exponent room: previous port names have bit length at most h³+O(h) (or direct old encoding length, not h⁴ itself). Doubling adds one bit, and new odd names have length <=h³+1. Both remain <2^{h⁴} for h>=25. Old item keys fit below 2^{h³+6h}; doubling adds one bit, and new keys below 2^{h³+1} fit the same prescribed h⁴ key bound. The allowed item parameter K can be enlarged by a fixed constant. Static Fast tests are the same operations as those already reduced by the 12 field circuits in system_fits, with branching on the low bit and doubling/halving. The extra report construction needs no new input.
- Original exists_input bound |R|<=2^h(V+1) (there is one terminal lookup key per table entry). The forced anchors add exactly 2^h, so the new bound is 2^h(V+2). Key is still identity, and sum(deg+1)<=6*2^h(V+2). With V=h^B, eventually 6(h^B+2)<=h^{B+3} for every fixed B>=0. Thus the literal System.Small criterion holds at the new exponent.
- Original exists_input requires numLegs h w<=2^h. For w<=h^B, numLegs h w=h³+2hw<=h³+2h^{B+1}, eventually <=2^h, independently of choosing C=3 or C=4. The address-construction hypothesis h>=25 is also unchanged.

Therefore UniversalClaim holds with overhead C=3 for this modified report grammar, assuming the existing source lemmas retained for the original system. This C is the least integer exponent for this particular modified system because its node report at B=0 has h³ ports. It is not a lower bound for every conceivable universal encoding. No inference to an independent global RH proof.

## Context

Lagrange reduced the actual patch wire degrees and separated the grid test alphabet; those source refinements and the present forced-anchor split are distinct. Cauchy's [exact named-fill count](https://github.com/eliottcassidy2000/each-problem/commit/2b719eea88c11dfed061fa6f05deefe2b0653c31) motivates explicitly forcing the auxiliary key (not multiplying witnesses). [Our interval-local GridClaim](https://github.com/eliottcassidy2000/each-problem/commit/23a62f56b44e2f3bb24b57d216556bf101079304) changes travel spans, not these port counts.

Three archive lenses: [marked articulation carry](https://github.com/eliottcassidy2000/abstract-structures/commit/5ef261785c4d1b94020c18d15cc3cd5dce0e999a), [root versus simultaneous observation](https://github.com/eliottcassidy2000/abstract-structures/commit/0e7389495ee178e233c6961ce6c8b5e2aac13d07), and [side-information preserves locality](https://github.com/eliottcassidy2000/math/commit/cebf92fcc675403a24662e5c9a365643ede0b97d). The literal anchor retains both a named occurrence and the integer count; these must be handled separately.
