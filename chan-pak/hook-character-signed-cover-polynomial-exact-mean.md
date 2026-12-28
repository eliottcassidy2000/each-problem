# Hook characters are the signed two-shore cover polynomial

For tournament T on n vertices let U_T be the Rédei–Berge symmetric function with the known all-odd cycle packing expansion
U_T = sum_P 2^k(P) p_{lambda(P)},
where leftover vertices are singleton blocks and lambda lists block lengths. Let h_j(T)=[s_(n-j,1^j)]U_T, 0<=j<=n-1. Then the entire hook polynomial is exactly
sum_j h_j(T)t^j = B_T(t)/(1+t),
B_T(t)=sum_{S subset V} t^|S| H(T[S])H(T[V-S]).
Indeed the hook representation is the jth exterior power of the standard permutation representation; its character generating polynomial on cycle lengths l_i is prod_i(1-(-t)^l_i)/(1+t). All l_i odd, giving prod_i(1+t^l_i)/(1+t); sum using the [signed-cover factorization](https://github.com/eliottcassidy2000/each-problem/commit/6f5dfbcac0255533adffef0f519bf0e762e35d2e). In particular this directly answers the structural part of the [S10 hook-positivity archive](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac): hook coefficients are alternating finite differences of the two-shore Hamiltonian covering totals, not raw cycle spectral values.

For a uniform labeled random tournament, induced tournaments on disjoint shores are independent. For s>=1, E H_s=s!/2^(s-1); H_empty=1. For 1<=j<=n-1 the expectation is 2 mu: binom(n,j) j! (n-j)!/2^(n-2)= 2 mu for interiors, while endpoints are mu. With mu=n!/2^(n-1),
E B_T(t)=mu(1+t)(1+t+...+t^(n-1)),
so every hook coefficient has EXACTLY the same mean mu, even though some h_j can be negative on individual tournaments. This is an exact ensemble law; it does not prove Schur positivity. At n=1 the same expression works.

The root t=-1 has order min_blocks(P)-1 for the hook polynomial, and leading Taylor coefficient positive, by the signed-cover theorem. Thus the alternating hook moments up to that order vanish exactly; this is not a statement that all hooks are positive. In particular if T is strongly connected and odd n, evaluation at -1 equals 2n c_n(T) (Hamilton cycles); if n even the sum at -1 is zero. The old marked transfer and hook character views give the same named two-shore cancellation.

This joins S10's even cycle vanishing and hook problem to the exact recent cover observable, without assuming that all tournaments have positive Schur expansions or proving Chan–Pak.