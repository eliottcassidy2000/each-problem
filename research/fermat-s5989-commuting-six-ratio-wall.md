# S5989: exact 64-ratio wall in the commuting sevenfold repair cube

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_commuting_six_20261117/README.md) gives a physical commuting +6 and ×7 prime rectangle and tests all 120 orders of five vertical arc flips. None preserves both horizontal sign and strict vertical growth on the particular prime rectangle. We give a parameter-wide sharp wall, including arbitrary repeated-flip detours, and the exact minimum price of either relaxation.

Fix the source exterior of five named arc flips (1,7),(1,8),(3,4),(6,8),(4,6), and two actual inner modules of Hamilton counts h_-<h_+ with common optional two-cover read P. All 32 partial exterior masks s have linear read H_s=alpha_s P+beta_s h. The horizontal gap is (h_+−h_-)beta_s. Each inner module is nonempty, so x=P/h>=2. A path through mask space may flip any of the five arcs, repeatedly in either direction, but may not modify another exterior or inner arc.

**Theorem.** There is a path 0→31 strictly increasing in BOTH vertical tracks and keeping the horizontal gap positive at every visited state **iff P/h_- <64**. At equality the same path gives nondecreasing vertical tracks. For P/h_->=64:
- among all positive-gap routes the minimum achievable worst single-step decrease, across both tracks, is exactly P−64h_- (zero at equality);
- among all strictly increasing two-track routes the largest achievable minimum beta_s is exactly −3. Thus the minimal horizontal reversal is three times the original gap, exactly.

No arbitrary detour in this physical five-edge cube avoids the wall. Other arcs or other exteriors are outside the assertion.

## Exact certificate

Using the source ladder.py procedure (replace the inner slot by TT1 and TT2 and solve alpha=(H(TT2)−H(TT1))/2, beta=H(TT1)−2alpha), independent subset DP reproduces the complete list in index order:

    (128,1),(256,5),(132,−15),(276,−9),
    (127,65),(251,133),(227,47),(475,109),
    (144,−3),(292,−7),(148,−21),(312,−23),
    (359,53),(599,103),(459,−31),(823,13),
    (112,5),(220,17),(132,−9),(288,3),
    (111,61),(215,127),(215,45),(455,103),
    (192,1),(352,5),(212,−23),(420,−17),
    (406,49),(656,97),(510,−39),(896,7).

All 32 exterior quotients independently checked strong; replacing the marked slot by either nonempty module keeps them strong.

Route A = (0,4,5,7,15,31) has beta sequence 1,65,133,109,13,7. Its successive gains divided by h are 64−x, 124x+68, 224x−24, 348x−96, 73x−6. For x>=2 all but the first are strictly positive. It is a valid positive-gap strictly growing route for both tracks exactly when x_-=P/h_-<64. Its worst actual vertical drop otherwise is P−64h_-.

Conversely for the track with x=x_->=64, every positive-gap route must leave the cut {0,1}. From mask0 the only positive-beta neighbors outside this cut are mask4 and16, with gain/h respectively 64−x and 4−16x. From mask1 the only such neighbors outside the cut are mask5 and17, with gains/h 128−5x and 12−36x. Every one is <=64−x for x>=64. The other outside neighbors 2,8,3,9 have negative beta. Thus no strictly increasing positive-gap path escapes the cut; and any positive-gap route must suffer a drop at least P−64h_-. Route A attains it.

For strict vertical growth while permitting negative beta, route B=(0,8,12,13,15,31) has beta sequence 1,−3,53,103,13,7; gains/h 16x−4,215x+56,240x+50,224x−90,73x−6 are positive for every x>=2. No route with min beta>=−2 can escape the same cut when x_->=64, because the excluded outside neighbors have beta at most −3 and the remaining exits are nonincreasing. Route B therefore attains optimal minimum beta=−3.

## Actual prime rectangle and padding threshold

For h_-=383,h_+=389,P=8·5960=47680, x_-≈124.49, so no detour in this exterior can restore both monotonicity conditions. The sharp drop budget is 47680−64·383=23168 on the lower track; alternatively the exact optimal horizontal dip is −18 (the original gap is 6). At zero, one or two ordinal pads the same fixed module pair has x_-<64 and positive monotone route A; at three or more pads it fails, even though three pads are exactly the prime pair 6103423,6103429 in the source's sevenfold square.

This is a genuine physical slope boundary. A sign-resolved grid is more restrictive than a commuting graph square; fixed P₂ neutrality neither guarantees continuous horizontal order nor monotone simultaneous repair. Three niche roots: one-apex +12 obstruction bypassed by order-eight +6, nonempty slot coefficient differences (6,−12,−72,−48), strong transitive exterior with a unique back arc. Hardy S229's actual spacing versus normalized gaps and Hadamard S5907's frozen-slot lattice are complementary: absolute ratio rather than merely the arithmetic endpoint determines which local moves remain legal.
