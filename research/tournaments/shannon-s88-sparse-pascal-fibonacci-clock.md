# S88: a sparse exact Pascal/Fibonacci modular alignment, not a period

[Archived S88](https://github.com/eliottcassidy2000/math/commit/5b67c2f11b9502a362d560e2b1b6edbc6fbe4052) interleaves P_(3k+r), r=0,1,2, as A_k=binom(2k+1,k), B_k=binom(2k+2,k), C_k=binom(2k+2,k+1)=2A_k. It claims a common period24 modulo2 and3. Corrected Cantor gates are already given in [peer S88](https://github.com/eliottcassidy2000/each-problem/commit/aafa16ea936851f58342b6bd18dcefd71b8b35c8). We isolate the exact surviving Fibonacci echo.

Lucas mod2: A_k odd iff k&(k+1)=0, i.e. k=2^a-1. B_k odd iff k&(k+2)=0; k must be even, so reducing k=2u gives u&(u+1)=0, hence k=2^a-2 for a>=1. C_k always even. Thus odd P terms are exactly index0 and paired indices
    3*2^a-5, 3*2^a-3   (a>=1).
As a->infty they occur in pairs separated by a gap2 within each pair, then an exponentially growing inter-pair gap. Up to N the odd count is 2log2 N+O(1), proving mod2 not eventually periodic.

For the A subsequence mod3, let n=k+1. Lucas's no-carry criterion for (n-1)+n=2n-1 says A_k nonzero mod3 iff all ternary digits of n are 0 or1: the final borrow of n-1 changes its least nonzero digit to one less, and all lower digits to2, giving no carry exactly under that condition. A has 2^h-1 nonzero values at n in [1,3^h), sparse yet infinite. So even the A subsequence is not eventually periodic mod3, ruling out any eventual period of the full sequence.

**New signed mod6 pair law.** Let n=2^a, a>=1. If A_(n-1) is nonzero mod3, n's units digit is1, and every higher 1 contributes a Lucas multiplier2 to A. Its digit sum (number of ones) is even because n is even and 3 is odd. Therefore A is -1 mod3 and hence 5 mod6. Otherwise A is 3 mod6. For B_(n-2), if n has units digit1 then (n-2)+n has a units carry. If n has units digit2 it has no carry precisely when all higher digits are 0 or1. Its higher ones number is even (the units2 contributes an even digit sum), so every admissible B is +1 mod3 and hence 1 mod6; all other odd B are 3 mod6. A and B cannot simultaneously be units, since their units digits require opposite parities of a.

For a>=3 the paired indices are exactly 19 and21 mod24 (3*2^a≡0 mod24). Fibonacci mod6 has period24 as directly checked by state (0,1) recurrence. F19≡5, F21≡2 mod6. Consequently the aligned pair (P,F) mod6 on the sparse odd-P sites is always
    B-site: (1,5) or (3,5);
    A-site: (5,2) or (3,2).
This is an exact modular echo at named dyadic sites, not period24 for Pascal, not any assertion on infinitude of the unit cases in powers of two, and not a solution of the Erdős ternary-digit conjecture. For all other sites P is even. S88's cycle independence values I(C_m,2)=2^m+(-1)^m are exact, but [S85 full conflict forest rigidity](https://github.com/eliottcassidy2000/each-problem/commit/0334d4625cf3b739669a61837d134d4f1fe1adfd) excludes cycles C_m (including triangle) as full tournament conflict graphs for all m>=3: any cycle graph is K4-free.

**Asymptotic phase correction:** by Stirling and Binet,
    P_(3k+r)/F_(3k+r) ~ sqrt(5/pi k) * c_r * (4/phi³)^k,
where c=(2,4/phi,4/phi²). Thus the leading geometric-amplitude phase is 3, not 6; the extra parity from the negative Fibonacci root is an exponentially small correction, not a fixed leading oscillation. No non-decaying P/F ratio.

Archive links: S88 and the [S87 Pascal register](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c), [shifted Lucas carry register](https://github.com/eliottcassidy2000/math/commit/155944b3fdc9d9efdab867e2425552650802c68a), [Fibonacci path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13). The new observation is the exact signed sparse alignment and the full-graph obstruction, not the peer's already proved ternary gate.
