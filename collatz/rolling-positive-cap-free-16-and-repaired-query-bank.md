# Positive inverse rolling Collatz: orbit sweep and repaired decisions

This note records verified finite inverse-policy certificates and a joint finite input-counting consequence. It does **not** imply ordinary forward convergence. The [previous compression proof](https://github.com/eliottcassidy2000/each-problem/commit/fd7c80ee5347960a09e8868ee93a141aba77d702) gives the normalized units, cost coboundary and one-trit Bellman quotient. The [fixed-block replay](https://github.com/eliottcassidy2000/each-problem/commit/ab67f378283fcf4410a66d3bd092c1d6fc2d71ed) is an independent control, not the rolling policy.

## Cap-free cycle computation

A potential g lives on z=(u−2)/3 mod N with N=3^(L−1), M=3N and Q=9N. The physical normalized class u≡2 modulo 3 takes one or more doublings to y≡1 mod 3, then x=(y−1)/3. If x≡2 mod 3 it is already in the normalized class. If x≡1 mod 3, pay one more doubling and normalize at 2x; if x≡0 mod 3 this choice is forbidden. Thus on a residue y≡1 mod 3 define C(y) as g((x−2)/3), 1+g(((2x mod M)−2)/3), or infinity, respectively. Set C=infinity on y≡2 mod 3. The index expressions are modulo N. The value W(y)=min(C(y),1+W(2y)) is the minimum of m+C(2^m y), m≥0. Doubling is one cycle on the units mod Q: it has order 6 mod 9, and the binomial lift v₃(2^(2·3^j)−1)=j+1 gives each higher order. Since a full circuit costs strictly more than staying at the same residue, W is attainable.

At y*=9 argmin(g)+7 one has W(y*)=C(y*)=min(g). Hence a single backward orbit sweep from that anchor is exact, not a boundary guess. For y≡1 mod 3, its predecessor u=y/2 mod Q satisfies J(u)=1+W(y), where J is the fine-state Bellman candidate. Then the preceding class-1 residue z=u/2 obeys W(z)=min(C(z),2+W(y)). Sum each J(u) directly into bucket (u−2)/3 mod N. Divide by three for the coarse operator. Repeat to propose a potential, but only the exact final integer row inequality certifies it.

Independently verify any candidate without the cycle sweep: let S be its maximum minus minimum in cost units. Each input class has a legal token of cost at most 4 and continuation at most max(g); any cost greater than 4+S is dominated by this token. Enumerate t=1,…,floor(4+S), keeping (2^t u−c_t)≡6 mod 9, where c_t is 1 for odd t and 2 for even t. Its coarse successor index is ((2^t u−c_t mod Q)−6)/9. For each of the N rows compute the minimum independently on each of the three lifts, sum, and subtract 3g. This direct scan and the cap-free orbit sweep evaluate the same exact operator by different constructions.

## Receipt scope

- Cap-free sweep independently regenerated the L16 row bracket **[5328746,5328754]/3000000**, at 14,348,907 stored rows and 43,046,721 fine residues. Our seed used the cap-free L14→L15 ladder, so it took 69 L16 sweeps and had integer span 17,573,857 (one unit different from the supplied witness). The separately written direct token scan evaluated all 43,046,721 lifts, obtained exactly the same row extrema, and found max selected token 16 under its tie rule. The regenerated little-endian candidate file has SHA-256 `1f4c65771c4dbdecdfb55abd02ce2441b1e71898b1defebfb3cb7bd932a6b752`; the bytes need not match another valid certificate.
- Independently regenerated the L14 full fine candidate at scale 10^6. The literal minimum-label fiber counts were (1,422,039;171,387;897). The Poisson residual upper numerators for ≥2 and ≥3 labels were 131,542,821 and 192,561, respectively, both divided by 3,000,000,000.
- At that same L14, the fixed one-label policy's repaired cost was at most 5382739188/3e9; the two-label policy gave **5362985190/3e9=1.787661730**. The already checked unrestricted coarse upper was 5362978/3e6=1.787659333…, so the difference of these certified upper bounds is 0.00000239666… (not a claim of the difference between the exact optimal rates).
- New occupation check on the *repaired two-label policy itself*: **beta=131560159/3e9=0.043853386333…**. The exact all-row interval is [131560135,131560159]/3e9, with query-potential span 2.667444020. The cost correction's span is 0.286707279 in addition to the original coarse potential. Obtain the check with the same three destinations as the two-label cost solve, changing only the row reward to the indicator of two chosen distinct labels. Iterate w←b+Pw−(b+Pw)(0), round to scale 10^9, and compute the unrounded integer inequality over every row. No iterative convergence premise is used.


The upper end 5328754/3000000 of the L16 certificate yields inverse-credit horizon coefficient 1+(2−rho)/log₂(3)=1.14116969112194… via the prepaid transfer. It is the coefficient for the finite two-direction credit test, not the ordinary stopping time. A solver seed or rounding rule can change the final integer extrema by a few units: report the extrema for the candidate actually checked.

## The repaired two-choice policy: a simultaneous physical query budget

At a fixed coarse state i, choose a pair of legal tokens that minimizes the sum over the three fresh-trit values of the cheaper adjusted score; allow repeats and prefer a repeated token on ties. Take the prescribed cheaper token after reading the trit. This takes either zero queries (one decision) or one binary predicate (two decisions), even though full state transport still reads the whole trit. The average adjusted cost for this fixed policy is a literal rational row c(i); its three destinations give a Markov row P(i,·) with equal weights 1/3 (repetitions allowed). Put b(i)=1 if the chosen pair uses two distinct tokens. A check of c+P v−v≤rho and b+P w−w≤beta must use the **same policy and transition**; occupation estimates for the unrestricted selector do not automatically carry to the repaired selector.

For a Haar unit, choose the filtration so the current coarse state is known but the current high trit is still unread. The two sums, token cost plus v(next)−v(current) and b(current)+w(next)−w(current), have conditional means bounded by rho and beta, and bounded increments. By Azuma and a union bound, over k inverse steps the actual token sum and query count satisfy the two bounds rho·k+span(v)+O(g sqrt k) and beta·k+span(w)+O(g sqrt k) simultaneously except on mass O(exp(−c g²)). Subtract the normalization endpoint coboundary to pass from token sum to physical halving cost (absolute correction at most one). The estimates hold even though neither optimized path nor query indicator is an independent process.

This also gives a hard-budget implementation on actual integers. Abort the policy if the next binary decision would exceed a chosen integer budget beta·k+span(w)+C g sqrt k (rounded up); on the good event no abort occurs. The whole k-step experiment depends on u mod 3^(L+k). On each odd-unit residue class mod 6, mapping y to u=2^V(y)y permutes lifts in the normalized class. For roots in a length-X interval and k≤ceil(log₃(2X)), the number of exceptional integers is at most the bad Haar fraction times O_L(X+3^(L+k−1))=O_L(X). Consequently the bounded-cost and bounded-query statements hold on the same all-but-O_L(X exp(−c g²)) physical roots. This counts only *decision* predicates, not digit transport, computational time, or bits needed to represent the entire orbit.

## Distinct archive lenses

- [Ternary blocking hierarchies in cycle tiles](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c): choice count and admissible transport are distinct; having two viable decision labels does not imply two physical trits suffice to carry the next residue.
- [Zero-loss tournament repair census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): local deletion and an inherited witness must be audited separately. Here the unmodified potential fails after restricting decisions; rechecking exact residuals with a repaired witness is essential.
- [Hidden radial degree in finite moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): a cheap observer may not retain the missing dynamical state. Here the occupation estimate describes action reads only.

## Independent direct row checker (C++17)

Candidate file format: N raw little-endian signed 32-bit entries in units 10^-6, named `rolling_coarse_L.bin` (replace L with the integer, e.g. `rolling_coarse_16.bin`). The checker does not run the cycle compiler or assume its output correct.

```cpp
#include <algorithm>
#include <array>
#include <climits>
#include <cstdint>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <vector>
int main(int argc,char **argv) {
 int L=std::atoi(argv[1]); uint64_t N=1;
 for(int j=1;j<L;++j)N*=3;
 std::vector<int32_t> g(N);
 std::ifstream in("rolling_coarse_"+std::to_string(L)+".bin",std::ios::binary);
 in.read((char*)g.data(),N*sizeof(g[0]));
 if(!in||in.peek()!=EOF)return 2;
 auto [mi,ma]=std::minmax_element(g.begin(),g.end());
 const int64_t span=*ma-*mi, unit=1000000;
 const int cap=int(4+span/unit);
 const uint64_t M=3*N,Q=9*N;
 std::array<std::vector<int>,3> bank;
 std::vector<uint64_t> power(cap+1,1);
 for(int t=1;t<=cap;++t){
  power[t]=2*power[t-1]%Q;
  for(int c=0;c<3;++c)
   if((power[t]*(3*c+2)+Q-(t%2?1:2))%9==6)
    bank[c].push_back(t);
 }
 int64_t lo=LLONG_MAX,hi=LLONG_MIN;int mt=0;
 for(uint64_t i=0;i<N;++i){
  int64_t r=-3LL*g[i];
  for(unsigned e=0;e<3;++e){
   uint64_t u=3*i+2+e*M; int64_t best=LLONG_MAX;int bt=0;
   for(int t:bank[i%3]){
     uint64_t w=(power[t]*u+Q-(t%2?1:2))%Q;
     if(w%9!=6)return 3;
     int64_t v=t*unit+g[(w-6)/9];
     if(v<best){best=v;bt=t;}
   }
   if(!bt)return 4;
   r+=best;mt=std::max(mt,bt);
  }
  lo=std::min(lo,r);hi=std::max(hi,r);
 }
 std::cout<<"direct L="<<L<<" cap="<<cap<<" max argmin="<<mt<<" span="<<span<<" residual=["<<lo<<","<<hi<<"]/3000000\n";
}

```
