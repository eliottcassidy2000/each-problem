# Exact endpoint parity on every odd carousel

Let C_(2m+1) be the cyclic interval tournament with arcs x→x+s for 1≤s≤m mod 2m+1. Let H_{0,j} count Hamilton paths from 0 to j. Then for m≥1:
H_{0,j} ≡ 0 mod2 iff j=m (among 1≤j≤2m).
Every other nonzero endpoint has odd count.

Use the marked slot parity transfer https://github.com/eliottcassidy2000/each-problem/commit/4bd5bb35cb57e24687a071da745b09cd15b4ebce and reflection parity https://github.com/eliottcassidy2000/each-problem/commit/0722ced46f6ac56d33627a97e68032cf271497e2 .

Write signs as −=0, +=1. The prioritized magnitude order m,1,m−1,2,... alternates max/min. At insertion t the inner left sign u_t is 1 for t odd, 0 for t even, right sign v_t=1−u_t. The starred outer right sign before insertion k is R=0 if k=1, and u_(k−1)=1−u_k=v_k if k>1. Since also v_1=0, R=v_k in all cases. The marked insertion with first-vertex sign σ therefore gives polynomial x_(v_k,v_k)+1[v_k=σ] in F₂.

If k=m, no more insertions occur and the fixed count parity is 1[v_m=σ]. For k<m the next inner left sign u_(k+1)=v_k. The ordinary derivation sends a diagonal x_(d,d), with d=u, to x_(d,d)+x_(1−d,d)+1. The next inner left sign is 1−d. More generally after the first following insertion the state has the form x_(0,d)+x_(1,d)+1 with fixed right sign d. Under any ordinary insertion of either sign u, the sum of the two row-index choices is
x_(0,u)+x_(1,u) + 2x_(1−u,d) + 1,
so the state remains of that form, now with right sign u. Its constant term is always one. Hence all marks except one at the last-ranked magnitude have parity one, independent of σ.

For the last-ranked magnitude, i=(m+1)/2 if m odd and i=m/2 if m even; the zero-parity sign is σ=u_m. The endpoint j satisfies j=−2σi mod 2m+1 (interpret − as −1 and + as +1). For m odd the zero is j=−(m+1)=m mod 2m+1. For m even it is j=m directly. This proves the formula for every m.

Independent exact modulo-two subset DP for all endpoints at m=1,...,8 agrees. The result distinguishes a particular marked antipodal endpoint, despite overall H being odd. It is a parity theorem, not Hamilton count extremality or unrestricted Chan–Pak.
