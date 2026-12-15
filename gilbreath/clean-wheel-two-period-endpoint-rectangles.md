# Two periods separate clean entrance and exit tests on seven prime wheels

Use the [one-period clean/edit census](https://github.com/eliottcassidy2000/each-problem/blob/78a99b969e713d077edfb4e032d4f8c07999dfa0/gilbreath/wheel-eleven-clean-reset-versus-sparse-edits.md). Retain states (g,a) with a≠0. A transition at phase c+i sets h=g±(c+i) and v=a+h, and is legal if v≠0. All arithmetic is modulo p.

For p=11,13,17,19,23,29,31 at every entrance phase, after two periods the clean endpoint relation is a rectangle: each surviving entrance reaches each surviving exit. Two and three periods give the same *named* relation, and therefore every number of periods ≥2 gives that relation by Boolean composition. This two-period certificate fails on p=5 and 7.

For p=11, the one-period relation has 113,798 pairs across all phases. None are lost and 4,262 are gained after two periods. The 15,040 other ordered entrance/exit requests remain impossible at every full period. The surviving source counts by phase 0 to 10 are (110,110,110,110,110,110,110,110,108,108,100); the target counts are (90,98,98,100,100,100,100,100,100,100,100). Immediate examples of independent obstructions: if the opening phase is zero, a+g=0 kills both first moves. At every phase, an exit with a=g has no nonzero preceding label. An exit at phase zero also fails when a−2g=0, since its incoming gap cannot change at that step.

## Replay

Use the source bitset in each target column; at every move union all contributing columns. This checks identities of sets, not merely source counts. It does not establish the claim on untested primes, or permit clean resets through actual consecutive primes.

```js
function bank(p,c){
const m=p-1,N=p*m,mod=x=>(x%p+p)%p,idx=(g,a)=>m*g+a-1;
const step=(R,i)=>{const S=Array(N).fill(0n);
for(let g=0;g<p;g++)for(let a=1;a<p;a++)for(const e of[-1,1]){
 const h=mod(g+e*(c+i)),v=mod(a+h);
 if(v) S[idx(h,v)]|=R[idx(g,a)];
}return S;};
const eq=(R,S)=>R.every((x,i)=>x===S[i]);let R=Array.from({length:N},(_,j)=>1n<<BigInt(j));const out=[];
const bitCount=x=>x.toString(2).replace(/0/g,"").length;
for(let k=1;k<=3;k++){for(let i=1;i<=p;i++)R=step(R,i);const U=R.reduce((x,y)=>x|y,0n),T=R.filter(x=>x!==0n).length;out.push({T,s:bitCount(U),pairs:R.reduce((s,x)=>s+bitCount(x),0),rect:R.every(x=>!x||x===U),R});}
return {out,stable:eq(out[1].R,out[2].R)};}
let one=0,two=0;
for(const p of [5,7,11,13,17,19,23,29,31])for(let c=0;c<p;c++){
 const {out,stable}=bank(p,c);
 if(p<11){
   if(out[1].rect||stable)throw Error("small-wheel comparison");
 }else if(!out[1].rect||!stable)throw Error("rectangle or stabilization");
 if(p===11){
   if(out[0].R.some((r,i)=>r&~out[1].R[i]))throw Error("lost");
   one+=out[0].pairs; two+=out[1].pairs;
 }
}
if(one!==113798||two!==118060)throw Error([one,two]);
```
