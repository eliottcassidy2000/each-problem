# Off-grid sector witnesses for a composite CRT obstruction family

2026-12-30. A scoped composite-modulus analogue for one explicit obstruction family of Sungkawichai–Trakulthongchai, [arXiv:2604.23906v3](https://arxiv.org/pdf/2604.23906v3), Proposition 4.1 and Lemmas 4.2–4.3. Those results use k+1 prime; their polynomial argument does not automatically extend to k+1=2q. Here we prove an explicit replacement for a family of composite sector obstructions, not for all residue vectors. No computational claim in that preprint is assumed.

## 1. Family and exact obstruction on the original sector grid

Let q≥3 be an odd prime and n=2q. Index 1,...,n−1. Fix c modulo q, and a binary parity pattern e_j for j=1,...,q−1, repeated at j+q; at the center set e_q=0. Define v_i modulo n by
```
v_i ≡ c i (mod q),   v_i ≡ e_i (mod 2).
```
Thus v_j=v_(j+q) modulo n, and v_q=0. When c is nonzero and the parity mask is nonzero, this residue bank is primitive modulo n, meaning gcd(n,v_1,...,v_(n−1))=1. The all-zero parity pattern is nonprimitive by factor2; c=0 is nonprimitive by factor q regardless of parity. The off-grid construction below still works for c=0 whenever the parity mask is nonzero.

For a real τ put B_i(τ)=floor(n{iτ}) modulo n. The desired **sector** property is
```
s v_i + B_i(τ) mod n ∈ {1,...,n−2} for every i.
```
At τ=r/n, one has B_i=ri mod n. No s,r modulo n satisfy the sector property for this family: if r is even, the center i=q gives0. If r is odd, the pair j,j+q gives antipodal sector values (their v entries agree and their index terms differ by q). Their common reduction modulo q is (sc+r)j. If sc+r=0 modq, it is0 for every pair, and one antipodal member is the forbidden0. Otherwise some j gives q−1 modulo q, and one antipodal member is the forbidden n−1. Thus the sector test fails on the entire original grid, even though this does **not** imply failure of closed loneliness at exact grid phases: sector n−1 is prohibited by this stronger test but its lower endpoint is a valid closed witness.

## 2. Explicit construction off-grid for every nonzero parity mask

In all cases choose the single multiplier s=q. Then s v_i/n is exactly the half-turn shift e_i/2 modulo one, independent of c. It remains to find an open interval of τ on which
```
||iτ+e_i/2|| > 1/(2q),  for i=1,...,2q−1.
```
Strict safety implies the desired sector values in {1,...,n−2}. We give an explicit construction, with no exhaustive search in q.

### Case A: the mask has a doubling boundary

If e is not invariant under the permutation j↦2j modulo q of nonzero indices, then there exists i with e_i=1 and e_(i/2)=0 (walk along a doubling cycle; a nonconstant binary cycle has such a transition). Choose a≡−i^(-1) modulo q and set
```
X=nτ=2a+α,    1/q<α<2/(2q−1).
```
For every 1≤j≤q−1,
```
floor(jX) ≡ 2aj     (mod n),
floor((j+q)X) ≡ 2aj+1 (mod n),
floor(qX) ≡ 1        (mod n).
```
These follow from jα<1 and 1<(j+q)α<2 throughout the specified open interval; all fractional parts are strictly away from integer walls. A pair with e_j=0 can have a forbidden sector only when its low even residue is n−2, i.e. aj≡−1 modq, which is exactly j=i. A pair with e_j=1 can have a forbidden sector only when the low even residue is q−1, since adding q makes it n−1 and its successor0; this is aj≡−1/2 modq, exactly j=i/2. Both possibilities are excluded by the chosen boundary. All other shifted sectors are allowed, and the center is sector1.

Thus the whole interval works and has τ-length exactly
```
[2/(2q−1)−1/q]/(2q) = 1/[2q²(2q−1)].
```

### Case B: the mask is a nonempty union of doubling cycles

Choose any included cycle. It contains an odd integer: successive doubling before the first wrap grows strictly, and the first wrap modulo odd q produces an odd value.

Every such cycle has an odd representative b with either b<q/3 or b>2q/3, except the small q=3 case where b=1=q/3 is available. Indeed an odd b in the upper-middle range q/2<b<2q/3 has next iterate 2b−q odd and <q/3. An odd b in the lower-middle range q/3<b<q/2 has its second iterate 4b−q odd and strictly larger than b. Repeat while it stays in that lower-middle range; finite strict increase forces an exit, after which the upper-middle argument or the large-b alternative applies. For primes q>3 the stated range endpoints cannot be integral (q/2 is not integral either).

**Large odd b:** if 2q/3<b<q, choose τ=1/b. The only positive indices below 2q divisible by b are b,2b. Both are in the chosen doubling cycle modulo q, so both have e=1 and shifted phase 1/2. Every other index j has unshifted phase a nonzero multiple of 1/b; because b is odd, after either half-shift it has distance at least 1/(2b)>1/(2q). Thus all clear strictly.

The minimum margin above 1/(2q) is at least (q−b)/(2bq). Each phase clearance is (2q−1)-Lipschitz in τ, so the witness has an open neighborhood of length at least
```
(q−b)/(bq(2q−1)) > 1/[2q²(2q−1)].
```

**Small odd b:** if b<q/3 (or q=3,b=1), choose τ=1/b+ε (modulo1) with
```
1/(6bq) < ε < min(1/(4bq), (1/(2b)−1/(2q))/(2q−1)).
```
The interval is nonempty since 3b<q+1. For nonmultiples of b, at τ=1/b both possible parity-shifted clearances are at least1/(2b), and motion by at most (2q−1)ε leaves them strictly above 1/(2q). A multiple mb moves from phase0 by mbε, with no wrap and total motion less than 1/(2b)−1/(2q)≤1/2−1/(2q); hence after a half-shift it clears. The first two multiples b,2b have e=1 because the mask contains the chosen doubling cycle. All further multiples m≥3 are also clear even without any shift, because m b ε>1/(2q), and their motion is below 1/2−1/(2q). This also handles the center index q when b=1. Consequently every index is strictly clear.

The interval length is the minimum of
```
1/(12bq),   (q+1−3b)/(6bq(2q−1)),
```
both at least 1/[2q²(2q−1)] because b≤q/3 and the latter numerator is a positive integer. This proves the same uniform open-interval bound as Case A.

Together these cases prove the claimed sector property for every nonzero parity pattern in this composite obstruction family, by a literal rational-time construction.

## 3. Quantitative eventual-properness consequence

Let P be any auxiliary prime with P>2q²(2q−1). Suppose actual positive integer speeds u_i satisfy
```
u_i≡i mod P,   u_i≡v_i mod n,
```
with the v_i from §1. Since each constructed strictly safe τ interval has length at least 1/[2q²(2q−1)]>1/P, it contains some r/P strictly in its interior. At the actual rational time
```
t=1/2 + r/P   (mod1),
```
the runner phases are exactly e_i/2+i r/P modulo one, because u_i's parity and residue modulo P are fixed. All therefore clear the threshold 1/n strictly.

In the language of the cited finite-checking method, the lift family with this repeated-parity CRT pattern is proper at modulus nP by a genuine witness if the parity pattern is nonzero; if it is all zero, every u_i is even so the gcd clause applies. For c=0 the residue bank also has gcd q, though the same witness construction still works in the nonzero parity case. When c≠0 and the parity pattern is nonzero, gcd(n,u_1,...,u_(n−1))=1, so the construction addresses the primitive composite obstruction rather than treating it as trivial by a common factor.

The auxiliary bound here follows from the explicit open intervals. It does not assume the smaller prime-grid chamber bound from Lemma 4.3 for an arbitrary off-grid chamber.

This is a composite analogue restricted to one structurally defined CRT fibre family, including q−1 primitive choices of c. It does not show that every residue vector modulo 2q has the sector property, nor prove the general fourteen-runner conjecture.