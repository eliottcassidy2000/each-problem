# S217: sharp binary run defect and density obstruction beyond low-run shortcuts

[Archived S217 run-entropy theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md) gives a reversal-product expression for the three-core star-closure grammar, exact positive run defect, nonsharp bound delta<=3r/4, and zero-density low-run recipes. We sharpen the extremum and prove a different obstruction on small actual reversal defect, even without a restriction on number of runs.

## Theorem 1 (sharp run envelope)

For a binary word with r>=1 maximal one-runs, let delta be the archive's defect n*rev_a(n)/2^a - f(n). Then

    delta <= 2r/3 - 2/9 + 2/(9*4^r),

with equality exactly for the alternating word 101...01 of length 2r-1, with arbitrary leading/trailing zero padding. For fixed bit length a>=1, the maximum is obtained at r=ceil(a/2), uniquely when a odd; when a even exactly two words maximize (leading or trailing zero with the odd-length alternating body). In particular delta<2r/3, improving the previous 3r/4.

Proof. Track the reversed-prefix register v and the last bit e. The archived recursion is v'=(b+v)/2; delta' = delta + b[(1+v)/2-e], e'=b. In a run of length ell beginning with preceding reversed register u (and previous bit0), the contribution is u+(1-u)/2^ell and outgoing v=1-(1-u)/2^ell.

If ell>=2, delete the last one in that run. At the end of that run delta increases by t=(1-u)/2^ell>0, and v decreases by exactly t. The last bit remains1. For any fixed suffix the dependence of its incremental delta on its initial v has slope sum_(positions i with bit1)2^(-i), i indexed from1. This sum is <1 for every finite suffix; e's initial value is unchanged. Thus the future loss due to the smaller v is strictly less than the immediate gain t. Removing any extra one strictly improves delta.

If a zero gap between two one-runs has length >=2, delete one zero from it. This leaves the delta at the end of the gap unchanged and strictly increases v, since the preceding run ended with positive register. The last bit remains0 and a later one exists, so the future slope is positive and the total delta strictly increases. Leading and trailing zeros do not change delta. Compress every non-singleton run and every internal multi-zero gap: the result is exactly the alternating word of length 2r-1. Its delta is the archive's geometric-series value (equation4). This gives equality claims. Adding another distinct run increases that formula strictly, so for fixed length maximize r at ceil(a/2); this leaves no spare internal bits. QED.

In S217 formula (5) replace 3h r/4 by h times the exact displayed bound separately on each padding side. The log-sized reversal correction is not abolished, but its extremal constants and maximizers are now explicit.

## Theorem 2 (low actual defect cannot amplify to a tail)

For any fixed finite core-cut bank of the archived transitive two-sided padding/star grammar, fix 0<=theta<1/8. Count targets N<=X that admit at least one legal recipe with

    delta(P)+delta(R) <= theta log_2 N.

Their number is O_B(X^(1-eta) (log X)^2), where

    eta = min{(1-8theta)/2, (1-8theta)^2/(128 ln 2)} >0.

Thus restricting the ACTUAL reversal defect to less than (1/8-epsilon)log_2 N cannot give an eventual full tail. This does not require a low run count. For the full correction D in the archive's formula (5), the same conclusion applies to D/h <= theta log_2 N after shifting theta slightly upward (the core-dependent B/h is bounded).

Proof. For a length-a uniformly random marked binary word b, expanding the exact recurrence gives the quadratic form

    delta = (1/2) sum_i b_i
              -(3/4) sum_i b_i b_(i+1)
              + sum_(d>=2) 2^(-d-1) sum_i b_i b_(i+d).

This follows by summing v of the prefixes, and subtracting each adjacent pair exactly once. With independent fair bits, E delta=a/8+2^(-a)/4 for a>=1 (empty word delta=0). Changing any bit has absolute effect at most1: the negative incident weights total at worst -3/2, the positive incident weights total at most1/2, plus the linear 1/2. Therefore the sum of defects on independent a,b padded strings has E>=k/8, k=a+b, and bounded-difference constants <=1 at each of the k sites. The standard bounded-differences estimate gives Pr(delta_sum <= E-t) <= exp(-2t²/k). This follows by exposing bits, applying Hoeffding's exponential bound at each bounded martingale difference, and optimizing the exponential parameter.

As in S217's proof, every legal recipe at N<=X has k<=L=floor(log_2 X), from its positive main coefficient. Let ell=log_2 X, lambda=(1+8theta)/2. For k<lambda ell there are at most 2^k binary padding pairs at each split; summing over lengths/splits and a fixed bank gives O_B(X^lambda (log X)^2). For k>=lambda ell the required defect is <=theta ell, below its unconditional mean by at least ((1-8theta)/16)ell. The bounded-difference estimate and k<=ell bound the fraction of those binary pairs by exp(-(1-8theta)^2 ell/128)=X^(-(1-8theta)^2/(128 ln2)). Multiplying by at most X words per split and summing the O((log X)^2) splits gives the second bound. Filtering legality and identifying duplicate targets can only reduce these counts. Combining the short and long lengths proves the theorem.

A word can have many runs while still having small defect (longer run lengths and gaps). This condition therefore prices the real logarithmic correction rather than the number of named runs. It concerns existence of a low-defect recipe per target and not the distribution of arbitrary tournament counts. The threshold 1/8 is the mean threshold of the argument, not a proved sufficient value for all-target coverage.

## Exact finite control

A JS replay evaluated all 1,048,574 padded words of lengths1..19. The recurrence used dyadic fractions exactly representable in double precision at these lengths. Every fixed-r maximum bound holds; the equality census has one maximizer at odd lengths and two at even lengths. The proof above is independent of this finite check. The quadratic mean uses elementary finite geometric sums.

## Cross-topic dictionary

- Historical square-root chamber S14: adjacent-one suppression in an antipalindromic board now has an exact variational law; alternating one-runs maximize the remaining signed interaction, rather than an arbitrary square shell.
- The earlier Collatz parity-run budget and Rule90 Sierpiński filter separate mere run count from a weighted carry; here the actual binary reversal correction has sharp all-word bound and its own concentration obstruction.
- The S213 opposite-end Bernoulli factorization permits large linear defects in its small-scale correction; the present result prices them, not the leading normalized distribution. The three-core integer inverse cannot discard the defect and round the product.
- Riemann's named-window packing and Erdős's explicit divisor read budget are related examples in which a typical scalar statistic can be sharply bounded while actual coverage still requires the marked state.

No proof of universal three-core occupancy, Collatz, or Chan-Pak follows.
