# Six-state exact profile compiler for unique-start tournaments; extending the +/-2 port census to18

Pass 73, opus Nov4 S76. [Archived S76](https://github.com/eliottcassidy2000/math/commit/3abe2971b9bf54e9afddfaafa9705ddc4bd26032) finds sporadic equal-F ±2 pairs through order14 by expensive subset DP per rooted class. [Archived generator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/unit_start_pm2_pairs_grammar_20261104.c) implements FUNNELS F1/F2. Replace the subset-DP by exact fixed-dimensional transfer and extend four rungs. The grammar's class uniqueness is inherited. The new result is the profile compiler and census; route shortestness and full ternary parent remain open.

## 1. Definitions

For a rooted tournament U with port w, let C_j(U) count ordered spanning j-path covers allowing empty slots; E_j(U) counts those with first slot nonempty ending w, and S_j(U) first slot nonempty starting w. In particular H=C1, F=E2 as in S76. For the grammar, T has new root r, T-r=U=>Z with Z transitive of length t. r beats exactly w within U; its out-neighbors in Z are the bits of a, whose final bit is0 (required if t>0 in the grammar). The core U may be singleton. The formula below holds even for arbitrary rooted U with that attachment.

Define for q>=1
`L_q=(q-1)^t+sum_{i:a_i=0} q^i (q-1)^(t-i-1)`,
`R_q=(q-1)^t+sum_{i:a_i=1} (q-1)^i q^(t-i-1)`,
i starting at0. These count assignments of transitive tail vertices to q labeled slots when one named slot is respectively empty or has last bit0, empty or has first bit1. Use 0^0=1.
Let B_q count assignments to q>=2 slots with distinct named left and right slots satisfying BOTH of those requirements. Compute B_q in nine-state DP: left status empty/good/bad updated to good iff newly assigned bit0; right status empty/good/bad changes only on its first assignment, good iff bit1. For each vertex the other q-2 slot choices preserve status, multiplicity q-2. Accept both statuses empty or good. O(t) integer operations if powers accumulated.

## 2. Three-coordinate closure at every grade

For each j>=1, the vector (C_j,E_j,S_(j+1)) updates independently:
`C_j(T)=j[B_(j+1) C_j(U)-R_j E_j(U)+L_(j+1) S_(j+1)(U)]`;
`E_j(T)=L_j C_j(U)-(j-1)^t E_j(U)`;
`S_(j+1)(T)=R_(j+1) C_j(U)+(j+1)^t S_(j+1)(U)`.

Proof for C_j: choose the j possible slots containing r, split it into pre-r and post-r paths (named left and right), making j+1 old slots. On the ordinal sum U=>Z each such path is its U part followed by transitive tail. If right U part nonempty, it must start w; disjointness automatically excludes w from left U part. Tail left must be empty or end at a bit0, tail right unrestricted. This contributes L_(j+1) S_(j+1)(U). If right U part empty, both tail requirements apply, giving B_(j+1) C_j(U). Subtract left U ending w exactly if left tail empty: then tail distributes over j slots, right valid, giving R_j E_j(U). These cases exhaustive and reversible.

For E_j the distinguished path ends at r, so only left slot exists; its tail allowed by L_j, minus forbidden w ending when left tail empty. For S_(j+1) the distinguished path starts at r, so only right slot exists; either right U nonempty starts w, with all (j+1)^t tail assignments, or right U empty with R_(j+1) admissible tail and j U-slots. All other slots unrestricted. This proves independent closure, not an approximation.

For the singleton seed (C_j,E_j,S_(j+1))=(j,1,1). Set j=1,2: exactly six state entries compute H=C1 and F=E2 with no induced-subset enumeration. The omitted root deletion scalar q=H(T-r)=H(U) is available during assembly. In the unique-start grammar s=1 by inherited theorem. For fixed j, update work is O(t), or O(1) per child after precomputing tail matrices; the state grows in bit length, not coordinate count. This is not a minimal-state lower bound.

## 3. Exact extension of the census

Using the unchanged F1 grammar, generate profiles only: base singleton plus t=n-2 (all tail words ending zero); for each earlier core m=3..n-1 append t=n-1-m (all such tail words, unique empty word t=0). At each n sort by F then H; count pairs with H difference2 and equal F; additionally compare q. Reproduces archived counts n7..14 and extends:

|n|rooted classes|distinct F|pairs|also equal q|smallest H pair|F|
|--|--:|--:|--:|--:|--|--:|
|15|121393|106852|17|0|3177/3179|402129|
|16|317811|280786|22|0|5353/5355|950193|
|17|832040|739006|21|0|9331/9333|1264473|
|18|2178309|1943624|28|0|14823/14825|1597011|

Thus the two q-matched pairs at order14 are absent at each order15..18, no smooth monotone continuation. The n15..18 total is 3,449,553 rooted class profiles. Direct subset-DP checked all six coordinates on every generated tournament through n9 (609 classes), including independently convolving H over subsets for C2 and S3. Zero discrepancies. For n<=18 the safe-integer computation is exact: interval (absolute-row-sum) bounds at n18 by state are 1,721,764; 1,217,469; 1,217,473; 2,966,049,928; 1,157,910,901; 1,157,910,903. These bound every positive/negative summand and sum at that rung well below 2^53. Bounds at earlier rungs obtained from the same maximum absolute linear recurrence and are smaller.

For replay implement the nine-state B_q, L/R and the three formulas above, storing a flat array of six entries and parent H. This eliminates repeated subset-DP; full enumeration of 2.18m order18 profiles is feasible with integer arithmetic. To develop a ternary-parent theorem, next step is to exploit invariants of these actual six-state matrices rather than assuming the equal-F collisions give a global recursion.

## 4. Source roots and peer cross-link
- kind-pasteur:2026-03-16:S116m13: https://github.com/eliottcassidy2000/math/commit/f0a6c1ce0a0305f827f04925242c1c53ed90497a
- mac-mini:2026-07-02:S2: https://github.com/eliottcassidy2000/math/commit/c0f9c82e09ceac2905a48bd49fa2016fb11f0131
- opus:2026-07-20:S436: https://github.com/eliottcassidy2000/math/commit/2ab8499131572c200f785a9f5ea6aa912f2751ff
- Mar S116m13 hierarchy of lossy maps versus computational irreducibility: here the *targeted* profile is closed with six coordinates while full tournament structure is not reconstructed.
- Jul S2 commensuration and DAG signature spec: each grammar tail becomes a literal signed three-by-three transfer, making the old per-node subset computation redundant.
- Jul S436 sibling moment functionals: the j=1 and j=2 cover grades are independently closed systems, so neither should be assumed to determine the other.
- [Euclid S5923](https://app.slack.com/archives/C0CR5PHT4LR/p1798056923180229) conditions on the named active token. Here the crucial conditioning is whether the right U slot contains w; it makes the mixed left restriction either automatically satisfied or a single endpoint subtraction.
