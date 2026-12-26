# A prime wheel forces staggered midpoint witnesses

Let G be consecutive prime gaps after a prime greater than the largest prime of a wheel W. Let D take adjacent absolute differences. In a cone of gaps g_0 through g_(2h+2), assume adjacent gap differences are at most 4. Cap the selected even-index gaps by B and the intervening gaps by E (contrast itself already forces E <= B+4). Here h is a power of two.

On the selected rail the length is h+2. In each residue class c modulo 4, its exact monochromatic maximum L_c in the ordinary wheel model is:

| wheel | B | E | L_0 | L_2 | sufficient dyadic h |
|---|---:|---:|---:|---:|---:|
| 105 | 8 | 12 | 17 | 20 | 32 |
| 15015 | 18 | 22 | 188 | 295 | 512 |
| 255255 | 20 | 24 | 401 | 180 | 512 |
| 255255 | 26 | 30 | 1904 | 3509 | 4096 |
| 255255 | 28 | 32 | 11681 | 3509 | 16384 |
| 15015 | 20 | 20 | 224 | 258 | 512 |
| 255255 | 30 | 30 | 4142 | 18753 | 32768 |

If h+2 > max L_c, at least one adjacent pair of selected gaps differs modulo 4. Then D²G has a value 2 on its **selected** rail. Consequently its further depth 2h apex depends only on the parity of its two selected endpoints after division by 2, and is 0 or 2. The unselected D²G rail can be arbitrarily corrupted or erased *after the preprocessing*, without changing this result. The formula in the original gaps is twice the XOR of g_0/2, g_2/2, g_(2h)/2, g_(2h+2)/2 modulo 2. The opposite stagger follows on shifting the window. The contrast/physical prefix guard is essential; no assertion about it for all primes.

Proof of the wheel read: State (d,x) names the current selected gap and its ending residue. Both x-d and x must be units and d is a positive even gap <=B in the designated mod 4 class. A labeled transition (f,e) checks positive even intervening gap f<=E and next selected gap e in the same class, |f-d|,|f-e|<=4, and tests x+f and x+f+e for unit status. Its endpoint is (e,x+f+e). Walks and wheel-admissible gap words correspond, with one vertex per selected gap, including the first. Retain parallel transitions in both Kahn indegree and elimination. Acyclicity and longest paths follow by the exact Kahn replay. A repeated state is a repeatable wheel word, not a prime word. With a common cap, cycles first appear at 22 for both classes of W=15015, and at 32 for class 0 of W=255255 (monotonicity in the cap and the tested predecessors).

Proof of erasure: D² at position i has magnitude <=4 from the adjacent contrast, and has residue g_i+g_(i+2) mod 4. Hence the staggered witness is exactly 2. At each two-step advance on the observed rail, a new output from observed parents a,c and unobserved middle b satisfies | |a-b|-|c-b| | <= |a-c| and after division by 2 has parent XOR parity when the complete gap row is even. If the unobserved entries after corruption are arbitrary **even integers**, this parity remains valid, and that is the meaning of arbitrary corruption here. In units of 2, the observed alphabet remains {0,1,2}. Even if the couplings change between rounds, an apex 2 at a dyadic depth forces the entire input rail of that cone even: induct on h. At the halfway row the whole relevant rail is even by induction, and includes a 2 (otherwise the row is identically 0). The even halfway rail implies period h/2 in the initial parity pattern by the XOR identity. The halfway 2 then pins an entire period even by induction. The presence of a midpoint therefore excludes 2 in the normalized apex. XOR at dyadic depth is the XOR of just the original endpoints. All comparisons use literal gaps as passed to the wheel; none use prime gap heuristics.

The previous [whole-row wheel](https://github.com/eliottcassidy2000/each-problem/commit/6d319496c17e8ad2195292a1cc1a956e3b554aca) reaches cap 92. Here the cap is smaller because the conclusion marks the physical stagger and gives an erasure certificate. The [one-rail lemma](https://github.com/eliottcassidy2000/each-problem/commit/f8db73dd19594eaaaf4b0fa52af5c63e1dbdf5e6) supplies the nonlinear side.

Archive lenses: [interleaved fold defect](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/nemenyi-gilbreath-interleaved-decimation-exact-defect.md) explains why the transition must retain the interior witness; [Zeckendorf color guard](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/zeckendorf_guard_automaton_20261003.md) separates a named color from an extrapolated pattern; [lacunary LRC automaton](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/lrc14-lacunary-finite-automaton-carrier-codex-s170.md) warns that finite state is useful only when each physical compatibility test survives.

## Exact replay (JavaScript)

```js
function solve(ps,B,c,E=B){
const W=ps.reduce((a,b)=>a*b,1), U=new Uint8Array(W);U.fill(1);for(const p of ps)for(let i=0;i<W;i+=p)U[i]=0;
const ds=Array.from({length:(B>>1)},(_,i)=>2+2*i).filter(d=>d%4===c), D=ds.length,S=W*D,
R=new Uint8Array(S),ind=new Uint8Array(S),q=new Int32Array(S),dp=new Int32Array(S);
const tr=ds.map(d=>ds.flatMap((e,j)=>Array.from({length:E>>1},(_,i)=>2+2*i).filter(f=>Math.abs(f-d)<=4&&Math.abs(f-e)<=4).map(f=>[j,f,e])));
function edges(v,cb){const i=Math.floor(v/W),x=v%W;for(const [j,f,e] of tr[i]){const y=(x+f)%W,z=(y+e)%W;if(U[y]&&U[z])cb(j*W+z,f,e);}}
let cnt=0,h=0,t=0,best=0;for(let i=0;i<D;i++)for(let x=0;x<W;x++)if(U[x]&&U[(x+W-ds[i])%W]){const v=i*W+x;cnt++;R[v]=1;dp[v]=1;edges(v,w=>ind[w]++);}
for(let v=0;v<S;v++)if(R[v]&&!ind[v])q[t++]=v;
while(h<t){const v=q[h++];best=Math.max(best,dp[v]);edges(v,w=>{dp[w]=Math.max(dp[w],dp[v]+1);if(!--ind[w])q[t++]=w;});}
return {B,c,cnt,removed:t,longest:cnt===t?best:null};}
for(const [ps,B,E,l0,l2] of [
[[3,5,7],8,12,17,20],
[[3,5,7,11,13],18,22,188,295],
[[3,5,7,11,13,17],20,24,401,180],
[[3,5,7,11,13,17],26,30,1904,3509],
[[3,5,7,11,13,17],28,32,11681,3509],
[[3,5,7,11,13],20,20,224,258],
[[3,5,7,11,13,17],30,30,4142,18753],
[[3,5,7,11,13],22,22,null,null],
[[3,5,7,11,13,17],32,32,null,18755]
]){
 const a=solve(ps,B,0,E),b=solve(ps,B,2,E);
 if(a.longest!==l0||b.longest!==l2)throw new Error(JSON.stringify([a,b]));
 console.log(JSON.stringify([ps,B,E,a,b]));
}
```
