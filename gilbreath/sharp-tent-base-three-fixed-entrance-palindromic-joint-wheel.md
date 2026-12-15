# A fixed entrance and palindromic tail on the joint 15015 wheel

In the sharp tent family, let q≥2 be the width parameter and let the scale s be divisible by 3 and coprime to 5005. All widths admit a single tape that simultaneously avoids zero at 3,5,7,11,13 while the **first half-gap is zero modulo 15015** and the **first label is s modulo 5005** (and arbitrary nonzero modulo 3). At widths q≥43 the tape can be chosen palindromic, with the sum of reflected labels zero modulo 5005. Normalizing the entrance to 1 makes the clock independent of the exponent in s=3^e.

The [joint five-wheel theorem](https://github.com/eliottcassidy2000/each-problem/blob/d226846c170f324f731564dec978ef5358690a3d/gilbreath/sharp-tent-base-three-joint-wheel-15015-all-widths.md) allowed variable entrance and translation. Here the same two fixed residue constraints work for every width, while the sign word still depends on width. This is local admissibility, not the existence of a consecutive-prime packet.

On M=5005 normalize by s, set the half-gap translation to zero, and write (v,t) for the current half-gap and last label after the current gap. The first two equal half-gaps are both zero, so the forward set at parameter zero is the singleton (0,1). The update for increment j sends (v±j,t) to (v,t+2v), retaining only unit labels. This is a shift of a row bitset; hence a full return can be checked without storing words. At a center state (v,t), reflecting the rising gaps reverses the differences. Paired labels then sum to 2(t−v), since the central gap of size 2v is counted twice in the label sum formula. Thus the zero-sum palindromic test is exactly the single diagonal bit t=v. No terminal-sign search is needed on this branch.

The full fixed-entrance frontier at step 5005 equals the full frontier at step 10010. This is literal set equality; identical cardinalities alone would not identify the action of the next increment. Since increments depend only on the time modulo 5005, the replay covers the whole future. There are 1,384 candidate diagonal states at each return. The only widths q≥2 where this particular palindrome test fails are 3, 4, 5, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 31, 32, 33, 34, 35, 37, 39, 42.

To complete the small exceptional widths, let H be the rising frontier with the same zero half-gap translation and an arbitrary unit entrance. It is invariant under (v,t)↦(−v,−t). A reflected right half ending at the shared center must have center label 2v−t in row v, equivalently t in the shift by 2v of row −v of H. The intersection with the restricted frontier F is therefore an exact witness test retaining the required *first* label. The replay verifies it at all widths 2,…,200. The final label need not be prescribed.

For the inactive 3-wheel pick the first label nonzero, since s and the first half-gap are divisible by 3. A sufficiently large positive multiple of 15015 for the first half-gap makes any chosen sign tape positive over the integers without affecting the proof. The first label may then be any sufficiently large odd positive representative of the prescribed residue classes. The congruence calculation cannot force these actual labels to be prime.

```js
function fixed(P,ps,B){
 const one=1n,mask=(one<<BigInt(P))-one;
 let units=0n;for(let j=P-1;j>=0;j--)units=(units<<one)|BigInt(+ps.every(p=>j%p));
 const bit=Array.from({length:P},(_,v)=>one<<BigInt(v)), sh=bit.map((_,v)=>BigInt(2*v%P)),rt=sh.map(x=>BigInt(P)-x);
 let F=new Array(P).fill(0n),G=F.slice(),bad=[],prev=null,eq=0,counts=[];
 F[0]=2n;
 for(let j=1;j<=B;j++){
  const h=j%P;let hit=false;for(let v=0;v<P;v++){
   let a=v+h,b=v-h;if(a>=P)a-=P;if(b<0)b+=P;
   const x=F[a]|F[b];G[v]=x?(((x<<sh[v])|(x>>rt[v]))&mask&units):0n;
   if(!hit&&(G[v]&bit[v]))hit=true;
  }
  if(j>=2&&!hit)bad.push(j);
  if(j%P===0){counts.push([j,G.filter((z,v)=>z&bit[v]).length]);if(prev&&G.every((x,i)=>x===prev[i])){eq=j;break;}prev=G.slice();}
  [F,G]=[G,F];
 }
 return {bad,eq,counts};
}
function early(P,ps,B){
 const one=1n,mask=(one<<BigInt(P))-one;
 let U=0n;for(let j=P-1;j>=0;j--)U=(U<<one)|BigInt(+ps.every(p=>j%p));
 const sh=Array.from({length:P},(_,v)=>BigInt(2*v%P)),rt=sh.map(x=>BigInt(P)-x);
 const rot=(x,v)=>((x<<sh[v])|(x>>rt[v]))&mask;
 let F=Array(P).fill(0n),G=F.slice(),H=F.slice(),I=F.slice(),bad=[]; F[0]=2n;H[0]=U;
 for(let j=1;j<=B;j++){
  const h=j%P;
  for(let v=0;v<P;v++){
   let a=v+h,b=v-h;if(a>=P)a-=P;if(b<0)b+=P;
   G[v]=rot(F[a]|F[b],v)&U; I[v]=rot(H[a]|H[b],v)&U;
  }
  if(j>=2&&!G.some((x,v)=>x&rot(I[(P-v)%P],v)))bad.push(j);
  [F,G]=[G,F];[H,I]=[I,H];
 }
 return bad;
}
const ps=[5,7,11,13], a=fixed(5005,ps,10010);
if(a.eq!==10010||String(a.counts)!=="5005,1384,10010,1384"||
   String(a.bad)!=="3,4,5,7,8,9,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,31,32,33,34,35,37,39,42"||
   early(5005,ps,200).length)throw Error("fixed five-wheel replay");
```
