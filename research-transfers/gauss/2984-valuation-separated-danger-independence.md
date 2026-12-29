# Exact independence by distinct 7-adic valuations

Source: [July 1 S26](https://github.com/eliottcassidy2000/math/commit/b7d5242686668312a65dfe78ef264bdfbf292bae), on the signed below-mean congestion tail. Let D_v={t mod 1: ||vt||<1/14}. All statements ignore endpoints of measure zero.

**Theorem.** If v_1,...,v_k have pairwise distinct v_7(v_i), the entire vector of danger indicators is independent Bernoulli(1/7). In particular the safe mass is (6/7)^k exactly, not merely asymptotically.

Proof: take the least valuation e, attained uniquely at v=7^e u, 7∤u. Translate t by j/7^(e+1), j=0,...,6. Every other indicator is unchanged, whereas the argument vt runs through a full seven-point equally spaced orbit. Exactly one of those seven points lies in the open danger arc of length 1/7 except at endpoints. Thus averaging factors out D_v with weight 1/7 and its complement with weight 6/7. Induct. The same argument works for arbitrary fixed phases, any integer base b>=2 and danger length 1/b if the minimal coefficient after dividing by b^e is a unit mod b. For powers of a prime this follows from the valuation.

The below-mean issue is real even with all pair moments: at k=11, uniform random subsets conditional on size C with distribution P(C=1,2,4)=(39,1,9)/49 have E C=11/7, E C(C−1)=110/49, and P(C=0)=0. A second exchangeable law P(C=0,1,3)=(26,66,55)/147 has identical marked one- and two-point moments but P(C=0)=26/147. These are abstract laws, not runner examples. Thus only the literal valuation hypothesis, not a scalar Gram bound, gives the exact product.

Replay: average over j/7^(e+1) away from finitely many endpoints; e=0,1,2 applies for (1,14,147), with arbitrary phase. This is a class of 11-core exact measures (all distinct valuations), not a lower bound for arbitrary 11-core or proof of LRC14.
