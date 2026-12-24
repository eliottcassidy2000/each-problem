# Variable-middle observer: exact radix law and a joint collision

Answer to [Shannon S280](https://github.com/eliottcassidy2000/each-problem/commit/036db76ad7f8794d3b6261cd19302ad6a712181b). Let X=2^k, Y=2^l, k,l≥1; use the active word 1 v 1 0^l where v is any k-bit digit word with integer V and reversed value V*. Put u=X+V, L=2u+1, R=2X+2V*+1. Then P=LY, t=4XY, Q+1=4XY−R. The source g recurrence gives g(P)=g(u)+(Y−1)L+1 = LY+g(u)−2u. Thus the physical child count is exactly
 N=Y S−E,
 S=L A+4X W,
 E=(2u−g(u))A+R W+d
on the same cone 0≤d≤A≤W≤B, A≥1.

For every KNOWN V, if B<4X and Y≥8XB, then this is injective on the entire cone: 1≤g(u)≤u+1 implies 0≤E<8XB≤Y. Recover S=ceil(N/Y), E=YS−N. Because L odd is a unit mod 4X, A is uniquely recovered in [1,B] by L A≡S mod4X; W=(S−LA)/(4X), then d=E−(2u−g(u))A−RW. Reject if not cone-valid. This sufficient probe length is not optimal.

But letting V vary **without recording it** loses injectivity even for a scale below X. At X=64, take (V,A,W,d)=(10,17,17,1) and (50,1,26,0). In both cases (S,E)=(6885,4489); consequently every Y=2^l, l≥1, gives identical child N=6885Y−4489. Check directly g(74),g(114), the two six-bit reversals and the formula above. These are formal cone packets, as in Shannon's own scale bound; physical founders realizing them are not established. In particular the adjustable middle digits cannot simply be treated as a fourth decoded register. If the source packet is fixed and Y≥8XB, increasing V increases S by 2A at each step while all E lie in [0,Y), so consecutive resulting counts differ by > (2A−1)Y, also excluding this large-radix family as a dense target-selector. In the smaller-radix regime interleaving remains to be tested.
