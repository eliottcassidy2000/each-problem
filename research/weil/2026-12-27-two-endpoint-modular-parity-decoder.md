# Two named endpoints: modular substitution parity decoder

Follow-up to the [two-bit rooted decoder](https://github.com/eliottcassidy2000/each-problem/commit/1ffa456e4febd584535efce328987aa9dd34c14d). Write F_{uv}, H_{uv} for all simple paths, respectively Hamilton paths, with specified first vertex u and last vertex v, u≠v. For a single endpoint use root-start F,H or root-end F,H (the latter are root-start values in the converse).

## Distinct fibers
Suppose u∈G_i, v∈G_j, i≠j. For e,f∈{0,1}, let q_{ef} count quotient run words starting i, ending j, visiting i exactly 1+e times and j exactly 1+f times, and every other site at most once; require arcs between successive letters. Let h_{ef} restrict to words visiting all quotient vertices. For the root-start register (A,B) in G_i and root-end register (C,D) in G_j, set
 x_F=(A,A+B), y_F=(C,C+D),
 x_H=(B,A+B), y_H=(D,C+D).
Then F_{uv}=Σ q_{ef} x_F(e)y_F(f), and H_{uv}=Σ h_{ef} x_H(e)y_H(f), over F2. Thus the distinct-fiber interaction is a named bilinear bank of four entries per observer, with just two bits at each endpoint.

Proof: swap any two repeated runs of any unmarked fiber; swap any two non-initial runs of i or any two nonterminal runs of j. They are all fixed-point-free involutions preserving endpoints. Remaining run words have the prescribed form. The lone marked run contributes its own F or H; two runs contribute F+H because the anchored run must leave a nonempty complement and the unanchored run on that complement has odd parity. Every other visited fiber contributes one by Rédei. In the spanning case all quotient vertices must be visited. Product and sum give the stated formulas.

## Same fiber
For u,v∈G_i, retain the four bits E_F=F_{uv}(G_i), E_H=H_{uv}(G_i), P_F and P_H, where P_F counts ordered pairs of vertex-disjoint nonempty paths, first starting u, second ending v, and P_H restricts to pairs whose union is all of G_i. Singletons allowed. For r=1,2,3 let q_r be quotient walks starting and ending i, visiting i exactly r times and the other vertices at most once, and let h_r require all quotient vertices. Then
 F_{uv}(T)=q_1 E_F+q_2 P_F+q_3(P_F+P_H),
 H_{uv}(T)=h_1 E_H+h_2 P_H+h_3(P_F+P_H).
Here q_1=1 and h_1=1 iff the quotient is a singleton. At least four visits to i allow swapping two intermediate runs; two visits give exactly the ordered disjoint endpoint-path pack; three visits mean the first and last anchored paths must leave a nonempty complement for the odd-parity middle run. Thus four bits suffice. No four-bit optimality claim. This is a substitution identity for the single path observer, not yet a complete recursion for the internal two-path-pack observer P, whose general modular compression is separate.

Independent checks: 800 seeded random multi-fiber tournaments, exact simple path enumeration for all ordered distinct named endpoints, 25,276 comparisons including 6,298 same-fiber pairs. Direct pack enumeration formed all rooted-start and converse-rooted-start path supports with multiplicity and tested pairwise disjointness. No mismatch. These tests supplement, not replace, the run-swap proof.

Archive roots: [paired endpoint-marginal loss](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da), [two-port transfer](https://github.com/eliottcassidy2000/each-problem/commit/96a61aad0a3f0d145a3976385492d5bc6d76487a), [marked cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). Unlike the one-root decoder the same-fiber result needs joint pack data, and the proof makes the distinction literal.
