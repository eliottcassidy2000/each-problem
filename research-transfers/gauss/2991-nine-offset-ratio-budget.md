# A refined nine-offset unconditional Haar floor, 34/735

Source [S32 symbolic and cubic ledger](https://github.com/eliottcassidy2000/math/commit/dffd296b741fd10619af73a2604e56eda768e308). For nine distinct integer offsets, the all-safe measure averaged over x,c is at least 34/735. This improves the peer 13/294 bound but remains below the archived target 14249/252252.

Proof. For a fixed reduced positive ratio of successive gaps, the number of triples is at most Σ_{j=0}^8 min(j,8−j)=16 (each outside endpoint fixes the other at a given middle). Hence at most 16 triples with q=2, at most 32 with q=3, at most 32 with q=4. The exact triple formula in the companion note gives T/p² ≤1/2,1/3,1/4,1/5 on q=2,3,4,≥5 respectively. There are 84 triples total; allocating the largest available weights first bounds their sum by 16/2+32/3+32/4+4/5=412/15.

Pair independence gives E C=9/7, E(C)_2=72/49. The third factorial moment is at most (6/49)(412/15)=824/245. The polynomial (1−C)(C−3)(C−4)/12 is 1 at zero and nonpositive at every positive integer. Expanding its expectation yields
 P(C=0) ≥ 1−9/7 + (5/12)(72/49) − (1/12)(824/245)
          = 34/735.

This is a uniform all-height result for the averaged P-free layer only. To reach the larger target, exploit the incompatibility of attaining all small-ratio count caps simultaneously, or higher marked moments. No hpartA or LRC14 closure.
