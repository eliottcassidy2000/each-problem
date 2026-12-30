# Local all-prefix owners are exactly terminal owners, with a power-horizon extension

[Hadamard's two-log clock separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798659682370779) distinguishes microscopic same-clock mergers from macroscopic unequal clocks. The key extra consequence is an exact LOCAL identity for the all-prefix owner sieve, not a probabilistic comparison or a global owner-count estimate.

Let T be shortcut Collatz. From [Matveev 1998](https://www.mathnet.ru/php/archive.phtml?jrnid=im&option_lang=eng&paperid=190&wshow=paper) on linear forms in logarithms, fix effective absolute c,C>0 such that
 |u ln2-v ln3|>=c max(2,|u|,|v|)^(-C)
for any nonzero integer pair (u,v); rational multiplicative independence follows from unique factorization. Constants need not be optimized here.

Take a common cap H>=1 for all candidate starts in an integer interval I⊂[X,2X). For a start z its capped prefix is stopped on first value <z or at H. Let A_H be starts not dropping through H. Assume H^(C+1)=o(X), and diam I <= (c/8) X max(2,H)^(-C). For all sufficiently large X:
1. Every contact of two capped prefixes at a site before either strict drop has identical clocks (both shortcut length and odd count).
2. Restricted to x∈A_H∩I, the least-source all-prefix owner condition within I is IDENTICAL to least-source final-endpoint ownership within A_H∩I.
3. For each z∈[X,2X), no drop through H is exactly the literal pure prefix test 3^m>=2^N at every prefix (N,m), 1<=N<=H.

In particular for H=ceil(log2 X)^d with any fixed d, equality holds on intervals of length c' X/(log X)^(d C), not merely on polylogarithmic neighborhoods. It extends even to H=floor(X^δ) for every δ<1/(C+1); local intervals have polynomial-length X^(1-Cδ) (up to fixed constants). Complexity in bit-length is not asserted for the power horizon.

**Proof.** Along any no-drop prefix from z, write
 T^N z = (3^m/2^N)(z+U),   U>=0.
The telescoping ratio gives z+U=z∏_{odd visited v}(1+1/(3v)). Since v>=z and there are at most H terms, U<=z(exp(H/(3z))-1)<=H when H<=z. For two prefixes from x,z landing at common y, divide their normalized affine equations:
 2^(N-N')3^(m'-m)=(x+U)/(z+U').
After taking natural logs the magnitude is at most (|x-z|+2H)/X, by the mean value theorem on quantities >=X. Under the hypotheses this is strictly smaller than c max(2,H)^(-C); hence the clock difference vanishes. Terminal-drop contacts of a smaller root z<x with a no-drop prefix of x cannot occur, since the drop endpoint is <z<x. Thus all relevant comparisons use genuine no-drop prefixes.

If x survives the cap and a smaller z∈I has any contact with its prefix, both contacts occur at the same time by the first assertion. The earlier sites of z are >=z. Thereafter its trajectory is identical, at equal times, to the trajectory of x; the latter stays >=x>z through H. So z also survives H and T^H z=T^H x. Conversely equality at time H is itself a prefix contact. This proves equality of the restricted owner conditions, including smaller starts not originally assumed to survive the cap.

Finally, pure prefix inequality implies no drop because the affine correction is nonnegative. Conversely if there is no drop and a coefficient is below one, N ln2-m ln3 is positive and at least c max(2,H)^(-C); yet T^N z>=z gives N ln2-m ln3<=ln(1+U/z)<=H/X. Contradiction under the assumed scale. This proves exactness for entire caps.

**What follows:** the extra removals by all-prefix ownership over terminal ownership (at common horizon) must involve contacts outside the above local separation window. In a ratio-crossing compiler with varying stopping times the local terminal equivalence need not hold; the theorem is for common caps, including fixed multiples of the dyadic logarithmic clock. It does not bound the remote-contact owner set or prove convergence. It points to a coarse-scale quotient of physical inverse trees: local mergers contract synchronously to terminals while cross-clock links move by a macroscopic distance. The remaining arbitrary weak-component minimum is not determined by this finite observation.

Archive lenses:
- [Moving-span Erdős–Straus witness clusters](https://github.com/eliottcassidy2000/math/commit/1e199bdfb2ea4c1b62b1fe54444d57e62d4f0c34): close witnesses differ from all witnesses; choose a literal width.
- [Uniform two-scale signed-window seam](https://github.com/eliottcassidy2000/math/commit/567441c971b2c8b13769b1b679ff81936dbe88a3): microscopic and macroscopic regimes carry distinct constraints.
- [Rooted Hamilton gap at 63](https://github.com/eliottcassidy2000/math/commit/4f6b70f1720dbc6e278c9f38762701647ec75808): an actual terminal representative and source/contact order must be retained together. The analogy is a named terminal reduction, not a proof of a connection between the two conjectures.
