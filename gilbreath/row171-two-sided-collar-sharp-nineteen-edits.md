# The row-171 mod-105 witness: shortest singleton collars and a sharp 19-edit balanced splice

The zero-based causal cone for the cell is [414984,415155], the 172 sites found in the [million-site parity-spine scan](https://github.com/eliottcassidy2000/each-problem/commit/2d5282ac047321ddd3c5a42f45b714a00da8c96d). Use the exact uncapped dyadic bucket and parity at each position, starting half-gaps at 3 to 5, with unit endpoints mod 105 at these late sites.

* The 17 letters immediately to the left send the whole unit set to the singleton {26} at entry to the cone. The 45 letters immediately to the right, run backwards, send the whole unit set to the singleton {32} on exit. These are shortest for a singleton attainable mask at their respective cuts: 16 and 44 still have more than one state, and the masks are nested as the collar grows. Both masks are attained by the actual prime tape. Thus all legal cone words with these end states splice to the actual exterior modulo 105 and every legal panel word restricts to a cone word with these end states.
* Among all such cone words whose row-171 digit is nonbinary, the minimum Hamming distance from the prime half-gap cone is 19, and the optimizing cone word is unique. It happens to have exactly the **same integer** sum 1578, not just the same residue. Thus the same optimum and uniqueness hold under exact endpoint preservation. The 19 changes disturb 23 intermediate positions and are all in a 40-site interval. The modified cell is 2; the original is 0. This improves the [28-edit balanced witness](https://github.com/eliottcassidy2000/each-problem/commit/6b165468d9f6e7d1314334e9095d862bf421fcae).

## Exact argument

The modular automaton has arrows a -> a+2h (mod 105) for each allowed half-gap h. Start with all units for each collar, and intersect with units after every step. The genuine tape supplies nonemptiness, so equality of the two masks with singletons certifies the conditional state at each interface. This is a one-sided-image use of the [partial reset framework](https://github.com/eliottcassidy2000/each-problem/commit/d65e178cf90c587b032e1dc5d02d27942ac96a9e), not a claim that a fixed collar works everywhere.

For minimization, at each cone position retain (physical residue, exact difference column through its deepest nonbinary digit). The omitted tail is reconstructed from shared parity. Updating is deterministic given a letter, and suffix admissibility depends only on the residue, so a more expensive route to the same state can never improve a final value. Count ties by summing the number of equally cheap prefixes. Different state histories with the same letters are not counted twice: the entry is fixed. The parity column is relative to the **cone start**, not the beginning of the full prime tape, since only the cell's causal cone matters. The final layer has 4301 states, 22 of which have a nonbinary apex; these are states, not a count of all bad words. Peak 218075. Exactly one cheapest word reaches the bad states. Direct literal replay checks modular legality, both integer sums and the uncompressed cell.

Changes (index, before, after):
`[[415051,15,9],[415052,8,6],[415054,39,47],[415055,22,18],[415056,14,12],[415061,9,11],[415063,15,9],[415065,14,10],[415067,73,87],[415071,11,9],[415072,13,15],[415073,11,15],[415076,15,11],[415084,18,24],[415085,15,9],[415087,12,10],[415088,7,5],[415089,5,7],[415090,10,12]]`

Archive comparisons: [addressed AP-window walls](https://github.com/eliottcassidy2000/math/commit/04736c4492f19a36726c59030b28df0e824f3ba9) retain the identities of end constraints; [hidden quadratic form classes](https://github.com/eliottcassidy2000/math/commit/18d96e72375bb1b249810c621070e6789ee4c95a) are a separate example of a coarse label leaving unresolved classes (no quantitative transfer); [four-bar theta endpoint counts](https://github.com/eliottcassidy2000/math/commit/78d53e19921b243c39ff7e6770b5d29d8c12ed41) distinguish fixed-endpoint gluing from a closed-walk total.

This is a finite relaxed-language obstruction, not an actual consecutive-prime defect or a failure of the leading wall. It does not prove Gilbreath.

## Replay (JavaScript)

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
function optimize(w,S){let A=new Map([["26/",{ed:0,ways:1n,word:[]}]]),par=[],peak=0;for(let i=0;i<w.length;i++){const O=new Map(),x=w[i],d=[x&1];for(const u of par)d.push(u^d[d.length-1]);let b=1;while(b<x)b*=2;for(const [key,st] of A){const off=key.indexOf("/"),a=+key.slice(0,off),k=key.slice(off+1);for(let h=Math.floor(b/2)+1;h<=b;h++)if((h-x)%2===0){const v=(a+2*h)%105;if(!(S[i+1]>>BigInt(v)&1n))continue;let y=h,s=String.fromCharCode(y),last=h>1?1:0;for(let j=0;j<i;j++){if(y<=1&&j>=k.length)break;y=Math.abs(y-(j<k.length?k.charCodeAt(j):par[j]));s+=String.fromCharCode(y);if(y>1)last=j+2;}const t=v+"/"+s.slice(0,last),ed=st.ed+(h!==x),p=O.get(t);if(!p||ed<p.ed)O.set(t,{ed,ways:st.ways,word:[...st.word,h]});else if(ed===p.ed)p.ways+=st.ways;}}A=O;par=d;peak=Math.max(peak,A.size)}const bad=[];for(const [k,st] of A)if(k.length-k.indexOf("/")-1===w.length)bad.push({ed:st.ed,ways:String(st.ways),height:k.charCodeAt(k.length-1),edits:st.word.flatMap((x,i)=>x===w[i]?[]:[[414984+i,w[i],x]])});return {peak,keys:A.size,bad};}
const o=optimize(w,S),m=Math.min(...o.bad.map(x=>x.ed)),best=o.bad.filter(x=>x.ed===m);
console.log(o.peak,o.keys,o.bad.length,m,best);
if(o.peak!==218075||o.keys!==4301||o.bad.length!==22||m!==19||best.length!==1||best[0].ways!=="1")throw Error("optimum");
const v=w.slice();for(const [i,x,y] of best[0].edits){if(v[i-L]!==x||!options(x).includes(y))throw Error("edit");v[i-L]=y}
const apex=a=>{while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));return a[0]};
let place=26;for(const h of v){place=(place+2*h)%M;if(!U.includes(place))throw Error("wheel")}
if(place!==32||w.reduce((a,b)=>a+b,0)!==1578||v.reduce((a,b)=>a+b,0)!==1578||apex(w)!==0||apex(v)!==2)throw Error("literal replay");
```
