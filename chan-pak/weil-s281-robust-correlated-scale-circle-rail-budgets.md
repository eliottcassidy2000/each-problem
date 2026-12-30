# S281 / transfer 651 — robust three-rail scale-circle gluing with correlated physical errors

Source stable S247, November 10, chronological index5298 (651/5415), frozen pin 7aa86d85a019c1b5744e217af7c38e608234b470. Read [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/SYNTHESIS.md) and its [gluing proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/gluing/PROOF.md). The physical window property (every odd count in [3h,5h) is realized by some member of an actual bank at base h) is a reported finite input for odd 237<=h<=1023. All-order continued window banks are still unproved. The following theorem optimizes the exact arithmetic gluing requirement under specified error models, not the missing physical bank transport.

## 1. Independent versus common errors

Let three odd seeds a1<a2<a3<3a1. Put h_i,0=a_i, and let their continued base counts follow
h_i,t+1=3h_i,t + c_t + e_i,t,
where the common error c_t and individual errors e_i,t are even integers, |c_t|<=C and |e_i,t|<=I, for fixed nonnegative even budgets C,I. Define initial seam margins
m1=5a1-3a2; m2=5a2-3a3; m3=5a3-9a1.
Then every designated arithmetic seam is nonnegative for every such trajectory and t>=0 iff
m1,m2 >= C+4I,
m3 >= max(3(C+I), 2C+7I).
This is an all-time worst-case criterion with no hidden dependence on t. If the phase order is maintained and actual full windows are supplied at every perturbed h, the union covers every odd number >=3a1.

Proof: set z_t=sum_{s<t}3^(t-1-s)c_s and w_i,t similarly for e_i,s. Then h_i,t=3^t a_i+z_t+w_i,t. Their maximal absolute values are C(3^t-1)/2 and I(3^t-1)/2 independently, attained by constant extremal errors. Same-generation seam i has exact worst margin
3^t(m_i-C-4I)+(C+4I).
The wrap seam between h_3,t and h_1,t+1 has exact worst margin
3^t(m3-2C-7I)-C+4I.
For the common term this uses 5z_t-3z_(t+1)=-4z_t-3c_t; for the independent terms it uses 5w_3,t-9w_1,t-3e_1,t. These extrema are simultaneously selectable for the targeted seam. The wrap expression's minimum over t is at t=0 exactly when its coefficient of 3^t is nonnegative; if negative it eventually fails. This yields both conditions. A failure is a failure of that designated seam; no assertion is made that a differently reordered family could not cover by other intervals.

Sufficient order conditions are a2-a1,a3-a2>I, and 3a1-a3>C+2I. Indeed same-generation gaps are at least 3^t(delta-I)+I; the wrap lower gap is bounded below by 3^t(3a1-a3-C-2I)+I (use z_(t+1)-z_t=2z_t+c_t and independent errors). In the examples below these inequalities are strict and bases remain positive (a1>(C+I)/2).

## 2. Exact optimum at a1=237

A telescoping weighted sum is
25m1+15m2+9m3=44a1.
Consequently the budgets must satisfy
40(C+4I)+9 max(3(C+I),2C+7I) <= 44a1.
This necessary bound uses only the designated seam requirements and does not assume the count base is freely attainable.

For independent error alone (C=0), I<=44*237/223 and evenness gives I<=46. Exactly two triples attain I=46:
(237,333,491), margins (186,192,322);
(237,333,493), margins (186,186,332).
The previously suggested (237,343,495) has margins (156,230,342) and hence supports at most I=38. Both new triples lie inside the reported seed bank and obey phase order for all allowed errors.

For a genuinely shared error (I=0), C<=44*237/67, hence C<=154. Exactly one triple attains C=154:
(237,343,519), margins (156,158,462).
The shared-error budget is therefore more than three times the independent-error budget. These are distinct physically relevant targets: if the source operation can prove the same additive error on all three marked bank states, it needs substantially less exact absolute control.

Proof of optimum lists: at I=46 the three required margins are (184,184,322); these give a2<=333, a3>=491, a3<=493 and a2>=333 (odd rounding included). At C=154 they require (154,154,462), giving a2<=343, a3>=519, a3<=519, a2>=343. The weighted inequalities forbid the next even budgets. Independent scan over all binom(236,2)=27,730 ordered odd pairs 237<a2<a3<711 confirms the lists (for each candidate compute min(m1/4,m2/4,m3/7) or min(m1,m2,m3/3), then round down to even).

## 3. Connections and continuation

* [The common marked seam](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638) keeps a shared defect instead of charging it independently; the common correction is exactly such a register.
* [Dependent normalization](https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694) distinguishes the affine translation of the base count from freely choosing another numerical phase.
* [Kept orbit phase across CRT shores](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012) parallels the distinction between independently drifting phases and a single shared correction. The peer's [joint odd-core injectivity](https://github.com/eliottcassidy2000/each-problem/commit/4f7fdb69de2eecb12bdd5db48f0ab1df595cf4bb) is another case where keeping the relative mode changes an exact tariff.

The new optimal phase seeds and allowed errors are useful even if exact tripling is too rigid. The remaining physical task is still to transport three actual banks while preserving their full count windows at the next perturbed base, or prove that their errors are coupled. It cannot be inferred from scalar tripling. No claim of solving Chan–Pak or independently certifying the inherited finite bank.
