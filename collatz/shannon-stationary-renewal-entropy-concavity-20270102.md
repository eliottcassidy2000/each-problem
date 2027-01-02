# An exact information-theoretic renewal law for stationary Collatz cylinder entropy

For 0<t<1, let X have the unique stationary law mu on Z_3 for E(x)=x/2 with probability t and B(x)=(3x+1)/2 with probability 1-t, as in [the cylinder criterion](https://github.com/eliottcassidy2000/each-problem/commit/91885d3639c2fc7d6827d7cc85708a070216ac83) and [Euler's renewal identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798865356178359). Let N be an independent nonnegative geometric variable with Pr(N=n)=(1-t)t^n. The stationary equation, iterated until the first B, gives Y=2^(-N)B(X) with Y distributed as mu.

Write S_j=entropy(Y mod 3^j) (natural logs), S_0=0. Conditional on N=n, the map from X mod 3^(j-1) to Y mod 3^j is injective: multiplication by 3 increases the ternary precision exactly one, and all other multipliers are units. Thus
```
S_j - S_(j-1) = I(N ; Y mod 3^j).
```
This is an exact identity even though N is not bounded; its entropy is finite. In particular the increments are NONDECREASING in j by data processing, and bounded by log 3 by the digit entropy bound. The entropy deficiency D_j=j log3-S_j is nondecreasing and CONCAVE on integers. Its increments decrease to log3-I(N;Y), where I(N;Y mod3^j) increases to I(N;Y) (finite entropy, conditional probabilities converge along the generating partitions). Hence the Shannon entropy dimension exists and equals
```
lim_j S_j/(j log3) = I(N;Y)/log3
                  = [H(N)-H(N|Y)]/log3.
```
No claim of almost-sure exact local dimension is needed. Moreover by monotone convergence of the derivative increments,
```
D_infty = sum_{j>=1} [log3-I(N;Y mod3^j)].
```
Uniform boundedness of D_j is exactly finite relative entropy with respect to Haar (by refinement/entropy of densities); it is a sufficient but not necessary AC criterion. Even if the Shannon entropy dimension is 1, the sum may diverge. This is a sharper entropy diagnostic than a single maximum cylinder or the growth exponent alone.

## Strict entropy-capacity obstruction

The geometric entropy is
```
H(N)=-log(1-t) - t/(1-t) log(t).
```
If mu is absolutely continuous, its normalized entropy dimension is 1: for each epsilon truncate its density to a bounded submeasure of mass >=1-epsilon, normalize, use concavity of entropy of the mixture, and let epsilon go to zero. Absolute continuity and uniqueness also imply density positive Haar-a.e. on units, as in [the critical dimension note](https://github.com/eliottcassidy2000/each-problem/commit/eaea27fb1de51e6f38a210f6f4fe0b7fbf425cba).

In fact H(N|Y)>0 IF mu is absolutely continuous. Conditional output distributions for N=0 and N=6 both have positive densities a.e. on the same nonempty union of depth-two cylinders: B maps units onto y=2 mod3 with the one nonunit preimage digit removed, and 2^6=1 mod9. The pushforwards under the two affine charts preserve absolute continuity and positivity on these cylinders. Their posterior probabilities are simultaneously positive on a positive-measure set, giving strictly positive conditional entropy. Therefore AC requires H(N)>log3, strictly. Since stationary uniqueness makes the law purely AC or singular, mu is singular for
```
t <= t_c,  -log(1-t_c) - [t_c/(1-t_c)]log(t_c)=log3.
```
The geometric entropy is strictly increasing in t, since its derivative is -log t/(1-t)^2; numerically t_c≈0.3909102321, corresponding to w=3(1-t)/t≈4.6743962011. For t<t_c the entropy dimension is strictly below one; at equality we only prove singularity, not strict entropy dimension. This is a real parameter regime, but it does not settle the t≈45/67 high-credit range and is not an individual Collatz theorem.

## Finite entropy exploration, not certification of the infinite tail

The stationary cyclic recurrence was evaluated up to depth 12 with Float64 for five t values (probability sums round to one at 11 decimal places). Columns below: depth, entropy, entropy increment, deficiency. The exact monotonicity is proved above; numerical values are exploratory.

```
t=0.6716417910447762
1 0.67372907 0.67372907 0.42488322
2 1.7160183 1.04228923 0.48120627
4 3.88778001 1.09101717 0.50666915
8 8.27525271 1.09805021 0.5136456
12 12.66903809 1.0985517 0.51430938

t=0.6666666666666666
1 0.67301167 0.67301167 0.42560062
2 1.71312203 1.04011036 0.48410255
4 3.88288033 1.09028472 0.51156882
8 8.26939976 1.09794781 0.51949855
12 12.66303741 1.09853534 0.52031005

t=0.5
1 0.63651417 0.63651417 0.46209812
2 1.566814 0.93029983 0.63041058
4 3.57047196 1.01704172 0.8239772
8 7.78019133 1.06509445 1.00870698
12 12.082527 1.08029311 1.10082046

t=0.3333333333333333
1 0.56233514 0.56233514 0.53627714
2 1.30345028 0.74111513 0.8937743
4 2.89158158 0.80892598 1.50286758
8 6.31475077 0.87556213 2.47414754
12 9.89072732 0.90253155 3.29262015

t=0.25
1 0.50040242 0.50040242 0.59820987
2 1.11745392 0.6170515 1.07977065
4 2.41659201 0.65946288 1.97785714
8 5.19202459 0.7092214 3.59687372
12 8.08732525 0.73041377 5.09602221
```

At t=45/67 the deficiency is about .51431 and its increment at depth 12 about .00006059 nats. This is compatible with uniform entropy boundedness, not a proof. For t=1/2 the observed tail is much slower.

Replay (JavaScript or TypeScript; depth cap 12):
```js
for(const t of [45/67,2/3,1/2,1/3,1/4]){
  let mu=new Float64Array([1]),prev=0;
  for(let m=1;m<=12;m++){
    const n=3**m,nn=2*n/3;
    let y=1,u=0;
    const step=y=>y%2===0?y/2:(y+n)/2;
    for(let i=0;i<nn;i++){
      const b=y%3===2?mu[((2*y-1)/3)%(n/3)]:0;
      u=t*u+(1-t)*b;y=step(y);
    }
    u/=1-t**nn;
    const nu=new Float64Array(n);y=1;
    let H=0,sum=0;
    for(let i=0;i<nn;i++){
      const b=y%3===2?mu[((2*y-1)/3)%(n/3)]:0;
      u=t*u+(1-t)*b;nu[y]=u;
      if(u>0)H-=u*Math.log(u);
      sum+=u;y=step(y);
    }
    console.log(t,m,H,H-prev,m*Math.log(3)-H,sum);
    mu=nu;prev=H;
  }
}
```

Three archive lenses: [mixed entropy/reset clocks](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) retain the dyadic prefix budget; [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates finite moment probes from uniform tails; [finite carry/endpoint languages](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) retain the actual unit residue chart. The entropy identity supplies the missing exact information observable (not an independence approximation). No proof of stationary AC at t=45/67 yet.
