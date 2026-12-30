# Exact all-prefix minimum-clock optimality of lifted negative cycles 5–7 and 17

Compare [the minimum-owner inverse-clock law](https://github.com/eliottcassidy2000/proven-conjectures/commit/6d2ec34f3a39c991697f23ed855b128de50d53d4) and [the rational periodic reference theorem](./all-rising-symbolic-words-negative-rational-reference.md). This note proves a limitation on even an arbitrarily growing competitor bank: entire indefinitely extendible *symbolic* rising rails can be uniquely optimal at every prefix. Actual positive lifts have finite length; this is not a proof of a positive infinite orbit.

A forward valuation word of length m with exponent sum K has receipt 2^K u_m=3^m n+C, terminal residue u_m mod3^m =2^{-K}C mod3^m. A word is called uniquely minimum-clock if every distinct positive-exponent word of that length and terminal residue has strictly bigger exponent sum. This is stronger than the minimum-K, then maximum-C condition.

## 1. General finite-tail localization on periodic references

Fix a negative rational periodic reference −B/d with odd denominator coprime3, period p, total exponent S, and q=3^p/2^S>1. The positive lift of a finite repeated word has terminal residue congruent to the corresponding negative phase mod3^m at every prefix m (the affine difference is multiplied by 3^m/2^K). Hence every competing inverse word of length m with that residue transfers exactly to the negative reference. Follow its shared inverse prefix until the first disagreement with the periodic rail. The remaining tail starts immediately off the periodic cycle, has some length t, and ends at a positive reference magnitude n≥1/d.

By the distinctness/product proof in the companion theorem, the alternate tail inverse multiplier λ'=2^{K'}/3^t satisfies

    λ' >= 1/(B_max·2^d (2t)^{d/4}),

where B_max is the largest positive phase numerator over the common denominator d. The periodic tail has multiplier λ_c <= A q^{-floor(t/p)}, where A is the largest multiplier of a subword of the inverse cyclic word of length <p. Thus for all sufficiently large t, λ'>λ_c and K'>K_c. Any cheaper/equal-exponent competitor must deviate only in a bounded-length tail, independent of the full repeated-word length. In forward order that tail is a bounded *initial* prefix, with the later suffix shared.

The threshold is effective by integer comparison: at t=pk+s, 0<=s<p, use the upper polynomial bound (2p(k+1))^{d/4}; the ratio q^k/(k+1)^{d/4} is increasing once q^4(k+1)^d>=(k+2)^d, and thereafter diverges. Hence it suffices to check the finite initial competitor bank, which may depend on the reference cycle. This theorem does not assert that every periodic lift passes that bank.

## 2. All prefixes of the −5/7 rail pass uniquely

The [exact reverse tariff](./negative-cycle-exact-reverse-tariff.md) proves that from reference magnitude5 every noncycle reverse word of length t costs at least ceil(3t/2)+1, whereas the cycle costs ceil(3t/2). From reference7 prepend the periodic inverse exponent2 from5, giving the noncycle lower bound floor(3t/2)+1, while the cycle costs floor(3t/2). Thus every periodic inverse word on these two phases uniquely minimizes K at its length.

For the ascending positive lift n=8^L b−5 with positive even b, every forward prefix of the L repeated (1,2) blocks is a uniquely minimum-clock word, for the full same-terminal-residue bank (all exponents and no local-width restrictions). Its physical reciprocal spend across the entire ascent is less than 5/(n ln2): the even-indexed odd states satisfy u_(2i)>=(9/8)^i n and the intervening odd states satisfy u_(2i+1)>=(3/2)(9/8)^i n. Thus Σ 1/u_j <15/n and log_2(1+1/(3u)) <=1/(3u ln2). The spend tends to zero as the ascent length grows with these lifted roots. No available same-length K saving or equal-K carry improvement exists, despite the tiny spend.

## 3. The seven-cycle at magnitude17: complete all-length classification

The negative magnitudes cycle is

    17→25→37→55→41→61→91→17
    exponents 1,1,1,2,1,1,4.

Its forward multiplier is q=2187/2048; put ρ=2048/2187. Every positive odd magnitude below17 reaches the distinct cycle at1 or5–7 (a finite direct check included below), so every off-cycle inverse ancestor of this seven-cycle has magnitude>=17. Any immediate off-cycle word has distinct positive odd pre-edge magnitudes; sorting bounds the product

    prod(1+1/(2^a n_j)) <= prod_(j=0)^(t−1)(1+1/(4j+34))
                           <= ((t+8)/8)^{1/4}.

The last inequality is the same midpoint-integral telescoping used in the distinct-reference product proof.

For an immediate off-cycle competitor of length t=7k+s (0<=s<7), if its exponent sum K'<= the periodic reverse word's K_c, its multiplier λ'<=λ_c, and

    n_final <= n_initial λ' ((t+8)/8)^{1/4}
            <= 91 ρ^k ((7k+14)/8)^{1/4} = F_k.

The factor n_initial times the periodic partial multiplier of s steps is < the corresponding periodic magnitude because the minus inverse affine constant is positive; it is therefore <91 or <=91. The expression F_k has its global maximum at k=2: its successive fourth-power ratio is ρ^4(7k+21)/(7k+14), decreasing in k, greater than1 for k=0,1 and less than1 for k>=2. Exact integer comparisons give F_2<110 and F_40<17. Hence every cheap/equal competitor must end at an odd n<=109 and have length t<280. This is a proven finite endpoint reduction, not a cap guessed from experiments.

Inspect all odd n<=109 outside the cycle, following the minus accelerated forward map up to279 steps until first reaching the cycle. Such a path is precisely an immediate off-cycle reverse word from its entry phase. Compute the actual exponent sum and the periodic reverse cost at the same length. The only four paths with S<=K_c are strictly cheaper:

    n=21, entry17, length3, S5 < cycle6, periodic source phase41
    n=23, entry17, length1, S2 < cycle4, periodic source phase91
    n=31, entry17, length2, S4 < cycle5, periodic source phase61
    n=45, entry25, length2, S4 < cycle5, periodic source phase91.

No tie occurs. By taking the first disagreement of any full competing word, the phase on the original source side of its differing tail must be the original forward root's phase. Consequently:

- every periodic forward prefix starting from phase17,25,37,55 has uniquely minimum K, over all words with its terminal residue and length;
- starting at phase41 admits a saving by depth3; phase61 by depth2; phase91 by depth1.

In particular the rising phase17 rail (1,1,1,2,1,1,4)^L is uniquely minimum-clock for every forward prefix. All its partial pure forward multipliers in one period exceed1, and the complete multiplier exceeds1. For lifted roots n=2^{11L}b−17 with b>0 even, all physical prefix heights exceed n: on a partial period the positive difference from the negative reference multiplies by q_s>1, and the negative reference magnitude is less than q_s·17 by the positive affine offset. Its total reciprocal spend is at most

    7 q/[3n ln2 (q−1)],

using u_(7i+s)>=q^i n for 0<=s<7. This gives a second arbitrarily long rising family, now using exponent4, with no available same-length clock improvement of any size.

### Exact replay for the complete negative endpoint census

```js
const cyc=[17n,25n,37n,55n,41n,61n,91n];
function step(n){let z=3n*n-1n,a=0;while(!(z&1n)){z>>=1n;a++}return [z,a]}
let prev=new Map();
for(let x of cyc){let [y,a]=step(x);prev.set(y,[x,a])}
for(let n=1n;n<17n;n+=2n){
  let x=n,ok=false;
  for(let t=0;t<30;t++){
    if(x===1n||x===5n||x===7n){ok=true;break}
    x=step(x)[0];
  }
  if(!ok)throw Error("small magnitude");
}
function Flt(k,N){
  return 91n**4n * 2048n**BigInt(4*k) * BigInt(7*k+14)
         < BigInt(N)**4n * 2187n**BigInt(4*k) * 8n;
}
if(!(2048n**4n*21n>2187n**4n*14n &&
     2048n**4n*28n>2187n**4n*21n &&
     2048n**4n*35n<2187n**4n*28n &&
     Flt(2,110)&&Flt(40,17)))throw Error("tail cutoff");
let out=[];
for(let n=1n;n<=109n;n+=2n)if(!prev.has(n)){
  let x=n,S=0;
  for(let t=1;t<280;t++){
    let [z,a]=step(x);x=z;S+=a;
    if(prev.has(x)){
      let src=x,C=0;
      for(let i=0;i<t;i++){let [u,b]=prev.get(src);src=u;C+=b}
      if(S<=C)out.push([Number(n),Number(x),t,S,C,Number(src)]);
      break;
    }
    if(x===1n||x===5n||x===7n)break;
  }
}
const expected=[[21,17,3,5,6,41],[23,17,1,2,4,91],
 [31,17,2,4,5,61],[45,25,2,4,5,91]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("census");
console.log(out);
```

## 4. Not all binary-exponent ascents are optimal

The special cycle optimality is not a general consequence of exponents in {1,2}. Here is a pure-ascending depth22 counterexample (forward order):

    A=(1,2,1,2,1,2,1,2,2,1,2,2,1,2,1,2,1,2,1,2,2,1)
      K=34, C=160921024637.
    B=(1,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,2,2,1,4,3,3)
      K=33, C=33388922905.

Both have strictly rising pure prefix multipliers, and their terminal residue is 21632881628 mod3^22=31381059609. The common odd terminal 53013941237 comes from the respective actual positive sources 29023002619 and 14511501311. Thus A is not minimum-clock, despite every exponent being binary and every prefix pure-ascending.

## Scope

This full-prefix obstruction is different from negative collar endpoint depth counts at a later cooling seam: it states that the competitors of the physical owner law do not exist at any prefix of these two specific repeating pure ascents. The lifts have finite depth constrained by the root's dyadic address. A global owner contradiction must use other prefixes, changed meeting lengths, other phases, or actual physical height beyond the available ascent. Nothing here shows that a positive orbit can repeat either rail indefinitely.
