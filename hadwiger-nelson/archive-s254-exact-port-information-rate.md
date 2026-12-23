# Parallel length-four paths: exact residual mismatch and its limitation

Source: [math Session 254, geometric parallel paths](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/SYNTHESIS.md). Its explicit induced unit-distance embedding gives arbitrarily many internally disjoint length-four paths between two ports. This is the consequent quantitative channel law at any number of colors, without changing the embedding.

For q≥2, the number of proper colorings of one path's interior with specified port colors is the corresponding entry of (J−I)^4, where J is the all-one q×q matrix. Its values for equal and distinct colors are respectively
    A=((q−1)^4+(q−1))/q,  B=((q−1)^4−1)/q.
This follows by splitting the constant eigenline from its orthogonal complement. For r parallel paths the entries become A^r and B^r, since the embedding has no unwanted edges. If all proper colorings of the graph are sampled uniformly, the probability of unequal ports is exactly
    (q−1) B^r / (A^r+(q−1)B^r).
The normalized color-to-color transition after one port is fixed has eigenvalue
    (A^r−B^r)/(A^r+(q−1)B^r)
on every zero-sum contrast, apart from the constant eigenvalue one. At q=6 these give A=105,B=104 and mismatch asymptotic 5(104/105)^r. For q>2, to make mismatch at most ε∈(0,1) the exact path budget is the smallest nonnegative integer r with
    r ≥ ln((q−1)(1−ε)/ε)/ln(A/B).

For q=2, B=0, so the ordinary even-path constraint already forces equality. For every q≥3, B>0, so no finite r deletes the unequal port states. This gives an exact cost rather than a support theorem: only new incidence between the paths could change the positivity conclusion at six colors. It makes no new chromatic-number claim.
