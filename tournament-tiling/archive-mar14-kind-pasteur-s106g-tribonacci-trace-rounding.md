# The nearest-integer Tribonacci clock is a trace, not its word-capacity sequence

Source: [March 14 S106g](https://github.com/eliottcassidy2000/math/commit/71caa915f3ea116e98ddfdbc12d0def07d19c00c). Let τ solve x³−x²−x−1=0 with τ>1 and let L_k be the trace of τ^k in Q(τ). Then L_0,L_1,L_2=3,1,3 and the same Tribonacci recurrence applies. Unlike the word capacities (initial data 1,2,4), this integer sequence tracks the real exponential directly:

    nearest integer to τ^k = L_k for every k≥4;
    this equality fails at k=0,1,3.

The cubic has exactly one real root: its stationary points −1/3 and 1 both have negative polynomial value. Its complex roots α,ᾱ have modulus τ^(−1/2) by the constant coefficient. Thus |L_k−τ^k|≤2τ^(−k/2), strictly below 1/2 for k≥5 (τ>9/5). For k=0,…,4 direct rational bounds 1839/1000<τ<46/25 give nearest integers 1,2,3,6,11, while the traces are 3,1,3,7,11. In particular 7 is the third trace but *not* the nearest integer to τ³, whereas 21 is both the fifth trace and the nearest integer to τ⁵. This gives a precise explanation for the apparent asymmetry between those two numerical echoes without inferring a tournament exclusion from either.

The capacity generating series is (1+z+z²)/(1−z−z²−z³), while the trace generating series is (3−2z−z²)/(1−z−z²−z³). Thus the ratio of the two readout series is exactly (3−2z−z²)/(1+z+z²). Different initial readouts on the same transfer therefore produce two distinct, exactly related integer systems; they should not be called the same sequence because their asymptotic roots agree.

Roots S85 guarded ranking, S86 recurrence reflections, S106f the exact τ³ fractional seam. Shannon S290 retains an inverse by keeping the partner measure; here the two contracting conjugates are the exact correction making a continuous read land on an integer.
