# S20n: source/sink port census and what the boundary flip changes

Source [S20n](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e) (both message files read). Independent enumeration of all 32768 n=6 boards confirms the class (1,2,2,3,3,4) has 8640 labeled boards. The unique score-four and score-one sites are S,T. Full joint counts by S→T versus T→S, sorted inner four scores, H:

- S→T, 1122, H23:1440; H25:1440; H29:2880.
- S→T, 0123, H33:720.
- S→T, 0222, H31:720; 1113, H31:720 (the source omitted the converse inner type).
- T→S, 1122, H37:720.

A single S–T reversal is not score class preserving. In direction S→T it makes S and T respectively three and two, so the new class is nearly regular (2,2,2,3,3,3). In direction T→S it makes S and T five and zero, so H reduces to H(inner)=5. Literal increments in the source class:
H23→41 (1440); H25→43 (1440); H29→45 (1440) or43 (1440); H31→43 (1440); H33→41 (720); H37→5 (720). Thus maximum absolute jump 32, not 14. A score-preserving comparison must rewire at least two additional arcs.

Replay all lexicographic edge masks using subset Hamilton DP; select sorted score 122334. Remove the named extremes, tally orientation and remaining score tuple. XOR the extreme arc bit and look up H of the new mask. This is a finite named-port census, not a universal extremal theorem.
