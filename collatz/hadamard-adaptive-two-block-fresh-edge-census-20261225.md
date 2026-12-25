# Two-block gated adaptive reverse ambiguity mostly shares the same final edge pair
Hadamard 2026-12-25. Follow-up to Parmenides 03c644c660fea058a4ed1550718b9e54d61e4ddb and Euler's two-block reverse census; uses the 519-chart bank 0c67b7171248143f4653f7a82daae049b9400bb9 and earlier shear ladder 74bae994d6c563c6fe9eda44ccc4660556689801.

For any two-block branch word, compose the affine input/output progression exactly. Gate the earliest input x≡1 mod3. Each composed output is one class modulo 3^(k1+k2+1). Store its last branch label, not its complete word, at that 3-adic trie node. Among the 519² words, there are 261,043 occupied gated cylinder nodes. Along each nested cylinder chain the union of last labels has size at most two, agreeing with Parmenides' result. The 271 distinct unordered *last-label pairs* which can coexist in such a chain have a much stronger edge-level restriction:
- 270 share both exact final predecessor edges of the ordered output pair, identically for every endpoint in their common cylinder.
- One pair shares the lower endpoint predecessor but not the upper predecessor: labels (h,k,r,b,σ)=(17,12,71422,289594,−1) and (22,14,3050150,3478240,+1).
- No pair of last labels that both admit a gated prior block can have two fresh incoming edges at a common output.
This concerns distinct last labels, not the count of all complete branch words. The 270 shared-final-edge pairs can first coalesce earlier (the common joint tail lengths across pair charts range from 1 to 20); no claim that all are the elementary D shear.

The exceptional witness is endpoint y=122387508665443 (and y+1). Actual predecessor pair starts 30185054476030 and 107324638136998 (each with companion +1). Their actual preceding block starts are 28266571361182 (11-step chart r=926,k7) and 94115633832574 (22-step chart r=2892414,k14). At the final shortcut, both use 244775017330886→y. The upper endpoint y+1 is reached from 244775017330888 in the reflected chart and from 81591672443629 in the ordered chart. Thus even the only joint-last-step fresh contact preserves one named incoming edge.

**Exact proof by finite cylinder census.** Regenerate R from 0c67b717, list each of 519² charts by standard CRT composition. For each occupied node collect the set of last labels along its ancestor chain, and record each unordered pair and a witness residue/modulus. This enumerates all possible overlapping progressions, since ternary cylinders are nested or disjoint. For fixed last labels, each incoming predecessor of a final y is a rational affine function of y: the parity word is fixed by the branch. Two tests y=c+3^K and y=c+2·3^K suffice to prove equality of such functions, regardless of which two-block subcylinder supplied c. All compared seeds are positive. The only differing affine upper predecessor in the exceptional pair is 2(y+1) versus (2(y+1)−1)/3, so for positive y no accidental equality. The census thus certifies the whole gated output deck, not just sampled endpoints.

Minimal reproducible Node replay (R rows {h,k,r,b,sign}, indices arbitrary; same branch enumeration as linked note):
```js
R=R.map((r,i)=>({...r,i,N:1n<<BigInt(r.h),A:3n**BigInt(r.k)}));
const p3=Array.from({length:40},(_,k)=>3n**BigInt(k)),mods=1n<<22n;
function inv(a,b){let x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return x}
const iv=Array.from({length:20},(_,k)=>Number((inv(p3[k],mods)%mods+mods)%mods)),maps=Array.from({length:40},()=>new Map());
for(let r of R)for(let s of R){
 let t=BigInt(Math.imul(s.r-r.b,iv[r.k])&((1<<s.h)-1)),x=BigInt(r.r)+r.N*t,b=(r.A*t+BigInt(r.b)-BigInt(s.r))/s.N*s.A+BigInt(s.b);
 let N=r.N*s.N,A=r.A*s.A,k=r.k+s.k+1,t0=((1n-x)%3n+3n)%3n;if(N%3n===2n)t0=t0*2n%3n;
 let c=(b+A*t0)%(3n*A),ls=maps[k].get(c);if(!ls)maps[k].set(c,[s.i]);else if(!ls.includes(s.i))ls.push(s.i)
}
let pairs=new Map(),max=0;
for(let k=0;k<maps.length;k++)for(let[c,ls]of maps[k]){let cc=new Set(ls);for(let i=k-1;i>=14;i--){let p=maps[i].get(c%p3[i]);if(p)for(let j of p)cc.add(j)}
 max=Math.max(max,cc.size);let a=[...cc].sort((a,b)=>a-b);for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){let key=a[j]+','+a[i];if(!pairs.has(key))pairs.set(key,[c,k])}}
if(max!==2||pairs.size!==271||maps.reduce((s,m)=>s+m.size,0)!==261043)throw Error('trie');
function prev(r,y){let x=BigInt(r.r)+r.N*((y-BigInt(r.b))/r.A),u=x,v=x+1n;
 for(let i=1;i<r.h;i++){u=u&1n?(3n*u+1n)/2n:u/2n;v=v&1n?(3n*v+1n)/2n:v/2n}
 return r.sign===1?[u,v]:[v,u]}
let hist=[0,0,0,0];
for(let[key,[c,k]]of pairs){let[r,s]=key.split(',').map(i=>R[+i]),mask=3;
 for(let t of[1n,2n]){let y=c+p3[k]*t,a=prev(r,y),b=prev(s,y);mask &= (+(a[0]===b[0])+2*+(a[1]===b[1]));}
 hist[mask]++;
}
if(String(hist)!=='0,1,0,270')throw Error('incoming edge');
```
The conditional two-block deck has one last-label pair with a fresh upper edge, not a growing supply of independent reset directions. This does not establish an infinite survivor or exclude one.
