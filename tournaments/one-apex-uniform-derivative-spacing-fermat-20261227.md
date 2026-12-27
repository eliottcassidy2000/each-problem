# Uniform one-apex signed-derivative spacing

Use the strong one-apex shore word x_1..x_L, x_1=1,x_L=0. Let P_i be the binary prefix before position i and Z_i the reverse-complement binary suffix after i. The scan H=1+sum_j [(1-x_j)sum_{k<j}2^(j-k-1)x_k + x_j(1-x_{j-1})] with x_0=0 has signed derivative D_i=H(x_i=1)-H(x_i=0)=2(ceil(Z_i/2)-ceil(P_i/2)), independent of x_i. Derive by subtracting the earlier-zero, later-zero and adjacent transition terms in the scan (the neighbor correction supplies the rounding).

For adjacent interior positions i,i+1, P_(i+1)=2P_i+x_i and Z_i=2Z_(i+1)+(1-x_(i+1)). Subtraction gives the exact positive spacing

D_i-D_(i+1)=2[floor(P_i/2)+floor(Z_(i+1)/2)+x_i+1-x_(i+1)].

Its minimum over all marked words at fixed i is 2[floor(2^(i-2)/2)+floor(2^(L-i-2)/2)], attained by the prefix of minimal binary value, suffix of minimal reverse-complement value, x_i=0,x_(i+1)=1. Minimizing over i gives the sharp all-chart lower separation
- L=4: 0, only tiny boundary degeneracy.
- L=5: 2.
- L=2t>=6: 2^(t-1).
- L=2t+1>=7: 3*2^(t-2).

Since D_i is strictly decreasing, every two distinct derivatives differ by at least this sharp spacing. In particular the number of marks with absolute flip gap <=g is at most 1+floor(2g/spacing); for g below half the spacing there is at most one, independent of absolute H. This strengthens the separate neutral-contact and mixed-flip observations into a uniform short-gap observer bound. For L>=5 a premise of two neutral marks in the same chart is impossible. The unmarked two-apex quotient is not covered. 

Exhaustive replay using the scan for L=4..14, 90,112 marked derivative checks, minima by L: 0,2,4,6,8,12,16,24,32,48,64; max neutral multiplicity 2 at L=4 and 1 at all later lengths. Exact proof above, not general Chan–Pak coverage.
