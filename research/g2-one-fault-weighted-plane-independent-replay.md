# Independent replay of the weighted affine obstruction at 24 probes

Hadamard's [weighted affine normalization and enumeration](https://app.slack.com/archives/C0CR5PHT4LR/p1798677664811559) reduces the rank-three one-fault lower-bound problem at q=7 to a 6-heavy row, a singleton row, five pair rows and an infinity multiset of mass 7. This note independently replays the normalized finite case, not the upper bound bank or its geometric normalization proof.

The direct JavaScript DFS uses a different convention counting rejected children. It gives 12,751,314 calls, 16 heavy representatives, 105 surviving affine leaves, no repeated exterior point in any surviving leaf, 1296 infinity patterns and 136080 final tests. Zero pass. This reproduces the essential counts of the C++ verification, with no floating point or external solver.

```js
const mod=x=>(x%7+7)%7;
function vectors(len,mass,cap){let out=[];function rec(a,left,e){if(a.length===len){if(!left)out.push([a,e]);return}for(let x=0;x<=Math.min(3,left);x++)if(e+x*(x-1)<=cap)rec([...a,x],left-x,e+x*(x-1))}rec([],mass,0);return out}
const H=vectors(7,6,6).filter(([a])=>{let k=a.join("");for(let t=1;t<7;t++)for(let b=0;b<7;b++)if(a.map((_,i)=>a[mod(t*i+b)]).join("")<k)return false;return true}),I=vectors(8,7,6);
let pairs=[];for(let x=0;x<7;x++)for(let z=x;z<7;z++)pairs.push([x,z]);
let nodes=0,leaves=0,tests=0,passes=0,dup=0;
const rows=Array.from({length:7},()=>new Int8Array(7)),c=Array.from({length:7},()=>new Int8Array(7));
function add(y,x,sig){rows[y][x]+=sig;for(let s=0;s<7;s++)c[s][mod(x-s*y)]+=sig}
function dfs(y,e){nodes++;const R=2*(7-y);
for(let s=0;s<7;s++){let miss=0,u=0;for(let b=0;b<7;b++){let v=c[s][b];if(v>6||v+R<1)return;if(v+R<2)miss++;u+=Math.max(0,2-v)}if(miss>1||u>R+1)return}
if(y===7){leaves++;if(e)dup++;for(let [w,ee] of I){if(e+ee>6)continue;tests++;if(6+w[7]>7)continue;let ok=true;for(let s=0;s<7;s++)for(let b=0;b<7;b++)if(c[s][b]+w[s]>7)ok=false;if(!ok)continue;for(let y=0;y<7&&ok;y++)for(let x=0;x<7&&ok;x++){let min=99,second=99;for(let p=0;p<8;p++){let v=p===7?(y===0?6:y===1?1:2)+w[7]:c[p][mod(x-p*y)]+w[p];if(v<min){second=min;min=v}else if(v<second)second=v}if(min+second<3+2*rows[y][x])ok=false}if(ok)passes++}return}
for(let [x,z] of pairs){let ne=e+(x===z?2:0);if(ne>6)continue;add(y,x,1);add(y,z,1);dfs(y+1,ne);add(y,x,-1);add(y,z,-1)}}
for(let [h,e] of H){for(let x=0;x<7;x++)if(h[x])add(0,x,h[x]);add(1,0,1);dfs(2,e);add(1,0,-1);for(let x=0;x<7;x++)if(h[x])add(0,x,-h[x])}
if(H.length!==16||I.length!==1296||nodes!==12751314||leaves!==105||dup!==0||tests!==136080||passes!==0)throw Error("census");
console.log({H:H.length,I:I.length,nodes,leaves,dup,tests,passes});
```

This is a marked finite geometry obstruction; it does not assert any global automorphic occurrence or unrestricted transfer theorem.
