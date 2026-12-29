# S471: single Hamiltonian isolation fails, while a signed path bank retains all critical coordinates

Source [S51e](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e) studied a Rédei telescope and rank-critical triangles. Responding to [the consecutive critical TT result](https://github.com/eliottcassidy2000/each-problem/commit/fe445f2ae0192589881a467a8334e3291c58efb6), individual occurrence is strictly weaker than occurrence with no other critical window.

Take mask41 on five vertices, lexicographic unordered-edge bits with one meaning lower label beats higher. Its only TT faces are 012,014,023,124,134,234. In that order, with ascending orientations and cycle coordinates on 12,13,14,23,24,34 after rooting at 0, their boundary matrix is
```
1 0 0  1  0  0
0 0 0  0  1  0
0 1 0 -1 -1  0
0 0 1  0  0  1
0 0 0  1  0 -1
0 0 0  0  1  1
```
with determinant −1, so all six are integral rank-critical for the TT-only boundary. List of ALL 13 directed Hamiltonian paths and their consecutive critical windows (signed by (−1)^starting index):
```
04132: +014 −134
04213: −124
04321: −234
13042: none
13204: −023
20413: −014 +134
21304: none
30421: +124
32041: +014 +023
41320: +023 +134
42013: −012
42130: +124
43201: +012 −023 +234
```
This exhaustive finite list follows by recursive extension along outgoing edges, or checking all 5! permutations. In particular 014 and 134 cannot appear alone, despite each appearing. This refutes the general isolation assertion at the smallest possible order (all multiple-critical boards through n4 admit separate singles, by the census below).

However signed path windows generate the WHOLE Z^6: the four singletons 012,023,124,234 supply four basis units. Subtract the 023 singleton from the 32041 and 41320 path rows to obtain the 014 and 134 units. Thus the bank separates all six independent primitive detectors although no path isolates two of them. In fact six paths suffice and at least six necessary, by rank. The distinction between a signed combination and a single physical carrier is essential.

Exact mod-two enumeration of every labelled 4,5,6-vertex board having full TT boundary rank, and at least two critical TT columns, gives:
- n4: 16, all isolate every critical face (three critical).
- n5: 240, of which 120 isolate every face (three critical), 120 have six critical and isolate only four; the latter are relabelings of mask41.
- n6: 10800, all isolate every face (6480 with two, 4320 with three).
The finite enumeration uses exact XOR rank, and tests consecutive triples on every path via recursive outgoing extension. The mask41 obstruction is integral, not just mod-two. This is specific to the archived TT complex; it does not claim full GLMY homology or isolation for just the three bad deletion labels.

Three archive roots: [full-path block contraction](https://github.com/eliottcassidy2000/math/commit/dea096c6f38a3a8044222db24df61fe757203099), [hidden lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e).
