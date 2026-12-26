# All genus-three degree-seven homology matching classes occur

**Result.** In the complete 11,277-map genus-three degree-seven orientable triangulation census of [Lutz's equivelar surface data](https://www3.math.tu-berlin.de/IfM/Nachrufe/Frank_Lutz/stellar/surfaces.html), every map has a perfect matching whose complement is a mod-two face boundary, and in fact every one of its 64 homology classes occurs as a perfect-matching complement. Consequently all these maps attain the lower bound 12 noncyclic faces (44 cyclic faces out of 56) in the [majority face/T-join theorem](https://github.com/eliottcassidy2000/each-problem/commit/0a9eeb0322df03623fa76fd1ba8a352a26d2c46c). Any unbranched cover of such a map lifts a compatible matching and coloring, and also attains its lower bound. Combined with [all six genus-two maps](https://github.com/eliottcassidy2000/each-problem/commit/527b7fcd529fee1e8371e9c7150171ccc0b56dfb), this excludes a homological gap on every simplicial orientable genus-two or genus-three equivelar degree-seven surface, or a cover of one. It does not classify higher-genus maps.

## Inputs and exact certificate

Source compressed data: [n24, p3, q7, orientable g3](https://www3.math.tu-berlin.de/IfM/Nachrufe/Frank_Lutz/stellar/equi_surfaces_lex/equi_surfaces_lex_n24_p3_q7_o1_g3.txt.gz). Downloaded 530,380 bytes; SHA256 eaa8420d817cdafa12889561324156972318f86930c844fc1285b4f3b41e568c.

For each map construct the 84-edge primal graph from its 56 triangular facets. Check every edge has exactly two incident faces, all 24 degrees are seven, all vertex links are circles of length seven, and the coherent face-orientation system is feasible. Compute the rank-55 face-boundary basis over F2. Choose a primal spanning tree; each edge gives a fundamental cycle, which reduces modulo those boundaries. The remaining cycle-quotient rank is six. Choose its six row-echelon pivot coordinates, giving a 6-bit linear signature injective on reduced cycle representatives. Encode each directed-independent edge by the signature of its reduced indicator. For each perfect matching Z, the complement E XOR Z is a cycle, and its signature, computed by XOR of the edge signatures, is exactly its class. Enumerate perfect matchings by removing a vertex of minimum available degree and each possible remaining neighbor; stop after every class is visited. The search stops early only after 64 positive witnesses, not on the basis of an interval or sampling estimate.

Results: all 11,277 input maps succeeded; 55,381,231 total matching visits, maximum 38,161 at map #8697. The latest first zero-class witness appeared on map #221 at visit 16,798. No map missed even a single homology class. Exact output, ordered by source label, has SHA256 80dc5f9ca148791d51b6a889713004a51a0c09815c4b799cf530b6f7cdab0bb0. Each row records the map id, number of classes, total matching visits, first zero visit, and a literal compatible matching. An independent Python verifier reconstructs the dual equal-sign/opposite-sign equations and propagates them for the output matching, without using the six-bit projector. That verifier also checks all vertex links and consistent surface orientation: all 11,277 passed.

## Replay

Use [C++ scanner](https://github.com/eliottcassidy2000/each-problem/commit/f66658bdcfa3871119e9d32c1a91fab54d189e13) and [independent Python verifier](https://github.com/eliottcassidy2000/each-problem/commit/54c08ea457ff4fbac55a43911d7af4d066c03a46). In a scratch directory, name the source compressed file maps.gz, the scanner scan.cpp and the verifier verify.py. Create the plain input:
```python
import gzip,re,json
s=gzip.open("maps.gz","rt").read()
P=re.findall(r"#(\d+)=(\[\[.*?\]\])",s,re.S)
assert len(P)==11277
with open("maps.dat","w") as f:
    for label,x in P:
        a=json.loads(x);assert len(a)==56
        f.write(label+"\n")
        f.write(" ".join(str(j-1) for face in a for j in face)+"\n")
```
Run:
```sh
g++ -std=c++17 -O3 scan.cpp -o scan
./scan < maps.dat > scan.out 2> scan.log
python verify.py
```
Check the displayed hashes and final status. The exact total and digest are deterministic with the supplied traversal order. The source data are pinned by checksum, not duplicated in the repository.

The underlying proof is a literal finite graph and homology enumeration. Euler characteristic and local valence alone do not choose a homology class; this computation exhibits the required named matchings. No claim about forbidden Hamilton counts, the existence of all higher-genus witnesses, or the two open dynamical conjectures is made.
