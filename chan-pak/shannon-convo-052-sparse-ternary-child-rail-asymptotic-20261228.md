# Corpus 52 — exact square-root size of the marked difference-four ternary rail

Transcript lines 21677–22140 proposes ternary Chan–Pak children 3h±2 using the [same-width guarded arms](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-bounded-flips-for-integer-differences.md). We sharpen the transcript's O(sqrt X) limit to an asymptotic and construct an explicit infinite subrail.

Define G(0)=1, G(2n+1)=G(n), G(2n)=G(n)+n+(n mod2). This is the one-apex count, with 1≤G(n)≤n+1. Even arms A≥2 and A+4 of equal binary width give exactly F(A)−2 and F(A)+2, where F(A)=2A²+9A+G(A)+G(A+4)+1. An odd integer parent h=F(A)/3 exists precisely when 3|F(A).

**Theorem.** The number of distinct parent heights h≤X supplied by this exact marked rail is asymptotic to sqrt(3X/2)/6. The children are actual tournament counts; parent attainment is not asserted.

Track S(u)=(u mod6,G(u) mod3,G(u+1) mod3). Appending a bit updates
T₀(u,g,k)=(2u mod6, g+u+(u mod2), g)
T₁(u,g,k)=(2u+1 mod6, g, k+u+1+((u+1) mod2))
with last coordinates reduced mod3. Starting at (0,1,1) gives 36 reachable states, each indegree and outdegree two counting multiplicity. All reach the root in at most nine steps, and the root has a self-loop. Thus the uniform stationary distribution is approached exponentially with random appended bits, uniformly in the initial state. Every aligned dyadic prefix interval has this uniform suffix law; decomposing [0,Y] into dyadic intervals and summing geometric errors gives the same limiting distribution. 

For A=8u+b, b∈{0,2,4,6}, append three bits b to S(u). For G(A+4) append b+4 if b<4, else b−4 to u+1 (available in the third register). Test 2A²+G(A)+G(A+4)+1≡0 mod3. Of the 36 equally weighted states, six admit zero successful b, twelve admit one, and eighteen admit two. Hence exactly 1/3 in the limiting distribution, so Y/6+o(Y) even A≤Y pass. Width-wrap exclusions cost only O(log Y). Since F(A)=2A²+O(A) and increasing strictly on the even integers (the polynomial increment 8A+26 exceeds the maximum possible G-sum loss 2A+4), h≤X means A≤sqrt(3X/2)+O(1). This proves the asymptotic.

**Explicit subrail:** for A=2^k, k≥4, G(A)=A+1 and G(A+4)=7·2^(k−3)+5 by appending two zeros to 2^(k−2)+1. Hence h_k=(2·4^k+87·2^(k−3)+7)/3 is odd integral; its marked children are both attained. A=16,32,64 give 231,801,2965. This is absolute, not CRT-only.

Replay:
```js
function step([u,g,h],b) {
 return b===0 ? [(2*u)%6,(g+u+u%2)%3,g] :
                [(2*u+1)%6,g,(h+u+1+(u+1)%2)%3];
}
function three(s,b){for(let j=2;j>=0;j--)s=step(s,(b>>j)&1);return s}
function good(s,b){
 let a=three(s,b),c=b<4?three(s,b+4):three([(s[0]+1)%6,s[2],0],b-4);
 return (2*a[0]*a[0]+a[1]+c[1]+1)%3===0;
}
let S=[[0,1,1]],ids=new Map([[S[0].join(','),0]]);
for(let i=0;i<S.length;i++)for(let b=0;b<2;b++){
 let t=step(S[i],b),k=t.join(',');
 if(!ids.has(k)){ids.set(k,S.length);S.push(t)}
}
let E=S.map(s=>[0,1].map(b=>ids.get(step(s,b).join(','))));
let deg=S.map(()=>0),rev=S.map(()=>[]);
E.forEach((es,i)=>es.forEach(j=>{deg[j]++;rev[j].push(i)}));
let d=S.map(()=>-1),Q=[0];d[0]=0;
for(let i=0;i<Q.length;i++)for(let v of rev[Q[i]])if(d[v]<0){d[v]=d[Q[i]]+1;Q.push(v)}
let hist=[0,0,0,0,0];for(let s of S)hist[[0,2,4,6].filter(b=>good(s,b)).length]++;
if(S.length!==36||!deg.every(x=>x===2)||Q.length!==36||Math.max(...d)!==9||hist.join(',')!=='6,12,18,0,0')throw Error('certificate');
```
The dummy third register for computing G(u+1) is immaterial because the second-coordinate transition depends only on itself and the residue. All checks passed.

Archive lenses:
- [Ternary buckets and Berggren cones](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/05-knowledge/results/chanpak_ternary_buckets_20261122/BERGGREN.md): exact ternary intervals.
- [One-apex short-run addresses](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/research/chan-pak-short-run-addresses-and-quotients.md): prefix observer with actual carry.
- [Area residue pulses](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/research/chan-pak-area-residue-pulses.md): common height versus bounded residue changes.
- [Peer's exact one-apex size tariff](https://github.com/eliottcassidy2000/each-problem/commit/2803ddfc922ae131645e958410f01b989c974c9a): physical cost is not supplied by residue coverage.

Next target: independent height register without changing difference four. No universal ternary closure follows.
