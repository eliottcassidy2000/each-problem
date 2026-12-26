# S107h — Newton sums have an exact dyadic lift, not just numerical echoes

Source [S107h](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f) lists the integer traces L_n=(3,1,3,7,11,21,39,71,131,...). The sums obey the tribonacci recurrence. The native cyclic-word interpretation was already recovered; here is an exact 2-adic clock on the same traces.

**Theorem:** the least period of L_n modulo 2^k is 1 at k=1 and exactly 2^k at every k≥2. In addition, for k≥3,
`(L_(n+2^k)−L_n)/2^k ≡ 1[n≡2 or 3 (mod4)] (mod2)`.
Thus on the two active classes of indices modulo four there is a precise valuation read, not just a period bound.

Proof: write v=(3,1,3)^t and A=[[0,1,0],[0,0,1],[1,1,1]], so the state after n is A^n v. Direct multiplication gives
`A^4=I+2[[0,1,1],[1,1,2],[2,3,3]]`.
Hence A^(2^k)=I+2^(k−1)C_k with integral matrices for k≥2, by squaring. Set w_k=(A^(2^k)−I)v. Directly w_2=(8,20,36)^t, and w_3=(128,240,440)^t. For k≥3,
`w_(k+1)/2^(k+1)=(I+2^(k−2)C_k)(w_k/2^k)`.
Therefore these vectors are integral and all reduce modulo 2 to (0,0,1)^t. The recurrence on that vector modulo2 gives the periodic 0,0,1,1 sequence. This proves the displayed bit identity and that the state shift by 2^k is zero mod2^k but nonzero mod2^(k+1). A²v−v=(0,6,8)^t excludes period two mod four, and the all-odd initial vector has period one mod two. Since the proposed periods are powers of two, ruling out their halves gives minimality. A period of the scalar sequence is equivalent to a period of its consecutive three-coordinate state.

**Isometric cylinder consequence.** For fixed r mod8 with r≡2 or3 mod4 and nonnegative integers t,s, the valuation satisfies
`v₂(L_(r+8t)−L_(r+8s)) = 3+v₂(t−s)` for t≠s.
Indeed split t−s into 2^a times an odd integer and telescope shifts of size 2^(a+3), each having the same nonzero normalized bit on the active mod-four class. This gives a bijection on every finite residue rung between t modulo2^e and the traces in the fixed class L_r modulo8 (normalize by subtraction and division by8). By compatibility it extends to an isometry/bijection of the 2-adic cylinders. Other branches have an extra first lift debt and are not classified here.

Exact recurrence cycle checks for k=1,…,16 yield periods 1,4,8,16,...,65536. This connects the archived 7,21,131 trace coincidences to an actual dyadic register, but yields no obstruction to Hamilton-count realization from the trace alone.
