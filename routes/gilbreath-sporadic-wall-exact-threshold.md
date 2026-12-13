# Gilbreath: sparse-wall saturation

**Open target:** certify the stronger 3t>i prime wedge, or the original unit left edge. The one-cell-per-gap boundary test is [here](https://github.com/eliottcassidy2000/math/commit/966b7bcbced0d18d07113475fffad4b49e6f9f6b).

**Proved local input:** with a marked binary wall and a 1 in each g ticks, the deadline (M-1)(d+g-1) is sharp precisely for g at least the largest gap of the Pascal packet of d-1 when M>=4. Below it, every three cap drops save a tick. Caps 2 and 3 permit equality at all widths and g. [Proof](https://github.com/eliottcassidy2000/math/commit/ee5599fb4ed8ca667bcdaaed09d45970b66bd479).

**Arithmetic evidence and next test:** [Shiu's prime color runs](https://github.com/eliottcassidy2000/math/commit/f54436c9963e445f8d31c23729ca443e73ae140d) give infinitely many odd pulses on any fixed genuinely binary prime-gap column, but neither a uniform time gap nor the needed integer height bound. Try to certify the wall height itself; an odd parity read does not suffice.
