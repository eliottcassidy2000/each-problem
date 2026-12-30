# Exact composite CRT sector-grid obstruction for arbitrary parity patterns

2026-12-30. Complements the [explicit off-grid construction for repeated parity pairs](https://github.com/eliottcassidy2000/each-problem/commit/b7a75e95f271ff5ba391f99e1c6b32f08ec3838c) and clarifies which larger structure remains. This is an exact classification of a finite **sector test**, not an off-grid proof for every obstruction and not unrestricted Lonely Runner.

Let q be an odd prime, n=2q, and let v_i modulo n satisfy v_i≡c i modulo q for i=1,...,n−1. Unlike the repeated-pair theorem, allow arbitrary binary parities e_i=v_i mod2, including e_q. We ask whether there exist s,r modulo n with
```
s v_i + r i mod n ∈ {1,...,n−2} for all i.
```
The answer is exactly as follows.

* If e_q=0, such a sector vector exists iff **some pair j,j+q has unchanged index parities** (e_j=j mod2 and e_(j+q)=(j+q) mod2), or **all labels have flipped index parity** (e_i=1−(i mod2) for every i).
* If e_q=1, such a sector vector exists iff **some pair j,j+q has both entries even**, or **all entries are odd**.

These criteria hold for every c modulo q. The primitive residue-bank case has c≠0 and at least one odd entry.

## Proof

Write S=s mod2 and R=r mod2. The center i=q reduces to zero modulo q, so to be allowed its output must be q, i.e.
```
S e_q + R = 1 mod2.
```
Modulo q, every output is u i, where u=cs+r modq. Since q is prime, u either vanishes or is a unit. CRT allows any choices of S,R independently of u: choose any s residue modulo q and then r=u−cs, and lift both to the desired parities.

If u=0, all outputs are 0 or q modulo n. Thus every output must be odd, equivalently S e_i+R i=1 modulo2 for every label.

If u≠0, every pair j,j+q has nonzero common reduced residue, and only the pair j≡−u^(−1) modulo q can contain the forbidden n−1. Both its outputs must therefore be the even residue q−1, equivalently
```
S e_j+R j=0,   S e_(j+q)+R(j+q)=0 mod2.
```
Because u can be chosen arbitrarily nonzero, the targeted pair can be any pair.

If e_q=0, the center forces R=1. Then S=0 cannot satisfy either case (opposite index parities on a pair, and not all index parities odd). For S=1, nonzero u works exactly with an unchanged parity pair, and zero u works exactly with all flipped parities. If e_q=1, the center forces S+R=1. The option S=0,R=1 again fails; S=1,R=0 gives a both-even pair for nonzero u or all odd labels for zero u. This proves the exact classification.

The repeated-parity nonzero family with e_q=0 lies entirely among the obstructions in the first bullet: it has no unchanged pair and is not globally flipped. The existing off-grid theorem resolves this particular subfamily.

A time shift τ↦τ+1/2 in the s=q off-grid phase model toggles each parity shift by i mod2, so the two types of remaining grid obstructions are equivalent under this shift (center parity switches because q is odd). In particular it suffices to study the residual case e_q=1, no both-even pair, not all odd. Every such pair contains at least one shifted runner. No claim is made here that all these residual patterns have an off-grid witness, though the repeated-parity theorem resolves its identified subfamily.

The exclusion of sector n−1 is important: at its lower endpoint, closed distance 1/n is allowed. This theorem is not a classification of closed-safe exact grid times.