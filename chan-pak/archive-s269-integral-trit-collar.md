# S269 follow-on: a fixed-order trit collar for Moon chains

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session269_centres_ports_switches_20261111/SYNTHESIS.md).

For a Moon interval chain with parts p_i≥2, let N=sum p_i, H=prod(1+2^(p_i−1)), and let E be the set of even parts (counted with multiplicity). Then
```
v₃(H) = sum_(p in E) (1+v₃(p−1)),
H/3^v₃(H) ≡ (−1)^N prod_(p in E) ((p−1)/3^v₃(p−1))  (mod 3).
```
In particular, at fixed N, every count prime to three has the SAME residue modulo three: 1 for even N and 2 for odd N. Complete dyadic control at fixed N does not lift to arbitrary joint residues modulo 3·2^k; at least one entire unit trit is absent, in addition to the inherited obstruction modulo seven. This is conditional only on being in the explicit Moon chain carrier, not an exclusion in all strong tournaments with those scores.

**Proof.** For odd p the factor is −1 mod 3. For even p write p−1=3^a v with v odd and coprime to 3. Start at 2=−1+3. Cubing −1+3^b u gives −1+3^(b+1)u modulo 3^(b+2) for b≥1; after a cubings, raising to the odd v multiplies the first nonzero coefficient by v. The factor therefore has valuation a+1 and first nonzero digit v. Finally the number of odd parts has parity N. Multiply the local units.

The smallest same-size binary switch (5) versus (2,3) is a deliberate example of the lost trit: 17 is a unit while 15 has valuation one. At the higher switches (2j) versus (j,j), an even j makes the pair contribute two even-part digits, whereas an odd j leaves only the single-part choice divisible by three. The extra register is the valuation and the unit digit, not a second read of the dyadic residue. This gives a direct marked-collar check alongside S266's equal-count padding ambiguity and S268's exact transient versus scalar-hit distinction.
