# Conditional quarter-height limit for noncube Proth composite factors via ABC

This is an AI-assisted **conditional implication**, not a proof of ABC or Sierpinski minimality. It complements the unconditional marked carry ladder [3/11](https://github.com/eliottcassidy2000/each-problem/commit/b65bb5ff7f414bcc8b3ef599a1ed4d0d75118d06), [38/143](https://github.com/eliottcassidy2000/each-problem/commit/12dbcc5be5bfabb406f447fc949ce0bd9a5c8b54), and current higher Catalan carry bounds. The old [THM-3833](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-3833-abc-conditional-cube-radical-and-hyperbolic-power-finiteness.md) gives the precise ABC normalization used here.

Assume the standard positive-integer ABC conjecture: for each epsilon>0, a constant K_epsilon>=1 exists such that pairwise coprime positive A+B=C satisfy C<=K_epsilon rad(ABC)^(1+epsilon). Let odd noncube k>=3, L=ceil(log2(2k)), n>=12L, N=k2^n+1 composite; for every prime p|N put h=v2(p-1). Then
    (4+10epsilon)h <= (1+3epsilon)n + (1+3epsilon)L + (1+epsilon) + log2(k K_epsilon).
In particular for every fixed odd noncube k, limsup_{composite terms, p|N} h/n <= 1/4. Even ABC with a single epsilon<1/7 already beats the 5/19 asymptotic fence. Solving (1+3epsilon)/(4+10epsilon) < 28/107 gives 107+321epsilon <112+280epsilon, so epsilon<5/41. These slopes have unknown effective cutoffs through K_epsilon.

Proof. If h<=(n+L)/4, the displayed inequality holds immediately since (4+10epsilon)/4=1+2.5epsilon <=1+3epsilon. Otherwise use the previous proved factor reduction: write N=(1+Px)(1+Py) with P=2^h and positive odd x<=y; h<=n/2, d=n-3h>=0, j=(x+y)/P. Then xj<=2k2^d<=2^(L+d), and h>d+L, so 0<j<P. The exact identities
    x²=j+Pu,  xj=k2^d+u
hold with integer u>=0. If u=0 then x³=k2^d forces d=0 and k cube, impossible. Thus the positive ABC triple is j,Pu,x², of common gcd D=gcd(j,x²). D is odd. Every prime power dividing D divides u too, since D|x²-j and gcd(D,P)=1. It divides xj-u=k2^d; hence D|k. After dividing by D the three entries are pairwise coprime. Write H=x². Their radical is at most rad(2xju)<=2xju. Since u<H/P, the joint budget xj<=2^(L+d) gives
    rad <= 2^(1+L+d-h) H.
The point is a direct radical/height ratio, not a separate upper bound on all the factors. Applying ABC to the normalized triple gives
    H/D <= K_epsilon [2^(1+L+d-h) H]^(1+epsilon).
Hence (1+epsilon)(h-d) <= (1+epsilon)(1+L)+log2(D K_epsilon)+epsilon log2 H.
Since H<=2^(2L+2d) and D<=k, substitute d=n-3h, rearrange, and obtain the stated bound. This proves the conditional limit by sending epsilon down to zero after n tends to infinity; no uniformity in epsilon is assumed.

A noncube assumption is indispensable: if k=a³ odd and n=3h, then k2^n+1=(1+a2^h)(1-a2^h+a²2^(2h)); for a=1, the factor can be prime for suitable h and the factorization already explains the first exact cubic equality. The previous fence covers the noncube lanes, not these exceptional carriers.

Scope: conditional upper bound on prime-factor 2-primary order only. It supplies no lower bound on the number of prime terms, no actual Fermat return, and no proof that 78557 is the first Sierpinski number. The hypothesis is standard global ABC, not a statement merely called abcBound in an unrelated formal project.
