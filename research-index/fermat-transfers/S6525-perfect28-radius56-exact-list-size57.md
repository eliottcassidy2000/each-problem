# Radius 56 list decoding has the exact worst-case size 57

Chronological transfer S6525. [Pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/perfect28_moore_center_distances_20261201/README.md).

Source: in a hypothetical degree57 Moore graph, E(S)=A1_S for |S|=28 has exact minimum Hamming distance112, so radius55 uniquely decodes. At the very next radius, **the maximum possible list has exactly57 codewords**.

For a received binary vector y, any two codewords at distance≤56 from y must be exactly distance112 apart, by code minimum and triangle inequality. Their error supports (E(S) XOR y) are disjoint and each has size56. Thus there can be at most floor(3250/56)=58 candidates. If there were58, the XOR of all their error supports is the indicator of 3248 sites. Since 58 is even, this is also the XOR of 58 image codewords, in the image D of A. The all-ones vector belongs to D (A1=1 because d odd). Complementing gives a word of weight2 in D, contradicting its minimum distance57 from the source's minimum-shell theorem. Therefore ≤57.

Attainment is explicit conditional on the graph: fix any vertex z and a 27-center set U disjoint from N(z), possible because n−57>27. Receive y=E(U) XOR e_z. For every a∈N(z), E(U∪{a})=E(U) XOR 1_{N(a)} has Hamming distance exactly56 to y because z∈N(a) and |N(a)|=57. The 57 candidate sets are distinct and their codewords injective by the distance bound. This is the exact worst-case list size after the first 56 corruptions, complementing the noiseless 29-center collision list. It uses the binary image's minimum shell and all-ones word, not just general Hamming packing; no algorithmic nearest search or degree57 existence is inferred.
