# Transfer428 — global core-window selector for tight 5-comb clusters

Final-index4139 [S128c72/THM-1144](https://github.com/eliottcassidy2000/math/commit/974f6c9a80538a37a56fb810b0715cbf9bef5c6a) refutes gap-uniform proof. The preceding [427](https://github.com/eliottcassidy2000/each-problem/commit/da4642f0f35bfccdf730d7fc928d7e7f03fa983a) proves an asymptotically sharp failure; instead use all twelve common core windows simultaneously.

Theorem (restricted but unbounded): for any subset P of 1,...,12, any five distinct consecutive-in-order extras a+e with 0=e0<e1<...<e4=B<=9, a>=144, and arbitrary last speed w>a+B, there exists t with ||vt||>1/14 for all v in P and the six extras. In particular this includes every seven-of-twelve core, arbitrary five clustered tails of span<=9, and unrestricted sixth tail. No progression hypothesis.

Proof: [424 high corridor](https://github.com/eliottcassidy2000/each-problem/commit/040962d337665783b3ee688134329f5b53dd597b) supplies all a>=338-14B (the shared phase y in (1/14,13/14-B/13) on (1/14,1/13) contains a physical interval of length >1/(7a)). Thus only 13<=a<338-14B need finite analysis. Start with the strict safe set S for all 1..12; intersect exactly with five extras. Whenever the longest component has length >1/(7(a+B+1)), it cannot be contained in one closed bad tooth of any last w>a+B, so a strict common point survives. This is a sufficient certificate independent of actual core; no need to test all 792 core subsets. By the exact replay below, 26838 offset/start cases were tested, 4725 fail this sufficient criterion (426 empty shared prefixes). Every failure has a<=143, so the theorem follows. Note these are failures of this stronger sufficient test, not counterexamples. The lower-start cases still need the actual-core and finite-last-speed suffix checks. An attempted unrestricted finite-last loop was stopped before completion; no result is claimed from it.

```js
function gcd(a,b){return b?gcd(b,a%b):a}function add(S,v){v=BigInt(v);let D=S.D/gcd(S.D,14n*v)*14n*v,k=D/S.D,h=D/(14n*v),T=14n*h,R=[],L=0n;for(let [a,b] of S.R){a*=k;b*=k;for(let i=a/T;i*T+h<b;i++){let l=a>i*T+h?a:i*T+h,r=b<i*T+13n*h?b:i*T+13n*h;if(r>l){R.push([l,r]);if(r-l>L)L=r-l}}}return {D,R,L}}
function* choose(n,k,s=1,p=[]){if(!k){yield p;return}for(let i=s;i<=n-k+1;i++)yield* choose(n,k-1,i+1,[...p,i])}
let S={D:14n,R:[[0n,14n]],L:14n};for(let v=1;v<=12;v++)S=add(S,v);
let count=0,fail=[],dead=0;for(let o of choose(9,4)){let E=[0,...o],B=o.at(-1);for(let a=13;a<338-14*B;a++){let v=E.map(x=>a+x),Y=v.reduce(add,S);count++;if(Y.L*7n*BigInt(a+B+1)<=Y.D){fail.push([a,...o]);if(!Y.L)dead++}}}console.log({count,fail:fail.length,dead,highest:Math.max(...fail.map(x=>x[0])),examples:fail.slice(0,20)})
```

The new cutoff 144 is the actual highest failed common-window start +1, not an assertion that the conjecture fails at 143. The result preserves every named core component instead of averaging them. All arithmetic is integer (BigInt). No unrestricted LRC claim.
