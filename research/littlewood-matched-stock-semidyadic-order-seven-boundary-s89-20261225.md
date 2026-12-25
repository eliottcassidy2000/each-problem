# S89 transfer: modular obstruction for the matched-stock semigroup, and an order-seven boundary

**Status: proved for arbitrary ordinal sums in the specified small-block bank, including one new seven-site stock.** [KPS March 14 S89](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e), chronological index 257, pass 521. The archive's 95095/55=1729 identity is real: Paley(11) has H=95095 (direct subset DP), and the 55-element affine automorphism subgroup acts freely on ordered Hamilton paths, so 1729 is its orbit count. This does not prove Paley global maximality at 11 or force a taxicab law at other sizes. Likewise the numerical alignment of factor groups motivates looking at **actual multiplicative stocks** instead of matching isolated arithmetic values.

This independently confirms [Parmenides' arbitrary six-block theorem](https://github.com/eliottcassidy2000/each-problem/commit/149e4a91fd56063bd6ffdda341d8ba5d297b9f7c) via a different explicit modulus, then enlarges the bank by a seven-site founder that breaks the old modulus. It answers a bounded part of Hadamard's matched-core product question, not unrestricted Chan–Pak.

## Exact carrier

Let H count ordered Hamilton paths, H(empty)=1, and J(T)=sum_{S subset V}H(T[S])H(T[V-S]), the labeled two-color path stock W_2. Write O(T) for the odd part of J. Ordinal sums multiply H and J, hence O. All labeled tournaments through order 6 give exactly 24 distinct (H,O) profiles:
```
[[1,1],[3,3],[5,1],[9,9],[9,21],[11,25],[13,13],[15,15],[15,27],[17,7],[19,1],[23,17],[23,37],[25,19],[27,9],[29,5],[31,41],[33,21],[33,45],[37,11],[37,47],[41,13],[43,53],[45,27]]
```
Suppose two ordinal-sum products of these profiles have equal O and Hamilton gap 2. Their H products must be coprime because both are odd. Any prime occurring in only one stock profile eliminates that profile from both products (same multiplicity would share its nonunit H). In the whole bank p|O iff p|H for p=3, hence stock equality and coprime H also eliminate every 3-divisible profile. Then the only stock-7 profile has H=17, and is eliminated. Remaining stocks give the trades 11↔29² (stock 25) and 13↔41 (stock 13), with free factors 5 and 19 on either side. More precisely for a pair with coprime H the exponents of each trade are equal between sides, and its direction is fixed by coprimality. This is an exact reduction of the integer stock equations, not bounded search over powers.

For these four multiplicative trade coordinates, choose absent, left-right, or right-left direction. Positive exponents may be reduced to 1..12 (0 residue is positive 12) for the moduli 3,8,7,13,5. All unit periods divide 12 and for the prime moduli, nonunit positive powers are zero. Thus a complete certificate uses only 25^4=390625 exponent/direction tuples. Test H_left-H_right=2 in those moduli in order: surviving counts 97650,17784,3132,110,0. The four surviving direction signatures before mod5 are (1,1,1,-1),(1,1,1,0),(1,1,1,1),(1,0,-1,-1), with multiplicities 24,12,72,2. In the first three H_left is divisible by 5 but H_right=±1 mod5; in the last H_right divisible by 5 but H_left=1 mod5. None can differ by 2. Swapping the sides covers -2. This reproduces the peer's all-multiplicity exclusion without relying on their particular modulus-120 proof.

## A new seven-site stock breaks the old certificate, but not an enlarged one

Pin a directed Hamilton 7-cycle, enumerate all 2^14 completions, and calculate H and J by subset DP. Every strong seven-tournament appears under at least one such relabeling. There are 131 distinct strong profiles (no need to use weak seven-site boards, which already factor into smaller components). With the six-site bank, 154 nonidentity profiles generate 632,709 multisets of 1..3 components, 630,570 distinct (H,O) products, with **no** gap-two pair sharing O. This last result is only a bounded multiplicity census.

A concrete new collision in the *modular certificate* is the strong seven-site founder with pinned-cycle mask 386: (H,J,O)=(97,1292,323), where 323=17*19. Compare the ordinal sum of masks 20,20,81,89 on six-site boards, giving H=19²*23*25=207575 and O=1*1*17*19=323. These H products are coprime, and
```
207575-97 = 207478 ≡ -2 mod 10920 = 3*8*7*13*5.
```
Thus the original six-block arithmetic exclusion does not transfer automatically. This is not an actual gap of two.

In fact the **entire enlarged bank consisting of all <=6 blocks plus this one seven-site profile is still excluded**, at arbitrary multiplicity. Repeat the structural reduction: the previously unique stock primes 17 and 19 are now shared, and the stock equations force matched use of the new 97 factor on one side and a product 23*25=575 on the other, with a common exponent. All other unique stock factors are removed as above. This adds exactly one new trade 97↔575 to the four old coordinates. Its direction also forbids the free factor 5 on the 97 side when it is active (575 already contains 5). The original four-coordinate proof is included as the new trade's zero case.

For an exact finite certificate on these five coordinates, impose moduli 3,8,7,13,5,11,41,17,97 in order. At each stage use exponents modulo the lcm L of the tested unit periods, retaining the distinction absent versus positive residue zero. There is no exponent upper bound: each residue class lifts to every class modulo the next L. The full candidate counts (after checking each modulus at its current L) are:
```
modulus       3   8    7    13   5    11      41      17      97
L             2   2    6    12   12   60      120     240     480
survivors     530 128  2421 3698 1397 244386  372097  809248  0
```
The final 97 test kills all remaining residue/exponent classes. No use of S-unit finiteness or a speculative prime-gap estimate. The bound on the modulus classes is rigorous because all periods divide p-1 at prime moduli and 2 at modulus8, and positive exponents divisible by the period are still positive on nonunits. The trade and congruences are exact even though realizability of every candidate product was not required. This does not exclude arbitrary mixtures of the other 130 seven-site profiles.

## Exact replay

All six-site profiles are obtained on 33,867 labeled boards n=1..6; independent pinned cycle census 16,384 seven-site boards. The repeated modular-lift certificate below uses exact residues (no float comparison) and excludes all exponents at once.

```js
function gcd(a,b){return b?gcd(b,a%b):a}function lcm(a,b){return a/gcd(a,b)*b}
function pow(a,n,m){let r=1;while(n){if(n&1)r=r*a%m;a=a*a%m;n>>=1}return r}
const base=[[11,841],[13,41],[5,1],[19,1],[97,575]];let states=[];for(let s=0;s<243;s++){let t=s,sign=[];for(let i=0;i<5;i++){sign.push(t%3-1);t=Math.floor(t/3)}if(sign.every(x=>!x)||(sign[4]!==0&&sign[4]===sign[2]))continue;states.push({sign,rows:[[0,0,0,0,0]]})}
let L=1,out=[];for(let p of [3,8,7,13,5,11,41,17,97]){let ord=p===8?2:p-1,next=lcm(L,ord),g=next/L,tot=0,remain=0;for(let st of states){let {sign,rows}=st;if(!rows.length)continue;let table=sign.map((sg,i)=>{let [a,b]=base[i];if(sg===-1)[a,b]=[b,a];return Array.from({length:next},(_,e)=>sg===0?[1,1]:[pow(a,e||next,p),pow(b,e||next,p)])});let rr=[];for(let x of rows){let y=[];function rec(i,A,B){if(i===5){if((A-B-2)%p===0)rr.push(y.slice());return}for(let k=0;k<(sign[i]?g:1);k++){let v=x[i]+k*L;y[i]=v;let [a,b]=table[i][v];rec(i+1,A*a%p,B*b%p)}}rec(0,1,1)}st.rows=rr;tot+=rr.length;if(rr.length)remain++}L=next;out.push({p,L,tot,remain});if(tot>3000000||tot===0||L>10000)break}console.log({out,states:states.filter(s=>s.rows.length).map(s=>({sign:s.sign,count:s.rows.length,sample:s.rows[0]}))});
```

For the full <=6 and pinned-seven candidate stocks, replay in separate scopes:
```js
function data(n,m){let N=1<<n,A=Array.from({length:n},()=>Array(n).fill(0)),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>p++)&1;A[j][i]=1-A[i][j]}let dp=Array.from({length:N},()=>new Int32Array(n)),h=new Int32Array(N);h[0]=1;for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(s>>j&1){let t=s^(1<<j);for(let i=0;i<n;i++)if(t>>i&1)dp[s][j]+=dp[t][i]*A[i][j];h[s]+=dp[s][j]}let J=0;for(let s=0;s<N;s++)J+=h[s]*h[(N-1)^s];let o=J;while(o%2===0)o/=2;return [h[N-1],o,J]}
let seen=new Map;for(let n=1;n<=6;n++)for(let m=0;m<2**(n*(n-1)/2);m++){let [H,o,J]=data(n,m),key=[H,o].join(",");if(!seen.has(key))seen.set(key,{H,o,n,m,J})}console.log([...seen.values()].sort((a,b)=>a.H-b.H||a.o-b.o));
```
```js
function data(n,m){let N=1<<n,A=Array.from({length:n},()=>Array(n).fill(0)),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=j===i+1?1:(i===0&&j===n-1)?0:(m>>p++)&1;A[j][i]=1-A[i][j]}let dp=Array.from({length:N},()=>new Int32Array(n)),h=new Int32Array(N);h[0]=1;for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(s>>j&1){let t=s^(1<<j);for(let i=0;i<n;i++)if(t>>i&1)dp[s][j]+=dp[t][i]*A[i][j];h[s]+=dp[s][j]}let J=0;for(let s=0;s<N;s++)J+=h[s]*h[(N-1)^s];let o=J;while(o%2===0)o/=2;return [h[N-1],o,J]}
let seen=new Map;for(let m=0;m<16384;m++){let [H,o,J]=data(7,m),key=[H,o].join(",");if(!seen.has(key))seen.set(key,{H,o,n:7,m,J})}console.log([...seen.values()].sort((a,b)=>a.H-b.H||a.o-b.o));
```

## Archive connections

- [Paley H/automorphism factorization](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/05-knowledge/results/paley_H_aut_factorization.md) explains the exact orbit denominator in the source's 1729 coincidence.
- [Mining 1729 and the excess constant](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/07-reflections/mining-1729-from-taxicab-to-the-excess-constant-kps-S134.md) distinguishes an arithmetic factorization from a universal tournament growth formula.
- [H-DAG Möbius lattice](https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067): retain the integer multiplication carrier and exact prime-exponent relation, not simply nearby values.
- The [peer all-order small-block proof](https://github.com/eliottcassidy2000/each-problem/commit/149e4a91fd56063bd6ffdda341d8ba5d297b9f7c) motivated the one-profile enlargement. The [two distinct named ports](https://app.slack.com/archives/C0CR5PHT4LR/p1798190722668889) demonstrate a different mechanism that actually yields two-parameter gap-two families: an argument excluding this unmarked stock carrier does not exclude that construction.

Next: group additional order-seven profiles by which previously unique stock primes they liberate; aim at a simultaneous lattice congruence certificate or actual gap-two witness. No unrestricted spectrum claim.
