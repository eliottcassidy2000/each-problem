# Quarter-clearance pair cusps recover primitive speed ratios

Let M(h;v,w) be the measure of times on R/Z with both distances to the nearest integer at least h. Write (a,b)=(v,w)/gcd(v,w), unordered if no endpoint is marked. Common scaling of both speeds preserves the measure. Put J=M'(1/4+)-M'(1/4-). Then

- If one of a,b is even, M(1/4)=1/4 and J=0.
- If ab=1 mod 4, M(1/4)=1/4+1/(4ab) and J=-2|1/a-1/b|.
- If ab=3 mod 4, M(1/4)=1/4-1/(4ab) and J=2(1/a+1/b).

Thus for an equal-valuation pair, the value gives the product and the derivative jump gives the sum or difference, determining the unordered primitive ratio. The exceptional mixed-valuation case records only that the valuations differ.

**Value.** Put q(t)=2·1[||t||>=1/4]-1. Its cosine Fourier coefficient at odd positive k is -4χ₄(k)/(πk) and all other coefficients vanish. In the product q(at)q(bt) only indices (bj,aj) survive. There are none in the mixed-valuation case; otherwise Parseval and Σ_{j odd}j⁻²=π²/8 give χ₄(ab)/(ab). The 1/4 normalization follows since each q has mean zero.

**Jump.** The safe comb for speed a consists of [(j+h)/a,(j+1-h)/a]. At h=1/4 coprimality forces any coincident endpoints to be t=1/4 or t=3/4, and both exist exactly when a,b are odd. For ab=1 mod 4 the two endpoints have the same type at each coincidence, so the intersection length loses slope |1/a−1/b| (switch between the two bounding lines). For ab=3 mod 4 they have opposite types: the interval pinches to zero, giving a positive slope jump 1/a+1/b. The unconstrained opposite end in the first case has a neighborhood of positive overlap, and no other endpoints change their order sufficiently near 1/4.

In the four-speed collision (2,5,6,11) versus (18,1,54,55), labels 2,4 have the same pair mass 27/110 but their jumps are -12/55 and -108/55. Thus measuring the local pair response distinguishes the two examples without measuring the four-way mass.

**Valuation profile.** A centered product on a subset vanishes when its minimum v₂ class occurs an odd number of times: translation by 1/2^(1+min v₂) flips precisely those factors. In particular if every occupied valuation class has odd size then the full intersection is recovered from its proper intersections, via the vanishing full centered moment. The labeled membership partition of the valuation classes is itself recovered from the quarter pair values. The order of the classes is not recovered. A least valuation singleton also gives an exact factor 1/2 in mass after deleting that singleton.

**Checks.** Both formulas were tested by direct integer breakpoint clipping on all 2,016 unordered distinct pairs up to 64, with threshold 1/4 and nearby thresholds (100000±1)/400000. A separate finite scan considered all 3,183,545 four-element speed sets up to 95, retaining point intersections. Of these, 1,501 had empty *closed* safe set. None matched a positive-mass set on all labeled proper intersection masses. The scan uses integer endpoints on denominator 4·lcm(speeds) for each subset; hashing reduced rational pair and triple masses under all 24 labelings. This bound neither excludes an unbounded example nor settles the higher-order zero-versus-positive lifting problem.
