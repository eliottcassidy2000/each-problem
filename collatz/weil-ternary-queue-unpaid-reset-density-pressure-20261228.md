# Ternary valuation-tree resets: exact unpaid density and a physical short-clock pressure bound

**Proved:** quantitative source counts for the specific critical ternary queue in [S94](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/dynamics/VALUATION_TREE_CLOCKS.md). It is not the (3,3) unpaid comb controller: the queue here changes by +2 for even valuations and −1 for odd valuations, and starts at one. No conclusion about convergence of a prescribed orbit.

Use accelerated positive odd Collatz. A stopped tree has N=3m+1 steps, division clock D=4m+1+2h, and exact number of valuation words

    c(m,h) = [binom(3m+1,m)/(3m+1)] binom(3m+h,h).

The inherited result says each word occupies a distinct odd-source cylinder of conditional density 2^-D, and almost all odd sources have a finite tree. The affine endpoint is (3^N x+C)/2^D, C>0. Call the word symbolically unpaid if 2^D<3^N. There is no equality since N>=1.

## 1. Exact literal natural density for a fixed number of resets

Define

    q = sum_{m,h>=0, 2^(4m+1+2h)<3^(3m+1)} c(m,h) 2^-(4m+1+2h).

Then 0.55816830885180 <= q < 0.55816830885297. The natural density among positive odd seeds for which their first r actual completed tree resets all have endpoint >= source is exactly q^r, for every fixed r. More generally every prescribed finite paid/unpaid pattern has the Bernoulli(q) product density.

Proof: under the inherited exact Haar source law the successive complete tree words are iid, by prefix-free stopping of independent valuation digits. They are finite almost surely. Fix a finite tuple of stopped words. At each reset, for sufficiently large original source in its native cylinder, its literal endpoint comparison agrees with the sign of the symbolic multiplier minus one. Indeed each intermediate state is a nonconstant affine function of the original x with positive slope, and for a contracting word the finite positive carry can beat its negative linear term only below a finite x. For an expanding word the comparison holds for every positive x. Each tuple has exactly its Haar cylinder mass as odd-source natural density. Choose finitely many tuples with mass arbitrarily close to one. Their comparisons stabilize and the complement density is arbitrarily small, giving the asserted pattern densities. This argument does not exchange infinitely many tuple conditions with natural density or claim an ergodic theorem for a fixed integer.

### Certified probability interval

Conditional on N the residual h is the sum of N iid geometric-on-zero variables G of success probability 3/4, by the source theorem. Since log_2 3<8/5, symbolic unpaid implies h<(2/15)N+1/6. Taking the exponential moment at theta=1/2 gives

    P(unpaid|N) <= 2^(1/6) [(6/7)2^(2/15)]^N.

The bracket is <941/1000 by the integer comparison 4*(6000)^15 < (6587)^15. Also 2^(1/6)<9/8. Sum over N>=454 using P(N) of total mass one to bound the omitted probability by (9/8)(941/1000)^454. Exact summation through m=150 (4,394 terms) gives floor(10^14 times partial)=55816830885180; the omitted probability times 10^14 is <116. This proves the displayed interval.

## 2. Symbolic pressure

Let U(t)=sum c(m,h)t^D over the same unpaid pairs. At t=13/25,

    U(t)<3/4.

For proof use the sharper upper bound log_2 3<65/41 (3^41<2^65), so h<(31/246)N+1/6. Take theta=4/9. The conditional exponential moment is 27/32 and

    sum over N>=454 of unpaid word counts times t^D
      <= (9/4)^(1/6) * lambda^454,
    lambda=(27/32)(9/4)^(31/246)(26/25)^(65/41)<199/200.

The inequality follows by raising to power 246; explicit integer comparisons appear below. Also (9/4)^(1/6)<7/6. Sum the finite terms through m=150 at denominator 25^713; their value lies in [0.613038,0.613039). The tail is <0.119847, proving the bound.

Concatenations of complete unpaid tree words are uniquely parsed, since each tree stops at the queue's first zero. Including empty word, their count generating series is (1-U)^-1. At t=13/25 it is <4, hence the number with total valuation D is <=4(25/13)^D. This is a symbolic, variable-length return bank, not the earlier exact width-eleven comb.

## 3. Physical source count before a short clock

For positive odd sources x in [X,2X], consider histories of successive completed **literally unpaid** tree resets having total division clock D between L and M=floor(log_3 X). Every such history belongs to the symbolic concatenation bank above. To prove this, the normalized carry in any word is at most (3/2)^N−1, by iterating the affine upper bound (3x+1)/2; thus C<3^D (use N<=D). If a word has contracting slope, 2^D−3^N>=1 and a source >=X>=3^D exceeds C. It must actually drop. In an all-unpaid history each reset source stays >=X and each individual D<=M, so no contracting word can occur.

Each full concatenated word is one residue class modulo 2^(D+1). Consequently the number of distinct starting seeds for which such a history exists is

    O( X(25/26)^L + (25/13)^M ).

Indeed sum at each valuation D>=L the count bound 4(25/13)^D times (X/2^(D+1)+1), using the two geometric sums up to M. In particular L a fixed positive fraction of log X within this window gives a power-saving number of starting seeds. This counts actual integer sources on the specified short-clock range, not an unrestricted density estimate for all stopping times or for post-paid resets.

## 4. Exact arithmetic replay

```js
function C(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a}
let den=713,prob=0n,weighted=0n,count=0;
for(let m=0;m<=150;m++){
 let n=3*m+1,c=C(n,m)/BigInt(n),p=3n**BigInt(n);
 if(c*BigInt(n)!==C(n,m))throw Error("Catalan");
 for(let h=0;;h++){
  let D=4*m+1+2*h;
  if((1n<<BigInt(D))>=p)break;
  let nwords=c*C(3*m+h,h);
  prob+=nwords << BigInt(den-D);
  weighted+=nwords*13n**BigInt(D)*25n**BigInt(den-D);
  count++;
 }
}
let S=10n**14n;
let lo=prob*S/(1n<<713n);
let tailceil=(9n*941n**454n*S+8n*1000n**454n-1n)/(8n*1000n**454n);
if(4n*6000n**15n>=6587n**15n||2n*8n**6n>=9n**6n)throw Error("probability");
let scale=1000000n,loW=weighted*scale/25n**713n;
let tailW=(7n*199n**454n*scale+6n*200n**454n-1n)/(6n*200n**454n);
if((27n*200n)**246n*9n**31n*26n**390n>=(32n*199n)**246n*4n**31n*25n**390n)throw Error("pressure");
if(3n**41n>=2n**65n||9n*6n**6n>=4n*7n**6n)throw Error("tail factor");
console.log({count,lo:String(lo),tailceil:String(tailceil),loW:String(loW),tailW:String(tailW)});
```

Expected (4394, 55816830885180, 116, 613038, 119847). The arithmetic proof uses rational inequalities only. AI-assisted math. The difference between this short-clock population theorem and individual convergence is substantive; the critical tree may also be infinite for individual seeds.
