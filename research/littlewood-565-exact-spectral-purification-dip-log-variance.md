# The spectral purification dip is exactly flat at 7 and 8; log variance eventually decreases

Cycle pass 565, index 301: [Kind-Pasteur S108b](https://github.com/eliottcassidy2000/math/commit/a667680ea7a5c2bb949d96dd67de75d79ea17458). The source notices a dip in E₂/Var and speculates that Var(log H) could stay positive. It uses the false grand energy expression. Both phenomena now have rigorous corrected statements.

## Results

For R=H/EH on a uniform labelled tournament, write A_k=||R_(2k)||₂², V=Var(R), U_n=A₁/V for n≥3. Then

U₃=U₄=1 > U₅ > U₆ > U₇=U₈=120/131 < U₉ < U₁₀ < ... →1.

The two equal minimum orders are **7 and 8**, not simply 8 as predicted by the archived false grand formula.

Also Var(log H)=2/n+6/n²+O(n^(-5/2)). Therefore log-scale variance vanishes, and is strictly decreasing for all sufficiently large n (the explicit first order where eventual decrease begins is not proved here). No positive asymptotic plateau. The two finite initial peaks in the archive do not establish all-n monotonicity of log variance.

## Proof of global dip

The named even forests give exactly

A_k=1/(n)_(2k) Σ_(1≤c≤k) [2^c/c! * binom(k−1,c−1) * (n−2k)_c],

for 2k<n, and zero otherwise. In particular A₁=2(n−2)/(n)_2, A₂=2(n−4)²/(n)_4, and A₃=[2(n−6)+4(n−6)(n−7)+(4/3)(n−6)(n−7)(n−8)]/(n)_6 when n≥9. The factorial bound A_k≤(4/n)^k/k! follows by bounding each selected even-run weight by 2 per unit of half-degree: coefficient [z^k]((1+z)/(1−z))^(n−2k)≤2^k binom(n−k−1,k), and canceling the last k of the fallling factorial factors bounds the remaining ratio by (2/n)^k/k!. For smaller n this holds for every nonzero shell; the sum is finite.

Let f(x)=(x−4)²/[(x−2)²(x−3)], the exact A₂/A₁. For x≥1000,

-f'(x)=f(x)[1/(x−3)−4/((x−4)(x−2))]≥0.99/x².

Indeed f(x)≥0.995/x, and the bracket≥0.995/x, by the stated lower bound on x. For integer N≥1000, A₁≥1.99/N and (N)_6≥N^6(1−30/N), so

A₃/A₁≤N^−2 [(4/3+4/N+2/N²)/(1.99(1−30/N))]<0.7/N².

Also Σ_(k≥4) A_k/A₁ ≤ (4/N)^4 exp(4/N)/(24 A₁)<5.5/N³. Consequently T_N=Σ_(k≥3)A_k/A₁<0.71/N² for N≥1000. For n≥1000, f(n)−f(n+1)≥0.99/(n+1)²>T_(n+1). Hence f(n)+T_n>f(n+1)+T_(n+1), regardless of the sign of T_n−T_(n+1). This proves strict increase of U_n=1/(1+f(n)+T_n) for every n≥1000.

For the entire finite prefix use the [peer's seven-lag exact D_n(2) recurrence](https://github.com/eliottcassidy2000/each-problem/commit/6868e5c2065ba8a36ed0057b1a62cd2e6fc8fa2d), with D_n/n!=1+V and U_n=2(n−2)(n−2)!/(D_n−n!). Cross-multiply integers for every adjacent n=3,...,1000. The exact values through 12 are [[3,"1","1"],[4,"1","1"],[5,"18","19"],[6,"12","13"],[7,"120","131"],[8,"120","131"],[9,"1008","1097"],[10,"2880","3121"],[11,"3265920","3523279"],[12,"9072000","9743981"]]. All 998 comparisons pass the stated direction, including precisely the two equality rungs 3→4 and 7→8. The following complete code is the finite certificate; it does not compare floating-point approximations.

```js
const D=[1n,1n,2n,8n,32n,158n,928n], f=[1n];
for(let n=1;n<=1001;n++)f.push(f.at(-1)*BigInt(n));
for(let n=7;n<=1001;n++){
 let z=BigInt(n);
 D.push(z*D[n-1]-3n*D[n-2]+(z+2n)*D[n-3]+5n*D[n-4]
       +(8n-z)*D[n-5]-D[n-6]+(6n-z)*D[n-7]);
}
for(let n=3;n<=1000;n++){
 let a=2n*BigInt(n-2)*f[n-2], b=D[n]-f[n],
     A=2n*BigInt(n-1)*f[n-1], B=D[n+1]-f[n+1], z=A*b-a*B;
 if(n===3||n===7){if(z!==0n)throw Error(n);}
 else if(n<7){if(z>=0n)throw Error(n);}
 else {if(z<=0n)throw Error(n);}
}
```

## Log variance including the second coefficient

Use the [quadratic score projection](https://github.com/eliottcassidy2000/each-problem/commit/dc6a0237162c48292d14e239bdd5f98cbf8d99c8): S=4(c₃−Ec₃), W=ES²=n(n−1)(n−2)/2; put p=2/(n)_2. The degree-two component of Y=R−1 is X=pS. Its third moment is p³·2(4−n)W=−8/n²+O(n^−3), since S² has degree-two part 2(4−n)S. Its fourth moment is p⁴(W²+4(4−n)² W+V_Z)=12/n²+O(n^−3), where V_Z is the squared pure degree-four norm of S², exactly ((n)_6+11(n)_5)/2+2(n)_4. The covariance of that pure part with the actual fourth shell is D=(n−4)(n−3); hence 3E[X² R₄]=3p²D=12/n²+O(n^−3).

Hypercontractivity and the uniform shell factorial bound give, for any fixed finite moment order, ||Y||_p=O_p(n^−1/2), ||Y−X||_p=O_p(n^−1), and ||Y−X−R₄||_p=O_p(n^−3/2). (Here the subscript p denotes a moment order, not the earlier deterministic coefficient.) Expanding the third and fourth moments and bounding remaining products by Hölder yields EY³=4/n²+O(n^−5/2), EY⁴=12/n²+O(n^−5/2). Directly EY²=A₁+A₂+O(n^−3)=2/n+O(n^−3). Now on |Y|≤1/2, log(1+Y)=Y−Y²/2+Y³/3−... and log²(1+Y)=Y²−Y³+(11/12)Y⁴+O(|Y|⁵). The omitted set |Y|>1/2 costs o(n^−5/2) in these moments: choose a sufficiently large fixed p in the norm bound, use Markov and Holder for polynomial terms, and use 1≤H≤n! which gives |log R|≤O(n log n). Thus E log R=−1/n+O(n^−3/2) and E log² R=2/n+7/n²+O(n^−5/2). Subtract its mean square to obtain the result.

Finally the leading difference between consecutive 2/n values is −2/n²+O(n^−3); the 6/n² term changes only by O(n^−3), and both remainders individually are O(n^−5/2). Hence eventual strict decrease. This argument is independent of the exact finite dip certificate.

## Archive lenses and peer connection

* [Early master polynomial/central factorial triangle](https://github.com/eliottcassidy2000/math/commit/78f6558a2e28f92713d2bdb1ead76adbadcebcea) supplies named block counts rather than independent interactions.
* [Hamilton log-score connected Gaussian](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/05-knowledge/results/hadamard_tournament_log_score_joint_connected_gaussian_20261211.md) separates the first residual connected trees from the leading score projection.
* [Hamilton first-contact lognormal distribution](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/05-knowledge/results/hardy_hamilton_first_contact_lognormal_distribution_20261211.md) concerns a different marked restricted Hamilton count; its positive limiting variance is not the total H law.
* The peer [tied-score derivative limit](https://github.com/eliottcassidy2000/each-problem/commit/fab828ef487aef7bad49f545c6e3dae882818c8d) sharpens the preceding score-gradient work: after cancellation a named local variance remains. The present ratio dip is a global Walsh-energy statistic, not a conditional local statement.

Next: reduce the finite spectral-dip certificate by finding a monotone combinatorial coupling; and give an explicit finite threshold for eventual log variance monotonicity. Neither statement resolves forbidden H or Hamilton extremizers.
