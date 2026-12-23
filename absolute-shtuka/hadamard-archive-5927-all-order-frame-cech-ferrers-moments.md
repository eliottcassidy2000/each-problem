# All-order finite tournament frame descent: exact Čech overlap and variance correction

Source [S5927 six-site finite six operations](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/six_site_functors_f1_shtuka_20261208/README.md), [absolute-shtuka polynomial two-frame charts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_shtuka_first_charts_20261208/README.md). The adjacent [Snaky guarded nonbacktracking lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/snaky_nonbacktracking_collatz_lift_20261208/README.md) and earlier [Singer matching circuit gas](https://github.com/eliottcassidy2000/each-problem/commit/70873f46590d8fed0f95b892585ab73405a3846c) illustrate why a projected return and a marked comparison arrow differ. Peer Hardy's [S250 switch-packet Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/1ce73f7e673164df02fbd9eb1287235b01f6bb16) concerns fixed-packet presentation variance; Shannon's [Nov3 coupled triangle stabilizers](https://github.com/eliottcassidy2000/each-problem/commit/de526ec1682b001f1d3a7114c53a272cbe446c24) and Weil's [score-fiber multiplicities](https://github.com/eliottcassidy2000/each-problem/commit/42207659fc0fac213fec15ea5dbd081bbe559911) motivate keeping the Čech arrows exactly.

## 1. The all-order arithmetic inertia split

For n>=2 put M=(n−1)(n−2)/2. The normalized Hamilton-frame cube P has 2^M points, with free arcs all nonconsecutive unordered pairs. The converse-reflection involution r acts by reflecting their indexes i+j=n+1 (one-based); because reversal of sites and converse cancel on an ordered arc, each fixed edge bit is unconstrained. The number of fixed free edges is f=floor((n−1)/2), excluding the central spine edge at even n. Every other free edge occurs in a two-cycle. Therefore the number of blue presentations is
```
B_n = 2^((M+f)/2).
```
For n=3,4,5,6,7 the values are 2,4,16,64,512. These are blue frame orbits in P/C2, not all rooted or unrooted isomorphism classes.

The source's representable frame cover F=[P/C2]→X (X merged isomorphism/converse groupoid) is finite in every n: any parity-preserving automorphism fixing an ordered Hamilton path is identity; an anti-automorphism fixing the frame has to reverse its order and is unique. Hence the frame permutation coefficient module at a merged node is a direct sum of induced modules from trivial groups or C2. The Tate norm obstruction of this actual module over a field is zero at odd characteristic, and in characteristic 2 there is one copy of the field in every Tate degree for each blue frame. Summed over coarse nodes the answer is B_n in each degree, exactly. The fraction of blue frame *orbits* is 2B_n/(2^M+B_n), going to zero as exp(−Θ(n²)), exponential in the number of free bits.

In contrast the full coarse projection X→π_0 X is ambidextrous for all linear coefficients iff every prime <=n is invertible in the coefficient ring. Sufficiency: each stabilizer order divides 2n!, average. Necessity: the transitive self-converse tournament has the reversing involution; for every odd prime p<=n take the cyclic p-tournament on Z/p, with each difference orientation chosen from opposite pairs, and append singleton SCCs in an ordered join to reach n. Translations give automorphism order divisible by p, and the norm on trivial coefficients is multiplication by that stabilizer order. Thus the framed object and full coefficient category retain different arithmetic information at every size.

## 2. All-order first Čech comparison count

Let A_n be the cardinality of P×_X P, where P is discrete, **including the comparison isomorphism and its converse parity**. For a fixed normalized presentation T, each directed Hamilton path of T gives an ordinary comparison arrow to one normalized presentation; its reversal after converse gives the corresponding opposite-parity arrow. So
```
A_n = 2 sum_(T in P) H(T).
```
The all-order formula is
```
A_n = 2^(M−n+2) S_n,
S_n = sum_(even-run subsets E of [n−1]) 2^runs(E) (n−|E|)! .
```
Even-run means every maximal contiguous run of chosen positions has even length. Equivalently,
```
S_n = [x^n] sum_(k>=0) k! (x+2x³+2x⁵+...)^k .
```
This is a formal coefficient identity, not a convergent analytic series.

Proof: in a random T conditioned on the standard spine path, a candidate Hamilton order π has conditional probability zero if it contains any reversed spine edge; otherwise it has probability 2^(−(n−1)) times 2^c, where c is the number of forward shared spine edges. Write this weight as product over spine edges of (1 + 1[forward consecutive in π] − 1[reverse consecutive in π]). Expand over E. Each contiguous chosen block must occur as a single path segment of π, with uniform direction: switching direction at an internal vertex would require two predecessors or two successors there. A run of length ell contributes signs 1+(-1)^ell, and contracting |E| edges leaves (n−|E|)! orders. The product is zero for any odd run and equals 2^runs otherwise. Multiply by 2^M for the conditioned cube and 2 for the two comparison parities. The formal series counts blocks of odd vertex-length: singleton weight 1 or longer odd block weight 2, together with the k! permutations of k contracted blocks.

For direct integer evaluation:
```
S_n = n! + sum_(j=1..floor((n−1)/2)) (n−2j)!
          sum_(r=1..min(j,n−2j)) 2^r C(j−1,r−1) C(n−2j,r).
```
Here 2j selected spine edges make r runs; choose their positive half-lengths and distribute the unselected edges with the mandatory separating gaps. Exact A_n at n=3..9:
8, 64, 1264, 59392, 6502400, 1630273536, 922054819840.
The six-site source count 59392 follows independently.

More generally the k-th discrete Čech nerve has cardinality 2^k sum_(T in P) H(T)^k, since each additional frame is equipped with an independent arrow to the first. Composition retains each arrow. This connects the entire nerve to actual rooted Hamilton moments rather than the distinct-H measure.

## 3. Sharp variance correction

For an unconditioned uniform labeled tournament H, mean E H=n!/2^(n−1). By conditioning the first of a pair of paths as above,
```
E H²/(E H)² = S_n/n!.
```
The exact formula gives
```
Var(H)/(E H)² = 2/n − 14/(3n³) + O(n^(-4)).
```
The n^(-2) term cancels. Proof: even selected runs of 2j edges correspond uniquely to j nonoverlapping adjacent dimers on the spine. Their number is C(n−1−j,j); the weight 2^r is <=2^j. After dividing by n!, all terms at level j have total at most (4/n)^j/j!, since (n−2j)! C(n−1−j,j)/n!=(n−2j)(n−1−j)!/(j! n!). Thus j>=4 costs O(n^-4). At j=1 the exact numerator is 2(n−2)(n−2)! and expansion 2/n−2/n²−2/n³. At j=2 it is 2(n−4)^2 (n−4)! and expansion 2/n²−4/n³. At j=3 only the leading r=3 coefficient contributes at order n^-3, giving 4/(3n³). Summing yields the claimed correction.

This is a global uniform labeled law; it does not transfer to uniform distinct H, conditioned rare prime counts, or even a fixed switching packet's third-order behavior without separate arguments. The W=2 first overlap is enough to obtain this particular variance, but not the full moment hierarchy. The absolute-shtuka lesson is precise: the comparison arrows are quantitatively measurable and the frame norm kills all odd-prime inertia only on its particular permutation coefficient module. No real-place positive degree, Gestalt motive, or arithmetic-cohomological theorem has been constructed here.

## Exact replay

Permutation sums and even-run subset sums independently agree through n=9; direct Hamilton subset DP over all normalized frame boards agrees through n=6.

```js
function subsets(n){let z=0n,F=[1n];for(let i=1;i<=n;i++)F.push(F[i-1]*BigInt(i));for(let s=0;s<1<<(n-1);s++){let runs=0,k=0,good=true;for(let j=0;j<n-1;){if(!(s>>j&1)){j++;continue}let a=j;while(j<n-1&&(s>>j&1))j++;let l=j-a;if(l%2){good=false;break}k+=l;runs++}if(good)z+=2n**BigInt(runs)*F[n-k]}return z}
function perm(n){let a=Array.from({length:n},(_,i)=>i),tot=0n;
 function visit(i){if(i===n){let k=0;for(let j=1;j<n;j++){if(a[j]===a[j-1]-1)return;if(a[j]===a[j-1]+1)k++}tot+=2n**BigInt(k);return}
 for(let j=i;j<n;j++){[a[i],a[j]]=[a[j],a[i]];visit(i+1);[a[i],a[j]]=[a[j],a[i]]}}
 visit(0);return tot}
function literal(n){let m=(n-1)*(n-2)/2,sum=0;for(let b=0;b<1<<m;b++){let adj=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j===i+1||(b>>k++&1))adj[i]|=1<<j;else adj[j]|=1<<i;
 let dp=Array((1<<n)*n).fill(0);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s*n+i])for(let p=adj[i]&~s;p;p&=p-1){let j=31-Math.clz32(p&-p);dp[(s|1<<j)*n+j]+=dp[s*n+i]}
 sum+=dp.slice(((1<<n)-1)*n).reduce((a,b)=>a+b,0)}return 2n*BigInt(sum)}
for(let n=2;n<=9;n++){let s=subsets(n),p=perm(n);if(s!==p)throw Error('perm');let M=(n-1)*(n-2)/2;let overlap=M-n+2>=0?s*2n**BigInt(M-n+2):s/2n**BigInt(n-2-M);
 if(n<=6&&literal(n)!==overlap)throw Error('literal');
 console.log([n,s.toString(),overlap.toString()])}

```
