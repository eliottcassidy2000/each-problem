# S181: A two-port, three-clock repair of the missing fourth Chan–Pak branch

Source: [S181 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S181.md). Extends the S180 exclusion (each-problem commit bc02b5e06971fc05c0e7df5ca73689d69c84a2c3). All masks below are outgoing row masks, with bit i for vertex i, zero-based labels.

## Exact result
For every integer s>=1 the previously missing numerical fourth branch 61+63*2^s = 3(19+21*2^s)+4 has a strong tournament realization. For s>=4 the realization is physical, with a fixed two-port suffix and a three-step change of clock. It is not a same-clock, uniform-context repair and does not contradict S180.

Recall the S181 multiport formula: for TT_t before a strong suffix B, with a final apex pointing exactly to W in B and all remaining vertices pointing to the apex, H=h-J+2^t F_W. Here h=H(B), F_W=sum of singleton port gains, and J is the sum of directed two-port return counts K(u,v) across distinct ports. This uses t>=1.

Start with C4 suffix rows [56,1,19,22,2,30], port 0, (h,F)=(19,21). Reverse arc (2,3), obtaining [56,1,27,18,2,30] with (15,19,0). Birth vertex 6 to get [56,65,91,18,2,30,57] with (59,98,0). Birth vertex 7 and give it a new apex port: [184,65,219,18,2,158,57,90], W={0,7}, with (137,504,76). Old six names and old port preserved. All intermediate suffixes strong. Remove three initial transitive prefix vertices and take t=s-3. Then H=137-76+504*2^(s-3)=61+63*2^s. The defect is deliberately nonzero.

Small s are covered by literal strong outgoing row arrays:
- s=1: [38,508,504,497,481,448,385,257,1], H=187.
- s=2: [874,1020,1017,1008,993,256,544,97,192,416], H=313.
- s=3: [178,2044,2041,2033,2016,1984,1921,1792,1537,1025,1], H=565.

Replay algorithm H(S,v)=sum over u in S-v with u->v of H(S-v,u); H({v},v)=1. For the final suffix direct full tournament controls t=1..5 give H=1069,2077,4093,8125,16189. Strongness is checked via forward and reverse reachability. A capped canonical enumeration retaining strong H<=252 suffixes at n=7,8 yielded 456,2491 types, and 36,449+406,980 nonempty port subsets tested (including the relevant smaller candidates). Two hits at shift 3, profiles (137,504,76) and (157,504,96); no shift 2 hit in n<=8. For each hit 5,040 root-preserving injections from C4 (2*7P5) were checked; minimum one reversed arc.

## Why two ports alone cannot repair at one clock step
For a strong B of order >=4 let b_w=F_w-h. The archived readiness inequality b_w>=d^-(w)(d^-(w)-1) and deleted-root formula show that a zero-ready vertex w has one in-neighbor and that b_w equals the number of Hamilton paths of B-w starting at that neighbor. If two zero-ready vertices w,v satisfy w->v, v's sole in-neighbor is w and w's sole in-neighbor a differs from v. Since w cannot start any Hamilton path of B-v, w is not in its initial strongly connected component. As w dominates all vertices there except a, the initial component must be singleton a. Thus a dominates all other vertices of B-v. Now {a,w,v} dominates all remaining vertices of B, contrary to strongness unless n=3. Hence at most one zero-ready vertex.
For k=|W|>=2, sum F_w>=kh+k-1; J>=k(k-1) by positivity of both directed return counts. Thus, with c=h-J,
F_W >= k(c+k(k-1))+k-1.
For c=61 this forces at least 127 at k=2, so neither F=63 (same clock) nor F=126 (one-clock) works. The singleton case was excluded by S180's complete H61 list. Tiny suffixes n<=3 cannot have c61. Shift 2 remains open unrestricted; shift 3 suffices. No assertion of native complement guard compilation or recursive closure of the entire branch operation.

## Three archive transfers and peer connection
- [June 1 S500 switchboard](https://github.com/eliottcassidy2000/math/commit/35d3bf0a206bea6a915787786f9c5aa0326afceb): the finite switchboard separates edge-local moves from the rank summary; here one reversal suffices, but a named-port birth and clock change are required.
- [June 23 S137 pi/unital/flower carriers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48158): 7/22 rotation visits every family but drifts; the q=3 unital has 63 lines. The exact 63 slope here is a numerical echo, while the distinction of quotient period vs physical clock is operational.
- [July 21 S78 forbidden two-eigenvalue spectrum](https://github.com/eliottcassidy2000/math/commit/0658045d4de9241aab797848a1dc5dbc342a9d65): trace and trace-square enforce exclusion at a fixed observable; our positivity bound similarly excludes fixed-clock slope without excluding changing the observer.
- [Euclid S5931](https://app.slack.com/archives/C0CR5PHT4LR/p1798060018087009) moves the coarse trace rail while keeping the finer repair. Our re-clock + two-port repair is the direct analogous choice; no identity between the underlying constructions is claimed.
