# S122 transfer 322/5415: exact C5 capacity rows 9–12

[Archived S122 finite-cutoff theorem and rows 5–8](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/ramsey/ROWS_5_TO_8.md). The preceding S121 transfer independently rederived rows 5–7; S122 already had those formulas and the general dyadic period criterion. Here are four additional exact rows. The full-nonempty C5/join/union class D is unchanged.

For each A=9,10,11,12 and every B>=1, put B=16t+r, 0<=r<16. Then F(A,B)=16w(A)t+h_r:

- A=9: increment 274; h=(0,9,22,35,54,67,86,105,133,143,157,171,191,205,225,245).
- A=10: increment 310; h=(0,10,25,39,60,74,95,115,145,157,175,191,215,231,255,277).
- A=11: increment 346; h=(0,11,27,43,66,81,103,125,157,171,191,211,239,257,283,309).
- A=12: increment 400; h=(0,12,30,48,75,91,115,139,175,191,215,239,275,295,325,355).

All four thresholds are 1 and least periods 16 (only residue zero has zero deficit).

## Infinite cutoff certificate
Use the archived finite-root recurrence and proof, or the same finite reduction used in the preceding transfer. Let H denote proposed capacity, D=max_r(w(A)r-h_r). Enumerate maximal clique patterns up to dihedral action, calculate suboptimal half-integral vertex gaps and positive sharp-root duals on constraint-cycle order (0,2,4,1,3), and include join slopes in the gap. Results:

- A=9: 10 maximal patterns, D=18.625, minimum nonsharp/join slope gap 0.5, minimum sharp dual 0.5, conservative cutoff 56. Sharp patterns and duals: 1,1,8,1,8:(0.5,15.125,0.5,0.5,0.5); 4,4,5,4,5:(3.125,4.625,3.125,3.125,3.125).
- A=10: 15 maximal patterns, D=22.875, minimum nonsharp/join slope gap 0.375, minimum sharp dual 1.25, conservative cutoff 61. Sharp patterns and duals: 2,2,8,2,8:(1.25,14.375,1.25,1.25,1.25); 4,4,6,4,6:(3.125,6.875,3.125,3.125,3.125); 5,5,5,5,5:(3.875,3.875,3.875,3.875,3.875).
- A=11: 15 maximal patterns, D=27.125, minimum nonsharp/join slope gap 0.375, minimum sharp dual 2, conservative cutoff 73. Sharp patterns and duals: 3,3,8,3,8:(2,13.625,2,2,2); 4,4,7,4,7:(3.125,9.125,3.125,3.125,3.125); 5,5,6,5,6:(3.875,6.125,3.875,3.875,3.875).
- A=12: 21 maximal patterns, D=36, minimum nonsharp/join slope gap 0.9375, minimum sharp dual 3.125, conservative cutoff 39. Sharp patterns and duals: 4,4,8,4,8:(3.125,12.5,3.125,3.125,3.125); 6,6,6,6,6:(5,5,5,5,5).

All numbers are binary rationals. Every sharp child has clique budget <=8 so its inherited positive-argument period divides 8. For a candidate violating H, the scaled-down nonsharp root has loss >=gap*B, which rules it out when B>=ceil(D/gap). On a sharp C5 root with slacks l_i, sum y_i l_i<D and hence sum l_i < D/y_min. The odd-cycle equations yield 2b_i>=B-sum l_i. When B>=16+ceil(D/y_min)+2, every b_i>=9; reduce all five b_i by 8 and B by 16, retaining positivity, all constraints and the violation by exact child capacity translation. Thus an infinite violation would descend to the finite cutoff. Union inequalities on all 16^2 residue pairs hold for each row, and joins obey their gap bound. Sharp seed at B=16 and finite constructions at r=1..15 give H from below by union. Induct on A and B. The maximum conservative cutoff is 73; the independent exact recurrence was checked through B=80 for all four rows. No general Ramsey claim.

## Exact replay
Use the JS program in [S121 transfer](https://github.com/eliottcassidy2000/each-problem/blob/780398aecf891a0c9295d6c0027346941b4723b3/ramsey/weil-0321-c5-capacity-rows-five-through-seven.md), with the following changes: M=80; initialize rows 1..8 by the archived exact formulas in the source above; use w=(0,1,2.5,4,6.25,7.75,10,12.25,15.625,17.125,19.375,21.625,25); loop A=9..12; set H(b)=16*w[A]*floor(b/16)+h[b%16]; test 16^2 union inequalities. The same patterns and cycle functions apply unchanged. To verify the slope/dual facts: for every pattern a, v=(w(a0),w(a2),w(a4),w(a1),w(a3)); m=max(sum(v)/2,max_i(w(a_i)+w(a_(i+1)))); if sum(v)/2=w(A), calculate e_i=(v_i+v_(i+1)-v_(i+2)+v_(i+3)-v_(i+4))/2, otherwise record w(A)-m. Include w(A)-w(x)-w(A-x) for all joins. Take all minima. This replay evaluated 320 exact capacities, 4,880 root DP evaluations, and 1,024 residue inequalities (plus an initial separate 256-value recurrence through B=64). The positive dual identities are exact, not floating approximations.
