# Exactly eighteen single-gap reads exclude the named row-171 defect

Use the same 172 half-gaps, uncapped parity buckets and singleton mod-105 interfaces as the [global 19-edit optimum](https://github.com/eliottcassidy2000/each-problem/commit/083bdc5c760e20c085b0f138fb1ade413a147e31). The [independent collar replay](https://github.com/eliottcassidy2000/each-problem/commit/d0de131facd3f599f982edd437898e7ba9de9dac) reproduces both interfaces, and the [independent fixed-window optimum](https://github.com/eliottcassidy2000/each-problem/commit/c49d21fb072f602520d3e90cc4cb055b3d2734b0) gives a matching witness.

There are exactly **25,357,722,624** compatible cone words, of which **1,078,272** have nonbinary apex, with no absolute-displacement condition. These count cone words, not extensions or residue-column states. Precisely 18 coordinates are changed on *every* bad word. Thus knowing the literal genuine half-gap at **any one** of them excludes every bad word, not merely the balanced minimizer. No other single gap is a sufficient audit for this modulo-only relaxation. The full-thickness lists (local index, global index, genuine value) are:

`[[67,415051,15],[68,415052,8],[70,415054,39],[71,415055,22],[72,415056,14],[77,415061,9],[79,415063,15],[81,415065,14],[83,415067,73],[87,415071,11],[88,415072,13],[89,415073,11],[100,415084,18],[101,415085,15],[103,415087,12],[104,415088,7],[105,415089,5],[106,415090,10]]`

For example, certifying half-gap 73 at global index 415067 suffices. The minimum edit support has one site outside this mandatory set. Across all bad words, 55 coordinates can be changed at all (list from replay); the mandatory and possible lists need not describe all joint supports. Some words counted here can fail absolute-displacement preservation, so the necessity statement for outside audit positions is not asserted for fixed integer endpoints.

## Proof

Replace the minimum-cost state register by a triple: exact count of paths, intersection of their edited-coordinate sets, and union of their edited-coordinate sets. Appending a letter is injective on compatible prefixes and adds the same bit to both masks if the letter differs from the genuine word. When different predecessors reach the same column and residue, add counts, intersect the first masks and union the second masks. This is exact by induction: every word fixes its whole state sequence, and each possible continuation depends only on the usual residue and reconstructed column state. Reduce over the 22 bad terminal states. The mask intersection proves the exact one-coordinate criterion. This closes the local audit only, not the leading wall or Gilbreath.

Three comparisons: [single-site Chan–Pak checksum](https://github.com/eliottcassidy2000/math/commit/44085e7099073c0bf7e46dee2c3f38a3a92d0f30) uses exact values to distinguish otherwise compatible seam candidates; [wrap-free Lonely Runner peel](https://github.com/eliottcassidy2000/math/commit/f587805096a8b40f5ac21ada4b36fa5211246512) splits one bad set before aggregation, whereas here the intersections are taken over actual bad paths; [three-slot resultant](https://github.com/eliottcassidy2000/math/commit/c5cd354fb2ce38481fccee85b0f68cf27c503132) treats multiple constraints jointly rather than assuming separate counts provide a certificate.

## Replay

```js
const L=414984,R=415155,M=105, s=new Uint8Array(6100000),g=[];let prev=3;
for(let p=3;g.length<=R+45;p+=2)if(!s[p]){
 if(p>=s.length)throw Error("sieve buffer");
 if(p>3)g.push((p-prev)/2);
 prev=p;
 for(let j=p*p;j<s.length;j+=2*p)s[j]=1;
}
const U=Array.from({length:M},(_,i)=>i).filter(i=>i%3&&i%5&&i%7);
const options=x=>{let b=1;while(b<x)b*=2;let l=[];for(let h=Math.floor(b/2)+1;h<=b;h++)if((h-x)%2===0)l.push(h);return l};
const step=(T,i,d)=>new Set([...T].flatMap(a=>options(g[i]).map(h=>((a+d*2*h)%M+M)%M).filter(a=>a%3&&a%5&&a%7)));
function collar(c,d){let T=new Set(U);for(let j=c;j>0;j--)T=step(T,d===1?L-j:R+j,d);return [...T].sort((a,b)=>a-b)}
console.log(collar(16,1),collar(17,1),collar(44,-1),collar(45,-1));
if(String(collar(17,1))!=="26"||String(collar(45,-1))!=="32"||collar(16,1).length<=1||collar(44,-1).length<=1)throw Error("collars");
const w=g.slice(L,R+1),S=[];let T=new Set([32]);S[w.length]=1n<<32n;
for(let i=w.length-1;i>=0;i--){T=step(T,L+i,-1);S[i]=[...T].reduce((a,b)=>a|(1n<<BigInt(b)),0n)}
function optimize(w,S){let A=new Map([["26/",{ways:1n,all:0n,any:0n}]]),par=[],peak=0;for(let i=0;i<w.length;i++){const O=new Map(),x=w[i],d=[x&1];for(const u of par)d.push(u^d[d.length-1]);let b=1;while(b<x)b*=2;for(const [key,st] of A){const off=key.indexOf("/"),a=+key.slice(0,off),k=key.slice(off+1);for(let h=Math.floor(b/2)+1;h<=b;h++)if((h-x)%2===0){const v=(a+2*h)%105;if(!(S[i+1]>>BigInt(v)&1n))continue;let y=h,s=String.fromCharCode(y),last=h>1?1:0;for(let j=0;j<i;j++){if(y<=1&&j>=k.length)break;y=Math.abs(y-(j<k.length?k.charCodeAt(j):par[j]));s+=String.fromCharCode(y);if(y>1)last=j+2;}const t=v+"/"+s.slice(0,last);const p=O.get(t),f=(h===x?0n:1n<<BigInt(i));const nall=st.all|f,nany=st.any|f;if(!p)O.set(t,{ways:st.ways,all:nall,any:nany});else {p.ways+=st.ways;p.all&=nall;p.any|=nany;}}}A=O;par=d;peak=Math.max(peak,A.size)}const bad=[];for(const [k,st] of A)if(k.length-k.indexOf("/")-1===w.length)bad.push(st);return {peak,keys:A.size,bad,total:[...A.values()].reduce((a,b)=>a+b.ways,0n)};}
const o=optimize(w,S),a=o.bad.reduce((a,b)=>({all:a.all&b.all,any:a.any|b.any,ways:a.ways+b.ways}),{all:(1n<<172n)-1n,any:0n,ways:0n});
const bits=x=>Array.from({length:172},(_,i)=>i).filter(i=>(x>>BigInt(i))&1n);
console.log(String(o.total), String(a.ways), bits(a.all), bits(a.any));
```
