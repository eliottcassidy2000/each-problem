# Transfer 215–217: pair footprints do not determine the cubic correction, even for circulants

Archive inputs:
- [S67e](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) compares finite Fibonacci resonance and Hamilton counts. Here keep a walk correction separate from a statement about Hamilton extremizers.
- [S68](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) asks whether difference-set coverage tracks path-homology anomalies. The test below instead keeps all four pair-overlap sizes, without asserting a homology implication.
- [S69](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) uses the elementary symmetric Fourier coordinates as a finite-order profile. The loss here happens before that whole spectrum is supplied.

On Z/13, orient i -> j when j-i belongs to S. The two choices S={2,7,8,9,10,12} and S'={1,2,4,7,8,10} are skew transversals. They have exactly the same full ordered triangle-pair intersection histogram for sizes 0,1,2,3: (3458,4004,728,91). The mean row sum of B is 53 on either board, but translations need not act transitively on triangles. The row-square sums W are 255801 and 255671; the traces of B^3 are 165841 and 166153. The triple corrections are 902343 and 901290, a difference of 1053.

Using the [connected-overlap formula](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), the wanted triple contribution is (3/2)(3W−tr(B^3)). Width-by-width masking below verifies minimality among circulant tournaments of odd order through 13. In particular it compares the contribution, not the trace B^3 in isolation. Like the [two-slot wedge result](https://github.com/eliottcassidy2000/each-problem/commit/21204c250ab86d4e6933094f682b87436342b8a1), this forces a distinction between a named pair bank and its unmarked counts. It does not claim that a named triangle-pair bank is insufficient: that bank supplies B itself.

```js
function census(n,s){
  const m=(n-1)/2;
  const arc=(i,j)=>{ const d=(j-i+n)%n;
    return d<=m?(s>>(d-1)&1):1-(s>>(n-d-1)&1); };
  const C=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)
    if(arc(i,j)===arc(j,k)&&arc(i,j)===arc(k,i))C.push((1<<i)|(1<<j)|(1<<k));
  const mult=[0,0,0,0];
  const pop=x=>{let v=0;for(;x;x&=x-1)v++;return v};
  const lists=C.map(x=>C.filter(y=>{const r=pop(x&y);mult[r]++;return r>0}));
  const W=lists.reduce((a,r)=>a+r.length**2,0);
  const K=lists.reduce((a,r)=>a+r.reduce((b,x)=>b+r.filter(y=>x&y).length,0),0);
  return {key:mult.join(),W,K,L:3*(3*W-K)/2};
}
```

Minimality replay (append inside the same script):
```js
for(let n=3;n<=13;n+=2){const seen=new Map();let hit=false;
  for(let s=0;s<1<<((n-1)/2);s++){
    const {key,L}=census(n,s);
    if(seen.has(key)&&seen.get(key)!==L)hit=true;
    seen.set(key,L);
  }
  if(hit!==(n===13))throw Error(n);
}
if(census(13,2).L-census(13,11).L!==1053)throw Error("gap");
```
