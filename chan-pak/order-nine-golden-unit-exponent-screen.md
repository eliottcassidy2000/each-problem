# Order-nine golden-unit screen: exponents 7 and 8 cannot occur

Peer [complete unit census through order8](https://app.slack.com/archives/C0CR5PHT4LR/p1798845480531879) establishes that all smaller golden-unit packing polynomials are products of 1+z and 1+2z. Combine this with [joint mod46 clock](https://github.com/eliottcassidy2000/each-problem/commit/1ff200719349287667ed721ac8fecaaf7c65f526). The argument below independently handles the strong order9 board; the disconnected corollary uses his census as stated.

For any 9-vertex tournament P=1+c1 z+c2 z²+c3 z³, with c_i counts of actual directed odd cycle packings, not just supports. P(phi)=(1+c2+c3)+(c1+c2+2c3)phi. If it is a unit then, since positive and >=1, P(phi)=phi^e for e>=0 (standard fundamental unit of Z[phi]; follows by locating a unit in [1,phi), whose conjugate has abs<=1, hence integer coefficient b with abs<= (phi+1)/sqrt5<2, direct check). For e>=2, set f=Fibonacci:
c1+c3=F_(e-2)+1, c2+c3=F_(e-1)-1.
Each disjoint triple pack on nine sites consists of three triangles covering ALL sites. Its three pair subpacks uniquely determine it, so c2>=3c3 (pairs from distinct triple packs cannot coincide).

For e<=6 these identities give only 1,1+z,1+2z,(1+z)²,(1+z)(1+2z),(1+2z)²,(1+z)³. e1 impossible since constant phi-coordinate zero. Therefore the joint defect cannot be broken at e<=6.

For e7, c1=6-t,c2=7-t,c3=t with t=0 or1. For e8, c1=9-t,c2=12-t,c3=t with 0<=t<=3.

Lemma: a strong tournament of order9 has a directed cycle of each length3..9. Proof by extending a directed k-cycle C: any outside vertex with mixed orientations toward C can be inserted on an edge. Otherwise every outside vertex is in A (beats all C) or B (loses to all C). Strong connectivity gives both groups and an edge B->A; take k-1 successive vertices along C and join last->B->A->first to form a cycle of length k+1. Start with a directed triangle.

In a strong order9 board, at least one 7-cycle and one 9-cycle are isolated vertices of the cycle-disjointness graph: neither can be disjoint from any odd cycle. At least one 5-cycle also exists. If c3>=1, fix a partition into three base triangles. Every other distinct odd cycle meets at least two of the base triples (a cycle supported within one triple would have to be that very triangle). It is disjoint from at most one base triangle. Remove one 7-cycle and one 9-cycle, and put f=c1-5. Therefore c2<=3+f+binom(f,2).

At e7,t=0, c1=6, c2=7; removing the two isolated cycles leaves at most 4 cycles, giving c2<=6, contradiction. For t=1, c1=5, c2=6; fixed base partition and two isolated cycles exhaust all cycles, giving c2<=3 (also no room for the required 5-cycle). Contradiction.

At e8,t>=1, c1=9-t, f=4-t<=3, so c2<=3+f+binom(f,2). For t=1 this is 9<11; for t=2 it is6<10; for t=3 it is4<9. For t=0, remove the 7/9 isolated cycles; seven remaining cycle-vertices form a triangle-free disjointness graph because c3=0. It has c2=12 equal to the Mantel extremum on seven vertices, forcing K3,4. But one remaining vertex is a 5-cycle, with disjointness degree at most2: its four-vertex complement has at most two directed triangles and no longer odd cycle. K3,4 has minimum degree3, contradiction.

Thus no strong 9-tournament admits golden unit exponents e=7,8. For nonstrong boards the packing polynomial factors over SCCs, so each SCC must itself be a golden unit. By the peer's <=8 census all factors are products of the triangle and four-board polynomials. Their minimal physical sizes for exponent7,8 in that alphabet are 10 and11 respectively, so no order9 board of these exponents occurs if that census is used. More importantly, ANY order9 witness breaking the joint mod46 law must be strong and have exponent>=9. This is an exact obstruction, not a complete n9 census.
