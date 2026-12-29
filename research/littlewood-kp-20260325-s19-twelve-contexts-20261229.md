# The context mixer has a 12-state physical alphabet, not 16 (S19)

Transfer 1410, [pinned S19 archive](https://github.com/eliottcassidy2000/math/commit/474040004cd63ea67c9a3d672b13bc25d2c57897). Sources `04-computation/tic_ctxmix.py`, `04-computation/tic_honest_final.py` and their saved outputs.

## 1. Exact reachable context census

For causal byte values a,b,d define x=a−d, y=b−d, A=|x|, B=|y|. The source magnitude is 0,1,2,3 according to A+B in [0,5), [5,15), [15,40), [40,∞). The direction is 0 if both A,B<3, otherwise 1 if A>2B, 2 if B>2A, and 3 otherwise. Labels are 4·magnitude+direction.

Direction 0 implies A+B≤4, so labels 4,8,12 are forbidden. At magnitude 0, diagonal direction 3 is impossible: if max(A,B)≥3 but neither dominates by a factor >2, the smaller is at least 2, making A+B≥5. Thus label 3 is forbidden too. The direction classes ignore the signs of the gradients, so are not geometric sign quadrants.

For each gradient pair x,y∈[−255,255], its multiplicity in the full 256³ byte-context cube is
`max(0,256−(max(0,x,y)−min(0,x,y)))`.
This counts exactly the permitted integer d in the intersection of [0,255], [−x,255−x], [−y,255−y]. A loop over 511² pairs yields:
```
label:         0       1       2       3       4       5       6       7       8       9      10      11      12      13      14      15
count:      6350    2020    2020       0       0   29564   29564   34702       0  202334  202334  218188       0 4398308 4398308 7253524
```
The sum is 16777216 (=256³). Every non-forbidden class is nonempty. Independent exact enumeration reproduced the table, with the following reproducible pseudocode:
```
counts = [0]*16
for x from -255 to 255:
 for y from -255 to 255:
  n = max(0,256-(max(0,x,y)-min(0,x,y)))
  A,B = abs(x),abs(y)
  m = int(A+B>=5)+int(A+B>=15)+int(A+B>=40)
  d = 0 if A<3 and B<3 else 1 if A>2*B else 2 if B>2*A else 3
  counts[4*m+d] += n
```
In particular a uniform independent byte triple gives context entropy approximately 1.829071 bits; 95.6662893% land in the highest magnitude class. These probabilities are properties of the uniform context cube, not observed image distributions. Boundary defaults 128 are themselves bytes and do not enlarge the context alphabet. Predictor defaults are separately 0 in the source.

## 2. Exact information budget for context experts

Only 12 of the nominal 16 context clocks can ever update, leaving 48 normalized weights with 36 simplex parameters (an upper bound on actual dynamical degrees of freedom). With four probability experts, a comparator choosing one fixed expert for each realized context has 4^c possibilities, where c≤12 is the number actually visited. Start independent uniform priors in each context. The posterior probability mixture has total log-loss no more than the comparator loss plus c log₂4≤24 bits, by the likelihood-sum inequality applied separately to each context stream. The context itself may depend causally on past decoded observations. This is a probability-model guarantee, not a claim about the zlib residual length.

For the source's arithmetic point prediction, the normalized square loss instead has cumulative regret ≤c ln4/η, valid before rounding for 0<η≤1/2 by S17 exp-concavity. The four source learning rates 0.01,0.05,0.1,0.5 all lie in that regime. Rounding adds at most T(1/255+1/(4·255²)). When exact context weights sum to 1 the update normalization sum is at least exp(−η)≥exp(−1/2), so the source's guard ws>10^−10 cannot fail in exact arithmetic. The identical causal prediction/update functions permit the actual residual decoder to reconstruct by induction under identical numerical semantics; unlike S17, S19 includes such a decoder and its saved nine test rows report actual equality. Dimensions and the chosen rate are passed externally. Four selectable rates require two fixed bits for an independent selector; these are not part of the returned compressed residual bytes.

## 3. Audit the separate five-method “honest final” benchmark

The source's loop verifies actual equality only for method IDs 0 MED, 3 Blend, and 4 Raw. Its else branch assigns ok=True without decoding for IDs 1 SnakeLPC8 and 2 ColSort. The saved output prints OK for all 13 images nonetheless. Four winners were skipped: blob (ColSort), checker2, circles, nat_s40 (SnakeLPC8). The nine actually decoded winners in the saved table have total PNG size 55,238 and total candidate size 53,900 bytes, ratio 1.02482374768. The reported aggregate ratio 1.102 includes all thirteen, including the four unverified winners. This is a restricted tally of archived measurements, not a new fair-performance benchmark. It does not assert the four streams fail; it says their reported OK flag does not certify success.

The SnakeLPC decoder exists in the source but is not exercised in this final loop; fitted floating-point coefficients are used before float32 serialization, just as in the previous S9 audit. ColSort concatenates two zlib streams and has no decoder in that branch. It can be parsed by consuming each stream through its end marker, provided external shapes and index representations are specified. The selected five-method payload has a one-byte tag, with the additional four dimension bytes counted but not emitted in encode_best; the protocol remains partial. Source reports synthetic test content and runtime only.

## 4. Archive connections

Like the S18 row-color wedge, the 4×4 label diagram is not a full Cartesian product: joint feasibility removes three cells of one column and one diagonal-direction cell. Unlike the S17 global adaptation history, context clocks decouple a named set of streams. The distinction between a printed certificate and an executed inverse matches the earlier S9 float32 residue replay and the separate named-board audits. No unconditional result about generic image optimality, tournament counting, or Collatz follows from this finite witness.
