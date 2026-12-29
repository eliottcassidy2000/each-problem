# Early substitution repeats obstruct ordinary Collatz even at high odd density

For an injective positive shortcut Collatz orbit, let p_j be the parity of x_j and let μ*=limsup of the odd fraction among p_0,…,p_(j−1). Put β=log₂3. If length-L parity factors starting at distinct i<j agree, then x_i≡x_j mod 2^L, by the standard parity-residue bijection (each additional parity pins the next dyadic digit under the affine prefix). In particular abs(x_j−x_i)≥2^L. For an injective orbit x_j→∞, so the odd additive correction to log₂ growth is o(j), even without a uniform reciprocal-budget theorem: the individual terms log₂(1+1/(3x_j)) tend to zero, then use Cesàro. It follows that
```
log₂ max_(t≤j) x_t ≤ (β μ*−1+o(1)) j
```
whenever the right coefficient is nonnegative; a negative coefficient is already impossible. Thus along any unbounded sequence of equal windows, limsup L/j ≤ β μ*−1. This is a *marked location* condition, not a bound on just the total number of factors. Without an odd-density assumption it still gives limsup L/j ≤ log₂(3/2)<1, ruling out arbitrarily long initial squares.

## Uniform substitutions and fixed shifts
Let w be a fixed point of a b-uniform substitution on s letters, b≥2, and lazily code each letter as an odd or even symbol (one output symbol per input letter). If the input fixed point repeats a letter at positions i<j, the level-r blocks at positions i b^r and j b^r agree over b^r coded symbols. Thus an injective Collatz realization requires
```
μ* ≥ (1+1/j) log₃2.
```
The same is true for every fixed forward shift of the coded word: if i>0 both blocks persist, and if i=0 discard the first fixed number of positions from both blocks. In particular the earliest repeated letter yields j≤s by pigeonhole. Any prefix square of the input gives j equal to its half-length and common blocks at least as long as j b^r, hence is unconditionally forbidden, including every fixed shift. More generally if matching state words at positions i and j have common length l, after scaling the necessary inequality is μ*≥(1+l/j)log₃2.

## An arbitrarily high density obstruction
For every b≥3, take the primitive b-uniform substitution on {A,B}
```
A ↦ A^(b−1) B,    B ↦ A^b,
```
and code A as odd. Its odd density is b/(b+1), as follows from the positive limiting two-state substitution frequencies. Its first two letters are A,A, producing scaled initial squares. Hence **no fixed shift of any word in this family** can be an injective positive Collatz orbit, even though odd density tends to 1. This is complementary to the [linear factor-complexity floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798509764956419) and [length-two primitive exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798509807422009): marked early recurrence can rule out a family that clears a coarse density threshold. No claim is made for all automatic or substitution words, nor for ordinary convergence.

Archive lenses: [blue/black marked tiling split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24183-L24191) distinguishes named placement from an aggregate class statistic; [finite-address branch closure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44617-L44625) motivates a concrete state-level obstruction; [twin path cancellation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67565-L67573) highlights that a repeated symbolic fiber still needs its named physical lifts. Here the two named lifts force an actual dyadic separation.
