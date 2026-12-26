# Transfers 773–775: two adaptive marks cannot improve reflected-bias testing

Let \(X\) be a cyclic word of \(p\) independent Bernoulli\((q)\) bits, \(K=\sum_iX_i\), and \(Z\) any statistic invariant under rotation and global bit complement (the periodic carry tariff and the full cyclic lag profile are examples). Give the observer \(Z\) and then at most two named bits, allowing the second site to depend on the first answer and on \(Z\). The laws at \(q\) and \(1-q\) have total variation at most \(|2q-1|\); if at least one bit is always read, equality holds. Thus **two adaptive marks cannot outperform one bit for the mirror-sign decision**, even though one and two marks have different Fisher information at the fair point. This refines the [peer's complement obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798252782660999). All statements here are about random physical words, not about a selector for prescribed Hamilton counts.

**Exact reflected-bias test.** Condition on \(Z\) and on \(K\). Each named bit is then Bernoulli\((K/p)\) by rotation, and for any specified pair its two opposite-outcome cells have equal conditional probabilities (equal marginals). Those cells are exchanged by bit complement, without changing \(Z\). For a deterministic adaptive policy, fix a transcript branch after the first bit so that the ordered second site is fixed. The probabilities at parameters \(q\) and \(1-q\) for a mixed answer differ by zero even if different branches pick different sites: complement sends that particular pair event to its opposite event at those same positions, whose mass is equal. For a pair of agreeing marks, use
\[
 1_{11}-1_{00}=X_i+X_j-1.
\]
Thus the \(11\) mass difference at a fixed \(Z=z\) is \(E_q[1_{Z=z}(2K/p-1)]\), and the \(00\) difference is its negative; the chosen pair does not matter. A one-bit terminal branch has the same difference. A repeated query adds no mark. For \(q\ge1/2\) the quantity is nonnegative **separately on every \(Z\)-fiber**, by pairing words of weights \(K,p-K\) using complement. Its sum over fibers is \(2q-1\). The argument also holds after conditioning on independent random seeds; omitting the seed cannot increase total variation. The lower bound for an observer always reading the first bit comes from its marginal, even if the chosen site depends on \(Z\).

**Different answer for local Fisher information.** For the full lag profile \(C_d=\#\{i:X_i=0,X_{i+d}=1\}\), the identity \(\sum_d C_d=K(p-K)\) determines \(D=|K-p/2|\). At the fair point the complete word score for \(q\) is \(4(K-p/2)\); the score after observation is its conditional mean. For the full lag profile plus one bit, the two conditional scores are \(\pm 8D^2/p\), by weighing the two signs of \(K-p/2\) with the corresponding one-bit probabilities. Thus the Fisher information about \(q\) at \(1/2\) is
\[
 I_1=(64/p^2)E[D^4]=12-8/p,
\]
rather than the bare bit's 4. Any rotation- and complement-invariant \(Z\) with one bit has \(I_1(Z)=64E[(E[D^2\mid Z])^2]/p^2\), between 4 and \(12-8/p\).

For the full lag bank plus a second distinct query with lag \(d_+\) after a 1 and \(d_-\) after a 0 (chosen from the bank, then fixed in that branch), put \(a_\pm=p/2-C_{d_\pm}\). The mixed cells have score zero. The agreeing cells have conditional probabilities \(a_\pm/p\) and scores \(\pm4D^2/a_\pm\), with zero-mass terms omitted. Hence
\[
 I_2=\frac{16}{p}E[D^4(1/a_++1/a_-)].
\]
For any such policy \(I_2\to24\). Indeed nonzero \(C_d/p\to1/4\) uniformly over all \(d\) with exponentially high probability by bounded differences (changing one bit changes a lag count by at most two) and a union bound. The scaled fourth moments are uniformly integrable from \(E[D^8]=O(p^4)\). On the exceptional event use \(a_\pm\ge D\) on possible fibers, so these terms are at most polynomial in \(p\), even when a term has zero mass and is omitted. Thus two marks give more Fisher information, yet for \(q=1/2+t/\sqrt p\) still have total variation exactly \(2|t|/\sqrt p\) against the mirror parameter, the same as one mark. There is no conflict: Fisher information and the total-variation difference measure different aspects of the experiment.

Replayed exact reflected masses at \(q=2/3\) for every word at \(p=3,\ldots,11\); the second mark used different lag rules in the two answer branches. All gave TV \(1/3\). The finite replay also computed Fisher information from the signed score totals on each transcript.

## Archive receipts

- [773 / S137: projection filtration](https://github.com/eliottcassidy2000/math/commit/c1a39f05c414c945ef768e02c4f1a0f6ac0f0233). A literal sequence of observations does induce nested sigma-algebras when later banks retain the earlier observations. This alone does not identify the filtration with an algebra doubling. Here adding a mark makes the filtration strictly more informative without improving a specified testing distance.
- [774 / S138: signed rotation versus unsigned cyclic order](https://github.com/eliottcassidy2000/math/commit/084913b4b621ba5503e8d0a9c3298a687d0cee). The cyclic table \(ij=k,jk=i,ki=j\) needs negated values on reversing the ordered pair. A directed cycle's unsigned adjacency does not include that multiplication table automatically. In the present model complement exchanges the two signed bias laws, while every unmarked lag statistic survives.
- [775 / S139: root polygons](https://github.com/eliottcassidy2000/math/commit/69a5eea9104b08bfc77172edf2ccf477afad1c13). The roots of unity do form a regular polygon, but that geometric symmetry is not a proof that an arithmetic forbidden value or every cubic needs a nonreal root. Here the cyclic symmetry is explicitly averaged before asking what any marked reading can distinguish.
