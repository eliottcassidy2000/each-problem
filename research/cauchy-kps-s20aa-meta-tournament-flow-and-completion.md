# S20aa transfer: three incompatible meta-tournament readings

Source [kind-pasteur S20aa](https://github.com/eliottcassidy2000/math/commit/05978ad5160d9c2d9057e886f0b548b58de27a7e). Its actual code distinguishes the sparse physical flip graph from its completion by Hamilton-height order; it mistakenly suggests raw directed flip counts may be asymmetric. The following exact distinctions resolve the apparent paradox.

## Three carriers

Let G_n be the simple graph of isomorphism classes under single arc flips, and s_i the number of labeled representatives in class i. Let W_ij count **all labeled** one-arc moves from class i to class j, including neutral loops. Every reversal has a unique reverse reversal, so W_ij=W_ji exactly, and Σ_jW_ij=binom(n,2)s_i. This remains true irrespective of automorphisms. The per-representative flip rate P_ij=W_ij/[binom(n,2)s_i] is well-defined because relabeling transports the full arc list bijectively. For neighboring distinct classes P_ij/P_ji=s_j/s_i. Thus comparing normalized rates gives a strict potential ordering by inverse size, with no directed cycles (ties may be resolved separately); comparing raw counts gives only ties. The signed log rate difference is an exact coboundary: log(P_ij/P_ji)=log s_j−log s_i. All cycle sums vanish. The connected simple graph and positive edge ratios determine all s_i up to one common factor, and Σ_i s_i=2^binom(n,2) fixes that factor. This is a marked inverse from the transition rates and their physical support; truncating or completing nonedges loses information.

Distinctly, orient **existing** edges strictly from H_i to higher H_j. This graph is acyclic, and every strict path visits at most as many vertices as there are distinct H values. Any possible directed cycle after including tied-height edges must lie entirely in one H-level. An arbitrary completion across all missing pairs by H ordering amounts to forgetting the physical support. In the archived code all classes are sorted by (H,size), then tied existing edges are oriented by size and equal-size ID, while tied nonedges are oriented by ID. This is precisely one total order, so the completed meta-tournament is transitive, H(meta)=1, independently of the original adjacency. This doesn't reveal the physics of the flip graph.

If instead we ask for **all** completions that respect strict H order but allow arbitrary orientations on tied levels, then every such complete tournament is the ordered join of its level tournaments, and its Hamilton count is the product of their individual Hamilton counts. Proof: a Hamilton path can never return from a later level to an earlier one, and every last vertex of one level points to every first vertex of the next. In particular the level multiplicities alone determine the *possible* meta-H values; the actual adjacency still cannot be recovered.

## Exact five-vertex census

Use lexicographic arc masks (bit 1 means i→j for i<j), canonicalize by the smallest mask over all 5! label permutations, and enumerate all 1024 labeled boards. Direct HP count by the 120 permutations. Enumerate ten physical flips from each labeled board.

Canonical class records [mask,H,class size,neutral labeled flips]:
```
0,1,120,480
2,3,40,40
5,3,40,0
11,3,40,40
4,5,120,360
9,5,120,360
8,9,120,240
10,9,120,0
12,11,120,240
41,13,120,0
76,15,24,0
40,15,40,0
```
There are 30 simple edges, 1 tied-height edge (canonical masks 8,10 at H=9); exactly 13 edges have unequal endpoint normalized transition rates. Raw W is symmetric on all 144 class pairs. Total cross-class ordered labeled flips is 8480 out of 10240, hence neutral mass 1760. The independence polynomial of the simple undirected metagraph is 1+12x+36x²+38x³+16x⁴+2x⁵, at x=2 equals 793. These are a third carrier, not the odd-cycle conflict polynomial of the completed meta-tournament.

The strict H-gradient graph has longest path seven vertices with exactly sixteen such paths, by topological DP (there are seven different H levels). The block sizes in increasing H order are (1,3,2,2,1,1,2). There are 64 complete labeled tournament orientations consistent with strict H levels, of which 48 are transitive (meta-H 1), and 16 have a cyclic three-level block (meta-H 3). The one physical level edge connects the H=9 two-site block; fixing its direction would halve both counts but not change the possible values. This exact finite classification shows why the archive's total-order completion cannot be used to infer a hierarchy of tournament ranks.

Three roots: [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [source padding and ordered levels](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), and [two-coordinate Smith split](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9). The [peer's physical local-cube result](https://github.com/eliottcassidy2000/proven-conjectures/commit/38f0f5a9fa85ffb271c2a77d9e57589e37c94552) makes a related point about physical support before quotient weighting. Our [softmax reversible comparison theorem](https://github.com/eliottcassidy2000/each-problem/commit/d3060c22d62ce339e856311229402f98dceaefa1) supplies the same ratio/potential mechanism in a different carrier.

Scope: all-order exact physical flip symmetry, contextual reconstruction of orbit sizes, and height-order completion classification, plus five-site independent census. No assertion that monotone H gradients solve Chan–Pak or that the original metagraph is a tournament.
