# S9 — clipped chart observations, masked visibility entropy, and completion order

Transfer 1456, actual index1192/raw1193. Primary [Opus April 2 S9 source](https://github.com/eliottcassidy2000/math/blob/3ea016f11adafa0e3365909b1f70fc820b111657/04-computation/tc_unified.html). This is the historical chart logic, not a statement about current browser format support. No images need to be opened.

## 1. Exact information lost by a floor

The chart discards BMP and the entropy estimate before computing M=max of all remaining included sizes, then assigns each positive integer size x width w(x)=max(3,100x/M) percent. Global lossy and individual visibility toggles do not recompute M.

Take a width-only observer, exact mathematical percentages, known positive integer M, and a named valid vector of positive integer sizes with max M. Put L=floor(3M/100). Every coordinate with width >3 has exactly one possible size, and each coordinate with width3 has precisely L possible sizes 1,...,L. Thus if r coordinates have width3, that width-only observation has exactly L^r source size vectors (r=0 gives one; a valid r>0 implies L≥1). The presence of a width100 coordinate fixes the max M, so the r choices are independent. This does not apply to the entire UI, which also provides size labels and a numerical table, or claim precision for rendered browser pixels.

The ambiguity has a rank version. Among r floor-saturated coordinates, every ordered partition into j nonempty tie groups is realized iff 1≤j≤min(r,L): pick j distinct increasing sizes from 1,...,L. The exact number of possible weak orders on those named coordinates is

sum_{j=1}^{min(r,L)} j! S(r,j),

where S(r,j) is a Stirling number of the second kind. In particular all r! strict orders survive when L≥r. A width-only observer cannot recover a strict order even when all true values are distinct and all other chart coordinates are known. The same argument generalizes to any positive floor τ<100 with L=floor(τ M/100).

If only a subset of bars is still shown and V is its largest size, every displayed fill is identically 3 when V≤.03M. Otherwise the largest possible observed ratio of widths is bounded by V/(.03M), even if the ratio of true sizes is much larger. Example sizes (1,2,1000) give fills (3,3,100); hiding the largest leaves fills (3,3), not the (50,100) that renormalization to V=2 would produce. Rescaling to the visible max restores their order in that example, but cannot abolish the floor in general.

### Archived benchmark replay
Apply these exact rules to the 24 S8 log rows with measured TIC/PNG/WebP/QOI, not to an actual S9 browser run and not to absent measurements. Old scale including BMP clips 11 measured coordinates on four rows: row14 TIC and WebP; row15 TIC and WebP; row16 TIC, PNG and WebP; row22 all four. They produce 1+1+3+6=11 pairwise floor ties between distinct reported sizes. The S9 BMP-excluding max of those four candidate formats clips zero. At fixed old per-row max, the number of strict orders on the floor groups is 2!·2!·3!·4!=576 (since every group has L≥r). This is a controlled improvement on that historical size bank, not a claim that arbitrary browser data never clip.

## 2. Independent controls and an exact visibility quotient

Let k be the number of chart labels; l≥1 are lossy. A global checkbox bit g (1 means show lossy) controls each lossy parent row's display, while named individual toggle bits b_i control opacity and the inner fill's display. For this exact generated markup, parent display and inner/opacity states are independent; a global hide does not erase the individual setting and the controls commute as abstract state operations. If visible, the text and opacity distinguish the two individual states; if globally hidden, a lossy row is not visible at all. Excluding the checkbox's own display and considering the chart alone, the global-on sector has 2^k visible-state patterns; the global-off sector has 2^(k−l). These sectors are disjoint because l≥1 and an individually toggled label remains visible even when its fill vanishes. Total chart observation count = 2^k+2^(k−l). Each global-off observation has exactly 2^l settings in its fiber; each global-on observation has one. When l=0 this distinction vanishes and the chart has 2^k states.

With independent fair individual bits and independent global-off probability q, the chart state entropy is exactly h₂(q)+k−ql bits for 0≤q≤1, the original joint entropy is h₂(q)+k, and loss is ql bits. At q=1/2 the observation retains 1+k−l/2 bits. A worst-case completion of every hidden individual setting needs l bits when off, and storing the l bits attains it. This is not an entropy of the image sizes; it is a mask on the view state. The original code's two toggle functions were extracted unchanged and replayed with a minimal DOM model at every 1≤k≤10, every 1≤l≤k, and all 2^(k+1) input states, 36,868 checks over 55 configurations. Counts and fibers agree exactly.

## 3. A distinct temporal mask

S9 adds progress awaits and image/video load listeners but lacks a generation counter or abort/cancellation check before writing the shared output and window._fmts. Thus there is a possible interleaving in which an earlier selected image starts encoding, a later selected image finishes first, and the older image's eventual asynchronous completion overwrites the final result. This is a scheduler counterexample, not a measured browser latency or a guarantee of occurrence. A latest-generation guard before shared DOM writes would enforce latest-selection ownership independent of execution order (including progress/errors). Abstractly, for k simultaneous independent continuous exchangeable completion times, the last completion is uniformly distributed over the k generation labels; only 1/k of schedules produce the newest result in a last-writer-wins scheme. Equivalently (k−1)! of the k! strict completion orders end in the newest generation. Actual media completion times need not be exchangeable; no empirical probability inferred.

## Historical and peer cross-index
* [S8 matched support and modular-delta cube](https://github.com/eliottcassidy2000/each-problem/commit/a2c063f5f02e35d6974b588ac153977b25679c98): absent size must not enter ranking as zero; hidden row must not silently change the chart denominator.
* [S6 preview truncation and header quotient](https://github.com/eliottcassidy2000/each-problem/commit/18a8625007d05cb40ffc3f89e961925d32f335ac): first separate actual object and observation fibers.
* [S7 QOI cache and signed entropy split](https://github.com/eliottcassidy2000/each-problem/commit/c6b50f4872b9b44764c6e7064f83b2c503ed533c): observing the internal state is different from the raw outputs; the visibility quotient here is exact and recoverable only with hidden settings.
* Peer [named six-site cone condition](https://github.com/eliottcassidy2000/each-problem/commit/3b59444df4f2a59dba6500eae123672ac0502fda): local repairs specifically identify omitted vertex conditions; analogously our rank repair distinguishes a hidden state from a genuinely absent coordinate.

Independent review checked width fibers, S8 floor rows, separate visibility registers and the asynchronous ordering witness. The two controls' symmetry is a tiny concrete model of a general masked read: a large observable quotient can coexist with exact retained state underneath, and hierarchy matters when recovering it. No claim about Hardy, Collatz or any unrestricted conjecture follows.
