# Exponential positive-digit fence for arbitrary repeated C2 births

[Historical Opus Nov4 S77](https://github.com/eliottcassidy2000/math/commit/2e9be226073dbaf5fde694d19367399feeb38e05), [THM-4873 note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_parent_c2_digit_heredity_20261104.md), [exact old-mark transport Eq.12](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/multiport_defect_grammar_20261103/construction/RESULT.md). S77 classifies digits1,2 and second-generation exceptions. Here **all bounded positive digits** are eventually excluded, with an exact sharp exponential bound, for unrestricted re-marking after each C2 operation. Positive result: the sharp boundary is physically realized by the zero-ready channel.

## Statement
T_0 any nonempty tournament, T_j=C2(T_(j−1),a_j), where a_j is *any actual vertex* of the parent. Let h_j=H(T_j), B_a ordered spanning two-slot path covers with distinguished second path starting at a (other slot may be empty), sigma_a=B_a−H. New vertices x (x→a only among old vertices, y→x) and y (all old→y). For every k≥2:
```
sigma_(new x)=0,
sigma_w ≥ 2 h_(k−2) ≥ 2*3^(k−2)*h_0   for EVERY other vertex w of T_k.
```
In particular the newest x is the *unique* zero-ready mark from the second generation onward. The lower floor is sharp for each k≥2 in the zero-ready channel starting from a transitive tournament at its sink, and for k≥3 along repeated marking of the preceding newest x from any initial nonempty seed. This is a positive sharp price for the allowable digit alphabet, not a general no-go for H-neutral edits, C4, or different constructions.

## Proof
Write B=T_(k−2), h=H(B), a original chosen mark, S=B_a(B)≥h; first child T=C2(B,a), H(T)=h+2S. Let x,y be its two new vertices. Three elementary observations retain different named information.

**(1) Entire end-count maximum in a child.** Every path ending at x must have y immediately before x (y otherwise cannot continue), hence exactly h such paths. A path ending y consists of a cover of original B with nonempty suffix beginning at a, linked by x→a, then y. There are S choices (the prefix may be empty). For a path ending at any old w, both y,x must occur consecutively as y→x→a, so these choices split the SAME bank of S covers by their suffix endpoint w. Thus e_x=h, e_y=S, Σ_old e_w=S, and max_w e_w(T)=S. Valid also for singleton B. In particular h(T)−e_w(T)≥h+S≥2h for every mark w. This controls the native y of the next child.

**(2) Old non-mark digit injection.** For w≠a old in B, split *any* Hamilton path of B immediately before w into prefix P and suffix Q. Replace the first slot by P followed by y→x (if P empty just y→x); second slot Q unchanged. This gives a legitimate two-slot spanning cover of T starting its second path at w, but concatenation fails since w→x. Hence it counts toward sigma_w(T), the excess of covers over actual paths (the cover injection by cutting at w is bijective onto the concatenable covers). Each original path is recovered by removing x,y and joining P,Q. Therefore sigma_w(T)≥h. Same observation on the second child with base T shows every old vertex except its selected mark has digit≥H(T)≥3h.

**(3) Old marked vertex transport and deletion receipts.** If C'=C2(C,r), then the old-r digit is exactly 2sigma_r(C)+H(C)−H(C−r), by the cited Eq.12. H(C)≥H(C−r) by vertex insertion. For the first child T:
- deleting x leaves B⇒{y}, count h. sigma_x(T)=0.
- deleting y leaves the one-birth construction, count h−e_a(B)+S. Native sigma_y(T)=h−e_a(B).
- deleting old a leaves B−a⇒y⇒x, count H(B−a)≤h.
- all other old sites have sigma≥h by (2).

Now apply a second C2 at arbitrary u∈T. The native x has sigma0, native y has digit H(T)−e_u(T)≥h+S≥2h by (1). Unmarked old sites have digit≥H(T)≥3h by (2). For the selected old site u itself use (3): if u=x it gives 2S≥2h; if u=y it gives 2(h−e_a)+(S+e_a)=2h+S−e_a≥h+S≥2h; if u=a, the deletion difference alone is≥2S; otherwise 2sigma_u(T)≥2h. This exhausts *every* mark, proving the result. Iterating h_j≥3h_(j−1) follows from S≥h at each step.

Sharpness: if the first of these two consecutive births uses a zero-ready mark, then S=h, and if the second selects that child's newest x, its old-x digit is exactly 2S=2h. The native x of every child stays zero-ready, allowing exact renewal at all depths. In this zero channel h_j=3^j h_0 for a zero-ready seed. Thus the exponential lower bound is attained, not an artifact of the estimate.

## Consequence for directed coverage
At depth k no alphabet with positive digit ≤K is available when 2*3^(k−2)h_0>K. This generalizes the historical digits1/2 obstruction to **every** fixed finite nonzero alphabet. Yet the sharp digit 2h_(k−2) is a constructive renewable large-digit option when using the previous zero-ready port. For example along the h-constant-ratio zero channel, re-marking the next old x gives child height 3 h_k + 4 h_(k−2), so ratio 31/9 relative to the current height (the old mark in T_k is the x from T_(k−1), selecting it at birth k+1). This option exists physically, not necessarily at every prospective target integer. Pure C2 therefore naturally supplies growing rather than fixed nonzero digits; an exact coverage construction must adapt the digit size or alter the underlying object.

## Independent finite checks
Subset endpoint and starting-path DP; B_a is sum over subsets containing a of s_a(subset)*h(complement). All 285 first-child boards through base order4 check end-count maximum and old-nonmark injection bound; every 1,675 second-child mark choice checks the full inequality and unique-zero mark. 231 attain the lower bound. These tests include nonstrong, transitive, singleton bases, not just strong families.

## Bridges
- S74 Markov lifetime bridge: named birth time controls which cut retains its physical capacity. This theorem also separates newest, prior newborn, old marked, and other old vertices; taking one degree histogram would lose the deletion receipt.
- S10 almost-transitive two-moment decoder: the endpoint bank is hidden by scalar H; here x/y end counts reconstruct exact one-generation floor via q.
- S76 multi-entry exact gap tariff: positive deficit emerges precisely from missing old-root deletion information, not a failed modular guess.
- Euler's all-mask repetition law for circular quotients constructs exponentially growing H; here digit price itself grows exponentially on literal C2 birth sequences. Littlewood S238's Fibonacci conditional repeated-history law is another exact named-position analogue.
- Next: combine alternate birth types with these sharp lower and upper price registers; only pure C2 is constrained. No claim about arbitrary H-preserving preparation or full Chan–Pak.
