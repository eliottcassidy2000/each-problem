# Transfers 770–772: a dyadic carry collision and its exact radix-dilation repair

For a cyclic binary period \(w\) of length \(p\), put \(C_l=\#\{i:w_i=0,\ w_{i+l}=1\}\) (cyclic indices) and \(R=C_1\). The [peer's periodic carry formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798252678374089) for the Chan–Pak two-contact prefix is
\[
 \kappa(w)=R-\sum_{l\ge1}2^{-l-1}C_l .
\]
This scalar may lose the whole adjacent-transition count. Nevertheless one physical rescaling recovers the entire two-point record, including \(R\).

**Collisions and first examples.** Use the width-\(p\) binary expansion with leading zeros, and represent its 1-sites by a mask. The exact integer read is
\[
 2(2^p-1)\kappa=2(2^p-1)R-\sum_{l=1}^{p-1}2^{p-l}C_l.
\]
The first equal scalar with *different* lag profiles occurs at \(p=12\), masks \(1,199\). Their common numerator is 4096, while \(R=1,2\). The first lag-profile collision with \(R\) also preserved occurs at \(p=15\), masks \(1315,2235\) (numerator 133568 and \(R=4\)). These minimality statements are exhaustive over labeled binary words: for each \(p=2,\ldots,15\), store the first complete lag tuple at the integer key, separately at the key with \(R\) attached; compare repeats. For each \(l\) use the count of bits in the mask outside its \(l\)-fold cyclic rotate. The symmetry \(C_l=C_{p-l}\) makes the rotation direction immaterial. These examples are about the carry, not equality of all prefix states.

**Replay by a single block lift.** Replace every original letter by \(b\) equal copies, giving \(w^{[b]}\) and put \(M=2^b\). The number of runs is unchanged and
\[
 C'_{bl+s}=(b-s)C_l+sC_{l+1}\qquad(0\le s<b).
\]
Indeed a starting position in a copy-block either stays at lag \(l\) in the coarse cyclic word or crosses to lag \(l+1\). In the discounted sum this gives
\[
 R-\kappa(w^{[b]})=\frac{(M-1)^2}{M}\sum_{l\ge1}M^{-l}C_l,
\]
since the two phase sums combine to \(M+M^{-1}-2\). Summing the geometric repeats and using \(C_l=C_{p-l}\), \(C_0=C_p=0\), now yields the exact integer
\[
 \frac{M^p-1}{M-1}\,\kappa(w^{[b]})
   =\sum_{j=0}^{p-1}\bigl(R+C_{j+1}-C_j\bigr)M^j .
\]
The change \(C_{j+1}-C_j\) counts 0→1 transitions at the moving target minus 1→0 transitions there, each filtered by the starting zero and each bounded above by \(R\). Therefore all digits on the right are in \([0,2R]\subset[0,p]\). For \(M>p\) they are literal radix-\(M\) digits, the units digit is \(2R\), and successive differences recover \(C\). The lift width \(b=\lceil\log_2(p+1)\rceil\) works uniformly. The integer replay was independently checked on 5,020 word/lift pairs through \(p=9,b=5\).

**Remaining ambiguity.** Distinct periods with the same two-point law are still indistinguishable at every uniform block lift. For instance the 1-sites \(\{0,1,4,6\}\) and \(\{0,1,3,7\}\) modulo 12 have \(C_l=3\) for \(1\le l<12\) except \(C_6=2\). Their cyclic successive gap multisets differ and the complements have eight sites, so no rotation, reflection or complement identifies them. The [clock/cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) separates fixed-period reads from hidden coordinates; here a block lift restores two-point information but no higher mark. No statement on eventual coverage by the suffix decoder follows.

## Archive transfer receipts

- [770 / S134: self-dual edge–triangle incidence](https://github.com/eliottcassidy2000/math/commit/134a55c4e68a61da8346a41cc1ede465bec17700). At five sites the unsigned incidence \(I\) has \(II^\top=3I_{\rm id}+A(J(5,2))\); two equal/meeting/disjoint edges lie together in 3/1/0 triangles. Its spectrum is \(9,4^{(4)},1^{(5)}\) and \(|\det I|=48\). This is an invertible *linear count*, not the nonlinear indicator of an oriented cycle. The block lift above similarly recovers a precise projected coordinate only.
- [771 / S135: exceptional dimension coincidence](https://github.com/eliottcassidy2000/math/commit/b32257d02ba66ecdb2ea7edce5906e8a687d0cee). The order-five score projection residual \(4/133\) and \(\dim E_7=133\) are not evidence of a theorem relating the objects. Our scalar collisions show explicitly how equal numerical reads can arise from different named data.
- [772 / S136: Cayley–Dickson and converse](https://github.com/eliottcassidy2000/math/commit/48eecff9281c07b88912011780ba96e7a91960de). Hamilton-count invariance under converse holds at every order by reversing the sequence of each directed Hamilton path. The archive analogue of alternativity does not supply a composition law. Here the lag statistic's reflection symmetry is likewise an exact bijection, but homometric inequivalence persists even after quotienting by it.
