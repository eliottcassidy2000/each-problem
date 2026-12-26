# Exact two-band runner grid cover via folded doubling cycles

Use a common marked runner grid as in the [literal-mask compiler](https://github.com/eliottcassidy2000/each-problem/commit/676658d3f347ed96280157e8554bb8611d4a52db). Take distinct odd primes c,q, all outside owner orders equal to c, and all (q−1)/2 reflected base numerators admitted by the anchors. Set D=cq and assume the closed bad band on this grid is exactly 0, ±1, ±2 modulo D. This is only a finite-grid test.

The lifts of all admitted numerators are one representative per antipodal pair not divisible by q. They consist of a special block of (q−1)/2 multiples of c and a unit bank of size U=(c−1)(q−1)/2. An allowable owner multiplier u is prime to c. If q divides u its bad mask is exactly the special block, since nonzero multiples of q cannot be ±1 or ±2. Otherwise u is a unit and its mask is exactly the two signed classes [u^(-1)] and [2u^(-1)] in (Z/D)^×/{±1}. The available ordinary owner masks are thus the edges of the folded doubling cycles. Their common length s is the least positive exponent with 2^s≡±1 mod D, and there are C=U/s cycles.

To cover every mark requires exactly 1+C ceil(s/2) owners, allowing separate owners to choose coincident residues as in the relaxed grid test. More generally with k ordinary owner masks the largest number L(k) of covered unit vertices is 2 min(k,C floor(s/2)) plus min(C,max(0,k−C floor(s/2))) when s is odd, and no extra term when s is even. Indeed up to floor(s/2) edges per cycle can cover two new vertices each, and an odd cycle then has just one remaining vertex. This also gives an exact optimum for k total owners: max(L(k),(q−1)/2+L(k−1)) for k≥1.

## Example at margin 2/25

Take c=3,q=11 and any six distinct anchors in 1,...,10. All five base numerators 1,...,5 are admitted, because the minimum nonzero normalized residue is 1/11>2/25. Also floor(2D/25)=2. Here 2^5≡−1 modulo 33, with no smaller signed return. Thus the ordinary bank is two disjoint 5-cycles, plus the separate block of five marks. Six owners have scalar capacity 30 on 15 marks but cover at most **14**; seven are necessary and sufficient. The exact maxima with one through seven owners are 5,7,9,11,13,14,15. In contrast to the radius-one singleton example, the loss is caused by the odd cycles of a literal pair bank.

```js
const D=33,c=3,q=11,Y=[];
for(let j=0;j<c;j++)for(let a=1;a<=5;a++)Y.push(a+q*j);
const masks=new Set();
for(let u=0;u<D;u++)if(u%c){
 let b=0;
 Y.forEach((v,j)=>{const z=u*v%D;if(Math.min(z,D-z)<=2)b|=1<<j;});
 masks.add(b);
}
let live=new Set([0]),out=[];
for(let k=1;k<=7;k++){
 const next=new Set();
 for(const a of live)for(const b of masks)next.add(a|b);
 live=next;let best=0;
 for(let b of live){let m=0;while(b){b&=b-1;m++;}best=Math.max(best,m);}
 out.push(best);
}
if(String(out)!=="5,7,9,11,13,14,15")throw Error("mask census");
console.log(out);
```
