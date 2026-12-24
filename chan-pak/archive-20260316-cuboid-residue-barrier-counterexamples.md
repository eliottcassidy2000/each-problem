# The three odd multiples-of-seven classes all have tournament witnesses

[Archive source](https://github.com/eliottcassidy2000/math/commit/b5b5f63552ceade2a0f34e074b8820fb157d8f6c).

At order seven there are boards with H=91,105,77, giving residues 7,21,35 modulo 42. For a literal reproducible encoding, use masks 272241, 814921, 105997 in that order, with least significant bit first along lexicographically ordered vertex pairs i<j (bit 1 means i→j). Replay by the subset recurrence D({j},j)=1 and D(S,j)=Σ_(i∈S−{j}, i→j) D(S−{j},i); sum over final j on the full vertex set. Therefore the residue floor by itself cannot detect either proposed exact-value hole.

There is also a defect in the archived mod-three mismatch test: in a hypothetical packing expansion truncated after the singleton term, H=1+2a implies H≡a mod 3 exactly when a≡1 mod 3. Thus 7 with a=3 is a mismatch, but 21 with a=10 is a match, and 35 with a=17 is a mismatch. Higher packing terms invalidate inferring a=(H−1)/2 without a separate vanishing argument. The three coordinates remain an exact CRT chart, not a proof of an exact Hamilton-value exclusion.
