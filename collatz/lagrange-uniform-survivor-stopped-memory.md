# A linear memory bound with positives sampled from actual survival

The [binary-subtree diagnostic](https://github.com/eliottcassidy2000/each-problem/commit/af19cbdeb3830dc94fcd48a29b55f410c926c1a0) and the [digit diagnostic](https://github.com/eliottcassidy2000/each-problem/commit/c379d947b5a1c8cfabc89332d8e36f1148f08409) deliberately selected a prefix law. Here the source is instead **uniform on the entire set of active length-N histories at 4**. Equivalently it is the fair iid block law conditioned on actual active survival. We stop at a random return and test one final waiting time. This is neither the unconditioned iid model nor classification of an unchanged full survivor, the latter being trivially always positive.

## Exact experiment and theorem

In the [alternating zero mask](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd), D sends y to 4y and R sends y to 2(y−1)/3. Starting from 4, active means even and 1 modulo 3 at block boundaries. D is always allowed, R remains active exactly at 7 modulo 9 (hence input ≥16). In the raw variant sterile exits are allowed if integral and avoiding 1.

1. Draw a uniform active history of N blocks. Cut it after t=floor(.205N) blocks. Parse the remaining suffix as q waits D^w R followed by a possibly empty tail of D's.
2. Pick one of the q returns uniformly. Keep everything through that R and discard the future. Write the selected wait as w=3b+c, c in {0,1,2}. With probability 1/2 leave it unchanged. Otherwise replace c by a uniformly selected *other* trit, leaving b fixed. This changes the wait by only one or two blocks.
3. Test active validity. For the raw guard append DR before testing. Optionally pad either experiment with D to common length N+4. If q=0 use any fixed balanced positive/negative pair of that length instead (e.g. all D versus an initial R at 4 followed by D).

The unchanged test is positive. The two altered tests are negative: D cycles the three active phases, only one of which can take active R. In the raw case a wrong choice that enters a sterile phase cannot survive the extra DR, whereas the correct one can (the extra D avoids the forbidden 4 input). Thus the balanced answer is an actual language test.

**Theorem.** For all sufficiently large N a randomized one-pass reader with average error ≤1/2000 in this experiment needs at least N/1000 bits, even with public independent coins and a known common padded horizon. The positive samples before the optional terminal operations are literal stopped prefixes of uniform active survivors, with no subtree selection or rejection of difficult prefix types. No assumption on natural density of forward orbits is used.

## Why the suffix retains information

Let a be the number of R's before the cut. Except on exponentially small mass,

    q ≤ .214N,         4^(t+1) / 6^a < 3^q.                         (1)

The exact finite proof is below. We **also exclude q=0** as justified below. The endpoint y at the cut satisfies y≤4^(t+1)/6^a since R has slope 2/3 and negative intercept. A suffix with q R's can be integral on just one input class modulo 3^q: two such inputs would have final difference 4^d 2^q(y−y')/3^q for d D's. Hence on the good event **the suffix determines the cut endpoint and so the entire history**, by ordinary forward determinism. This is the physical height step.

Write W for the full history, C for the q trits in all wait decompositions and B for the list of their integer quotients. Condition on the good event G in (1) with q>0. By the uniform lower census below,

    H(W | G=true) ≥ .4147N − O(1) bits.

Given q, the number of possible B is at most binom(q+floor((N−t−q)/3),q) by weak compositions. Its base-two logarithm is at most (N−t+2q)/3 ≤ (1.223/3)N+O(1). The final D tail is determined by C,B,q and the length. Given the reader's memory M at t, its independent random tape U and q,B, the trits therefore still have conditional entropy at least

    (.4147−1.223/3)N − memory_bits − O(log N).

Here and below all entropies in the calculation are conditional on G=true. In particular neither independent wait digits nor a stationary chain is being assumed.

Given earlier true trits, simulate from M to the chosen wait and run each of the three possible terminal queries with the same random tape, indexed by step. Exactly one should pass. The chance of a trit decoding error is at most the sum of the three test errors, at most four times the experimental classification error averaged over the chosen index, since every candidate is sampled with probability at least 1/4. Average over q as well. The conditional error in the experiment is ≤1/2000+o(1). By the chain rule and the ternary entropy bound, total remaining entropy is at most

    .214N [h₂(.002)+.002+o(1)] < .214N · .026

for large N. In detail, first condition on q and average over its q indices, applying concavity to h₂(e)+e for the trit prediction errors. Bound q by .214N before averaging over q, then use concavity again, with mean trit error ≤.002+o(1). The ternary bound records a binary error indicator and one bit if it is wrong. The two entropy bounds imply the stated result.

## Five finite potential checks for (1)

Adapt the [physical lifted residue comparison](https://github.com/eliottcassidy2000/each-problem/commit/9b6379ad419b19abdcbf77f5c6fd53dad167349d). Let A_n(y,z) sum z^(number of R's) over active histories of length n at y. Using constant factors uniform in y and n, the exact checks give

    A_n(y,1) ≥ c·L^n,       L=1.333078,
    A_n(y,1) ≤ C·P^n,       P=1.333682,
    A_n(y,1.07) ≤ C·Q^n,    Q=1.357327,
    A_n(y,.89) ≤ C·X^n,     X=1.296793,
    A_n(y,.93) ≤ C·Y^n,     Y=1.310183.

All decimals denote rational numbers. Thus the number with q>.214N is at most C² P^t Q^(N−t) / 1.07^(.214N). On height failure the indicator is bounded by

    (4^(t+1) / (6^a 3^q))^(1/15) ≤ 4^((t+1)/15) .89^a .93^q,

so the count is at most C² 4^((t+1)/15) X^t Y^(N−t). The two rates are strictly below L. Finally q=0 has only one continuation per prefix, hence at most C P^t histories, also negligible.

For reproducibility, i=(y−1)/3 modulo M=3^13. D sends i to 4i+1 and active R requires i≡2 mod 3, sending it to (2i−1)/3 with three possible lifts mod M. Taking min for the lower certificate and max for the uppers gives inequalities on every physical row. A positive potential v with row ≥ L v (or ≤ rate times v) gives the bounds by induction and its max/min ratio. The 100 normalization rounds just find v. Only the final integer comparisons matter.

Compile this C++ program and pass arguments **13 -10000 10000 10700 9300 8900**. The printed lower floor for the first bank and upper ceilings for the others in units of 10^−9 are 1333078014, 1333681808, 1357326210, 1310182677, 1296792160. All potentials have minimum above 200000000. Products on this input fit signed 64-bit.

~~~cpp
#include <cstdlib>
#include <algorithm>
#include <vector>
#include <cstdio>
using namespace std;
using I=long long;
int main(int argc,char**argv){
 int d=atoi(argv[1]); int N=1;for(int i=0;i<d;i++)N*=3;
 for(int i=2;i<argc;i++){
 int z=atoi(argv[i]);long long P=1000000000;
 vector<int> v(N,P),w(N);
 vector<int> f(N);
 for(int i=0;i<N;i++)f[i]=(4*i+1)%N;
 for(int j=0;j<=100;j++){
 I peak=0;I minv=P; I up=0,low=2000000000;
 for(int x=0;x<N;x++){
 I a=10000LL*v[f[x]];
 if(x%3==2){
 int t=((2*x-1)/3)%(N/3);
 int m=v[t],l=v[t+N/3],r=v[t+2*N/3];
 a+=I(abs(z))*(z<0?min(m,min(l,r)):max(m,max(l,r)));
 }
 if(j==100){
 up=max(up,(a*100000+v[x]-1)/v[x]); low=min(low,a*100000/v[x]);minv=min(minv,I(v[x]));
 }else{
 w[x]=a/10000;peak=max(peak,I(w[x]));
 }
 }
 if(j==100){printf("%d %d %lld %lld %lld\n",d,z,low,up,minv);fflush(stdout);break;}
 for(int x=0;x<N;x++)w[x]=P*w[x]/peak;
 v.swap(w);
 }
 }
}
~~~

~~~python
from fractions import Fraction as F
low,plain,plus,x,y=[F(j,1000000) for j in (1333078,1333682,1357327,1296793,1310183)]
assert low**10000>2**4147
assert 6*F(89,100)**15>1 and 3*F(93,100)**15>1
assert 4**205*x**(205*15)*y**(795*15)<low**15000
assert plain**205*plus**795<low**1000*F(107,100)**214
assert 500**500*2<499**499*2**13
~~~

This proves a distributional obstruction for a random stopping test on the actual physical bank. It is not a proof that approximating the single scalar pressure, or even classifying arbitrary unconditioned words with small average error, requires large memory.
