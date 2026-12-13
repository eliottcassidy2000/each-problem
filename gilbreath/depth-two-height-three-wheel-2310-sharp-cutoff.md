# The 2310-wheel kills all depth-two {0,3} strips at gap cap 10

Read the [curried mod-30 wheel](https://github.com/eliottcassidy2000/math/commit/0e1f0539b07acc552c0b5707ba146a677ccb0ee5) and the [permanent mod-210 countermodel](https://github.com/eliottcassidy2000/math/commit/1df59d1ede85253720f5d3ebd3f20743ed3c4f0e). The next wheel not only vetoes that one cycle: it breaks the entire depth-two strip language at this gap cap.

**Sharp finite theorem.** In a block of increasing unit labels mod 2310 with raw gaps at most 10 and even, normalize by g=gap/2−1. If *every* depth-two output of the normalized gap word is in {0,3}, then there are at most 41 gaps. The maximum is attained starting at residue 727; its entire triangle apex is 3.

**Finite proof and replay.** The state is the current endpoint residue and the last two gaps, retaining only states for which the three labels already read are units. Appending c in 0..4 is an edge when the next label is a unit and the local depth-two output is 0 or 3. The initial state accounts for two gaps; each arrow accounts for one more. Removing sinks repeatedly deletes all states (so there is no directed cycle), and maximum path length in the reverse removal order is 39 edges. The 1,440 valid states have 1,233 edges. Code below gives a longest witness and verifies its final height. Every test is on a single integer tape and uses the same comparison signs at all primes.

```js
const W=2310,g=(a,b)=>b?g(b,a%b):a,N=W*25;const unit=r=>g((r+W)%W,W)===1;let A=Array.from({length:N},()=>[]),B=Array.from({length:N},()=>[]),S=[];for(let r=0;r<W;r++)if(unit(r))for(let a=0;a<5;a++)for(let b=0;b<5;b++){if(!unit(r-2*(b+1))||!unit(r-2*(b+1)-2*(a+1)))continue;let u=r*25+a*5+b;S.push(u);for(let c=0;c<5;c++){let v=(r+2*(c+1))%W,h=Math.abs(Math.abs(a-b)-Math.abs(b-c));if((h===0||h===3)&&unit(v)){let w=v*25+b*5+c;A[u].push(w);B[w].push(u)}}}let d=A.map(x=>x.length),q=d.flatMap((x,i)=>x?[]:[i]),L=new Int32Array(N),P=new Int32Array(N).fill(-1);for(const x of q)for(const y of B[x]){if(L[x]+1>L[y]){L[y]=L[x]+1;P[y]=x}if(--d[y]===0)q.push(y);}
if(S.some(x=>d[x]))throw Error("cycle");let u=S.reduce((a,b)=>L[a]>=L[b]?a:b),r=Math.floor(u/25),word=[Math.floor(u/5)%5,u%5];r=(r-2*(word[0]+word[1]+2)+W)%W;const length=L[u];for(let x=P[u];x>=0;x=P[x])word.push(x%5);if(S.length!==1440||A.reduce((s,x)=>s+x.length,0)!==1233||length!==39||r!==727)throw Error("count");
let Z=word;while(Z.length>1)Z=Z.slice(1).map((x,i)=>Math.abs(x-Z[i]));
if(Z[0]!==3)throw Error("apex");
console.log({r,word});
```

This rules out the specific shallow two-height strip type for any actual prime block past 11 satisfying the gap cap. It does not rule out {0,3} first appearing deeper than two, strips of other heights at later cuts, or larger gaps. Hence it is not a proof of all-depth Gilbreath contraction.
