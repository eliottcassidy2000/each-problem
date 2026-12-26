# Physical high-ascent Collatz population: sharp linear repayment clock and Gaussian fluctuation

This extends Parmenides' [fixed-core spill binomial delay](https://github.com/eliottcassidy2000/each-problem/blob/67da5c084640325054c1aaedb4a5e78a9813eb1d/collatz/fixed-core-spill-binomial-delay.md) in a different sampling direction. Here the ascent length is fixed and the odd core varies. The exact marked-renewal law in [earlier work](https://github.com/eliottcassidy2000/each-problem/commit/f12a14b238886c19c2151b19a2735d95f9f4b7e2) does not compute this ordinary shortcut stopping clock. The proof below uses all parity bits up to an actual first-height crossing, not an independent second-block assumption.

Use shortcut T(x)=x/2 for even x, (3x+1)/2 for odd x. For ell>=1 and odd a>=1 define n=4·8^ell a−5, x0=4·9^ell a−5. The word 110 repeats ell times, exactly, taking n to x0, and no earlier height drop occurs. This follows by applying the affine block x+5 -> (9/8)(x+5); the intermediate two odd steps separately increase and the final halving is above the old block start. Since a is odd, x0=7 mod8. Define tau as the first j>=0 with T^j(x0)<n (infinity if none).

Put A=log2(9/8), B=log2(3), gamma=1−B/2>0, c*=A/gamma≈0.8188416793, and V=(B²/4) A/gamma³≈11.94162002. Sample a uniformly among odd positive integers <=Y_ell. If
```
(log2 Y_ell − c* ell)/sqrt(ell) -> +infinity,
```
then the *actual physical* repayment delay satisfies
```
(tau − c* ell)/sqrt(ell)  ==> Normal(0,V).
```
In particular tau/ell tends in probability to c*, not merely a logarithmic lower bound. For each fixed eta>0 and any fixed positive delta, if Y_ell>=2^((c*+eta+delta)ell), then P(|tau−c*ell|>eta ell) decreases exponentially in ell (for eta>=c* the lower-tail condition is empty). This is a varying-core distributional result; it does not prove descent for a single fixed core, any prescribed positive source, or all Collatz orbits.

## 1. Exact finite-prefix source law

For a=2k+1, x0=8·9^ell k+4·9^ell−5. As k runs through any 2^(J−3) consecutive integers for J>=3, x0 exhausts the lifts of 7 modulo 8 in Z/2^J. The shortcut parity coding is a bijection from residues modulo 2^J to words of length J: every fixed j-prefix leaves one residue mod 2^j; adding 2^j changes T^j by the odd slope numerator 3^s and flips its next parity. Induct. The first three bits are 111 (directly from residue 7); every suffix of length J−3 occurs once.

If N_a=floor((Y_ell+1)/2) odd cores are sampled, the total variation to the exactly uniform suffix is <= min(1,2^(J−3)/N_a). No independence beyond this prefix is asserted. This is the exact finite chart, not a stochastic model for an unbounded deterministic trajectory.

## 2. The affine error does not move the height wall appreciably

Let S_j be the number of odd bits among the first j shortcut steps after x0 and D_j=j−B S_j. Expansion of the affine composition gives
```
3^S_j x0 <= 2^j T^j(x0) <= 3^S_j (x0+2^j).
```
Indeed each additive +1 in a doubled odd step contributes at most 2^i after dividing by total numerator 3^S_j; their geometric sum is <2^j. Hence
```
log2(T^j(x0)/n) = h_ell,a − D_j + e_j,
h_ell,a=log2(x0/n)=A ell+O(8^(-ell)),
0<=e_j<=log2(1+2^j/x0).
```
The bounds are uniform for odd a>=1. For all j<=J=O(ell) with J/ell<log2(9), e_j is exponentially small (since x0>=4·9^ell−5). In particular the relevant windows around c*ell, and sufficiently small fixed linear enlargements, have this property. For larger eta in the exponential-tail claim, use a smaller fixed positive eta'<=eta and its stronger restricted-width bound.

For j in such a window, writing M_j=max_{0<=i<=j} D_i, the physical hit event is squeezed between M_j> A ell+epsilon_ell and M_j> A ell−epsilon_ell, where epsilon_ell tends to zero exponentially. The strict inequalities are safe by increasing epsilon_ell to dominate both uniform errors. This uses the first height crossing, not just the endpoint.

## 3. Hitting limit and tails

On each exact parity cylinder ensemble the suffix is fair. The increments for times i>3 are iid Y=1−B·Ber(1/2), with mean gamma and variance sigma²=B²/4. The initial three bits shift the walk by a fixed amount. Consequently M_j−D_j is tight, uniformly j: choose a small lambda>0 such that rho=E exp(−lambda Y)<1 (positive mean). A reversed suffix of length r has moment rho^r, so by the union bound
```
P(M_j−D_j>u) <= constant·exp(−lambda u) sum_{r>=0} rho^r.
```
The at most three initial deterministic steps change the constant only. Thus M_j=D_j+O_p(1).

For any real z take j=floor(c*ell+z sqrt(ell)). The TV error from section 1 tends to zero under the stated assumption. The ordinary iid central limit theorem and tight maximum correction give
```
(D_j − A ell)/sqrt(ell) ==> Normal(gamma z, sigma² c*).
```
With the physical squeeze, P(tau<=j) tends to Phi(gamma z/(sigma sqrt(c*))), proving the claim. The exponential tails follow from a bounded-increment exponential Chernoff estimate at j=floor((c*±eta')ell), the same exponential drawdown bound, and exponentially small finite-prefix TV under the stronger core-range condition. One can equivalently upper-bound the probability of premature first passage by union-bounding all partial sums with a positive linear margin. No density interchange over growing ell for fixed a is used.

At the first physical hit within the sampled window, D_tau lies between h_ell,a and h_ell,a+1+o(1), because D_tau−D_(tau−1)<=1 and the previous height was at least n. Hence the ordinary odd-bit count S_tau satisfies S_tau=(tau−A ell+O(1))/B. Its leading mean center is c*ell/2 and its asymptotic variance per ell is V/B²≈4.75362879. Counting completed odd-to-odd arrivals rather than odd bits differs by at most one. This makes the linear delay visible on both clocks.

## 4. Exact finite replay

6,138 core/length samples, 67,578 individual post-spill steps. Exact integer comparisons verify the affine bounds, both strict height implications, and all suffix words exactly once on each complete core residue bank; these checks are not a proof of the asymptotic limit.

```js
let cases=0,steps=0;
const T=x=>x%2n?(3n*x+1n)/2n:x/2n;
for(let ell of [1,2,4,8,16,32])for(let J=3;J<=12;J++){
  let seen=new Set;
  for(let k=0;k<2**(J-3);k++){
    let a=BigInt(2*k+1),n=4n*8n**BigInt(ell)*a-5n,
        x0=4n*9n**BigInt(ell)*a-5n,x=n;
    for(let i=0;i<ell;i++){
      for(let bit of [1n,1n,0n]){
        if(x%2n!==bit)throw Error("ascent");
        x=T(x);if(x<n)throw Error("drop")
      }
    }
    if(x!==x0)throw Error("spill");
    let word="",p=1n,q=1n;
    for(let j=1;j<=J;j++){
      let bit=x%2n;word+=bit.toString();x=T(x);
      p*=bit?3n:1n;q*=2n;
      if(!(p*x0<=q*x&&q*x<=p*(x0+q)))throw Error("bound");
      if(p*x0>=q*n&&x<n)throw Error("left");
      if(p*(x0+q)<q*n&&x>=n)throw Error("right");
      steps++
    }
    if(!word.startsWith("111")||seen.has(word))throw Error("parity");
    seen.add(word);cases++
  }
  if(seen.size!==2**(J-3))throw Error("count")
}
if(cases!==6138||steps!==67578)throw Error("census");
```

## Missing step

The required core range is exponentially larger than a fixed core, and one cannot transfer the theorem to a fixed a by conditioning after all its bits have been used. The proof isolates exactly the finite-prefix budget needed for the Gaussian first-height clock. A plausible next test is the conditional physical suffix after selecting an atypical core by a first-passage constraint; it needs extra arithmetic, not another independent draw.

## Prior-source credit

The Gaussian first-passage constants and CLT were previously obtained for the historical Pell-marked growing-rung two-square join in [collatz-pell-growing-rung-gaussian-first-drop.md](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/collatz-pell-growing-rung-gaussian-first-drop.md). The new contribution of this note is transfer to every ordinary odd-core family, the sufficient finite-prefix bit budget with vanishing TV, and the uniform exact physical affine error. That distinction was also recorded in the original Slack report. The constants are not claimed new.
