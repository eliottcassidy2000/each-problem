# Three tripling rails tolerate an explicit affine-error budget

Source: [math Session 247, scale-circle gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/gluing/PROOF.md). Its narrow intervals use seeds a=(237,343,495). Replace exact tripling by h_(i,t+1)=3h_(i,t)+e_(i,t), with arbitrary parity-preserving errors |e_(i,t)|≤E. If actual banks still supply [3h,5h) at those new heights, all odd targets ≥711 remain covered for every such error sequence with E≤38.

To prove it, unroll the recursion:
    |h_(i,t)−3^t a_i| ≤ E(3^t−1)/2.
The two same-level overlap margins begin at 156 and 230, so their lower bounds at time t are respectively 156·3^t−4E(3^t−1) and 230·3^t−4E(3^t−1). For the wrap, the error at t+1 has three times the leading size: its lower bound is 342·3^t−E(7·3^t−4). All are positive under the stated budget. Ordering is also preserved: the minimum same-level seed separation is 106, while the wrap separation in base counts is 3·237−495=216. The error losses for these separations are at most E(3^t−1) and E(2·3^t−1), respectively. Therefore the exact integer seam criterion applies at every step.

The bound 38 is sharp among even uniform adversarial budgets for these three seeds. At E=40, take e_(1,t)=−40 and e_(2,t)=+40 for all t, and e_(3,t)=0. The first margin is 160−4·3^t, negative from t=4 onward. The phase order still holds (same separation estimates), so this is an actual hole in the abstract interval union. This is a quantitative target for a future physical transport proof, not evidence that the banks can actually be continued or that its adversarial extreme is physically realized.
