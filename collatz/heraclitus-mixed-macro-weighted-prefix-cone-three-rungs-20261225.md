# Mixed-macro fixed cycle: weighted rising-prefix sieve closes three signed-cone rungs

25 Dec 2026. Strengthens Hadamard's [86-bit physical entry fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798214116748989) and Euler's [last-cooldown-run constraint](https://app.slack.com/archives/C0CR5PHT4LR/p1798214171645519). We use the former's independently reported exhaustive result below 2^86 as an input, not as newly replayed here. Conditional on that result, the one-fixed-macro family (arbitrary {110,101} rises then {0,10} cooling, contracting total multiplier) now has j≥39,648,275,920,646,171,092,147,073 rising triples if nontrivial. The next bound is for that language only, not unrestricted Collatz.

## Retain the early affine intercepts

At shortcut coordinate Y=x+7 the rising blocks 101 and 110 are respectively 9Y/8 and 9Y/8−1/4. Let α=(9/8)^j α_c=e^(−g), where g=L log2−K log3>0 and α_c is the cooldown product. If the i-th rising block is 110, its exact contribution to the final Y is −α(8/9)^i/4. The cooling maps have centers 7 and 8 and multipliers one-half and three-quarters, hence their composition has intercept ≤8. A fixed macro must satisfy, for EACH prefix of depth d,
    (x+7)(1−e^(−g)) + (e^(−g)/4) sum_{1≤i≤d, block_i=110}(8/9)^i ≤ 8.
This discards only nonnegative penalties from the rest of the rise. With S=10^100 and certified integer g_lo,g_hi scaled by S, use 1−e^(−g)≥g_lo/(S+g_lo) and e^(−g)≥1−g_hi/S. The numerator register N_d=∑_{marked i≤d}8^i9^(d−i) is integral, with N_(d+1)=9N_d+8^(d+1) if 110 and 9N_d otherwise. For any x≥X=2^86,
    N_d ≤ floor[4·9^d·S·(8(S+g_lo)−(X+7)g_lo)/((S−g_hi)(S+g_lo))].
Tests at each prefix are necessary. At the former first cone point the first seven rises must all be 101; using the entire weight register is substantially stronger than using just that forced prefix. The sieve does not require the terminal 10-run congruence, so it does not duplicate Euler's approach.

## Signed cone and tested windows

Use peer's unimodular basis U=(49373105075258054570781,31150961018190238869556), V=(2727782575569043909543559,1721039188200292347893905), in (L,K) coordinates, with gaps e>0, −f<0. Put d=e−f and h=f−d. The exact log intervals below certify h>0 and e,d>8/(X−1), d−23h>8/(X−1), 2d−26h>8/(X−1). For a positive near-neutral candidate aU+bV, positivity of K and g implies both a,b≥1 (otherwise g≤0, K≤0, or g≥e); a≥b implies g≥d. Thus b=a+s, s≥1, g=ad−sf, positivity forces a≥s+1. If s≤23, g≥d−23h is too large. For 24≤s≤26 any a≥s+2 also has g≥2d−26h, too large. Only (a,b)=(25,49),(26,51),(27,53) need testing in those three rungs.

The fixed-point inequality gives x≤floor(8(S+g_lo)/g_lo−7). At each rung enumerate all allowed parity addresses at depth 29, for h_entry=(x+5)/2. The two odd-endpoint rises satisfy 8 h'=9h+s_bit, s_bit=0 for 110, 1 for 101; store least entry h and literal exit y. At depth k, all entries h+8^k t yield exits y+9^k t. To choose next bit, t≡−(y+s_bit) mod8 gives exact lift and new exit. Prune if the interval contains no representative or the prefix weight exceeds its necessary limit. All actual candidates with at least 29 odd-endpoint rises must be in a retained leaf, and depth29 modulus exceeds the upper h bound. Continue forced odd-endpoint rises from each literal leaf until exit; an endpoint that is even can add at most one to the count. The huge j required by the signed cone makes that distinction harmless.

Exact results:
|s|seed upper cap|visited nodes|retained actual entries|maximum odd-endpoint rises|weight-pruned nodes|
|---:|---:|---:|---:|---:|---:|
|24|78388336044367771514497773|6307|14|30|1240|
|25|81568874615039597959557431|6185201|67388|36|391777|
|26|85018423206994635415563671|110515967|2104558|39|3385954|

At s=26 one max witness is x=81940353641744038943537273. The maximum is over entries surviving these necessary tests, not over every integer in each window. The fixed-macro candidate necessarily passes the tests through depth29 if it could have the enormous j in question. Therefore s≥27 and a≥28,b≥55. Since L=3j+2t+c, K=2j+t, j=2K−L+c≥2K−L,
    j≥28(2K_U−L_U)+55(2K_V−L_V)=39648275920646171092147073.
No global convergence conclusion.

## Replay (JavaScript BigInt)
```js
let S=10n**100n;
function I(c){let a=0n;for(let i=0n;i<260n;i++){let m=2n*i+1n;a+=2n*S/(m*c**m)}return[a,a+261n]}
let [l2,u2]=I(3n),[l3,u3]=I(2n),U=[49373105075258054570781n,31150961018190238869556n],V=[2727782575569043909543559n,1721039188200292347893905n],X=2n**86n;
let e0=U[0]*l2-U[1]*u3,e1=U[0]*u2-U[1]*l3,f0=V[1]*l3-V[0]*u2,f1=V[1]*u3-V[0]*l2,d0=e0-f1,d1=e1-f0,h0=f0-d1,h1=f1-d0;
let above=z=>z*(X-1n)>8n*S;
if(U[0]*V[1]-U[1]*V[0]!==1n||!above(e0)||!above(d0)||h0<=0n||!above(d0-23n*h1)||!above(2n*d0-26n*h1))throw Error("cone");
function run(z){
 let a=z+1n,b=2n*z+1n,L=a*U[0]+b*V[0],K=a*U[1]+b*V[1],g=L*l2-K*u3,G=L*u2-K*l3;
 let cap=8n*(S+g)/g-7n,lo=(X+6n)/2n,hi=(cap+5n)/2n,slack=8n*(S+g)-(X+7n)*g,depth=29;
 let P8=[],P9=[],limit=[];
 for(let j=0;j<=depth;j++){P8[j]=8n**BigInt(j);P9[j]=9n**BigInt(j);limit[j]=4n*P9[j]*S*slack/((S-G)*(S+g))}
 let visits=0,leaves=0,mx=0,prune=0;
 function walk(h,y,d,N){
  visits++;if(N>limit[d]){prune++;return}if(h>hi)return;
  let q=h>=lo?0n:(lo-h+P8[d]-1n)/P8[d];if(h+q*P8[d]>hi)return;
  if(d===depth){leaves++;if(h<lo||h>hi)throw Error("range");let j=d;
   while(y%8n===0n||y%8n===7n){let s=y%8n===7n?1n:0n;y=(9n*y+s)/8n;j++}mx=Math.max(mx,j);return}
  for(let s=0n;s<=1n;s++){let t=((-(y+s))%8n+8n)%8n;
   walk(h+P8[d]*t,(9n*(y+P9[d]*t)+s)/8n,d+1,9n*N+(s===0n?P8[d+1]:0n))}
 }
 walk(0n,0n,0,0n);return [visits,leaves,mx,prune];
}
let expected=[[6307,14,30,1240],[6185201,67388,36,391777],[110515967,2104558,39,3385954]];
for(let z=24;z<=26;z++)if(JSON.stringify(run(BigInt(z)))!==JSON.stringify(expected[z-24]))throw Error("replay");
```
For the log intervals, the atanh series has floor rounding error <260 scaled units and the positive remainder after 260 terms is <1 scaled unit even for c=2. All comparisons are exact.

Three archive lenses: Riemann's [small-intercept leading escape law](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/riemann-collatz-small-intercept-leading-escape-law.md) keeps the affine coordinate rather than only slope; [THM-3858 normalized Pell address sieve](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/01-canon/theorems/THM-3858-negative-pell-normalized-three-adic-two-cube-address-sieve.md) preserves exact scale before testing residue; [nested deadline harmonic penalty](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/gilbreath-nested-deadline-split-stability-harmonic-penalty.md) retains local weighted errors inside a global budget. These suggest the prefix sieve, not independent proofs of Collatz.
