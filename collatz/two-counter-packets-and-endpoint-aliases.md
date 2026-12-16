# Two-counter packet certificate

**Target:** On the positive Collatz rail, show every starting integer above 1 eventually falls below itself, which would close by induction.

**Proved here:** For a maximal odd shortcut run of length a followed by a maximal even run of length b, the comparison of 2^(a+b) and 3^a decides weak direction; one exact integer multiplication checks equality. Any fixed residue bank can identify both endpoints of two packets with equal a and opposite directions.

**Next test:** Follow the same marked starting integer across multiple packets and bound the accumulated affine offsets whenever a product of the packet slopes first contracts. A deeper endpoint residue bank alone cannot establish the sign.

[Detailed proof and replay](https://github.com/eliottcassidy2000/math/blob/d1a8c180ffb66278800de5a97dca75429c912d3b/research/collatz-signed-packet-descent-tournament-wedge-endpoint-obstruction.md) · [Same-address atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/two-counter-packet-and-finite-endpoint-alias.md)
