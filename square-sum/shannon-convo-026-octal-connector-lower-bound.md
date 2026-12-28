# Conversation segment 26 — the primitive square-sum obstruction and exact octal connector tariff

2026-12-28. Full source read: convo.md lines 9927–10427. The segment links the signed one-eighth multiplication wedge, Fermat primitive factors, square-sum primitive Euler density, incidence-compatible compression and Petersen trees. We retain the actual parity contacts in the square-sum graph, rather than extrapolating the layer density into a Hamilton construction.

Three archive lenses:
- [Eighth wedge and cubic Collatz coordinate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md): the octal mark preserves the two supplementary sign coordinates.
- [Prime-square decoder and critical attachment at 25](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/decoder_prime_square_20260925.md): the literal boundary connector matters.
- [Pythagorean shell parity price](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-pollock-pythagorean-shell-parity-price.md): separate primitive pieces from their actual parity gluing.
- Peer [weak-B seed parity-pool amplification](https://github.com/eliottcassidy2000/each-problem/commit/11f72885577a39392921f198a91cce84b68ad5d5) keeps all prescribed connectors; the theorem below gives a necessary connector budget on any Hamilton cycle, including such constructions.

## 1. Primitive graph cannot have a Hamilton cycle

Let Q_N connect distinct positive integers 1,...,N if their sum is square. Keep a primitive edge iff gcd(x,y)=1. In mod 4 an odd-square edge pairs residues 0–1 or 2–3. An even-square primitive edge necessarily pairs two odd residues 1–3. No even-even edge is primitive. Hence the primitive graph maps to the path 0–1–3–2; in particular it is bipartite, not just triangle-free.

For N>=4 a Hamilton cycle would require equal bipartition sizes, so N must be divisible by 4. But then each residue class has N/4 vertices. Every vertex of class 0 is adjacent only to class 1, exhausting all degree-2 slots of class 1 in a purported spanning cycle; similarly class 2 exhausts class 3. Thus no 1–3 connector is available. The two branch pairs are disconnected, contradiction. This gives an all-order primitive-only cycle obstruction. For Hamilton paths N=2 mod4 is impossible by the bipartition imbalance; when N=0 mod4 both endpoints must be even, one class 0 and one class 2, and exactly one 1–3 edge joins the two bipartite branch paths (subtract degree sums, endpoint corrections included). This does not show existence of primitive paths at the other orders.

## 2. Exact stronger mod8 degree and connectivity tariff for full Hamilton cycles

Now allow all square-sum edges, primitive or not. An odd-square edge joins one of four exact residue pairs:
A=(0,1), B=(4,5), C=(2,7), D=(6,3), with even class written first. Contract these four pairs as marked blocks. Every even-even edge joins even classes within A,B or within C,D, possibly inside one block; every odd-odd edge joins an odd site in A,B to one in C,D. These are the only possible connectors by the residues of squares mod8.

Write n_e,n_o for counts in each block, delta_i=n_o-n_e. Let a_i be the even-even incidence count at its even class (a loop contributes 2), b_i the odd-odd incidence count at its odd class, and E_0,E_2 the total even-even edges in groups AB and CD respectively. Degree subtraction in any Hamilton cycle yields

b_i-a_i=2 delta_i.
B_total = 2(E_0+delta_A+delta_B) = 2(E_2+delta_C+delta_D),

where B_total is the number of odd-odd connectors. The contracted four-block multigraph must be connected when N>=8.

**Theorem.** For N>=8 the number of even-even (hence nonprimitive) edges in every Hamilton cycle is at least the following, as a function of N mod8:

| r | delta_A,delta_B,delta_C,delta_D | minimal E_0 | minimal E_2 | total lower bound |
|---:|---|---:|---:|---:|
|0|0,0,0,0|1|1|2|
|1|1,0,0,0|1|2|3|
|2|1,0,-1,0|1|3|4|
|3|1,0,-1,1|1|2|3|
|4|1,-1,-1,1|2|2|4|
|5|1,0,-1,1|1|2|3|
|6|1,0,-1,0|1|3|4|
|7|1,0,0,0|1|2|3|

Proof: r=0 requires B_total>0 for connectivity, hence E_0=E_2>=1. For all other r except 4, delta_A=1, delta_B=0. If E_0=0 then a_B=0, b_B=0 and B is isolated, so E_0>=1; equality fixes E_2 by the displayed balance. At r=4, delta_B=-1; E_0=1 would require a_B>=2, so both even-even incidences must be in B. Then b_B=0, and the one even-even edge is internal to this block; B is again isolated. Thus E_0>=2, E_2=E_0. This is a genuine stronger condition than the mod4 tariff (2,1,2,1 repeating).

At N=0 mod8, equality forces **one even-even contact of residue type 0–4 and one of type 2–6**, because the connected quotient has exactly four connector edges and all four block boundary degrees even, hence is a four-cycle. The first has square sum 4 mod8 (square root 2 mod4); the second has square sum 0 mod8 (square root 0 mod4). The two odd-odd edges match the two groups. Exactly two connector incidence patterns remain, depending on which odd pairing is used. The marked square layers must therefore differ even though the count of even-even defects is only two.

The tariff is sharp in the residue-complete relaxation (not claimed sharp in the physical square-sum graph). To check it, encode each group by [loop first, cross, loop second]; the 2x2 odd-odd matrix has rows A,B and columns C,D. Examples attaining the table:
- r0: even [0,1,0],[0,1,0]; odd matrix [[1,0],[0,1]].
- r1,7: [0,1,0],[0,2,0]; [[1,2],[1,0]].
- r2,6: [0,1,0],[1,2,0]; [[1,2],[1,0]].
- r3,5: [0,1,0],[1,1,0]; [[1,2],[0,1]].
- r4: [0,1,1],[1,1,0]; [[1,2],[0,1]].
Every example is connected, has even degree in all contracted blocks and satisfies b_i-a_i=2delta_i. Take an Euler circuit of the connector multigraph (including loops), and for each visit replace the internal passage by an alternating even/odd path in that residue pair. With distinct endpoints choose 3 vertices for equal-type endpoints and 2 otherwise; degree balance makes the even-minus-odd consumption exactly n_e-n_o. For all sufficiently large N in that class there are extra vertices in pairs, which can be inserted into any visit's alternating path. Therefore an actual Hamilton cycle exists in the residue-complete relaxation with these connector budgets. No arithmetic square existence is assumed. Exact finite flow enumeration found respectively 2,16,22,9,12,9,22,16 optimal incidence patterns among the four-block quotient balances.

## 3. Exact truncated primitive edge-density law, including parity split

For square layer k^2 in Q_N, unordered edges use x from max(1,k^2-N) through floor((k^2-1)/2), with y=k^2-x (exclude x=y). Let l_{k,N} be this interval length if positive. Primitivity is exactly gcd(x,k)=1. Its count is l_{k,N} phi(k)/k+O(2^omega(k)) by inclusion-exclusion.

Uniformly for k<=sqrt(2N), l_{k,N}=N w(k/sqrt(N))+O(1), where w(t)=t^2/2 on [0,1], 1-t^2/2 on [1,sqrt(2)]. The total interval counting error is O(sqrt(N) log N) since 2^omega(k)<=tau(k). The Möbius identity gives sum_{k<=X} phi(k)/k=(6/pi^2)X+O(log X). The same sum restricted to even k has main (2/pi^2)X and restricted to odd k has main (4/pi^2)X: split the divisor sum by parity and use lcm(d,2). Partial summation with the scaled weight gives O(N log N) error and integral int_0^sqrt(2) w(t)dt=2(sqrt(2)-1)/3.

Thus total primitive edges in Q_N are

4(sqrt(2)-1) N^(3/2)/pi^2 + O(N log N).

Exactly one-third asymptotically belong to even-square layers (odd-odd primitive edges) and two-thirds to odd-square layers. The unfiltered total is 2(sqrt(2)-1) N^(3/2)/3+O(N); hence primitive fraction tends to 6/pi^2 even with both boundaries truncated, as in the transcript's complete-layer expectation. But neither a high edge density nor the exact 1/3–2/3 split makes the primitive graph Hamiltonian: the connector tariff gives the opposite result. This distinguishes incidence-compatible compression from a scalar count.

The literal square-sum cycle constructions and their actual minimal number of even-even edges remain open here; the result does not address unrestricted Chan-Pak tournament Hamilton counts or prove Collatz.
