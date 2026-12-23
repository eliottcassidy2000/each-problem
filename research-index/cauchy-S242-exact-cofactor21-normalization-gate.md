# S242 continuation: normalized cofactor 21 is attainable, via a unique physical ratio gate

Status: proved all-order classification of proper graft representations whose normalized output is 21, including a literal minimal-order witness. This contrasts with S242's absolute exclusion of cofactor 7. **21 itself remains a forbidden Hamilton-path count and Chan–Pak remains open.**

Source [S242 physical content normalization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session242_congruent_descent_20261110/exception/PROOF.md). Retain its proper rooted source coordinates D,E,U,d and f=U−D−d+E≥0 even. The physical graft with nonempty gadget B has H=H(B), Q=Pi2(B) (ordered two **possibly empty** paths), N=Hd+Q(D−E)+(Q−H)f, g=gcd(H,Q). For nonsink root the archived inequalities are D,d positive odd, 1≤d≤D, E≤min(d,(D−1)/2), H+Q≤N; Q≥(n_B+1)H. At n_B≥2 we also have 4|Q, so h=H/g odd positive and q=Q/g is a multiple of four.

## Exact cofactor-21 gate

**Theorem.** For a proper graft, N/g=21 iff the gadget satisfies Q=20H and the rooted source is a transitive tournament with root at its penultimate vertex. In this case g=H, and the physical output is N=21H. If the result is required strong, the source must be exactly the directed edge with its source as root. The gadget need not be primitive.

Proof: the singleton gadget has g=1 and cannot output the excluded H-count21. For other gadgets, h+q≤21, q≥2h, 4|q. The normalized equation
```
21 = h d + q(D−E) + (q−h)f
```
has the following complete list of possible integer-state solutions under just the archived scalar inequalities:
```
(h,q)  (D,d,E,f)
(1,4)  (3,1,1,4), (3,3,0,2), (5,1,0,0),
       (5,3,2,2), (5,5,1,0), (7,5,3,0)
(1,20) (1,1,0,0)
(3,8)  (1,1,0,2)
(5,16) (1,1,0,0)
```
This is a finite exhaustive Diophantine reduction: h ranges over 1,3,5, q over multiples of4 satisfying h+q≤21 and q≥2h, D≤9 from q(D−E)≥4(D+1)/2, d positive odd≤D, E in the displayed bounds and f even 0..20. Direct substitution gives the table. It is not a census of tournaments.

Eliminate (1,4): it is the actual TT2 interface, so replacement would realize the forbidden 21 on the same physical source (S242 normalization principle). Eliminate (3,8) and (5,16) by Q/H≥n_B+1; ratios 8/3 and 16/5 force n_B≤1 and ≤2 respectively, neither permitting H≥3 or ≥5. The only survivor is (1,20) with D=d=1,E=f=0. H(source)=1 implies the source is transitive. If the root has t outneighbors there, U=2^t because an ordered pair beginning at the root admits any subset of successors, with the earlier vertices forced to the other path. Thus f=0 implies U=2, t=1, the root is penultimate. Conversely any such source and a gadget Q=20H gives N=H+Q=21H. The earlier source vertices, if present, form a transitive prefix beating every graft vertex; hence strongness forces no such prefix. For the edge source the union has a directed triangle of modules (root→other vertex→B→root), so any nonempty B gives strong output.

This proves that the normalization obstruction is fundamentally different for cofactors 7 and 21: TT2 is a physical normalized pair in the seven case, but (1,20) is impossible as a free physical gadget (H=1 forces transitive, Q=2^{n_B}). Nevertheless it can be the **normalized** pair of a genuine gadget.

## Exact witness and minimum order

The strong seven-vertex gadget B with outgoing masks [122,124,73,64,12,92,16] has H=29, Q=580=20·29. Its content is 29, normalized pair (1,20). Use the directed-edge source a→b and graft B→a, b→B. The resulting strong nine-vertex tournament has masks
```
[2,508,489,497,293,257,49,369,65]
```
and H=609=21·29 (g=29). The quotient is exactly 21. The proof does not suggest 21 itself is realizable.

Independent verification counted all 128 induced subsets of B by both recursive permutation enumeration and endpoint-subset DP, then summed the ordered covers; all agree. Both methods count H=609 on the final nine-vertex board. Exhaustive labeled gadget census at orders1..6 (1+2+8+64+1024+32768=33867 matrices) finds none with Q=20H. It follows that seven is the minimum gadget order, and nine the minimum strong proper graft order with normalized cofactor21. Replay can enumerate the 2^binom(n,2) orientations and calculate H(U) by subset-endpoint DP, with H(empty)=1, then test Q=sum_U H(U)H(V−U)=20H(V). No random-search negative is used in this minimum-order proof.

## What this says about descent

For an allowed target 21p with prime p, the previously known content-7/prime lane issue is not repaired by simply excluding normalized 21. In fact 21p can have content p (the witness p=29). A primitive normalization would falsely discard this physical output. The unique ratio-Q/H=20 interface now supplies an exact characterization of that dangerous normalization lane. No general p coverage follows.

Three historical elements meet: S229's graft inverse, KPS Nov10 S22's marked abundancy ratio, and S241's physical frame amalgam (retain the input gadget, not the divided numbers). The latest peer Hardy/Shannon collaboration on slice variance (7a358a5a98396b90473dbfeb302257914ca58aea) similarly distinguishes lost additive capacity at a single slice from recoverable physical measurements at two sizes. The peer's marked Pell lift (c28139abb1640a98fd0e41ab69f72905fb07d37b) provides the corresponding arithmetic caution: a scalar norm reduction need not preserve the intended prime predicate. Here a nine-vertex exact counterexample forces that distinction, while the original exclusion of normalized cofactor seven remains intact.
