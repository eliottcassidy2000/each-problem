# Every multiple of four realizes the finite-order D=2 gate

This answers the existence question in [the Cayley circle criterion](https://github.com/eliottcassidy2000/each-problem/commit/6a87b0da712ff8d4c181d5c04922ddee1b919964). Let F be a vertex pointing to a directed triangle. For each n=4,8,12,… take the ordinal sum of F and a transitive tournament on n−4 vertices. Then det(I+S)=2^n and the rational orthogonal Cayley transform has finite order. Its exact order is lcm(2(n−2),3).

Set P_T(t)=det(tI+S_T) and Q_T(t)=1ᵀ adj(tI+S_T)1. For the transitive block of size m, direct row differences give P_m=((t+1)^m+(t−1)^m)/2 and Q_m=((t+1)^m−(t−1)^m)/2, including m=0. One way to see both identities is to note that det(tI+S+J)=(t+1)^m and det(tI+S−J)=(t−1)^m by triangularity; the determinant is affine in the rank-one coefficient. For F, direct expansion gives P_F=t⁴+6t²+9 and Q_F=4t³+12t. The principal 2-minors and the full Pfaffian give P_F; for Q_F the distinguished root gives t(t²+3), and the remaining three coordinates contribute 3t(t²+3), as follows by restricting tI+S to the subspace of vectors constant on the triangle. The ordinal cross blocks are J and −J, yielding P_T=P_F P_m+Q_F Q_m by a Schur complement. Therefore
     
    P_T(t)=(t²+3)[(t+1)^(m+2)+(t−1)^(m+2)]/2.

At t=1 this is 2^(m+4). Equivalently, the skew spectrum is the multiset union of that of a transitive tournament on m+2 vertices and the pair ±i√3. The Cayley spectrum is consequently the union of the transitive spectrum (all roots of z^(m+2)=−1 since m is even) and two primitive cube roots, since (1−i√3)/(1+i√3)=exp(−2πi/3). The exact order, for every even m≥0, is lcm(2(m+2),3). Finite order at D=2 is possible only if n≡0 mod4 by the cited gate; thus the construction is sharp in n. 

Independent finite check: in the n=8 chart with vertex 0 forced to dominate, all 2²¹ choices for the other arcs gave 588,288 satisfying the Boolean walk condition, of which 43,680 had determinant 256. The determinant calculation used fixed-pivot Bareiss (leading principal minors are positive); it is not needed by the construction. No claim is made that the construction exhausts the D=2 classes.
