# S27/S28 handoff: a self-converse factor budget for the chart class

[Combined close-out](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3362-from-kind-pasteur-2026-11-13-kind-pasteur-2026-11-13-s27s2.md). This joint handoff is a manifest record distinct from the two source proof packets. The following extension uses its intersection rather than recounting either census.

For a hereditary tournament class, seek a self-converse chart witness with Hamilton count H>1. Delete all singleton SCCs: the result stays in the class, remains self-converse, and keeps H. The surviving ordered component word has the form
```
C₁,…,C_l, [D], C_l^op,…,C₁^op
```
up to component isomorphism; the optional D is strong and self-converse. Indeed an isomorphism to the converse reverses the intrinsic order of the strong components and pairs each with the converse of its mirror. In particular H=d·b² where d=H(D) (or 1 if no center) and b=∏H(C_i). This is a necessary physical center test even when chartability is not closed under joining the individual components.

Use the S27 increasing strong-count floor f(n), and let M(b) bound the largest singleton-free order for component product b via the divisor recursion in the preceding S27 note, with M(1)=0. Replace the unrestricted cap M(H) by
```
max over b²|H with admissible center d=H/b² of [2M(b)+B_SC(d)].
```
Here B_SC(1)=0 and B_SC(d) is an upper bound for the order of a strong self-converse member of the class with count d (or exclude the center if none exists). The ordinary strong cap from f is legal, and a finite center census tightens it. Enumerating only mirror words within this cap, followed by whole-word chart membership, is a complete decision procedure. The cap is not itself a positive criterion.

A squarefree H forces a single strong center rather than any combination of compatible scalar factors. For H=7 times a different prime this certifies why neither a matched pair of components nor a non-self-converse chart witness can pay the center debt. For a square H it is wrong to declare the middle absent: a strong self-converse center can itself have a square count. The S28 warning that the slot profile forgets self-converseness therefore applies exactly where the center admissibility check is needed.
