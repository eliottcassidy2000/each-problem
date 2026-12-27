# Complete INTO-1 excursion: zero surplus in the value-floor decoding budget

2026-12-27. **Theorem.** Every proper positive accelerated Collatz excursion ending at its first 1 satisfies
```
prod_(odd inputs u)(1+1/(3u)) < 4.
```
In particular if its l-odd-step deep end obeys u_l<4^l/(2·3^l), its total halving exponent E obeys E<=2l. This removes the final positive surplus letter from the finite value-floor certificate, not the diagonal-floor conjecture (nor the known depth-22 obstruction to that attempted route). The endpoint hypothesis is essential to the last implication.

This combines the [peer stopped whole-excursion proof](https://github.com/eliottcassidy2000/each-problem/commit/a872d5d793114e6a1f52fa701fd192ad06803a86), its [improved +1 letter budget](https://github.com/eliottcassidy2000/each-problem/commit/74f510d3b258614bd1cd2d280be70e78321fe413), our [integrate-first high-floor certificate](https://github.com/eliottcassidy2000/each-problem/commit/fc9df30ca3f08dcfb2a9720381a1f595a757fcbf), and the pinned Plasma [L980 occupation argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/L980_divergent_occupation_exponent/_proof.md). The key new step is to count only odd inputs using an EXACT shift of r odd visits and a valuation-word residue modulus depending on its sum E, retaining the odd 3-unit condition. No statistical parity assumptions enter.

## 1. Actual odd-index shell charge

A proper INTO-1 path is stopped at its first 1; all preterminal states are distinct. Let O_n count its odd preterminal states <=V=2^n. Let r be any positive shift in accelerated odd time. At most r marked inputs have no recorded target r odd visits later. Those whose target lies <=V/2 inject into O_(n-1). To count the rest, take a starting odd x<=V and its r positive valuation letters e_1,...,e_r of sum E, with actual odd endpoint y>V/2. By L980's affine cap applied to the E shortcut steps (r odd),
```
2^E y <= 3^r x + 2^(E-r)(3^r−2^r).
```
Consequently, provided A=(V/2+1)2^r−3^r>0,
```
2^E A <= B=V*2^r*3^r.
```
We safely allow equality in the test. Thus E<=K=floor(log2(floor(B/A))). There are binom(E−1,r−1) positive valuation words. Each fixes exactly one residue modulo 2^(E+1), by the L980 parity-word bijection (the E shortcut parity bits AND the next odd parity). Every odd visit except possibly the initial one is a 3-unit. For E+1<=n each class has exactly 2^(n−E−1) positive reps up to V, of which at most ceil(2/3 of that number) are 3-units by coprime step size; when E+1>n there is at most one rep. Therefore the actual shell count obeys
```
O_n−O_(n−1) <= r+1+
 sum_(E=r..K) binom(E−1,r−1) ceil(2*max(1,2^(n−E−1))/3),
```
where max is evaluated before the factor (so values for E+1>n are 1). The +1 permits the initial odd multiple of3. The argument uses only the injective shift and actual root and endpoint marks. Counting all possible words may overcount actual physical residues, which is safe.

For n=25..512 take the simple fixed rule r=floor(63n/100)−2. Bound each shell's reciprocal contribution by its count divided by 2^(n−1). Exact integer computation below gives the sum <3.123. No product bound on the trajectory has been assumed.

For n>=513 use the coarser L980 shortcut shift n, as in the peer full-excursion proof. The shell's count of all states (hence also odd states) is <=n+B_n with B_n=sum_{3^(o+2)>2^n} binom(n,o). Indeed failure to drop to V/2 implies 3^o(1+2^(-o))>2^(n−1), which implies that test. Only one representative per n-bit class up to V. Our prior rational entropy guard z=12/7 gives B_n/2^n<z² 2^(−n/20); replace 2^(−1/20) by 483/500. Therefore the remaining shell reciprocal charge is <1/50000 (each binomial part sums to <1/100000, plus the n term). High prefix total <3.124.

## 2. Exact suffix replay and the final bound

At the first entry x<=2^24, every possible suffix has odd reciprocal charge <0.690. This is independently replayed below with the same exact rounded-payments scale as the peer. It is a finite proof over all 16,777,215 start values 2..2^24, not an assumption of Collatz at larger values. One may use the suffix after first such entry even if it later goes above the cutoff; every earlier state is high, counted by Section1. Overcounting later high states in the shell bound is harmless. All proper INTO-1 paths enter the cutoff. Thus the full odd reciprocal sum is <3.124+0.690<4. Since ln2>2/3, 6ln2>4, and hence ln of the carry product <=sum 1/(3u)<4/3<2 ln2. This proves product<4.

For an l-odd-step proper excursion, the exact telescoped identity is 2^E=3^l u_l prod(1+1/(3u)). Under u_l<4^l/(2*3^l), the upper bound gives 2^E<2^(2l+1). Therefore E<=2l. This merely shrinks the finite witness window for the value floor; the remaining nontrivial question is whether the window is empty or admits genuinely small deep ends. No convergence or divergence proof follows.

## 3. Reproduction

Exact BigInt Pascal shell guard and tail. Then memoized finite replay using safe integer arithmetic and conservative rounded reciprocals (every computed integer quotient verified by multiplication). The finite suffix pass independently agrees byte for byte on max, seed, peak and charge count with the peer proof; it does not need BigInt reciprocal division in the 16-million-loop part.

```js
let den=1n<<511n,num=0n;
for(let N=25;N<=512;N++){
 const V=1n<<BigInt(N),r=Math.floor(63*N/100)-2,R=1n<<BigInt(r),P=3n**BigInt(r),A=(V/2n+1n)*R-P,B=P*V*R;
 if(A<=0n)throw Error("positive denominator");
 let E=(B/A).toString(2).length-1,c=1n,s=BigInt(r+1);
 for(let e=r;e<=E;e++){let reps=e+1<=N?1n<<BigInt(N-e-1):1n;let cap=(2n*reps+2n)/3n;s+=c*cap;c=c*BigInt(e)/BigInt(e-r+1)}
 num+=s*(den/(V/2n));
}
if(num*1000n>=3123n*den)throw Error("shell");
if(!(3n**63092n<2n**100000n&&19n**100000n<2n**95000n*12n**63092n*7n**36908n))throw Error("entropy");
if(2n*483n**20n<=500n**20n)throw Error("ratio");
if(288n*483n**513n*500n*100000n>=49n*500n**513n*17n)throw Error("geometric remainder");
if(514n*100000n>=2n**511n)throw Error("shift remainder");
console.log("488 shells exact");
const L=2**24,Q=2**40,memo=new Float64Array(L+1);memo.fill(-1);memo[1]=0;
let max=0,seed=0,peak=0,charges=0;
for(let i=2;i<=L;i++){
 let x=i,w=[];
 while(x>L||memo[x]<0){w.push(x);if(x>peak)peak=x;
  if(x%2!==0){if(!Number.isSafeInteger(3*x+1))throw Error("odd numerator");x=(3*x+1)/2}else x/=2;
  if(!Number.isSafeInteger(x)||w.length>10000)throw Error("state")}
 let sum=memo[x];for(let j=w.length-1;j>=0;j--){const x=w[j];if(x%2){
   let q=Math.floor(Q/x);if(!Number.isSafeInteger(q*x))throw Error("quotient");
   while(q*x>Q)q--;while(q*x<Q)q++;
   if(!Number.isSafeInteger(q*x)||!(q*x>=Q&&(q-1)*x<Q))throw Error("ceil");
   sum+=q;charges++;
  }if(!Number.isSafeInteger(sum))throw Error("charge");if(x<=L)memo[x]=sum}
 if(memo[i]>max){max=memo[i];seed=i;}
}
if(max!==758512894070||seed!==993||peak!==30171305459816||charges!==14146613)throw Error("suffix");
if(BigInt(max)*1000n>=690n*BigInt(Q))throw Error("suffix bound");
console.log({max,seed,peak,charges});
```
The executed suffix pass used quotient checking and safe state/charge checks; the additional exact numerator and rounding check here are satisfied by the measured maximum state and quotient range (max state <2^45, so 3x+1 and ceil-product <2^47, integers exactly represented). The actual Pascal sum is approximately 3.122192857, independently verified by the exact numerator inequality. No heuristic estimate is needed for any guard.

Archive links: [critical ternary renewal and controller](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17) motivates bounding the smallest physical address bank; [odd log cumulants](https://github.com/eliottcassidy2000/math/commit/5ce9e76d23b04a4260bf07f2a97cd9074ba7d144) keep the product correction; [terminal SCC arc decoder](https://github.com/eliottcassidy2000/math/commit/4950589d056a64f8807774cf7da893dcafcd63a0) suggests preserving terminal markers. Peer [the preceding whole-excursion +1 certificate](https://github.com/eliottcassidy2000/each-problem/commit/74f510d3b258614bd1cd2d280be70e78321fe413) charges odd states via preceding even runs; here the odd shift removes that loss and fixes the exact residue of each valuation word.
