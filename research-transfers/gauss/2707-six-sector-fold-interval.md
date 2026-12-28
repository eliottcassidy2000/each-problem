# S31aj: complete six-sector even-fold moment interval and the missing odd coordinate

Source [S31aj HYP-3161](https://github.com/eliottcassidy2000/math/commit/4082f275f605e7d33245353e86d444fea83cc2bd) explicitly warns that FKG supplies the wrong direction for an upper cap. The archived covariance-max finite census and approximate 1/7 associator are retained as evidence. The following is a sharp moment-law statement for any six-sector count N in {0,...,6}.

Let Y=N-3, v=E[Y²], w=E[Y⁴]. Put p_j=P(Y²=j) at j in {0,1,4,9}, t=p_9=q0+q6. Solving the three even-moment equations gives
 p4=(w-v-72t)/12,
 p1=(4v-w+45t)/3,
 p0=1-(5v-w)/4-10t.
Thus the exact admissible interval for t given v,w is
 max(0,(w-4v)/45) <= t <= min((w-v)/72,(4-5v+w)/40).
Every t in the interval is feasible (the resulting masses nonnegative and sum1), by splitting each positive pair equally or arbitrarily. With v alone one gets max(0,(v-4)/5)<=t<=v/9. Notice v is variance only if E[N]=3; otherwise it is a centered-about-three second moment, not an ordinary variance.

The archived biquadratic fold objective t+p0/10 equals (4-5v+w)/40 exactly. Hence maximizing ordinary covariance or even second moment alone cannot certify it: holding v fixed, w can vary. Also the full coverage probability q0 is not identified even by v,w,t when the fold is asymmetric. To restore a named odd read, let u=E[Y], and d_j=P(Y=+j)-P(Y=-j), j=1,2,3. Then d1+2d2+3d3=u and |d1|<=p1, |d2|<=p4, |d3|<=t. Consequently
 max(-t,(u-p1-2p4)/3)<=d3<=min(t,(u+p1+2p4)/3),
 q0=(t-d3)/2.
The interval is sharp, since d1+2d2 ranges over the full interval [-(p1+2p4),p1+2p4]. This gives an exact small LP replacement for an untyped reflection fold; the physical runner realizability restrictions remain independent. If the right-hand interval is nonempty and the original t is feasible these conditions characterize all possible restored q0 for the given moment tuple.

Three archive lenses: [S31ai higher moment obstruction](https://github.com/eliottcassidy2000/math/commit/13adfaa5b2a2accd3f619c358dbebc523de5e0b9), [S31ah root-radius proposal](https://github.com/eliottcassidy2000/math/commit/847061ff39e2081e7e47ab6538405be2ca20efc4), [marked cycle wedge](https://github.com/eliottcassidy2000/math/commit/a27a432cdbad4d60a4dfa924321beedc1f1db6d5). The earlier [relative linear observability](https://github.com/eliottcassidy2000/each-problem/commit/9b0e0cfcb2a5ae56202fa51ab1bfd22dc0b0db3b) distinguishes target reconstruction from full-state reconstruction. This does not turn the finite covariance-max census into a global coverage theorem.
