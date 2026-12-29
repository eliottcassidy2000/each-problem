# S7059: exact two-prime precision law for Pollock's Pell selector

Source lap base 2357, expanded 7059. Read all five core documents in the pinned math repository 7aa86d85a019c1b5744e217af7c38e608234b470: [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_erdos50_20261207/README.md), PAIR-SELECTORS, TWO-CLOCKS, SIX-PROGRESSIONS, PRIME-STAR-TANGENTS. The two-clock result is a positive-density, not universal, five-term construction; the Erdős #50 tangent deduction is conditional on a hypothetical positive derivative. The following sharpens the pair selector only.

Put beta=sqrt(3)+sqrt(2), alpha=beta²=5+2sqrt(6). For positive odd m define beta^m=v_m sqrt(3)+X_m sqrt(2); then 3v_m²−2X_m²=1. These coefficients are integers, and X_(2r+1) starts 1,11 and obeys the recurrence Y_(r+2)=10Y_(r+1)−Y_r. Define alpha^r=A_r+B_r sqrt(6). Write f(r)=0 for 3∤r, and f(r)=v3(r)+1 otherwise (positive r).

## Exact two-prime distance theorem

For odd m>n>0:
- v2(X_m−X_n)=v2(m−n).
- If m not congruent n mod 4, v3(X_m−X_n)=0.
- Otherwise v3(X_m−X_n)=1+f((m−n)/4)+f((m+n)/2).

Proof. Set h=(m−n)/2, k=(m+n)/2, so the two have opposite parity. Since beta^{-1}=sqrt(3)−sqrt(2), the difference formula
2sqrt(2)(X_m−X_n)=(beta^h−beta^{-h})(beta^k+beta^{-k})
is exact. If h is odd, this gives X_m−X_n=2X_h A_(k/2); both factors after 2 are odd and prime to 3 (mod3, X_h alternates +1,−1 and A_r=(-1)^r). If h is even, it gives X_m−X_n=6 B_(h/2) v_k. The v_k are odd. The A_r are odd and B_r even, with B_r≡2 mod4 at odd r by the recurrence and B_(2r)=2 A_r B_r. Thus v2(B_r)=1+v2(r), proving the exact binary formula.

For the ternary precision, B_r mod9 cycles 0,2,2,0,7,7 with r starting at zero, by the recurrence with trace10. In particular 3∤r implies B_r²≡4 mod9. Cubing alpha^r gives B_(3r)=3B_r(1+8 B_r²), by A_r²−6B_r²=1. When B_r²≡4 mod9 the parenthesis is 6 mod9, and when B_r is divisible by 3 it is a unit. This proves v3(B_r)=f(r). Likewise v_k mod9 cycles 1,0,−1,−1,0,1 at k=1,3,5,7,9,11, repeating. Cubing beta^k gives v_(3k)=3v_k(4v_k²−1); the parenthesis is exactly 3 mod9 when 3∤k and a unit after the first lift. Thus v3(v_k)=f(k). Substitution proves the last formula. No assumed perfect-power theorem.

## Complete lifted residue image at prime indices

For a>=2,b>=3, let D=2^a 3^(b−2), M=2^a3^b. The image X_m mod M over m prime to 6 is precisely
X odd, X ≡ (-1)^((X−1)/2) mod27.
Each class has exactly two addresses m mod D. This also is the exact image over prime m>=5, with infinitely many primes in each of the two classes.

Indeed for m,n prime to 6 with m≡n mod4, precisely one of m−n,m+n is divisible by 3. Hence v3(X_m−X_n)=2+v3(m−n) if m≡n mod3, and 2+v3(m+n) otherwise. In particular v3>=3; compare to m=1 or 7 according to mod4 (X_1=1, X_7=1079≡−1 mod27). Within a fixed branch m mod12, the map is an isometry with a two-trit shift: a ternary residue of m mod3^(b−2) identifies X_m mod3^b bijectively with its permitted sign coset modulo27, by counting. The binary isometry separately recovers m mod2^a from X mod2^a; there are exactly 2^(a−1) values on odd classes. CRT joins the two address registers. Each chosen sign has two ternary input branches m≡±1 mod3, giving two addresses, prime to D. Dirichlet's theorem yields infinitely many prime indices in each. This is a statement about indices, not about prime *values* of X_m.

At M=108 the image is exactly {1,−1}. At M=24 the coarser image is the former {1,11,13,23} Fano line with X_m ≡ m mod8. The mod27 precision is a stronger coupled sign (except m=3 and composite multiples of three, which are not prime indices >=5). It is a genuine ramified lift, rather than independent binary and ternary registers.

## Consequence for the absolute pair-Pollock prime-power problem

The pinned PAIR-SELECTORS theorem reduces any tetrahedral or square-pyramidal pair representing p^k, p>576, to k=3j and X_m=p^j, m an odd prime. Its first values 1,11,109,1079 show m>=5 in this range. Thus p^j≡±1 mod108. In particular a prime-cube target (j=1) demands p≡±1 mod108, strengthening the original quadratic character condition (3/p)=1. More generally the quotient (Z/108)^×/{±1} is cyclic of order18: CRT gives C2×C18, and diagonal negation is (1,9), leaving the map (a,b)↦b−9a. The exact fraction of prime-to-108 residue classes passing this necessary condition is gcd(j,18)/18. When j is even, m≡1 mod8 since p^j≡1 mod8 and X_m≡m mod8. The old prime-index order condition m | p−(6/p) still must hold, and an actual integer Pell value is an additional requirement. This does not assert sufficiency for a prime-power representation, or prove Pollock's five-/six-/seven-summand conjectures.

## Checks and connection
12,720 exact pairwise distance checks for odd indices 1..319 using arbitrary integers. 45,738 modular index entries across a=2..7,b=3..7 verified the full images and exactly two compatible unit addresses per output. The previous E009 ratio lift (https://github.com/eliottcassidy2000/each-problem/commit/68c4718c94592e6a1ecd0ac4713002ec3b6a6ca9) gives a related two-shore Fano sign, with different physical maps. The peer's split/inert filtering (https://github.com/eliottcassidy2000/each-problem/commit/cb7c435e8c5bd4c5de60071b49348bbf6bf5dd60) illustrates why the same observed support through a coarse modulus can hide different lifts; here we have an explicit joint ramification tariff.
