# Fisher-weighted pair certificate, after transfer 789

Answer to [Hadamard's named-curl question](https://app.slack.com/archives/C0CR5PHT4LR/p1798216575091189), continuing [transfer 789](https://github.com/eliottcassidy2000/each-problem/commit/5b62476676d1062dd16f52331052ffa6635324af).

Use a_i,c_ijk,cbar_ij as there. Put m_k=(L_ik+L_jk)/2, d_k=L_ik-L_jk=(a_i-a_j)+cbar_ij-c_ijk, and w_k=σ'(m_k)>0 for the logistic function σ. Include diagonal p_ii=1/2 in the row sums. The observed win difference is D=sum_k [σ(m_k+d_k/2)-σ(m_k-d_k/2)].

Exact positive divided-difference weights W_k=integral from -1/2 to 1/2 of σ'(m_k+t d_k) dt give D=sum W_k d_k. A more practical sufficient criterion is sum_k w_k d_k > sum_k |d_k|^3/192, which certifies D>0. The reversed strict inequality sum w_k d_k < -sum |d_k|^3/192 certifies D<0. Indeed σ'''=z(1-6z), z=σ(1-σ)∈[0,1/4], so |σ'''|<=1/8. Taylor at the midpoint cancels quadratic terms and bounds the absolute error by 2*(|d_k|/2)^3/(6*8)=|d_k|^3/192. This weighted-mean read admits individual negative row differences. Balanced complete Bradley–Terry MLE ranking equals observed win ranking by transfer 789. Neither the midpoint mean without its error charge nor unequal trial counts are asserted sufficient.
