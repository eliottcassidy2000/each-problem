# S221 addendum: exact finite Rule184 sorting-time distribution

Follow-on to [S221's optimal trajectory and Brownian law](https://github.com/eliottcassidy2000/each-problem/commit/3d1fc84cac64531e2bccabce23667d10a607ab1e). The exact finite CDF was independently derived during background mathematical review and directly rechecked here; this is an addendum, not a separate archive-lap entry.

For a word with r ones and s zeros and integer t≥0, put R=min(r,t), S=min(s,t). The exact number of marked words sorted in at most t simultaneous 10→01 rounds is

    C(R+S,R) − C(R+S,t+2),

where an out-of-range binomial is zero. Divide by C(r+s,r) for the fixed-composition uniform CDF. For t≥max(r,s), the number of late words is exactly C(r+s,t+2). When r,s≥t, the number of fast words is Catalan(t+1), independent of the two populations. This is the staircase Ferrers subdiagram count, with a sufficiently large surrounding rectangle.

Proof. Apart from the unique already sorted word, write 0^a 1 w 0 1^b, where w contains u=r−b−1 ones and v=s−a−1 zeros. Let M be the maximum prefix height of w (increments +1,−1), including the empty prefix. By the S221 exact inversion-diagram time law, T=v+1+M: in the trimmed 1w0 active core, the maximal eligible prefix height is M (a maximum is either the initial up-step predecessor or just before an up-step attaining the peak, accounting for the leading 1). The fixed outside runs do not change any active swap. Hence u<R,v<S are necessary, and for those pairs T≤t iff M≤t−v−1. By reflection after the first hit of t−v, which lies strictly above both endpoints, the number of such w is C(u+v,u)−C(u+v,t); the reflected endpoint is 2t−u−v, so exactly t upward steps. Summing the first binomial over 0≤u<R,0≤v<S gives C(R+S,R)−1. Summing the second by two hockey-stick identities gives C(R+S,t+2), since R,S≤t. Add the sorted word. This proves all compositions and thresholds, including empty populations and t=0.

Independent checks: background review replayed all 524,287 words through length18; a second direct bit-update replay here checked 131,071 words through16 at all 1,785 composition/threshold points. To reproduce: for each bit word x of length n, repeatedly compute move=x & ~(x>>1) & ((1<<(n−1))−1), then x ^= move | (move<<1) until no move; histogram by popcount and rounds, and compare cumulative counts. Use zero mask for n=0, and arbitrary-precision bits for larger n. No limiting approximation is used.

Typed bridges: staircase Young boundary, exact Catalan stabilization, and reflected first-hit barrier. The law is on marked tapes, not tournament isoclasses, prime-gap rows or Hamilton counts of arbitrary tournaments. Fixing the strong-tape boundary bits reduces r,s by one each.
