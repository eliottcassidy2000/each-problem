# S286: exhaustive common-toggle gap census in cyclic Cayley cores through 13

Cauchy chronological session 164. Frozen [S286 wildcard proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session286_precise_bridges_20261112/wildcard/PROOF.md) gives exact physical common-toggle replica cancellation, a +44 example at deletion order13, and asks for a unit switch while keeping deletion and renewal. We complete the finite parameter range through13, lowering the order13 gap to12 and excluding unit gaps at orders11,13 in this precise operation language. This is not an unrestricted central-switch exclusion.

For a cyclic Cayley core D on Z/nZ, A,B have identical cyclic autocorrelation and equal size. Let J be agreeing sites. Toggle any subset of J in both cuts. By the inherited formula, exact difference is Σ_{v∈R} g_v, g_v=−(1−2·1_A(v))(W(1_A−1_B))_v, where W is the symmetric pair-response matrix. All resulting cuts are actual physical root attachments and share the entire non-H carrier (by vertex transitivity, same cardinality). All spins remain Boolean. The addition formula avoids counting the two nonlinear energies separately, not their physical realizability.

## Complete bounded result
For every odd cyclic Cayley deletion order n=3,5,7,9,11,13 (n=3 pair-transitive, all differences zero), the minimum positive absolute gap after ANY agreeing-site subset toggle on ANY cyclic homometric pair is:
- n=5: minimum 2, 1 unit-relabelled core representatives, 72 literal subset choices. Per-core minima by increment-mask: 24:2.
- n=7: minimum 2, 2 unit-relabelled core representatives, 1804 literal subset choices. Per-core minima by increment-mask: 112:2, 22:all zero.
- n=9: minimum 2, 4 unit-relabelled core representatives, 40024 literal subset choices. Per-core minima by increment-mask: 480:4, 226:2, 356:78, 300:78.
- n=11: minimum 4, 4 unit-relabelled core representatives, 426248 literal subset choices. Per-core minima by increment-mask: 1984:12, 962:4, 1476:all zero, 1736:16.
- n=13: minimum 12, 6 unit-relabelled core representatives, 6788712 literal subset choices. Per-core minima by increment-mask: 8064:96, 3970:154, 6020:12, 1926:132, 2954:36262, 1430:294.
Total 7256860 literal subset choices, including singleton cut pairs. Order11 and order13 have no ±2 in this language even though individual pair-field gcds are2 for several cores. GCD is not a finite digit supply.

Independent full Hamilton path subset DP on both literal expanded tournaments of each minimizing witness:
```
{"n":5,"s":24,"a":3,"b":6,"toggle":8,"H1":43,"H2":41,"delta":2}
{"n":7,"s":112,"a":3,"b":6,"toggle":40,"H1":641,"H2":643,"delta":-2}
{"n":9,"s":226,"a":5,"b":10,"toggle":16,"H1":14207,"H2":14209,"delta":-2}
{"n":11,"s":962,"a":5,"b":20,"toggle":328,"H1":520799,"H2":520795,"delta":4}
{"n":13,"s":6020,"a":69,"b":1104,"toggle":2152,"H1":23326051,"H2":23326039,"delta":12}
```
Here s is the core increment bitmask; a,b the initial outgoing root masks; toggle the common XOR mask. The first three sizes reproduce known/inherited unit gaps (order9 H14207/14209 and h3357); no priority claim for these. At n13 the stronger literal witness has original cuts 69,1104 with shared H18505759, common toggle 2152={3,5,6,11}. Its fields are −27132,+5962,−25994,+47176, giving +12. Final masks2093,3128 yield H23326051 and23326039, shared deletion h3683797. This improves S286's displayed +44 but does not create a unit switch.

## Why enumeration is complete in the stated range

1. Enumerate every choice of one of ±d for d=1,…,(n−1)/2. Group by relabeling x↦u x with gcd(u,n)=1 (includes converse via −1). It suffices to process one representative per orbit; these relabelings carry the actual tournament and root masks.
2. Enumerate masks A of cardinality 1,…,floor(n/2) and group by (k,R_A(1),…,R_A((n−1)/2)). Complements suffice for larger cardinalities: regular row sums preserve F(C)=F(V−C), and agreement/toggling is preserved. Identical A=B and empty/full pairs give zero. For A use one representative per dihedral orbit; translations and reflections preserve the circulant symmetric interaction W and fixed-cardinality energies, regardless of whether a reflection is an automorphism of the directed core. Include EVERY B in its exact autocorrelation group, including dihedrally equivalent and all translated B.
3. Compute End and Start path subset tables of D and its converse, then w_j=Σ_S[End_0(S)Start_j(D−S)+End_j(S)Start_0(D−S)]. Check w_j=w_(n−j), W_00=0. All quantities are exact integers (the bounds n! times subset split count are <2^53 for n≤13).
4. For every pair compute fields literally by convolution with 1_A−1_B. Start list of subset sums at [(0,0)]; for each agreeing vertex v append [(s+g_v,mask∪{v})] for each previous entry. Record smallest nonzero absolute sum and witness. The enumeration has at most 2^n terms per pair and uses no rounded test.

This replay covers cyclic Cayley cores through13, not every vertex-transitive group or larger cyclic order. We additionally verified absolute counts on the literal witnesses independently of the field formula.

## Three archive bridges
S275's full receiver lift distinguishes state from H; S282's exact central-digit support shows why gcd does not fill a bounded subset sum; S285's middle regime of vertex symmetry without total pair symmetry is precisely where these interactions live. Erdős's [Paley two-shore gluing obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f97d37f391b5e64abc22387adddd2b59ac521934) independently exposes different H despite shared local matrices. This finite phase-release atlas isolates the smallest remaining arc-replica gaps without treating coincident spectra as physical target coverage.
