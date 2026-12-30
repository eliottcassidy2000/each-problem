# Transfer 3217 — exact unit-residue chamber clearance
Source math 8943c6c3b521149696331adf364624af7b193c92 opus S34 unit-residue and seven-commensuration formalized. Fix positive speeds v_i, all residues r_i=(a v_i mod q) nonzero, impose no wrap in this chamber. At t=a/q+u their lifted positions are r_i/q+v_i u in [0,1]. Maximum common clearance in this chamber is exactly
  C = min_{ordered i,j} (v_j r_i+v_i(q−r_j))/(q(v_i+v_j)).
Proof: C≤clearance feasible iff all inequalities
 (c−r_i/q)/v_i ≤ u ≤ (1−c−r_j/q)/v_j
are mutually compatible, equivalent after multiplying positive denominators to c≤every displayed ratio. A rational maximizer is max_i((C−r_i/q)/v_i). The chamber contains u=0; c≥0 ensures all positions genuinely stay within it. This is the exact LP optimum, not a global optimum.

If all r_i in {2,...,q−1}, let m=min v_i,V=max v_i. The explicit left offset u=−1/(q(m+V)) gives both sides at least (1+m/(m+V))/q, improving the archived 1/q+1/(q(V+1)) for m>1,V>0. Indeed r_i/q−v_i/(q(m+V))≥(2−V/(m+V))/q, and 1−r_i/q+v_i/(q(m+V))≥(1+m/(m+V))/q. If both r=2 at speed V and r=q−1 at speed m occur, the bound is exact (opposing two affine walls meet). Example q=7,a=1,v={6,9}, residues {6,2}, m=6,V=9: time 2/15 (1/7−1/105), clearance 1/5, exact whole chamber. Symmetric no q−1 condition reflects the time direction. This is a sharpened necessary restriction for tight sets; no unrestricted LRC claim.
