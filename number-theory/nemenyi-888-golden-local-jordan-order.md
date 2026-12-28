# Golden matrix: actual split, inert and ramified order laws

Archive S116n22: https://github.com/eliottcassidy2000/math/commit/7a84521cb023192a10b420d1c0a0e8255c7d7ed6. The metaphor of three eigenvalue types becomes an exact finite-field theorem, not a classification of real Jordan blocks by prime splitting.

Let A=[[1,1],[1,0]], p odd, and T the multiplicative order of A in GL(2,F_p). Its polynomial is X²-X-1, discriminant 5. For p≠5 the roots α,β=-α^{-1} are distinct. If 5 is a square mod p, α,β∈F_p and T=lcm(ord α,ord β)|p-1. If 5 is nonsquare, Frobenius swaps them: α^p=β, hence α^(p+1)=-1. Thus A^(p+1)=-I, T|2(p+1) but T does not divide p+1. At p=5, α=3, A=3I+N with N²=0,N≠0. Then A^k=3^k(I+kN/3); T=lcm(4,5)=20. In projective GL, the respective orders are ord(α/β), dividing p-1 or p+1, and exactly 5 at p=5. This is a real three-way arithmetic partition; real repeated eigenvalues need not be inert and complex Jordan blocks can also be nonsemisimple.

In addition, for odd p≠5 the projective order R equals the FIRST positive Fibonacci index with p|F_R, since A^k=[[F_(k+1),F_k],[F_k,F_(k-1)]] and F_(k+1)-F_(k-1)=F_k. If A^R=cI, det gives c²=(-1)^R. Therefore T/R is 4 if R odd, and 1 or 2 if R even depending on c. In the inert case A^(p+1)=-I gives an extra scalar seam that the projective period forgets. At p=5, R=5 and c=3^5=3 so the same ratio 4 persists. At p=11, R=10 and c=1, T=10; at p=7, R=8, c=-1, T=16.

One cannot infer descent from order alone: every positive matrix power is on a finite modular cycle even while the integer Fibonacci sequence grows. This contrasts the marked carry observer of Collatz. The split/inert criterion is a discriminant computation, not a theorem of Fermat-prime completeness.

Replay: enumerate every odd prime p≤251 by trial division, iterate Fibonacci pairs (a,b)=(0,1) until (0,1) returns, record first positive a=0 and its b; compare T,R and scalar rules. Results recorded below.

53 prime checks; (p,R,c,T): [[5,5,3,20],[7,8,6,16],[11,10,1,10],[13,7,8,28],[17,9,4,36],[19,18,1,18],[23,24,22,48],[29,14,1,14]].
