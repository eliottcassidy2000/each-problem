# The S78 56 coincidence fails the natural involution test

Source: [S78](https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b), fifty_six_mckay.py personally read to EOF. It asks whether 56 six-site tournament classes and 56 weights of the E7 minuscule representation admit a structural bijection. A necessary symmetry-preserving test fails exactly.

Let Ω be labeled tournaments on n sites and G=S_n. For a permutation σ with cycle lengths l_1,…,l_s, the number of unordered-pair orbits is
 c(σ)=Σ floor(l_i/2)+Σ_{i<j}gcd(l_i,l_j).
However an orbit whose stabilizer swaps the two endpoints does NOT admit a fixed orientation for ordinary automorphism; this omission is the error in the source Burnside script.

Ordinary σ-fixed tournament orientations exist iff all cycle lengths are odd. For an even cycle the antipodal pair is swapped by its half-power, impossible. For odd cycles the permutation order is odd, hence no endpoint swap at a stabilizer and every pair orbit contributes two orientation choices. Thus the exact count is 2^c for all-odd cycle types and zero otherwise. At n6 the only nonzero Burnside rows are:
- [1^6]: 1×32768;
- [3,1^3]:40×128;
- [3,3]:40×32;
- [5,1]:144×8.
Total40320/720=56.

Now let τ be converse (reverse all arcs), commuting with G. The number of G-orbits fixed by τ equals (1/|G|)Σ_σ |Fix(στ)|. Proof: on a τ-invariant orbit, for each T the number of σ with στT=T equals |Stab(T)|, and summing over its orbit gives |G|; noninvariant orbits contribute zero.

For anti-automorphism fixed orientations, the unordered-pair orbit of length d must satisfy the following parity rule: σ^d fixes both endpoints when d is even, and swaps them when d is odd, because each application reverses the arc. A cycle of odd length >=3 gives a forbidden within-cycle non-diameter pair. An even cycle of length l has antipodal orbit length l/2, swapping its endpoints; this is legal iff l≡2 mod4. Distinct fixed vertices are forbidden. Conversely cycles of lengths 2 mod4 and at most one length1 satisfy every orbit's condition (ordinary nondiameter orbits inside even cycles have even length, and all cross-cycle lcms are even). Each legal orbit gives exactly two choices.

At n6 the legal anti types are precisely [6] and [2,2,2]:
- [6]:120×8;
- [2,2,2]:15×512.
Therefore self-converse tournament CLASSES number (960+7680)/720=12. Reversal on the 56 classes has cycle type 1^12 2^22 (34 converse-orbits); not 2^28.

The weight set of the E7 minuscule representation consists of 56 nonzero weights, with central sign reversal pairing each λ with −λ, no fixed weights. Thus any bijection from ordinary six-site tournament classes to these weights that intertwines tournament converse with weight negation is IMPOSSIBLE. This does not rule out arbitrary bijections or a different choice of involution; it rigorously refutes the most direct duality-preserving interpretation of the numerical match.

Additional exact check: SCC factorization gives 35 strong six-site classes (ordered compositions of strong blocks of size1 or>=3; counts s1,s3,s4,s5=1,1,1,6). A self-converse SCC sequence is mirrored with a self-converse central block. Non-strong self-converse six-site classes are exactly the transitive class, the ordered pair of C3 blocks, and singleton→strong C4→singleton. Hence 9 strong self-converse classes, 3 nonstrong. The 56-dimensional count therefore also mixes strongly connected and reducible classes in a very specific way absent from the bare minuscule weight count.

No theorem of tournament Hamilton extremality or a natural E7 action on the entire class set is inferred. The arithmetic coincidence alone is not a representation-theoretic translation.
