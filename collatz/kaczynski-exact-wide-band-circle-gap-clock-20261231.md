# Exact wide-band Collatz clocks via multiplicative circle gaps

Independently extends peer's finite word certificates (https://app.slack.com/archives/C0CR5PHT4LR/p1798747762954379). Shortcut T(x)=x/2 if even, (3x+1)/2 if odd. Band (R,U] with positive integer R and U≤cR, c<3. Count steps including both endpoints inside the band.

## Results
| c | first excluded length h | large-R cutoff | maximum checked small-R | prefix checks | sharp maximum |
|---|---:|---:|---:|---:|---:|
| 14/5 | 18 | 1803 | 15 | 21370 | 17 |
| 20/7 | 45 | 1466 | 13 | 17728 | 44 |
| 23/8 | 45 | 3754 | 16 | 45811 | 44 |
| 29/10 | 64 | 2400 | 16 | 29530 | 63 |
| 59/20 | 83 | 8496 | 16 | 106469 | 82 |
| 299/100 | 484 | 705961 | 23 | 8972387 | 483 |

In particular the exact maximum for c=2.99 is **483**, not a heuristic or orbit sample. An actual parity-word witness (R,x) exists as tabulated below. This does not rule out arbitrarily late reentry or prove Collatz.

## Proof and compiler
Set L=log 3 and consider residues −i log 2 mod L for i=0,…,h. Let G_h be their largest circular gap and D_h=exp(L−G_h). Every multiplicative word of length h with ratios 1/2 or 3/2 has max/min≥D_h: logarithms of its prefix products project to these residues, hence a real interval of length less than L−G_h cannot cover them. Conversely choose representatives on the complementary closed arc of a largest gap. Consecutive ratios are congruent to 1/2 modulo powers of 3 and lie strictly between 1/3 and3; they must therefore be either 1/2 or3/2. This gives an actual multiplicative word attaining D_h. All computations are rational: normalize p_i=3^{ceil(i log_3 2)}/2^i into [1,3), sort by cross multiplication, and D_h=3/max(adjacent ratio including wrap).

For the ordinary shortcut with +1, write actual x_i=x times its pure prefix product times a positive correction c_i; c_i is nondecreasing and every odd step multiplies c_i by 1+1/(3x_j). In a band above R, c_h≤(1+1/(3(R+1)))^h. Consequently pure max/min≤c(1+1/(3(R+1)))^h. Whenever D_h>c, choose the least integer R0 such that c(1+1/(3(R0+1)))^h<D_h; this is an exact rational inequality and certifies no h-step band for EVERY R≥R0.

For R<R0, there is no need to iterate R. Scan starts 2≤x≤floor(c(R0−1)); track lo and hi of each prefix and stop once ceil(hi/c)>min(lo−1,R0−1). This condition is exactly the common integer band feasibility. It is monotone under extending the prefix. Thus a finite scan proves no h-step band as claimed (all six cases returned zero). This is exhaustive, not probabilistic.

For the lower bound, D_{h−1}<c in each case. Take the minimizing pure word as above. Every binary word of length h−1 has a unique actual shortcut residue mod 2^{h−1}, by induction on parity bits. Choose a sufficiently large representative x so affine constant terms and integer boundary toll are negligible; R=min_i x_i−1. This gives the sharp maximum h−1. The following actual witnesses were checked by integer shortcut arithmetic:
- c=14/5: R=165114, x=231929, steps=17
- c=20/7: R=12636024364026, x=18698922199545, steps=44
- c=23/8: R=12636024364026, x=18698922199545, steps=44
- c=29/10: R=6403591642363616250, x=9476102488305011193, steps=63
- c=59/20: R=4236288796099674925587450, x=6268904865251758052313593, steps=82
- c=299/100: R=26451600905743545273893448671316021073837374175339596570322485333968396776972880110248667713579460252291994826641740695548113383642312408953674746, x=39594636134751149642299529414917474842062212196833647816289315906026883494583757560439818563420441391887219362176792779075356151501385231733983737, steps=483

## Reproduction
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function D(h){let a=[],q=1n,p=1n;for(let i=0;i<=h;i++){while(p<q)p*=3n;a.push({p,q});q*=2n}
a.sort((x,y)=>x.p*y.q<y.p*x.q?-1:1);
let n=0n,d=1n;for(let j=0;j<a.length;j++){let x=a[j],y=a[(j+1)%a.length],N=y.p*x.q*(j===a.length-1?3n:1n),D=y.q*x.p;if(N*d>n*D){n=N;d=D}}
let g=gcd(3n*d,n);return [3n*d/g,n/g]}
function verify(P,Q,h,R){let [n,d]=D(h),[a,b]=D(h-1);
if(!(a*BigInt(Q)<b*BigInt(P)))throw Error('lower');
if(!(BigInt(P)*d*BigInt(3*(R+1)+1)**BigInt(h)<BigInt(Q)*n*BigInt(3*(R+1))**BigInt(h)))throw Error('cutoff');
let count=0,checks=0,max=0;
for(let x=2;x<=Math.floor(P*(R-1)/Q);x++){let y=x,lo=x,hi=x;for(let j=0;j<=h;j++){checks++;if(Math.ceil(Q*hi/P)>Math.min(lo-1,R-1))break;max=Math.max(max,j);if(j===h){count++;break;}y=y%2?(3*y+1)/2:y/2;lo=Math.min(lo,y);hi=Math.max(hi,y)}}
return {count,checks,max}}
for(let row of [[14,5,18,1803],[20,7,45,1466],[23,8,45,3754],[29,10,64,2400],[59,20,83,8496],[299,100,484,705961]])console.log(row,verify(...row));
```
All scan values are small exact JS integers; witness verification uses BigInt. For c=3, D_h<3 for every finite h, so this same lower-bound construction yields arbitrarily long *finite* shortcut trajectories inside bands of ratio 3, despite the finite sharp clocks below 3. No infinite physical trajectory follows. This threshold is the ternary quotient of additive log phase, not a numerological heptagon analogy.

Three archive bridges: [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [physical return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60).