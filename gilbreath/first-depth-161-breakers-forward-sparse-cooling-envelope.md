# First two cap breakers cool with only an upper envelope

This follows [the eight-million frontier](https://github.com/eliottcassidy2000/math/blob/aa0658523d0cab5ccf483a7c4583e9875e23c787/research/gilbreath-eight-million-prime-cap-handoff-and-first-failure.md) and [the two reconstructed incoming faces](https://github.com/eliottcassidy2000/math/blob/c2469e9a70b25afb95d94de63ce0f9b876867a61/research/gilbreath-first-eight-million-frontier-overlapping-cones.md) forward, rather than rechecking the whole later row. Work on the truncated prefix ending at prime count k=5,418,143 (prime 93,688,303). A row position is labeled by the rank of the last prime in its cone. In these coordinates D(y)_j=|y_j−y_(j−1)|, so heat can move to the right or stay at the same label, but cannot move left.

At depth 161 supply cap four outside ranks k−4 and k, upper bounds six and eight respectively there, and raw heights mod four on the last six ranks:
```
rank offset  -5 -4 -3 -2 -1  0
height mod4   2  2  2  2  0  0
actual row    2  6  2  2  0  8
```
No exact magnitude read is needed beyond these upper bounds. At k−4 the height h∈{2,6} is flanked by two forced 2s, so its only possible hot children both have height |h−2|≤4. At k, let the preceding unmarked height be b∈{0,4}; the rightmost marked height is e∈{0,4,8}. The first update is |b−e|, and the next two predecessor heights at k−1 are both forced to 2 because the seed pair before b is (2,2). Thus the only way to stay above four after one step is b=0,e=8; the rightmost trace is then 8→8→6→4. All other cells are already cool after the first step, and the hot rightmost cell cannot create a second child in the truncated prefix. It follows that cap four at depth 164 is certified by the sparse envelope and six supplied residues. Three folds are sharp for this envelope, and for the actual prime row.

The first breaker ends at prime **93,688,193** (rank k−4); the second at **93,688,303** (rank k). Independent prime replay produces the right-edge strip:
```
161: 2 6 2 2 0 8
162: 2 4 4 0 2 8
163: 2 2 0 4 2 6
164: 2 0 2 4 2 4
```

## Why this can replace the global check

In left-aligned array indices, a super-cap cell at index i has possible children at i and i−1. More generally the hot set at a future row is contained in the union of these backward-index intervals from the initial hot set. To certify cap after s folds, inspect only those tubes, retaining the overlaps and any needed cold boundary data; passive cells cannot spontaneously exceed the cap. Here the boundary truncates k's tube to one rightmost cell per row. The actual left-wall neighborhood remains untouched during the three folds. With depth-161 initial off-wall values (0,0,0,0,0,2), the depth-164 initial values are (0,0,2), so the [cap-four wall criterion](https://github.com/eliottcassidy2000/math/blob/af327b694ff62e649212d1824721c5bbb4390e86/research/gilbreath_cap_four_five_million_prime_prefix_and_all_prefix_certificates.md) finishes the rest of this prefix. The old cap-four envelope outside the two marks follows from the first-failure frontier and the four new cone outputs. This does not presume that the rightmost defect remains rightmost if more primes are appended.

## Local replay, including all compatible band assignments

```js
function cone(){
const L=100000000, c=new Uint8Array((L>>1)+1),tail=[];let n=1;
for(let p=3;p*p<=L;p+=2)if(!c[p>>1])for(let j=p*p;j<=L;j+=2*p)c[j>>1]=1;
for(let p=3;p<=L;p+=2)if(!c[p>>1]){n++;if(n>=5418139-390)tail.push(p);if(n===5418143+390)break;}
const offset=5418139-390,x=tail.slice(1).map((p,i)=>p-tail[i]),rows={1:x};
for(let d=2;d<=220;d++)rows[d]=rows[d-1].slice(1).map((y,i)=>Math.abs(rows[d-1][i]-y));
const end=(d,i)=>offset+i+d;
const cells=(d,ends)=>ends.map(k=>rows[d][k-offset-d]);
const band=Array.from({length:20},(_,k)=>{const d=k+151;return [d,cells(d,Array.from({length:20},(_,e)=>5418130+e))]});
const maxLeft=Array.from({length:15},(_,k)=>{const d=k+158,n=rows[d].findIndex(v=>v>4);return [d,n<0?null:end(d,n),n<0?0:rows[d][n],Math.max(...rows[d])];});
const faces=[5418139,5418143].map(k=>({k,p:tail[k-offset],vals:Array.from({length:15},(_,j)=>{const d=161-j;return [d,cells(d,Array.from({length:j+1},(_,i)=>k-j+i))];})}));
return{offset,tail,band,maxLeft,faces};
}
const a=cone();
for(const d of [161,162,163,164])
  console.log(d,a.band.find(row=>row[0]===d)[1].slice(8,14));
for(const h of [2,6])for(const b of [0,4])for(const e of [0,4,8]){
  const row=[2,h,2,2,b,e];
  let x=row;
  for(let j=1;j<=3;j++){
    x=x.slice(1).map((v,i)=>Math.abs(v-x[i]));
    if(Math.max(...x.slice(0,-1))>4 || j===3 && x.at(-1)>4)
      throw Error(row);
  }
}
```
