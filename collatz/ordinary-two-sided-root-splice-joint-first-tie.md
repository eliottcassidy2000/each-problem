# Ordinary Collatz: two-sided smaller-seed splice and joint first-tie acceleration

2026-12-24. Returning to the ordinary least-counterexample frontier after the stationary entropy coefficient closed. Extends the [first-spill-two splice](https://github.com/eliottcassidy2000/each-problem/commit/b195de762e8a04f7bf1f0d50a4295a248debb8f6) and [Lagrange's one-pair half-power bound](https://github.com/eliottcassidy2000/each-problem/commit/2c851283a4024372c6fab7b4753055545f43767d). The result is a joint first-adjusted-count-tie estimate, together with a literal merge census. It does not claim an improved exponent for actual coalescence.

## 1. Two smaller companions for every nonextreme prefix

Let P be any ordinary shortcut word of length h with k odd symbols, 1<=k<=h-2. Its lawful dyadic address r mod2^h is unique. Write a positive source as n=r+2^h u, so that after P the state is

    x=3^k*u+B.

Choose any word of length h-1 with k-1 odd symbols, and another of length h-1 with k+1 odd symbols. Their legal addresses b_-,b_+ can be chosen in [0,2^(h-1)), and may be shifted by any fixed integer multiple of 2^(h-1) if desired. The two companion sources

    m_-=2^(h-1)*u+b_-,
    m_+=2^(h-1)*u+b_+

are positive and strictly smaller than n for all sufficiently large u. After their respective shorter prefixes their states have the form

    y_-=3^(k-1)*u+B_-,
    y_+=3^(k+1)*u+B_+.

The initial adjusted-count gaps bracketing the central track are both exactly one. For u uniform in residues, all three tracks use the same future free bits. A literal equality of the central site with either companion and equality of their total odd counts certifies a smaller seed with the same future, using one fewer initial shortcut; it is a pure Pareto exclusion. The construction does not require either companion to lie on the central forward orbit.

The special case n odd also has the simple smaller seed m=(n-1)/2 with T(n)=3m+2, so Plasma T2 applies directly without sorting by initial run length. The two-sided construction instead creates two adjusted count gaps with opposite directions.

## 2. Negative interaction speeds up first adjusted-count ties

At synchronized time t, write the total adjusted counts p_-(t),p(t),p_+(t), including their initial prefix counts. Until the first count tie, define

    D_-(t)=p(t)-p_-(t)>0,
    D_+(t)=p_+(t)-p(t)>0.

The next central parity bit is fair conditional on the consumed common bits. Each companion's parity is either identical or opposite, with the choice determined before the fair bit is revealed (the corresponding relative affine offset). A move is a change of one of these gaps. When both gaps move at the same time, their increments are opposite; if just one moves, its increment is fair ±1. In particular their interaction is not that of independent random walks.

For a simple symmetric walk starting at x>0 let f_m(x) be the probability of avoiding zero for its next m moves, set f_m(0)=0 for m>=1, and f_0(x)=1 for x>0. These functions are nondecreasing in x by coupling, and obey f_m(x)=[f_(m-1)(x-1)+f_(m-1)(x+1)]/2 for m>=1 with the absorbing zero convention.

For each of the two gaps count its first M actual moves, freezing it as successful if it completes them without any tie, or unsuccessful if it ties first. Before both decisions, form the product of f_remaining(current gap) for the active walks, using 1 or 0 for a frozen success or failure. This is a bounded nonnegative supermartingale under the common-bit process:
- if one active gap moves, harmonicity gives equality of conditional expectation;
- if neither moves, it is unchanged;
- if both move, the increments are opposite and the rearrangement inequality for two nondecreasing functions gives a product average no greater than the product of their separate averages.

For example if a_+>=a_- and b_+>=b_-, then (a_+b_-+a_-b_+)/2<=((a_++a_-)/2)((b_++b_-)/2). The same reasoning handles the final or killed step by the defining probabilities. Consequently the chance BOTH walks avoid a tie for their first M moves is at most f_M(1)^2. By the reflection count f_M(1)=2^-M binom(M,floor(M/2))=O(M^-1/2), so the bound is O(1/M). This is a true joint estimate; multiplying unconditioned one-pair failure probabilities would not be justified.

To pass from moves to physical shortcut time H, consider either pair while its adjusted gap d>0. Its upper track has relation X=3^d Y+I with integral I (true in the construction, and preserved while the ordering is fixed). During a hold interval both track parities agree. Let b=v_2(3^d-1)<=2+log_2(d). A shared E replaces I by I/2, a shared O by (3I+1-3^d)/2. If 0<v_2(I)<b, either shared parity reduces its valuation by one. If v_2(I)>=b, including I=0, the first shared O gives exact valuation b-1; shared E can also reduce it below b earlier. Thus the wait to differing parity is bounded in tail by b plus a geometric waiting time for a fair O, plus one step for the move. This is a direct proof of the relevant holding-time fact in [Plasma's pair-chain lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex). Its bound applies conditional on any previous common-bit history.

Throughout H steps, d<=H+1. Take B=ceil(6 log_2(H+2)+8), M=floor(H/B). The probability that any of the at most 2(H+1) hold intervals lasts more than B steps, before time H and without a tie, is O(H^-3) by the geometric tail and a union bound. On avoidance of that error, if neither gap ties by time H, both have made at least M moves. Therefore

    P(neither adjusted count ties by shortcut H)
        <= f_M(1)^2+O(H^-3)
        = O(log(H+2)/H).                               (1)

All constants are independent of the initial word P and companion intercepts. Integral carry and uniform unread bits, not their magnitudes, are what matter in the hold bound. This is stronger than the order H^-1/2 avoidance estimate for one count gap.

This is an exact finite dyadic event on actual integer seeds in the prefix progression. It does NOT bound the probability of neither literal join: after a count tie the two sites can have a nonzero integer gap, and a pair can split again. That remaining site gap is the next difficulty. The previous T2 one-pair bound still gives the scalar half-power upper for actual adjusted coalescence. We do not transfer (1) to coalescence without a new argument.

## 3. Concrete prefix and exact replay

Choose P=OOOEOE, h=6, k=4, address n=64u+7. Use lower companion m_-=32u+1 with word OEOEO, and upper companion m_+=32u-1 with word OOOOO. For u>=1 both are positive smaller sources. Their three aligned states are exactly

    x=81u+10,   y_-=27u+2,   y_+=243u-1.

The signed offsets at the first alignment are small: x-3y_-=4 and y_+-3x=-31. Centering companion addresses by a multiple of 32 made them smaller in magnitude.

Every binary suffix of u determines all three tracks. To count the events exactly, substitute u=2u'+b (b=0,1) into the current affine expressions and apply the three next legal parity steps to get new expressions in u'. A tie is equality of the coefficients of u'; adjusted coalescence also requires equality of the intercept. Because any true adjusted equality is an affine identity, it persists under the suffix. This recursion gives:

| H | neither count tie | neither literal adjusted join | no minus join | no plus join | total tapes |
|---:|---:|---:|---:|---:|---:|
| 8 | 19 | 184 | 185 | 255 | 256 |
| 12 | 193 | 2733 | 2796 | 4028 | 4096 |
| 16 | 2110 | 40790 | 42757 | 63133 | 65536 |
| 20 | 24708 | 615695 | 662707 | 987013 | 1048576 |
| 22 | 86343 | 2401807 | 2616936 | 3904030 | 4194304 |

Thus, within this one prefix progression, 42.736% obtain an adjusted smaller-seed root join by 22 further steps; a single minus companion achieves 37.607%. Only 2.059% have avoided both count ties, sharply distinguishing the remaining site-gap burden from the count-gap obstruction. Each adjusted join is already compatible with the [pure Pareto frontier](https://github.com/eliottcassidy2000/each-problem/commit/2b1e3f2139c68f42f9a3b5873b9fbcf71513bbfa), so this local certificate is not an independent multiplicative improvement to that census.

Exact integer replay through H=22; the coefficients and intercepts stay <2^53 in absolute value (the initial coefficients <=243, plus at most 22 odd multipliers and a 22-step affine contribution).

```js
let H=22,out=Array.from({length:H+1},()=>[0,0,0,0,0]);
function dfs(t,a,b,c,d,e,f,tt,jj){
 if(a===c){tt|=1;if(b===d)jj|=1}
 if(a===e){tt|=2;if(b===f)jj|=2}
 out[t][0]++;
 out[t][1]+=tt===0;out[t][2]+=jj===0;
 out[t][3]+=(jj&1)===0;out[t][4]+=(jj&2)===0;
 if(t===H)return;
 for(let v=0;v<2;v++){
  let x=a*v+b,y=c*v+d,z=e*v+f,
      p=(x%2+2)%2,s=(y%2+2)%2,u=(z%2+2)%2;
  dfs(t+1,p?3*a:a,p?(3*x+1)/2:x/2,
      s?3*c:c,s?(3*y+1)/2:y/2,
      u?3*e:e,u?(3*z+1)/2:z/2,tt,jj);
 }
}
dfs(0,81,10,27,2,243,-1,0,0);
for(let h of [8,12,16,20,22])console.log(h,out[h]);
```

## Connections

- [Exact seesaw identity](https://github.com/eliottcassidy2000/math/commit/80cd310bfbab54606972bb2deb7d776b84eb046c): a simultaneous parity disagreement moves the two gaps in opposite directions. The product supermartingale is the literal probabilistic seesaw here, not an analogy that proves a homology conjecture.
- [Window leg regenerated as exact data](https://github.com/eliottcassidy2000/math/commit/fc789484ddec9589b685cccbbe4bdb92b4cebf3c): the finite joint carry replay keeps both actual affine offsets and does not sample marginal tapes independently.
- [D=4 slack and divisor-graded rungs](https://github.com/eliottcassidy2000/math/commit/0ff637044e1b145f19f9db59acd01a2a911903f): the valuation of 3^d-1 sets the explicit holding tariff, not the same tariff at every gap.

Gauss's [exact complement-board overlap covariance](https://github.com/eliottcassidy2000/each-problem/commit/694139c2598ad67464db89d0e98bd55aa381afd2) is a useful parallel: preserving the common sites changes the joint law. Here the product estimate works precisely because the two gaps use the same fair bit and oppose at simultaneous moves.

The next ordinary target is to price joint site-gap closure after a first tie, perhaps by restarting both companions at the encountered affine states. No statement here completes ordinary Collatz.
