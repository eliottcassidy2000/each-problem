# S307: equivariant Hamilton merge and sharp 3-orbit budget

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session307_symmetry_and_collatz_20261113/SYMMETRY_BUDGET.md) obtained a prime-power symmetry budget by majority-concatenation. A simple noncontiguous merge removes the majority loss, and an exact six-site seam prices the first nonuniformity.

## Greedy merging is an injection, even without symmetry

Let P,Q be two directed paths on disjoint vertex sets. Compare their current heads, emit the head that beats the other, and repeat. If one list empties, append the other. An emitted head beats both possible next heads: its own successor by the path condition, and the other list's head by the selection rule. The result is a directed path and preserves each list as a subsequence. For an ordered partition into nonempty blocks B_i, iteratively merge their chosen Hamilton paths. Restriction to each block recovers its entire input list. Thus H(T)≥∏ H(B_i) for arbitrary partitions (where H counts directed spanning paths).

If the partition consists of the vertex orbits of a subgroup G of Aut(T), the block names are individually fixed by G. The head rule is equivariant, hence this injection is a G-map into the free action on spanning paths. Write G_i for the image of G on B_i. Each H(B_i) is divisible by |G_i| and G embeds in ∏G_i. We have the stronger quotient budget
H(T)/|G| ≥ [∏G_i:G] ∏(H(B_i)/|G_i|).
The difference between H(T) and ∏H(B_i) is also a nonnegative multiple of |G|. Correlated actions cost the index in the product of the actual orbit images; this is an integer, not a scalar entropy approximation. Ordinal sums attain the product lower bound.

For a cyclic automorphism of order p^a with m_e orbits of length p^e, use the source's unit-step Hamilton paths inside each orbit to obtain
H(T) ≥ ∏_e [p^e φ(p^e)/2]^(m_e).
In fact for any cyclic odd-order action the same statement holds with q φ(q)/2 for each orbit size q>1. Unlike the earlier majority bound there is no cost for a preceding moving orbit. This does not say the unit-step bound is sharp for every orbit size.

## Complete equality characterization for an order-three action

Let g have order 3 with m triples and any number of fixed vertices. Each moving orbit induces C3. Therefore H≥3^m. Between two C3 orbits write vertices A_i, B_i with g advancing indices mod3. Their internal arcs may advance either +1 or −1 in these coordinates; reverse both labels if needed to make A advance +1. The cross arcs A_i→B_j are determined by a subset S⊂Z/3 of j−i.

If S is empty or full, H on the six vertices is 9. If S is nonconstant, H=45, for either internal orientation on B. This small exact seam has the following explicit replay, covering 2×8 cases:
```python
for t in (1,2):
    h=[]
    for mask in range(8):
        def arc(i,j):
            if i<3 and j<3: return (j-i)%3==1
            if i>=3 and j>=3: return (j-i)%3==t
            if i<3: return bool(mask & (1<<((j-3-i)%3)))
            return not arc(j,i)
        D=[[0]*6 for _ in range(64)]
        for i in range(6): D[1<<i][i]=1
        for s in range(1,64):
            for i in range(6):
                for j in range(6):
                    if not(s>>j&1) and arc(i,j):
                        D[s|1<<j][j]+=D[s][i]
        h.append(sum(D[63]))
    assert h==[9,45,45,45,45,45,45,9]
```
The recurrence enumerates precisely directed paths by their visited set and final vertex. Applying the merge bound to that six-vertex block and all other orbits gives H≥5·3^m. This gap is sharp for every m≥2: use the six-site nonconstant seam and m−2 ordinal C3 factors, plus any fixed singletons.

Fixed-to-moving cross arcs are necessarily uniform by g-invariance. If every moving pair is also uniform, the orientation between orbit blocks is a tournament Q. Every Hamilton path of Q concatenates arbitrary internal paths, so H≥H(Q)·3^m. Redei parity gives H(Q)≥3 if Q is nontransitive: a directed triangle has three Hamilton paths and each extends by merging with the remaining singleton vertices, preserving its relative order. A transitive Q has only its unique ordinal block ordering and no interleaving of a block separated by another orbit, so H=3^m exactly.

Combining: H=3^m iff all inter-orbit arcs are uniform and the quotient tournament is transitive. Every departure costs at least 3·3^m (attained with a cyclic quotient of three fixed singletons in an ordinal summand); every nonuniform moving seam costs at least 5·3^m. The characterization concerns the *given* order-three action, and allows extra automorphisms. It does not classify arbitrary H=3^m tournaments with no such action.

## Connections
- [S146 carrier dimension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S146.md): independent named inputs should survive a quotient without paying for an accidental projection.
- [S228 arbitrary-block separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S228.md): exact physical block transport differs from a scalar multiplicative grammar.
- [S273 conditional Burnside](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S273.md): the orbit-image index prices the failure of independent choices.
- [Cauchy's odd-prime valuation bank](https://github.com/eliottcassidy2000/each-problem/commit/fd9b7203170a193be4769d2963fa231350edabfc) separates formal values and strong-only realizability. Here the path merge gives an integer bound with no strong assumption, while equality favors ordinal carriers. No Chan–Pak completeness or strong-only extremal theorem is asserted.
