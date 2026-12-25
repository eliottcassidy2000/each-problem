# Opus March S4d transfer: exact neutral-contact extrema of the arc flip

Source [S4d coefficient proof script](https://github.com/eliottcassidy2000/math/blob/81f49e30bc2829038c26f3a045f554490e688e4f/04-computation/q009_coefficient_proof.py). Its odd-chain coefficients were verified at small n; the all-order complement weight follows from known OCF. Here the coefficient register gives an exact optimization over physical neutral interface signs.

For arc i->j and exterior W, write p_x=A[x,i], q_x=A[j,x], s_x=1-p_x-q_x, d_x=p_x-q_x. In a tournament fixed cyclic types s=±1 force d=0; neutral type s=0 allows d=±1 independently at each site. For x!=w let C_{wx} be the sum over all odd-vertex directed simple paths in W from w to x (at least three vertices), weighting each by H(W minus its vertex set). These are nonnegative integers, depending only on the exterior.

Then the full arc difference is
 H(T)-H(T')=-sum_w s_w K_w(d),
 K_w(d)=2H(W-w)+sum_{x!=w} [(1+d_x) C_{wx}+(1-d_x) C_{xw}].
Proof: changed cycle packs use exactly one changed odd cycle. For length three the contribution is -2s_w H(W-w). For a chain w...x, the gained/lost interface difference is q_w p_x-(1-p_w)(1-q_x)=-(s_w(1+d_x)+s_x(1-d_w))/2. Multiply by 2, the internal path weight, and the complement H. Sum and group by s_w to get the formula. There are no missing longer disjoint-cycle corrections because complement H includes all of them.

Consequences: for all real d in [-1,1] the coefficient K_w is >=2H(W-w)>=2. Thus a one-sided nonzero cyclic-defect bank s>=0 or s<=0 forces a strict direction of change, rather than just a swap injection. As d varies freely,
 min K_w=2H(W-w)+2sum_x min(C_{wx},C_{xw}),
 max K_w=2H(W-w)+2sum_x max(C_{wx},C_{xw});
both attained with binary d. For a physically fixed s, optimize the complete arc difference directly: let and only let N={x:s_x=0}; set L_x=sum_{w!=x} s_w(C_{wx}-C_{xw}). The arc difference is A0-sum_{x in N} d_x L_x, with A0 the value at d=0. Its exact range endpoints are A0±sum_N|L_x|, and each actual intermediate value is a signed subset sum. The full spectrum of attainable arc differences has generating function product_N(z^Lx+z^-Lx), times z^A0; negative exponents allowed. This is an exact optimization of the local interface, not a global H maximum.

The [peer's fresh-sink prime growth](https://github.com/eliottcassidy2000/each-problem/commit/8e07f0d95a3aad477cb4236dcd05b5a04a5949b8) uses a particular one-sided local orientation, while this register allows the neutral contact choices to steer an exact integer difference. It does not guarantee a prime value.
