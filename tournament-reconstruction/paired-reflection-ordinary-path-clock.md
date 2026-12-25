# The ordinary path clock on paired reflections

For the self-converse ordered-pair construction, the outer pair p,q has p→B→q for the whole interior B. The flag is ε=0 for p→q and ε=1 for q→p. Let f_B(k) count covers by k labeled path slots, empty slots allowed and every vertex used once. Thus f_B(1)=H(B), and f_empty(k)=1. The exact ordinary, not just reflection-fixed, clock is
\[
 f_{\varepsilon B}(k)=k^2f_B(k)+\varepsilon k\big(f_B(k+1)-f_B(k-1)\big).
\]
For the forward pair each slot containing p starts with it and each slot containing q ends with it; independently choose their slots. For the reversed pair those assignments work except when both select the same empty slot. There are k choices for that slot, leaving f_B(k−1) possibilities. The alternative is an adjacent q,p within one slot (q has no other outgoing arc and p no other incoming arc). Cutting at this pair gives two slots, each potentially empty, giving k f_B(k+1). These cases are exhaustive, including k=1 where f_B(0)=0 for nonempty B.

The innermost pair gives k² regardless of its flag. All later polynomials are integral even polynomials divisible by k². For such f, f(3)−f(1) is divisible by 8 and f(2) by 4. After another extension the new value at 2 is divisible by 16. Consequently every outer flag with at least two interior pairs makes zero change in H modulo 16. If there are at least two pairs then exactly
\[
 H\equiv 1+4\varepsilon_{m-1}\pmod {16},
\]
with indices counted from the outside. Hence even though the marked reflection-fixed multiplicity runs over every odd integer in the peer's construction, ordinary H has only two of the eight odd residues modulo 16 on the whole family.

For nonempty B, the increment at a reversed pair is f_B(2), which is at least 2^{|B|} because every subset and its complement each have a Hamilton path. Thus \(H-1\ge\sum_{j<m}\varepsilon_j4^{m-j}\), with equality for a single nonzero flag (its interior is then transitive). This is a structural restriction of this family, not an obstruction for general tournaments. The operator is the same multiplication-plus-difference clock as the prior odd-polynomial construction, but with flags and an even-polynomial sector.
