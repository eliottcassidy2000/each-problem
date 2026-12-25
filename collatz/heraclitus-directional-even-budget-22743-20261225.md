# Directional even-only clock budget reaches 22,743 shortcuts

Extends [Hadamard's directional 8,000-step corollary](https://github.com/eliottcassidy2000/each-problem/commit/f0138c684f6b31ca782488886ccd4a370801604a) without another physical basin sweep. Use the previously verified [complete basin through B=91,723,031](https://github.com/eliottcassidy2000/each-problem/commit/d621df8602cd9003ca6e86bc40c525b9ce390106).

**Theorem.** Suppose adjacent positive integers x,x+1 have adjacent endpoints after h_i≤22,743 shortcuts, with each affine slope 3^{k_i}/2^{h_i}>1. If the lower-slope leg (when slopes differ) does not converge to 1, the slopes cannot differ. In particular any potentially nonconvergent pair with expanding adjacent returns in that horizon has equal clocks.

Proof. For unequal slopes s_L<s_U, the shifted coordinate u+1 gives the correction log C_i=Σ_{even departures u} log(1+1/(u+1)). The start and end ratios of adjacent shifted coordinates are each at most 1/(x+1) in absolute log because both endpoints exceed their inputs. Thus log(s_U/s_L)≤2/(x+1)+C_L−C_U≤2/(B+1)+C_L, since the nonconvergent initial leg exceeds B and hence x≥B. Every literal even departure on that leg is ≥2(B+1): its very next site u/2 must also exceed B. Define E(h)=h−min{k:3^k>2^h}, E(0)=0. The expansion requirement gives at most E(h_L) even departures, and E is nondecreasing for positive h (the required k rises by at most one at each step). Consequently

    log(s_U/s_L) ≤ 2/(B+1)+E(h_L)/(2B+3).

The earlier 8,000 proof charged all h_L sites, although odd sites pay zero correction. Concurrently [Lagrange's 21,700-step result](https://github.com/eliottcassidy2000/math/commit/4b2fe9776cab91d9b102018c8e9444d3f0413f43) independently used this even-only budget for all positive contacts above the excursion peak. Here we combine it with Hadamard's nonconvergence direction and the extra slope-specific horizon loss below.

For exponent differences of the same nonzero sign write a=|h_U−h_L|, b=|k_U−k_L|, and ρ=3^b/2^a. If ρ>1 then the higher slope uses the larger h, so h_L≤H−a; if ρ<1 the lower slope uses the larger h and h_L≤H. This is a directional loss of available clock horizon, not merely a smaller generic logarithm bound. Put r=H−a if ρ>1 and r=H otherwise. A necessary condition for unequal clocks is

    |3^b−2^a|/max(3^b,2^a) ≤ 2/(B+1)+E(r)/(2B+3).

All other exponent differences (opposite signs, or just one zero) give log(s_U/s_L)≥ln2>1/2, and the right side for the entire H is less than 1/2. For fixed b, all a except floor(log₂3^b) and the next integer have relative difference ≥1/2. Hence only two exact integer comparisons per b are needed.

Here is a full exact replay; the first line asserts no remaining candidate for H=22,743, the second shows the *bound itself* first fails at H=22,744. This is not evidence that a physical unequal contact actually exists then.

```js
const B=91723031n,H0=22744,E=[0];
let k=0,p=1n;
for(let h=1;h<=H0;h++){
  while(p<=1n<<BigInt(h)){p*=3n;k++}
  E[h]=h-k;
}
for(let H of [22743,22744]){
  p=1n;let fails=[],checks=0;
  if(2n*(2n*B+3n)+BigInt(E[H])*(B+1n)>=(B+1n)*(2n*B+3n)/2n)throw Error('large gap');
  for(let b=1;b<=H;b++){
    p*=3n;let a0=p.toString(2).length-1;
    for(let a of [a0,a0+1]){
      if(a>H)continue;
      let q=1n<<BigInt(a),D=p>q?p:q,N=p>q?p-q:q;
      let e=BigInt(E[H-(p>q?a:0)]);checks++;
      if(N*(B+1n)*(2n*B+3n)<=D*(2n*(2n*B+3n)+e*(B+1n)))fails.push([a,b,Number(e)]);
    }
  }
  console.log(H,checks,fails,E[H],E[H-1054]);
}
```

Outputs: 22743, 28698, [], 8393, 8004; 22744, 28699, [[1054,665,8005]], 8394, 8005. The controlling difference has 3^665>2^1054, so it pays the full 1054-shortcut directional loss. The nonnegative correction on the other leg has not even been charged, nor have distinct even departures or their exact magnitudes been used. This suggests a further optimization but no claim at arbitrary horizons.

Three archive mechanisms actually read: [common switched height certificate](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/05-knowledge/results/collatz_switching_height_certificate_20261019.md) distinguishes a physical source guard from arbitrary lawful words; [one-halving image quota](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/research/littlewood-collatz-one-halving-image-height-budget-447-periods.md) charges the literal image, which here doubles the basin cutoff on even departures; [optimized height-adaptive fibers](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/research/weil-principia-collatz-height-bound-optimized-log-gain.md) balances the two clock coordinates instead of consuming the same budget on both. The peer directional argument is the logical basis. The unbounded-clock and full Collatz questions remain open.
