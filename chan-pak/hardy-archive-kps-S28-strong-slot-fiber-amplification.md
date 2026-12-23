# KPS S28: recursive strong mixed-converse slot fibers

Source [S28 exact pairing census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s28_exact_pairing_sc_census_20261113/README.md). Full slot equality is preserved by arbitrary uniform substitutions (inherited S268/S310). This note proves arbitrarily large physical STRONG Q fibers that simultaneously contain self-converse and non-self-converse classes.

Base: independent labelled enumeration of strong boards of orders 5 and 6, canonicalizing permutations within sorted outdegree classes, gives 6 and 35 classes, respectively. At order6 the four distinct strong classes
    A=(50,16,3,7,12,30), B=(52,17,2,7,12,30),
    C=(34,20,1,7,13,30), D=(42,20,1,6,13,30)
have the same ordered nonempty-cover profile
    (29,262,972,1848,1800,720).
A,B are self-converse; C,D form a nonself-converse pair. These are all strong classes in that profile at order6 (finite exact). To check, H(S) counts Hamilton paths in each subset by endpoint DP, H(empty)=0 for nonempty covers. Set F0(empty)=1, F0(other)=0; F_r(S)=sum_(nonempty U subset S) H(U)F_(r−1)(S\U). Then Q(t)=sum_r F_r(V) binom(t,r). Converse class is identified by the lexically minimal adjacency row tuple over all permutations keeping outdegrees sorted, with the same procedure on the reversed board. All 1024 and 32768 labelled input boards inspected, strong subsets classified; no mixed strong profile at order5.

Let family B_d consist of all C3[X,Y,Z] with X,Y,Z from B_(d−1), starting B_0={A,B,C,D}. These are genuine tournaments on n_d=6·3^d vertices. Every member is strong, and every member at fixed d has exactly the same full Q by inherited uniform substitution. The maximal proper modules of a C3 substitution are exactly its three children, since any module meeting two quotient vertices must meet all three and then contain every vertex. Thus isomorphism of these assemblies is precisely cyclic permutation of the three child isomorphism classes. Converse acts by reversing the child cycle and conversing each child.

Let T_d be the number of unmerged classes in this family, S_d the self-converse count. Burnside under rotations gives T_(d+1)=(T_d³+2T_d)/3. On cyclic-orbit space, the number of converse-fixed orbits equals the average of fixed-word counts over the three twisted reflections (count pairs of an orbit point and a rotation sending its converse back to the point; each fixed orbit contributes 3). Each reflection has one fixed position needing a self-converse child, and one exchanged pair with mutually converse children; so each has S_d T_d fixed words. Hence
    T_0=4, S_0=2,
    T_(d+1)=(T_d³+2T_d)/3, S_(d+1)=S_d T_d.
The merged fiber consists of (T_d+S_d)/2 classes, including S_d self-converse and (T_d−S_d)/2 converse pairs. At n=6,18,54,162 this gives respectively (T,S,merged):
    (4,2,3), (24,8,16), (4624,192,2408), (32955830624,887808,16478359216).
Cyclic canonical triple enumeration independently confirms d=1 and d=2 (64+13824 ordered triples).

Exponential quantitative consequence: L=lim_d log(T_d)/3^d exists by iterating log T_(d+1)=3 log T_d−log3+log(1+2/T_d²), so L>=log4−(log3)/2>0. Also log S_d=log2+sum_{j<d} log T_j, hence lim log S_d/3^d=L/2. Thus within one full-Q fiber of strong tournaments, both self-converse and nonself-converse counts grow exponentially in vertex order, with self-converse fraction exponentially small but never zero. This is a constructive lower bound for full fibers, not an exhaustive classification of their other members or an A000568 asymptotic. For every d, a uniform exterior cannot determine self-converseness even if it sees the entire Q.

Related ordinal-sum amplifier: on r ordered components from the same base alphabet, SCC order is canonical; all 4^r boards have Q=Q_base^r and are self-converse exactly when the word equals the reversed starred word, count 4^floor(r/2) 2^(r mod2). Unlike the cyclic construction these boards are decomposable. This explains the source's strong-twin distinction. The ternary exponent is the exact recursion of a 3-fold symmetry rather than an assumed independent alphabet at every vertex.

Three archive roots: S271 unique twin expansion (canonical modules), S277 aggregate spectral observer blindness (same scalar read does not fix shape), S284 survival through recursive births. Cauchy's S277 absolute recovery of integer moments is an interesting contrast: recovery of the entire scalar receiver can still leave exponentially many physical realizations. This is a constructive structural dictionary for the 3-to-5 self/pair dual motif; the four base classes are two fixed plus one pair, not a Platonic-solid proof. Chan–Pak remains open.
