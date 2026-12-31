# S512: exact tie-wall compactification criterion and census through order seven

Actual [S512](https://github.com/eliottcassidy2000/math/commit/d9f872f27784f4a61aca33885746a570842322b0) reports 4 open classes versus 11 wall-compactified classes at N=5. Its bounded speed probes cannot decide the full compactified image. Here is an exact intrinsic criterion and full census through N=7.

Let T be an unmarked tournament. Say it is wall-realizable if some circular positions, allowing coincidences and antipodalities, produce T via the half-turn rule with a total label-order tie break (as in the source; labels can be chosen up to isomorphism). Then:

**Theorem.** T is wall-realizable iff there exists a vertex switch S such that EVERY strongly connected component C of T^S induces a transitive tournament T[C] in the ORIGINAL board.

Proof necessity: choose a generic half-turn cut avoiding all positions and their antipodes. Fold positions modulo half a turn and split into equal-folded-coordinate blocks, ordered by their distinct coordinates. A hemisphere bit determines whether each vertex is switched. For distinct folded blocks, switching equalizes the direction to the linear block order; for a single equal-coordinate block every pair was a tie (coincident or antipodal), so its original induced board is transitive under label order. Every SCC of the switched tournament lies in one block, whence its original restriction is transitive. Converse: take a switch witnessing the criterion and order its SCCs topologically (the condensation of a tournament is transitive). Assign one distinct rational folded coordinate to each SCC and place its sites in the indicated hemisphere according to S. Between SCCs the half-turn signs match T; inside an SCC all pairs are ties, and choose labels in the transitive order of its original induced board. This realizes T. A stationary observer can be chosen as the source of one such tied block and rotated to zero, with label0 assigned first. Rational coordinates are physical integer speeds after clearing denominators (positive distinct representatives can always be chosen by adding multiples of the denominator); divide all speeds by their gcd and multiply time by that gcd to make the bank primitive. This proves the intrinsic unmarked image criterion, not a fixed-observer label-order criterion.

**Exact census.**
|N|ordinary classes|wall-realizable classes|wall-realizable labelled classes|
|---:|---:|---:|---:|
|3|2|2|8|
|4|4|4|64|
|5|12|11|984|
|6|56|34|22080|
|7|456|119|571920|

The labelled column counts all labellings of realizable unmarked classes; it does NOT claim each labeling can be realized with that labeling's fixed tie order. At N=5 the unique missing unmarked class has least lex pair mask40 and orbit size40 (bit=one iff i→j for i<j; first pair least significant).

Replay: enumerate all masks on binom(N,2) pairs, skipping each orbit after marking all vertex permutations of its least mask. For each representative build row adjacency masks A_i. For each switch mask s with last bit zero (switch by its complement is identical), form B_i=A_i XOR (s if i∉s else all_vertices XOR s). Compute reachability R from B by Warshall R_i |= R_k whenever k∈R_i. Extract SCCs using mutual reachability (including self). Test original A degrees in each SCC: distinct degrees iff that induced tournament is transitive. A representative passes if any switch passes. Summing successful orbit sizes gives the labelled column; all class counts recover A000568 through N=7. This was replayed on the full orbit banks, without hashing or speed search. N=6 and7 give strict additional exclusions not visible in the source's N≤5 experiment.

This sharpens the decorated quotient model: walls enlarge the switching-transitive open image but do not erase all structural constraints. Threshold safety itself still needs its marked fiber; a class admissibility criterion is not a Lonely Runner existence proof.
