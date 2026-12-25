# Euclidean collar reduction fits any positive one-halving margin

Suppose two matched pairs of shortcut words preserve one fixed affine relation on the two entrances. One pair \(E\) is expanding and strictly clears homogeneous slope one at every nonempty prefix. The other \(C\) is contracting and every proper prefix strictly exceeds its own terminal slope. In each pair the two arms have the same length and odd count. Assume the two terminal slopes \(e>1>c\) are multiplicatively independent.

There is a purely rational reduction that shrinks the collar strip to any positive width, without changing the affine relation. Concatenate \(EC\) on each arm. If \(ec>1\), use \(EC\) in place of \(E\); it remains expanding with all prefixes strictly above one. If \(ec<1\), use \(EC\) in place of \(C\); it remains contracting with all proper prefixes strictly above \(ec\). Before the seam of this concatenation the prefixes are either strictly above one or at its entrance; after the seam their slopes are \(e\) times prefixes of \(C\) and therefore strictly above \(ec\) except at the end. The transformation preserves the relation because both old pairs did.

In the positive variables \(\alpha=\log_2 e,\ \beta=-\log_2 c\), the operation subtracts the smaller from the larger. Multiplicative independence is preserved by the elementary unimodular operation and excludes a zero remainder. The subtractive Euclidean algorithm makes \(\alpha+\beta\) arbitrarily small: whenever the smaller changes, it is replaced by the remainder of division of the larger by the smaller; the usual Euclidean descent then tends to zero. The implementation compares \(ec\) with one using integers; it needs no rounded logarithms.

Now aim to prepend collars to a strict fresh-join founder whose larger terminal slope \(R\) lies strictly below two. Reduce the strip until \(e/c<2/R\), then apply the feedback rule: at \(s>1/c\) use \(C\), otherwise \(E\). At every nonempty stage \(1<s\le e/c\) and all proper physical prefix slopes clear one. Thus arbitrarily long collar prefixes fit the original one-halving window. If the founder's affine relation is respected, the original exit congruences remain compatible in the two concrete cases below. CRT and the ordinary prefix argument supply a whole progression of positive exits, and the no-cycle-before-first-drop argument gives a fresh join.

## The narrow 4/7 ghost founder fits

Use the 30-step, 19-odd expanding ghost collar and the 27-step, 17-odd contracting ghost collar, both preserving \(8x-9y=1\). Their slopes are \(e=3^{19}/2^{30}\), \(c=3^{17}/2^{27}\); their exponent-pair determinant is nonzero. Set the new collars to \(E'=EC^2\) and \(C'=EC^3\). The exact slopes are \(3^{53}/2^{84}>1\) and \(3^{70}/2^{111}<1\), with strip ratio \(e'/c'=1/c\). These concatenations have the required prefix properties by the same argument, since \(EC^2\) stays expanding and only the final copy in \(EC^3\) goes below one.

The 4/7 founder \(\mathtt{1101}/\mathtt{1111100}\) has larger slope \(3^5/2^7=243/128\), leaving a narrow band not covered by the unreduced 30/27 pair. But now
\[
 \frac{243}{128}\frac{e'}{c'}=\frac{2^{20}}{3^{12}}<2.
\]
Hence the shortest known unequal ghost founder also has arbitrarily long paired strict ascents with exactly one final halving. The first expanding reduced collar gives lengths 88 and 91; the feedback generates an unbounded finite ladder. The arithmetic constants and physical CRT are handled as in the [17/20-founder construction](https://github.com/eliottcassidy2000/each-problem/commit/ce84bce73c48e2300377b223f2f440f113157195). For the equal-slope gap-four relation, the same reduction keeps displacement four and can fit any strictly feasible homogeneous cooling margin on a compatible founder.

The result is a word-level semigroup construction. The residue classes for successive lengths are not asserted to contain a common positive-integer seed.
