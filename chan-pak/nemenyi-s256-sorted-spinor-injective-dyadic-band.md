# S256: sorted spinor image has a collision-free dyadic decoder

Source: [S256 Berggren / sorted apex lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/spinor/PROOF.md), §8. It gives actual tournaments C3[TT_x,TT_y,K1] with H=2+(2^x-1)(2^y-1), x odd and gcd(x,y)=1, and a complete factor-pair inverse. Here no factoring is necessary; the absolute band decodes the spinor sum, and there are no collisions except exchanging x,y.

Let S=x+y, x,y>=1. Expanding gives

    H=2^S-2^x-2^y+3.

For S>=2 this satisfies 2^(S-1)<H<2^S (minimum at {1,S-1}: 2^(S-1)+1; maximum when balanced). Indeed 2^x+2^y is largest at an endpoint of the positive-integer composition, and is always >=4. Thus S=ceil(log_2 H) is uniquely determined by the target integer H>=3. Compute D=2^S+3-H. If D has exactly two binary one-bits, their positions determine distinct positive exponents x,y. If D is a power of two, the only possible equal exponents are x=y=log_2 D-1. In either case verify x+y=S, positivity, gcd=1 and at least one odd. All other D are impossible. If both exponents valid swap them as needed to make x odd. This certifies the complete sorted image by binary arithmetic on O(log H) bits, without enumerating divisors of H-2. Equal exponents are permitted only at x=y=1. The literal source graph is exactly the archived cyclic blow-up. The decoder does not apply to arbitrary morphic cut orders.

## Exact occupancy by band

For S>=3 there are exactly phi(S)/2 distinct H in (2^(S-1),2^S) from the sorted primitive-spinor image: choose x=1..S-1 with gcd(x,S)=1, pair x with S-x (no fixed point for S>=3), and use that gcd=1 forces at least one odd. At S=2 the single H=3 occurs. This gives exact complete-layer count and

    # {H<=X in sorted family} = (3/(2 pi²)) (log_2 X)² + O(log X log log X).

Indeed sum_{s<=L} phi(s)=3 L²/pi²+O(L log L), from phi(s)=s sum_{d|s} mu(d)/d and absolute harmonic-error bound, and the one partially covered band contributes O(L). This is distinct scalar occupancy, not a count of recipes.

Even sum S forces both coprime exponents odd, hence H≡0 mod3. Odd S forces exactly one odd exponent, so H≡2 mod3. Thus not only the permanent residue1 gap: the ENTIRE dyadic band has a single allowed mod3 class. Asymptotically one third of the distinct outputs are in class0 and two thirds in class2. To see this, the odd-S summatory totient is (2/pi²)L²+O(L log L): restrict d and the quotient s/d to odd, whose sum up to L/d is (L/d)²/4+O(L/d), and sum mu(d)/d² over odd d = (1-2^-2)^-1 / zeta(2). Subtract from the total for even S. Both counts halve for unordered spinors. No statement about actual frequencies of unsorted morphic H follows.

Finite replay: enumerate positive coprime exponent pairs by S, produce H and decode via D; check no collisions except swap, band radius, residue by parity. The decoder is direct algebra and the occupancy proof is all-order.

Roots: S256 sorted Berggren graph, S241 signed repunit gcd structure, S243 dyadic anchor addresses. The exact binary inverse here needs no second cost register because the entire sorted graph has a uniquely recovered spinor up to the unavoidable swap, unlike the morphic carrier. Far too sparse to prove Chan-Pak by itself.
