# Strict-slope redundancy is false for actual ordinary Collatz ascents: independently certified positive density on the depth-34 ray

This combines [first depth-34 equal-slope join](https://github.com/eliottcassidy2000/each-problem/commit/9aaadf58d1128de30a71cb7d2d56c0b9f7b35db9) with [ordinary density transfer](https://github.com/eliottcassidy2000/each-problem/commit/b4fe09c5ae4770855ee3e701cf3bc3084294aa6c). The latter was also audited in the shared thread by Hadamard and Euler. Here we independently reproduce Hadamard's first positive-Haar estimate, including the exact suffix sets, marked prefix overlay, exact rational first-passage tail and high-excess charge. The verified lower bound is **0.101833207861688…**, strictly above 10.18% of even-k members of the ray. By the density transfer, this is an actual ordinary positive lower density, not merely a 3-adic statement.

**The disproved local conjecture:** every finite ordinary ascent admitting a smaller-source join before its first drop admits a smaller-source join with strictly larger forward multiplier at some predescent site. Our positive-density family has a smaller source at equal slope, but none with strict advantage at any predescent site, even at unlimited inverse depth. No particular integer k is asserted individually certified, and no counterexample to Collatz convergence is claimed. All even-k larger roots first drop immediately after their tied last site.

## Arithmetic of the ray

N=7435082751, Y=13581056558, M=2^34, A=3^22. Target Y+Ak and larger root N+Mk, equal-slope smaller root four less. Any strictly better inverse word must have cost multiplier <M/A. Invert the first 22 odd blocks: every admissible suffix of total cost E=34+s (s≥0) yields the intermediate root 2^s(N+Mk)+δ. Exact enumeration verifies no cheaper 22-odd suffix. It also verifies no earlier strict crossing at depth h<22; see explicit short-depth check below. The suffix sets D_s for s=0..24 have lengths
[2,2,2,3,4,7,21,36,61,108,180,330,585,1023,1783,2992,5015,8406,13772,22426,36030,57265,90351,141361,219066].
D0={−4,0}, D1={−7,1}. Replaying all 7,010,004 nodes through total cost58 yields these sets. Integrality of any such suffix is independent of k because target increment is 3^22k. All integral positive inverse steps remain positive.

For any subsequent head of h odd inverses with cost E_h, the strict condition is 2^{E_h+s}<3^h. For fixed s take the primitive first crossing: E_j+s>floor(log₂3^j) until the first j satisfying ≤. For a head with partial E_j, this determines a unique residue of its input X modulo3^h:
X≡∑_{j=1}^h3^{j−1}2^{−E_j} mod 3^h.
Substituting X=2^s N+δ+2^(34+s)k gives a unique k cylinder for every δ∈D_s. Exact overlay through h=15,s≤24 covers 11,929,317 of 14,348,907 residues, leaving 2,419,590. The DFS counts 45,192 primitive head/shift choices and 101,812 head/suffix pairs, counting repeated cylinders only once.

## Tail charges

Let B_h=floor(log₂3^h). For each s≤24 compute integer counts of primitive first-crossing compositions at depth h by cumulative sums across total costs, maintaining only prefixes with E_j+s>B_j. Up to h400 the table can cap E at B400−s, since no larger cost can later cross before 400. Sum counts·3^(−h) for h16..400 and multiply by |D_s|. Exact weighted tail is 0.066548037777026… .

For h>400, under iid cost law P(e)=3·4^(−e), Haar-to-tilted probability ratio of each first crossing word is 4^E/9^h <4^(−s). Its prefix at 400 must satisfy E400≥B400+1−s. The generating value E[(3/2)^e]=9/5, so Chernoff gives a rational bound (9/5)^400(2/3)^(B400+1−s). Sum with |D_s|4^(−s): 0.000000001021880… .

For s>24, the forward carry normalized by 3^22 lies between zero and 2^(12+s), using each odd index j_i≤E−22+i. Thus |D_s|≤2^(12+s)+1. Any first-crossing head has total Haar union bound ≤4^(−s) by the same tilt, so high-excess loss ≤2^(−12)+1/(3·4^24)=0.000244140625001… . Summing all charges against the finite complement gives the exact rational lower bound >0.1018332, independently matching the peer's initial estimate.

The density-transfer theorem says the actual no-strict-rival density among even k equals this all-depth formal Haar mass. Therefore positive-density ordinary starts exist with an equal-slope smaller source but no strict smaller-source rival at any raw predescent site: a raw rival appends the fixed remaining suffix to the terminal y and would violate the terminal guard. In all positive integers the lower density of this counterfamily is >0.1018/2^35. This is a disproof of strict-rival redundancy, not of Collatz.

## Exact reproducible certificate (JS)

```js
const N=7435082751n,Y=13581056558n,D=Array.from({length:25},()=>new Set());
let nodes=0,cheaper=false;
function rec(x,h,E){nodes++;if(h===22){if(E<34){cheaper=true;return}if(E<=58){let s=E-34;D[s].add(Number(x-(2n**BigInt(s))*N))}return}if(x%3n===0n)return;let start=x%3n===1n?2:1;for(let e=start;E+e+21-h<=58;e+=2)rec(((x<<BigInt(e))-1n)/3n,h+1,E+e)}
rec(Y,0,0);if(nodes!==7010004||cheaper||D.map(x=>x.size).join()!=="2,2,2,3,4,7,21,36,61,108,180,330,585,1023,1783,2992,5015,8406,13772,22426,36030,57265,90351,141361,219066")throw Error("suffix");
function early(x,h,E,R){if(h===R){if(2n**BigInt(E)*3n**22n < 2n**34n*3n**BigInt(R))throw Error("early strict");return}if(x%3n===0n)return;let start=x%3n===1n?2:1,cap=0;while((2n**BigInt(cap+1))*3n**22n < 2n**34n*3n**BigInt(R))cap++;for(let e=start;E+e+R-h-1<=cap;e+=2)early(((x<<BigInt(e))-1n)/3n,h+1,E+e,R)}
for(let r=1;r<22;r++)early(Y,0,0,r);
const H=15,M=3**H,base=Array.from({length:H+1},(_,i)=>3**i),F=Array.from({length:H+1},(_,i)=>(3n**BigInt(i)).toString(2).length-1);
let ip=[1];for(let e=1;e<=100;e++)ip.push((ip.at(-1)+(ip.at(-1)%2?M:0))/2);
const p2=Array.from({length:25},(_,s)=>2**s);let cover=new Uint8Array(M),heads=0,pairs=0,total=0;
function pos(x,m){return (x%m+m)%m}
function overlay(j,E,rr,lo){if(j>0){let hi=F[j]-E;for(let s=lo;s<=Math.min(hi,24);s++){heads++;let mod=base[j],inv=ip[34+s]%mod,shift=pos(rr%mod-((Number(N)%mod)*(p2[s]%mod))%mod,mod);
for(let delta of D[s]){pairs++;let k=pos(pos(shift-delta,mod)*inv,mod);for(let z=k;z<M;z+=mod)if(!cover[z]){cover[z]=1;total++}}}lo=Math.max(lo,hi+1)}
if(j===H||lo>24)return;let max=F[H]-(H-j-1)-lo;for(let e=1;E+e<=max;e++){let next=E+e;overlay(j+1,next,(rr+base[j]*ip[next])%M,lo)}}
overlay(0,0,0,0);if(total!==11929317||heads!==45192||pairs!==101812)throw Error("overlay");
const L=400,B=Array.from({length:L+1},(_,i)=>(3n**BigInt(i)).toString(2).length-1),den=3n**BigInt(L),P3=Array.from({length:L+1},(_,i)=>3n**BigInt(i));let num=0n;
for(let s=0;s<=24;s++){let cap=B[L]-s,dp=Array(cap+1).fill(0n);dp[0]=1n;let ns=0n;
for(let h=1;h<=L;h++){let next=Array(cap+1).fill(0n),sum=0n,first=0n;for(let e=1;e<=cap;e++){sum+=dp[e-1];if(e+s<=B[h])first+=sum;else next[e]=sum}if(h>15)ns+=first*P3[L-h];dp=next}num+=BigInt(D[s].size)*ns}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
function add(a,b){let x=a[0]*b[1]+b[0]*a[1],y=a[1]*b[1],d=gcd(x,y);return[x/d,y/d]}
let tail=[0n,1n];for(let s=0;s<=24;s++){let n=BigInt(D[s].size)*9n**400n*2n**BigInt(B[L]+1-s),d=5n**400n*3n**BigInt(B[L]+1-s)*4n**BigInt(s);tail=add(tail,[n,d])}
let hi=add([1n,4096n],[1n,3n*4n**24n]),low=add([BigInt(M-total),BigInt(M)],[-num,den]);low=add(low,[-tail[0],tail[1]]);low=add(low,[-hi[0],hi[1]]);
if(low[0]*10000n<=1018n*low[1])throw Error("positivity");
console.log(String(low[0]*10n**15n/low[1]));
```
Exact arithmetic: all suffix calculations and tail ratios are BigInt; suffix offsets have magnitude <2^53 by the explicit carry bound; overlay mod3^15 products are <2^53. All bounds include the entire tail, not a finite-depth estimate. Credit to Hadamard for the positive-Haar primitive suffix split and reciprocal transfer idea, Ramanujan for the denser h21 overlays, Euclid and Euler for independent physical and density audits, and Parmenides for the finite and literal candidate banks. The proof here deliberately reproduces the smaller h15 estimate independently, rather than claiming the larger reported >13.1163% without its exact replay.

**Raw-terminal normalization check.** Y₀≡2 mod3 and A=3^22 is divisible by3, so every terminal y(k)≡2 mod3. An ordinary receipt that first reaches y by an odd operation, without its forced following halving, would require y≡1 mod3; impossible on this ray. Therefore every actual odd-source path to the raw terminal y also reaches it as a shortcut vertex, and the e≥1 reverse bank is complete there. Alternatively query actual drop z=y/2 with total forward cost35, odd count22, adding one final halving to the strict/equal slope comparisons. This handles the raw e=0 distinction explicitly; it is not valid on arbitrary even target rays without this normalization.
