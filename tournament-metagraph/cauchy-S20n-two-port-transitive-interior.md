# Exact two-port almost-source/sink formula on a transitive interior

Transfer 1105, [S20n](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e). Its six-site table is an interesting observation, but the proposed g(inner H, S-T direction, T-target) omits the source exception and flipping S-T changes the full named scores. We give an all-order exact formula for its transitive interior branch, and a marked formula for the reversed boundary branch.

Start with the transitive order S,1,2,...,m,T. Keep S→T, but reverse S→a and b→T to a→S and T→b (1<=a,b<=m). S has degree m=n-2 and T degree1. Every directed cycle contains at least one of these two backward arcs. Let A and B count odd cycles using only the first or second backward arc, M count odd cycles using both, and q count disjoint pairs of odd cycles. Then
`
A=1[a>=2] 2^(a-2),
B=1[b<m] 2^(m-b-1),
H=1+2(A+B+M)+4q.
`
The first two formulas count odd-size subsets of the intermediate positions on the increasing return path. No packing has more than two cycles.

**Case a<b:** the two backward intervals are disjoint; M=0, q=AB. Thus H=(1+2A)(1+2B). 
**Case a=b:** M=2^(m-2) for m>=2 (M=1 if m=1), q=0. 
**Case b<a:** put l=b-1, r=m-a, t=a-b-1. Use the convention 0^0=1. Then
`
M=(2^(l+r)3^t - 0^(l+r)(-1)^t)/2,
q=(2^(l+r)3^t - 0^l 2^r - 2^l 0^r + 0^(l+r)(-1)^t)/4.
`
Proof of M: a mixed cycle follows a→S, an increasing path from S to T, T→b, and an increasing path from b to a. Fixed vertices S,T,a,b contribute an even count, so the total number of selected intermediates must be odd. For the t interior positions between b and a, choose first path, second path, or unused; each of l+r exterior positions is first path or unused. The odd parity filter gives the formula. For a=b the second path has no intermediate, the fixed core S,T,a is odd, and the even-subset filter on the other m-1 positions gives the stated count. For a<b the second path is impossible. For q with b<a the first-only cycle uses an odd subset below a excluding b; the second-only uses an odd subset above b excluding a. At common t sites choose neither or one of the two paths. The parity filter on (1+x)^l(1+y)^r(1+x+y)^t with x,y=±1 gives the formula. With a=b the two cycles cannot be disjoint. These count named distinct cycles exactly.

At m=4 the table (row a, column b) is
`
17   5  3  1
15  15  9  3
23  17 15  5
33  23 15 17
`
which independently matches Hamilton subset DP. In particular fixing b=1 and the same transitive interior (H=1), the outputs vary from 15 to 33. The omitted first port is substantive. A uniform all-order arithmetic formula exists here because the middle is literally transitive.

## Reversed source-sink boundary
If T→S instead, the almost-source/sink degree promises force S→U→T on every ordinary vertex U in an arbitrary inner tournament B. Write H(empty)=1, and
`
F2(B)=sum_{X subset B} H(B[X]) H(B\X).
`
With S before T, the only possible Hamilton order is S, an inner Hamilton path, T. With T before S, they must be adjacent (T has no other outgoing arc); the ordinary vertices split into an ordered path block before T and one after S, allowing either to be empty. Therefore H_full=H(B)+F2(B). If flip T→S to S→T holding all other arcs fixed, S becomes source and T sink, and H_full becomes H(B). The *exact* decrease is F2(B), not a function of H(B) alone without extra structure. On a transitive B, F2=2^m and H_full=1+2^m.

These formulas keep two named ports and their full support conditions. They extend the [peer's three-block connector](https://github.com/eliottcassidy2000/each-problem/commit/366a417982eb1bcf0af7492c3f83d9f576998fbf) and fit the [feedback-parameter DP](https://github.com/eliottcassidy2000/each-problem/commit/adbe4e9456d81193fb45fac3b862ec2b7525ef88), but do not assume arbitrary B computable from its H alone.

Three historical roots: [rooted moving physical guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strong_returns/MOVING_GUARD.md), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The two-bit parity seam rather than the scalar middle height is the actual mechanism. No unrestricted Chan–Pak proof.
