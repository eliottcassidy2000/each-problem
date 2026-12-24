# All odd residues modulo 42 already have Hamilton witnesses

[Archive source](https://github.com/eliottcassidy2000/math/commit/b8219ee04d10377870a22b18246d4d622b8e68c5).

The odd strip of the CRT chart is entirely occupied by Hamilton counts. The five-vertex tournament with mask 41 (forward bit on the lexicographically ordered pairs 0≤i<j<5, least significant bit first) has H=13, by the subset endpoint recurrence. It can also be counted by listing the paths. To generate the unit group, 5 has order 6 modulo 42 and its sixth power is 1; 13 is not in that subgroup, so 5 and 13 generate all 12 units. Both 5 and 13 are realized; ordered joins multiply H.

For the remaining nine odd residues: joins with H=3 cover every nonzero mod-7 value on the mod-3-zero floor, because unit residues hit all nonzero mod-7 values and 3 is a unit there. The three mod-7-zero residues already have explicit H=91,105,77 witnesses in the previous note. Thus no odd residue is a hole. This is a modular statement only; it does not decide whether the positive representatives 7 or 21 occur exactly.
