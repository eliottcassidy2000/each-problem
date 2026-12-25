# Exact split search and a repetition fence for the 22-step adjacent highway

Input: [Hadamard's 66 exact branch pairs and parity-word census](https://github.com/eliottcassidy2000/each-problem/commit/4366281ba60325507b407f090ae22e3d54f010cc). Write N=2^22, A=3^14. One branch takes r+Nt to b_r+At. A prefix of length p takes x+N^p t to b+A^p t, where x is its canonical starting residue and b its output at t=0.

## Split search

Split d=p+s. For any length-s suffix with initial residue y mod M=N^s, the needed upper digit is t≡(A^p)^−1(y−b) mod M. Pre-sort all (A^p)^−1y mod M, once for the entire prefix bank. For each prefix, its least t is the forward cyclic distance from (A^p)^−1b to the next member of that sorted bank (allow distance zero). Then take the least x+N^p t over prefixes. This is exact with time O(d·66^ceil(d/2)) comparisons/arithmetic operations, excluding bit lengths; it does not enumerate every concatenated word. Sorted keys are unique, since suffix residues are unique and A is a unit modulo M. The two new minima and terminal left checkpoints are:

| blocks | least positive seed | terminal left checkpoint |
|---|---:|---:|
| 5 | 3882723152848088416595448 | 7487291346557524110598849 |
| 6 | 57026889575514963035128567726 | 125402343690896548584254266444 |

The earlier d=2,3,4 minima were independently reproduced. The least seeds are not an infinite positive survivor.

## Repetition fence for one fixed physical seed

Write B_r=N b_r−A r, so the exact branch is (Ax+B_r)/N. On this bank the maximum B_r is 76593040 and the minimum is 10596082. A word W of length ℓ gives (A^ℓ x+B_W)/N^ℓ, with
```
0 < B_W/(A^ℓ−N^ℓ) ≤ C := 76593040/(A−N).
```
This follows by summing A^(ℓ−1−i)N^i times the i-th branch carry. Put D=A^ℓ−N^ℓ (odd). If the word repeats t consecutive times from a positive physical x, then the integer endpoint y satisfies
```
D y+B_W = (A^ℓ/N^ℓ)^t (D x+B_W).
```
Since A is odd, N^(ℓt) divides the positive integer D x+B_W, so x≥N^(ℓt)/D−C. This excludes quantitatively long finite repetitions, not just eventual periodicity. More precisely if the run begins after k earlier blocks from fixed seed n, then x+C≤(A/N)^k(n+C), so
```
ℓ t < ℓ(1+λ) + kλ + log_N(n+C),    λ=log_N(A/N)≈0.00861250.
```
For fixed word length this rules out much of the repetition schedule, but nonperiodic addresses can avoid such repetitions; there is no positive-integer exclusion.

Density check: for d=floor(log_N X) the survivor residue count is 66^d, and each class has at most 1+X/N^d positive representatives up to X. Infinite positive survivors, if any, count O(X^log_N 66); a density bound is not emptiness.

## Exact replay (JavaScript BigInt)

```js
const R=[[7846,8953],[31546,35983],[45566,51964],[52222,59554],[57710,65815],[60318,68788],[214974,245149],[342232,390277],[367102,418627],[398446,454372],[497582,567424],[564638,643888],[658846,751318],[713606,813769],[725118,826891],[808266,921718],[810094,923794],[814190,928465],[825534,941401],[832446,949282],[845566,964243],[959142,1093762],[1179632,1345210],[1405946,1603276],[1519096,1732309],[1519098,1732309],[1533214,1748404],[1563262,1782667],[1593894,1817602],[1607678,1833316],[1801018,2053798],[1817598,2072698],[1821694,2077369],[1829790,2086603],[1903358,2170495],[2016504,2299528],[2111704,2408092],[2136574,2436442],[2267054,2585239],[2334110,2661703],[2432678,2774107],[2470398,2817118],[2482542,2830969],[2577738,2939533],[2595006,2959216],[2615038,2982058],[2639806,3010303],[2728614,3111577],[2823278,3219526],[2928635,3339670],[3050150,3478240],[3083678,3516472],[3138438,3578923],[3149950,3592045],[3239022,3693619],[3302686,3766219],[3332734,3800482],[3347390,3817195],[3604464,4110364],[3672830,4188310],[3764219,4292527],[3785976,4317343],[3830778,4368430],[3943928,4497463],[3943930,4497463],[4018726,4582756]].map(row=>row.map(BigInt));
const N=1n<<22n, A=3n**14n;
const mod=(v,m)=>(v%m+m)%m;
function inv(a,m) {
  let b=m,x=1n,y=0n;
  while(b) { let q=a/b; [a,b]=[b,a-q*b]; [x,y]=[y,x-q*y]; }
  if(a!==1n) throw Error("nonunit");
  return mod(x,m);
}
let F=[null,R];
for(let d=1;d<3;d++) {
  let P=N**BigInt(d),a=A**BigInt(d),iv=inv(a,N);
  F.push(F[d].flatMap(([x,b])=>R.map(([r,c])=>{
    let t=mod((r-b)*iv,N);
    return [x+P*t,c+A*(b+a*t-r)/N];
  })));
}
function min(d) {
  let p=Math.ceil(d/2),s=d-p,P=N**BigInt(p),M=N**BigInt(s);
  let iv=inv(A**BigInt(p),M),ans=null;
  let K=F[s].map(([r])=>mod(iv*r,M)).sort((x,y)=>x<y?-1:x>y?1:0);
  for(let [x,b] of F[p]) {
    let y=mod(iv*b,M),l=0,h=K.length;
    while(l<h) { let m=(l+h)>>1; if(K[m]<y) l=m+1; else h=m; }
    let v=x+P*mod(K[l%K.length]-y,M);
    if(ans===null||v<ans) ans=v;
  }
  return ans;
}
const want=[3167545086n,11708029625630n,4467431938606230430n,
            3882723152848088416595448n,57026889575514963035128567726n];
function T(x) { return ((x&1n)?3n*x+1n:x)/2n; }
for(let d=2;d<=6;d++) {
  let x=min(d),y=x+1n;
  if(x!==want[d-2]) throw Error("minimum");
  for(let i=0;i<d;i++) {
    let s=0n,t=0n;
    for(let j=0;j<22;j++) { s+=x&1n; t+=y&1n; x=T(x); y=T(y); }
    if(y-x!==1n||s!==14n||t!==14n) throw Error("trajectory");
  }
}
```
