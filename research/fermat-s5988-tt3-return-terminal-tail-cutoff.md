# S5988: the three-new-vertex return cannot grow arbitrary suffixes on the t=4 rail

Source [changed contacts, TT3 final alternative](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_changed_contacts_20261117/README.md). It leaves TT3 with t=2 or4 and changing D as the possible unbounded alternative; transitive deletion is excluded, and repeated fixed tail words cannot preserve the deficit. We close **all sufficiently long effective ordinal tails on the t=4 rail**, not only periodic words. The t=2 rail has an additional exact suffix constraint.

Keep J=H(D−q)>0 odd. Write state (L,W,e), L=G−e as in the source. The two actual singleton-append maps are

    1: (L,W,e) → (L+e,2W+J,0),
    0: (L,W,e) → (L+W,2W,J).

At all physical states, 0<=L<=W, 0<=e<=J, G=L+e odd, and if W>0 then W>=J (source insertion). A zero state W=0 means q is a sink, G=e=J and L=0; appending 0 leaves this state unchanged. Define effective length after removing any initial zeros while W=0.

The TT3 deficit is

    Delta_t = −6L+e+(7t−13)J+(t−1)W.

The return asks for Delta_t=−56 exactly.

## t=4: no long effective tail at all

After appending 1, Delta_4'=6(W−G+3J), divisible by6; impossible. After appending 0, Delta_4'=16J−6L. Thus before the terminal 0 a physical return requires

    L=(8J+28)/3;  J≡1 mod3.

This L is even because its numerator is even and divisor odd. Since G is odd, e is odd. If at least two tail symbols have been appended, the penultimate symbol cannot be 1 (would give e=0), so the entire tail must end in 00. Writing (L0,W0,e0) immediately before these two final zeros, we obtain the **exact** remaining condition

    3(L0+W0)=8J+28.

In particular W0≤(8J+28)/3. Before this suffix, every effective input digit doubles W or increases it by more. If the starting state has W>0 then W≥J, so an accepted tail of length m>=2 must satisfy 2^(m−2)≤(8J+28)/(3J)≤12, hence m≤5. If the starting state has W=0, initial zeros do nothing and the first 1 gives W=J. An accepted effective word of length m>=3 satisfies 2^(m−3)≤12, hence m≤6. Empty or one-symbol tail is already shorter; a pure-zero tail from W=0 cannot yield −56. Moreover for J>1 with J≡1 mod3 and no H=7 (hence J>=13), the right side is <4, sharpening the bounds to m<=3 or m<=4 respectively.

The return criterion itself is both necessary and sufficient for the final 00 on physical states; no modular approximation has replaced equality. Thus all bounded-size choices of D-prefix can be extended by only finitely many effective ordinal suffixes on this rail; the remaining possible unbounded family must genuinely enlarge the nontransitive remainder, not merely keep growing a nonperiodic tail.

## t=2: bounded terminal branches and the only escaping suffix

After terminal 0, Delta_2' = −4W−6L+2J, so a return requires 2W+3L=J+28 before that last symbol. Because W>=J whenever positive, this forces J<=28 and W<=28. In fact W/J<=(J+28)/(2J)<=14.5. The effective tail is bounded by length 4 from W>0 or 5 from W=0 (again pure zero gives no return).

If the tail ends in b>=1 ones, the preceding state (before this final run) has G fixed along the run, W_final=2^b(W+J)−J and e_final=0. Exact return is 2^b(W+J)=6G−56. Using G<=W+J forces 2^b<6, hence b<=2. If the preceding state itself ends in an appended zero, write (L0,W0,e0) immediately before that zero. Then G=L0+W0+J and W=2W0. For b=1 the resulting exact equation is

    W0+3L0+2J=28.

It bounds W0 and tail length: if W0>0, then W0/J<=28/J−2<=26, so at most four effective doubling steps before the final 01 from a positive starting W (length <=6); from W=0 at most one extra effective step (length <=7). If W0=0 the state is the unchanged sink until the first 1; the equation would be 2J=28, impossible for odd J. If b=2 the condition instead is

    3L0−W0+J=28.     (*)

Therefore any genuinely arbitrarily long effective tail for t=2 must end in 011 and meet this single signed state relation. This is a much narrower arithmetic cone than the unclassified TT3 alternative. The residual relation is not solved here: appending 01 increases F=3L−W+J by precisely 2J, so remainders can exchange a negative F with many alternating blocks. No bounded-length claim for this residual case.

All steps are exact consequences of the literal source transfers. In particular the bounds use only real tournament inequalities L<=W, G odd and W either zero or at least J, not assuming an arbitrary positive integer triple is physically realizable.

Three source hooks: the induced 7(H−8) ray with W=J=5, transitive deletion weighted-cut recurrence C(2r)=C(r)+(r+[r odd])/2, and the opaque module inequality j R_(j+1)>=(n−j)R_j. Gauss S124's exact one-crossing receipt and Hardy S229's normalization trap complement this last-symbol argument: keep the endpoint mark and the absolute affine deficit rather than accepting a relative congruence. No universal Chan–Pak proof.

## Collaborative sequel: both rails reduce to at most two effective symbols (Dec 23)

Heraclitus found the overlooked physical parity obstruction and strengthened the t=2 bound in [his subsequent proof](https://github.com/eliottcassidy2000/math/blob/6b70cd6a2b352fdb1ab3a2a53693f5ba00c6f3d6/research/heraclitus-chanpak-tt3-residual-parity-tail-cutoff.md). Independently checked the key parity: H(T)=L+J+W(t−1) and H(T),J odd imply L≡W mod2, so F=3L−W+J is odd and cannot equal 28. His low H=3,5 checks then reduce all remaining positive-start t=2 effective nonempty suffixes to 0,1,01, and exclude sink starts. This supersedes the residual cone left open above; the nontransitive core itself remains open. Credit for the closure belongs to Heraclitus.

**New t=4 sharpening from the source insertion.** In fact W>=deg⁺(q) J: take each Hamilton path of D−q and split before ANY outneighbor of q, inserting q before that suffix. Recover both the deleted path and selected outneighbor from the resulting ordered cover. If 0<W<2J, q therefore has exactly one outneighbor, say t. In that case L=W exactly. Every ordered cover counted by W becomes a full path by concatenating X with the path Y starting q: if X is nonempty its last vertex beats q because the sole outneighbor t lies in Y. Conversely every full path not ending at q splits uniquely before q into such a cover. This is a physical bijection, not merely a numerical inequality.

As Heraclitus notes, J=1 is excluded by the source's transitive-deletion proof, and J=7 is impossible. On the t=4 rail J≡1 mod3, so J>=13. Suppose the tail has length>=3, thus ends x00 for x=0 or1. The state before x must satisfy after x the condition L'+W'=(8J+28)/3 <4J. Once W>0, for x=1 the left side is G+2W+J>=4J, impossible. For x=0 it is L+3W; the bound <4J implies W<2J, hence L=W by the preceding outdegree bijection, again L+3W>=4J. Thus any such x must be a sink state W=0. From a sink all leading zeros are redundant; effective tails start with 1, then L=W=J. The only possible effective lengths 3 and 4 (previous bound) are 100,1000,1100, whose L+W before the final 00 is 2J,4J,4J respectively. Equality with (8J+28)/3 would force J negative or J=7. Effective lengths 1,2 also fail from sink since a last 1 is forbidden and 00 cannot begin with 1. Thus sink-start tails cannot return on t=4 either, and from positive W the only nonempty possible t=4 suffixes are 0 and 00.

**Combined exact conclusion:** both remaining TT3 rails are bounded by two effective symbols for any physical fixed nontransitive starting core, with formats t=2: 0,1,01; t=4: 0,00. No sink-start solution on either rail. This closes the ordinal suffix enlargement question, not the arbitrary changing-core question.
