# Staircase odd-cycle support law and eleventh-cycle formula (transfer 1512)

Source: [Opus 2026-05-23 S5](https://github.com/eliottcassidy2000/math/commit/d9e9dd45db72df7816b07b4b7162d78878afbff6), especially THM-322 through THM-325 and its actual build_Tk convention in 04-computation/hyp1732_full_investigation.py.

## All-length theorem

Write E_i=2i and O_i=2i+1. Equal-shore arcs increase in i, E_i -> O_j for i != j, and O_i -> E_i. A directed cycle must contain at least one O_i -> E_i (otherwise it cannot return from O to E). Let L>=3 and let s be the number of pairs represented in a simple L-cycle. Then ceil(L/2)<=s<=L-1. The induced tournament on any named s pairs is canonically T_s by increasing reindexing. Let b(L,s) be the number of L-cycles in T_s using every pair. Exactly,

C_L(T_k) = sum_{s=ceil(L/2)}^{L-1} b(L,s) binom(k,s).

This proves the asserted binomial support, nonnegativity and degree for every length (including even L>=4). The leading coefficient b(L,L-1)=L-1: precisely one pair is doubled, at index i. The unique return O_i -> E_i must be present. After it, the cycle runs up an increasing E-chain of indices >i, crosses to an increasing O-chain of indices <i, then returns to O_i. Each single index has forced shore and order, giving exactly one cycle for each of the L-1 choices of i. The crossing is legal because it never repeats the index i, and either chain can be empty. The converse constructs all such cycles.

For odd L=11 the resulting exact formula is

C_11(T_k) = 2154 binom(k,6) + 20160 binom(k,7) + 28952 binom(k,8) + 4608 binom(k,9) + 10 binom(k,10).

A fixed-length coefficient computation only needs T_s through s=L-2; the leading term is proved, not extrapolated. DP: for smallest vertex a, set D[{j},j]=1[a->j] for j>a; D[M,j]=sum_{i in M\{j}}D[M\{j},i]1[i->j]. Close at j->a, sum |M|=L-1. Binomial inversion b(L,s)=sum_{i=0}^s (-1)^(s-i) binom(s,i) C_L(T_i). Integer counts through k=9:
k=6: 2154; k=7: 35238; k=8: 250544; k=9: 1171872. Replay also agrees on all archived C3,C5,C7,C9 through k=8. All these counts and intermediate path totals fit exactly within IEEE integer range (upper bound 18! is <2^53).

## Independent corrections and triangle-only check

THM-323's unique maximum independent set at T_3 comprises two triangles A(0,1), B(1,2), not a triangle and pentagon; the latter would need eight vertices. Its polynomial 1+12x+x² still holds. THM-321 supplies the pair/bridge decomposition, giving the triangle-only exponential generating function
sum_k I_3(T_k,x) t^k/k! = exp(t+x t²+x² t³/6).
Its reversed polynomial t^k I_3(T_k,1/t) is k![u^k] exp(t(u+u²+u³/6)). This gives a precise generalized Bell-polynomial route to THM-324. We checked real simple negative roots for k=2..80 via exact integer Sturm remainders, but no all-k RR theorem is claimed. For each k the polynomial coefficients are k!/( (k-2a-3b)! a! b! 6^b) for nonnegative a,b with 2a+3b<=k, grouped by a+2b. Exact remainder algorithm: multiply current dividend by abs(leading divisor coefficient), subtract the shifted divisor times the old leading dividend coefficient times sign(leading divisor coefficient), divide content by its positive gcd, and repeat; negate the resulting remainder. The difference of sign variations at -infinity and zero was floor(2k/3) for each k tested.

## Transfer boundaries

HYP-1732's universal partner statement is independently refuted in transfer 1510 (https://github.com/eliottcassidy2000/each-problem/commit/6a81dad82baabba9a98ca6cb43bec32e5f96dafd). The exact staircase cycle formula does not establish that hypothesis or full conflict-polynomial real-rootedness. The named-support distinction parallels the peer's marked determinant deck (https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151): a trace rather than a squarefree register would introduce repeated-vertex terms.
