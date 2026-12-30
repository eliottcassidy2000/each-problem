# Even-polygon antipodal tie completions: intrinsic cyclic order and complete converse Burnside profile (S575)

Source [S575/HYP-2091](https://github.com/eliottcassidy2000/math/commit/3662704a9a9e709c0a893df0224b5eabf385f05b) counts the 2^m labelled antipodal resolutions of the regular 2m-gon, retaining the distinction between polygon outside and simplex mesh. We classify the *abstract tournament isomorphism classes* and their exact automorphism/converse profiles.

On Z/(2m), orient i→i+d for 1≤d<m, then choose each diameter orientation independently. Represent the choices by sign word x_i∈{±1}, x_{i+m}=−x_i, positive iff i→i+m. For m≥2 the out-neighborhood of each i is precisely the cyclic interval i+1,...,i+m−1, optionally followed by i+m. Every such set induces a transitive tournament, because all its internal forward distances are less than m. Its unique source is i+1. Thus **the cyclic successor is intrinsic in the completed abstract tournament**, not an externally imposed labeling. Every isomorphism between two completions must commute with that successor, hence is a rotation. Likewise the converse's out-neighborhood source corresponds to original predecessor i−1, so every anti-isomorphism reverses the cyclic order and is a reflection. (For m=1 the same assertions about the possible maps are immediate by inspecting two vertices.) This removes the otherwise serious risk that a geometric orbit count overcounts the abstract classes.

A rotation by r fixes x iff it is constant on each orbit modulo d=gcd(2m,r). Antiperiodicity is impossible if d|m; otherwise d is even and the d orbits pair by the antipode, leaving 2^{d/2} free choices. Equivalently its order q=2m/d must be odd, and the count is 2^{m/q}. Burnside gives

    A_m=(1/(2m)) sum_{q|m, q odd} phi(q) 2^{m/q}.

The extended converse action of reflection r is x'_i=−x_{r−i}. Its fixed equation x_{r−i}=−x_i has no solution for even r (there is a fixed vertex). For odd r there are no fixed vertices; on the m unordered diameter labels the involution has one fixed label if m odd, zero if m even. A fixed diameter when m odd is swapped at its endpoints, so the antiperiodicity makes the sign free, and each paired pair of diameters also has one free sign. Thus every odd r has exactly 2^{ceil(m/2)} fixed words. There are m odd reflections. Averaging anti-fixed counts over the rotation group gives the number of ordinary classes isomorphic to their converse:

    S_m=2^{ceil(m/2)−1}.

Indeed a self-converse ordinary orbit with rotation stabilizer size e has 2m/e words and e anti-isomorphisms per word, total 2m fixed-word/anti-map pairs. Non-self-converse orbits contribute zero. The number of classes after identifying converse pairs is (A_m+S_m)/2.

**Exact stabilizer refinement.** Rotational stabilizers have odd size d dividing m, by the rotation fix criterion. The number of words fixed by the unique subgroup of order d equals 2^{m/d}; hence the exact order-d word count is

    F_m(d)=sum_{d|e|m,e odd} mu(e/d) 2^{m/e}.

The ordinary classes of exact automorphism order d number d F_m(d)/(2m). For each fixed odd reflection r, imposing rotation invariance under the subgroup of odd order e descends to the antiperiodic quotient of size 2m/e; r remains odd there and the number of simultaneous fixes is 2^{ceil(m/(2e))}. Inclusion-exclusion over e therefore gives the exact-order self-converse class profile

    S_m(d)=(1/2) sum_{d|e|m,e odd} mu(e/d) 2^{ceil(m/(2e))}.

Here ceil(m/(2e))=ceil((m/e)/2). The same anti-map pair count proves the factor1/2 because there are m odd reflection labels and 2m contributions for each self-converse class independently of d. Summing S_m(d) recovers S_m.

Examples: m=2 (4 vertices): A=1,S=1; m=3 (6 vertices): A=2,S=2; m=4 (8 vertices): A=2,S=2; m=5 (10 vertices): A=4,S=4; m=6 (12 vertices): A=6,S=4. The first non-self-converse pair occurs at m=6: A−S=2. More generally A_m−S_m grows exponentially with m; most tie resolutions are not self-converse. This distinguishes the entire even polygon wall family from the single odd-carousel clean outside. It does not classify other locally transitive tournaments or prove Lonely Runner.

Connections: [archived simplex/polygon ladder](https://github.com/eliottcassidy2000/math/commit/3662704a9a9e709c0a893df0224b5eabf385f05b), [named modular orbit histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a), [finite rational wall symmetry](https://github.com/eliottcassidy2000/proven-conjectures/commit/830708767d726a7612e72e697c3788d36dfb12b9). The incidence mesh's missing diameter choices are a real antiperiodic binary word; the successor is reconstructed before quotienting, so this is genuine abstract tournament structure, not merely a labelled rotation census.

Independent Fermat audit: every one of 8,190 diameter words for m=1..12, 180,224 intrinsic-successor checks, rotation and reflection actions, exact stabilizer and converse profiles agree. Further examples m=9: A=30,S=16; m=12: A=172,S=32. The first nonselfconverse pair at m=6 is confirmed. No general round or LRC extremality claim.
