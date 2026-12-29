# Transfer 441: seven and eight directed cycles in cubic matrix time

Source [kind-pasteur S39b](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-090-from-kind-pasteur-2026-03-08-kind-pasteur-s39b-trace-formu.md), which extended trace counts through five and warned about compound walks. The [previous all-length connected-cycle correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) gives tr(A^7)=7(c7+O34) and tr(A^8)=8(c8+O35)+4O44 for ordered intersecting cycles Oij (including repeated occurrences). We supply a cubic-time marked implementation without listing any 7- or 8-cycles.

Let A be the adjacency matrix. For t=3,4,5 and named nonempty set S of at most three vertices let M_t(S) count directed simple t-cycles containing S. Every closed walk of length at most five in a tournament is simple: a repeated vertex would split into two nonempty closed walks of length at least three. Therefore:
    
    M_t({i})=(A^t)_ii
    M_t({i,j})=sum_{d=1}^{t-1}(A^d)_ij(A^(t-d))_ji
    M_t({i,j,k})=sum_{(b,c)=(j,k),(k,j)} 
       sum_{d,e,f≥1:d+e+f=t} (A^d)_ib(A^e)_bc(A^f)_ci.
    
Each cycle is counted once because its starting i and distances to the next marked sites are uniquely named. This is an exact matrix-power read for every marked triple.

By inclusion-exclusion on the intersection,
    
    O34 = sum_{1≤|S|≤3} (-1)^(|S|+1) M3(S)M4(S)
    O35 = sum_{1≤|S|≤3} (-1)^(|S|+1) M3(S)M5(S)
    O44 = sum_{1≤|S|≤3} (-1)^(|S|+1) M4(S)^2 − c4.
    
In the last line the four-site term is −c4, because each four-vertex tournament has at most one directed Hamilton cycle. Indeed a cycle 1234 forces the four perimeter orientations, and either possible alternative four-cycle would reverse one perimeter arc. Also the triple term of O34 alone is 2c4: every directed 4-cycle has two cyclic triangles among its four vertices (each diagonal completes exactly one of the two corresponding length-two perimeter segments). Thus the seven-cycle read actually needs only singletons and pairs plus the unmarked c4.

Substitution into the trace formulas proves an O(n³) arithmetic-operation algorithm for both c7 and c8, using matrix powers through A^8. With fast matrix multiplication the trace part can be accelerated, but the named triple contractions still take cubic time. No ordinary simple-cycle extraction from unmarked traces alone is asserted.

All 1,396 independent controls passed: every labeled tournament at sizes 3–5, 50 pseudorandom orientations at each size 6–11. The checker separately listed cycles and tested each overlap by its physical vertex bitmask before comparing the two predicted traces.
