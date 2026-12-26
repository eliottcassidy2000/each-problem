# Explicit positivity of the formal inverse-slope tail constant

Audit and quantify [Hadamard's unequal-depth marked second moment](https://app.slack.com/archives/C0CR5PHT4LR/p1798298517949519), alongside [Parmenides' critical lower bound](https://github.com/eliottcassidy2000/each-problem/commit/b87bdeacc199a89fa7afaadfc5c6bcd39b3e3b98) and our [independent renewal limit](https://github.com/eliottcassidy2000/each-problem/commit/afaca1d36ea5bedd21f30f8a43c2a3ef5e91533c). The unequal-depth argument checks, and yields an explicit constant: for every 0<t<1,
```
F(t) >= (4/5625) t².
```
Hence F(t)~C_* t² with 4/5625<=C_*<=1. This concerns formal Haar inverse slope, not the empirical integer extreme tail.

## Explicit bounded-carry budget

A word of h inverse odd steps has inverse affine map x=λz-b, λ=2^E/3^h and b=c/3^h>=0. One step with exponent e multiplies the previous λ and b by 2^e/3 and adds 1/3 to b. Under tilt p(e)=3·4^(-e), the log slope S_j=log₂ λ_j has negative drift 4/3−log₂3. Its first crossing H below log₂ t is almost surely finite, with (2/3)t<=λ_H<t.

The exact normalized carry is b_H=(1/3)Σ_(i=1)^H λ_H/λ_i. To bound its expectation uniformly in t, use unit-height strips [log₂t+k,log₂t+k+1), k>=0, before crossing. Starting from first visit to any such strip, another visit at j steps requires S_j−S_0>=−1. Markov with exponent 1/2 gives probability <=sqrt(2) θ^j, where θ=E 2^(xi/2)=sqrt(3)/(2^(3/2)−1)<0.948. Therefore expected visits per strip <= K=1+sqrt(2)θ/(1−θ)<27. (Use sqrt(2)<1.415 and θ<0.948.) This bound holds even for the unrestricted walk after entrance, so stopping only lowers it. Consequently E b_H <= (1+2K)/3 < 55/3 <20. Markov gives P_tilt(b_H<=40)>1/2.

Each primitive first-crossing word corresponds to one Haar cylinder mod 3^h, mass 3^-h=λ_H² times its tilted path probability. Let N count crossing words with b<=40. Then E N >= (2/3)² t²/2 = 2t²/9.

## Exact unequal-depth charge

Condition on a good shorter word w of depth h, so its root m is Haar in the free trits and λ_w∈[(2/3)t,t). A longer primitive word v has an initial inverse suffix of the same depth h with cost E_w+k (k>=1, otherwise it already crossed t). Write its root X=2^k m+δ with integer δ=(2^k c_w-c_s)/3^h. Write the remaining inverse head slope L. Composition gives b_v=L b_s+b_head>=L b_s, and L=λ_v/(2^k λ_w)>(2/3)2^-k. Thus 0<=b_s<=60·2^k, restricting δ to an interval of length 60·2^k. Distinct suffix words of fixed depth and total cost have distinct carries by peeling the binary valuations after subtracting the initial odd term. Hence at most 60·2^k+1 suffixes even qualify in this cylinder.

For each such suffix, X is Haar (2^k is a 3-adic unit). The remaining head is a primitive first crossing at σ=t/(2^k λ_w)<=1.5·2^-k. Its expected number of first-crossing words is <=σ² by the same tilted first moment. This does not assume suffix independence. So the conditional expected NUMBER of longer good words is at most
Σ_(k>=1) (60·2^k+1)(9/4)4^-k = 135+3/4.
Same-depth words have the same cost since their slope interval has ratio 3/2<2. Their b in [0,40] and common cylinder constrain δ to an interval of length 40, so at most 41 such words, INCLUDING the marked word.

Tonelli and summing unordered depth pairs now give
E N² <= [41+2(135+3/4)] E N = (625/2) E N.
Cauchy–Schwarz yields P(N>0)>=(E N)²/E N² >= (4/5625)t². Since F(t)>=P(N>0), the advertised bound is uniform.

The limiting critical second moment therefore grows logarithmically, with leading coefficient 2C_* when integrating the tail of W=1/λ* up to a cutoff (for the capped second moment, 2C_* log cutoff + o(log cutoff)). The empirical integer moments on a slowly growing window remain a separate transfer; this estimate alone cannot exclude a single divergent integer orbit, which is precisely the extreme-tail issue.

The main mathematical distinction is conditioning on the literal shorter cylinder, then paying the number of compatible bounded-carry suffixes at each excess cost k. Its growth 2^k is defeated by the head's 4^-k first-crossing weight. There is no independence approximation across lengths.
