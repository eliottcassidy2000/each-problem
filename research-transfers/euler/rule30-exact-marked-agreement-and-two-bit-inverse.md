# Exact marked agreement sets for one step of Rule 30 on a ring

Let n≥3 and R(x)_i=x_(i−1) XOR (x_i OR x_(i+1)), with indices modulo n. For distinct x,y with R(x)=R(y) write E={i:x_i=y_i}. Two distinct marked sites are close if their circular distance is at most two.

**Exact law.** The number of unordered pairs with a given agreement set E is one if E is empty; 2^(|E|−1) if E is nonempty and has no close pair; otherwise zero. Hence a fixed set of marked input bits, retained together with the entire output R(x), recovers every input iff it contains a close pair. In particular the optimal number of fixed input marks is exactly two, and not every placement of two bits works.

**Proof.** Put d_i=x_i XOR y_i. Equality of outputs says that toggling the two OR inputs according to (d_i,d_(i+1)) changes their OR by d_(i−1). When both inputs are toggled, their OR changes iff x_i=x_(i+1). When exactly one is toggled, the OR changes iff the untoggled bit is zero. When neither is toggled, the OR cannot change.

Consecutive zeros in d force another zero immediately to their left, so they force all d=0 and cannot occur for distinct inputs. A 0,1,0 segment is also impossible: its second zero would have to be 1 in x for the OR at the intervening site to stay unchanged, and 0 in x for the OR at the second zero to change. This proves the spacing condition.

If E is nonempty and separated as stated, each shared bit is forced to zero by the output at its own site. Each intervening run of changed bits has length at least two. Its first two bits in x must be opposite (previous d is 0), and from its second bit onward all are equal (previous d is 1). The last changed site borders a shared zero, so its OR changes as required. These conditions suffice and give one free bit per run. Swapping x,y flips every free bit, giving exactly 2^(|E|−1) unordered pairs. If E is empty all adjacent x bits must agree, leaving only the all-zero/all-one pair.

Consequently any read bank without a close pair is fooled by a pair agreeing at precisely those read sites, and any bank with a close pair is injective. For adjacent read sites, the inverse is an explicit right-to-left sweep: x_(i−1)=R(x)_i XOR (x_i OR x_(i+1)). Distance two suffices by the agreement theorem even without adjacent retained bits.

Independent exhaustive replay groups all inputs by output, tabulates the agreement mask of each unordered pair, and compares the above formula on all 16,376 masks at 3≤n≤13. This is a marked, single-step periodic-ring statement, not a claim about long-time central columns. For related results on bi-infinite configurations see [Wolfram Institute's Rule 30 preimage catalogue](https://github.com/WolframInstitute/Rule30PrizeKit/blob/main/equivalents/CATALOG.md); for the complementary linear read see [Rule 90/150 Jordan clocks](https://github.com/eliottcassidy2000/each-problem/commit/a886894e62fa25665edff97ba3d9aa8c7f89ad15).
