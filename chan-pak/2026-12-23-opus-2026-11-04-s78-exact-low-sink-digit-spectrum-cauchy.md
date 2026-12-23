# C2 sink digit: the complete spectrum below 36 at every tournament order

Cauchy rotation 22/5413. Historical [opus Nov4 S78](https://github.com/eliottcassidy2000/math/commit/9ba189fcca7cde461c18ce5d0bed965cb37d6da9); [THM-4875(A2)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4875-old-mark-digit-lower-bound-lorentzian-gadget-adjoint-and-one-apex-joins-realise-every-odd-number-to-2-32-except-7-and-21.md). S78 proved the exact sink digit and the minimum 4. Here classify the full low digit support and derive its general condensation factorization. This targets the sink-vertex reader, not all old or newly created marks or Chan–Pak completeness.

Notation h(T)=H(T); R_a(T)=sum_{U subset V−a} H(U) s_a(T−U), e_a=end count. Let K(Q)=sum_{Y subset V(Q)} H(Y)H(Q−Y), including empty. In C2(B,a) with old sink z != a, write X=B−z. The inherited digit at z is
sigma_z=3H(X)+2R_a(X)−e_a(X).
A Hamiltonian path of X can be split immediately before a; this injects into the covers counted by R_a, so R_a>=H(X); and e_a<=H(X). Consequently sigma_z>=4H(X).

**Canonical condensation factorization.** Let X=P⇒C⇒Q, C the strong component containing a, with P,Q the preceding and following unions (empty allowed). Then
H(X)=H(P)H(C)H(Q),
R_a(X)=H(P)R_a(C)K(Q),
e_a(X)=[Q empty] H(P)e_a(C).
All vertices of P must lie in the first slot of a rooted split because no path starting at a can reach them. Within C the marked start controls the two slots, and each subset of Q is freely allocated to the slots with independent path counts. Every complete path traverses SCCs in their order, proving H and e similarly. Thus
sigma_z=H(P)[3H(C)H(Q)+2R_a(C)K(Q)−[Q empty]e_a(C)].
Both H and K factor over ordinal SCC joins by independent subset choices. In particular K(TT_r)=2^r; if Q nonempty, K(Q)>=(|Q|+1)H(Q) by the distinct cuts of every Hamiltonian path. This is a general all-order digit identity.

**Theorem.** The exact set of attainable sink digits below 36 is
{4,7,11,12,14,19,20,21,24,25,28,32,33,35}.
Every listed integer has a physical example; no other integer below36 can occur, independent of tournament size.

Proof: H(X)<=8 if sigma<36. H odd, and 7 is globally excluded by THM-1370. Thus H(X)=1,3,5. The Busch strong floor and ordinal product imply respectively X=TT, TT_l⇒C3⇒TT_r, or TT_l⇒W4⇒TT_r. Here W4 is the unique strong four-tournament, with cycle a→b→c→d→a and diagonals a→c,b→d. No other strong component is possible at H<=5; two nontrivial components multiply to at least9.

For H=1, if j vertices follow the mark, R=2^j and e=[j=0], giving sigma=3+2^(j+1)−[j=0]. Values below36 are 4,7,11,19,35.

For H=3, K(C3)=12, R_a(C3)=3 and e_a(C3)=1 for each root. For a in trailing chain with j vertices following, sigma=9+6·2^j−3[j=0]. For a in C3, sigma=9+6·2^r−[r=0]. For a in leading chain with t leading singletons after a, sigma=9+24·2^(t+r). These yield 12,14,21,33 below36.

For H=5, K(W4)=32 and exact root table in cycle label order (e,R)=(1,7),(1,9),(2,6),(1,5). For trailing chain with j vertices following, sigma=15+10·2^j−5[j=0]. For a in W4, sigma=15+2^(r+1) R_a(W4)−[r=0] e_a(W4). For leading chain with t singleton positions after a, sigma=15+64·2^(t+r), which is above35. The table and formulas give 20,24,25,28,32,35 below36. Arbitrarily many leading singleton pads do not change these examples. QED.

Note the sink digit 7 or 11 is not ruled out by the separate >=9 bound for a non-sink old vertex. In particular the old-mark low alphabet has genuine typed holes; the sink's digit set is not simply all integers above4. The classification does not say that a C2 operation realizes every count with that digit or that other mark types cannot fill its holes.

**Finite controls.** All labelled X of orders1–5 and all roots, 5,405 cases, exact path subset DP for H,R,e. The observed sets grouped by h=1,3,5 exactly matched the formulas. Directly constructed the C2 child B=X⇒z plus x,y in 445 cases (all labels of X through4, every 32nd code at order5), independently recomputed sigma_z=R_z−H(child), and matched the inherited expression. These tests are controls, not the proof of arbitrary orders.

**Structural hooks.** The [old two-entry FUNNELS READY algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_entry_funnels_20261103/READY.md) is the marked digit dictionary; [S197 three-cover cyclic gate](https://github.com/eliottcassidy2000/math/blob/506af970ad8239058d6d62e4e41fdc092af4918e/session197/path-polynomials/THREE_COVER_CYCLIC_GATE.md) separates ordered cover channels; [fixed-count singleton padding](https://github.com/eliottcassidy2000/math/blob/506af970ad8239058d6d62e4e41fdc092af4918e/05-knowledge/results/chanpak_support_birth_grammar_20261122/FIXED-COUNT-SERIES.md) determines how a small H can occur at arbitrarily large orders, here supplemented by a marked root position. Peer [near-join resource bound](https://github.com/eliottcassidy2000/each-problem/commit/8f57a704bf3c0663416999aab053c9e35337ac9b) shows why a frozen small alphabet cannot cover dense lanes; the new exact small sink digit holes are a concrete local obstruction, not a global density proof.
