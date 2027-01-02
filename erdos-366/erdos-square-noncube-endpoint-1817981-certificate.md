# #366: independent entire noncube-square subbank, 17 final linear witnesses

Continuing the [pure-cube row projection](https://github.com/eliottcassidy2000/each-problem/commit/70afa829f0542470e1060aa8201667f351940a08), check the exact [Nam–Nam Predecessors200 finite premise](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/FinishDirect.lean#L11) for every remaining candidate with square cube-full endpoint. This is a smaller independent branch certificate, not a full standalone proof.

If A=x³y⁴z⁵ is square and yz is squarefree, parity forces x=z w². Thus A=R² with R=w³y²z⁴ and the exact cutoff is w^12 y^11 z^22<=2^200. Exclude y=z=1 (already checked in the pure-cube row). Conversely every positive integral w,y,z with squarefree yz and this inequality gives a candidate in the square subbank. Its count is 1,817,981 across 247,372 rows of y,z, using closed integer-root enumeration.

If R²−1 is powerful, the odd parts of R−1 and R+1 are BOTH powerful, since their gcd divides 2. The shared prime 2 can safely be stripped from both: R even gives two odd factors, R odd gives a product divisible by 8. The exact tested bound R<=2^50 follows also from A² y³z⁶<=2^200. Each odd part is at most 2^50+1<1025^5 so testing odd primes through 1024, rejecting valuation one and stripping all other powers, leaves a residual with at most four prime factors counting multiplicity. It is powerful iff square or cube (including 1). All operations are exact.

Replay: 1,817,981 candidates, 416,508 residual power tests, just 17 surviving the left odd-part test, and NONE surviving the right. Every right rejection has a literal odd prime of exponent one, even the residual 192099601=5741*33461. Table (w,y,z; R; right witness):

```
1 3 1       9             5
3 3 1       243           61
1 17 1      289           5
1 26 1      676           677
2 39 1      12168         43
5 61 1      465125        3
1 485 1     235225        337
1 577 1     332929        5
1 1351 1    1825201       29
1 3363 1    11309769      5
1 19601 1   384199201     5741
1 24335 1   592192225     821
2 26041 1   5425069448    3
1 70226 1   4931691076    29
1 114243 1  13051463049   29
1 11 3      9801          29
3 323 3     228167523     13
```

This completes the whole square noncube subbank with a different factorization-based test than the source cubic-row search. Together with the prior pure cube row, it independently checks 10,824,457,389 of the 21,526,908,667 cases (the intersection is deliberately excluded here). The remaining noncube nonsquare input count is 10,702,451,278. No claim of kernel replay for those or the analytic premise.

## Exact reproduction

```js
const lim=2n**200n,maxR=2n**50n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const root=(n,e)=>{
 let x=BigInt(Math.floor(Number(n)**(1/e)));
 while(x**BigInt(e)>n)x--;
 while((x+1n)**BigInt(e)<=n)x++;
 return x;
};
if(root(lim,11)!==297353n||1025n**5n<=maxR+1n)throw Error("bounds");
const sf=new Uint8Array(297354);sf.fill(1);sf[0]=0;
for(let p=2;p*p<sf.length;p++)for(let i=p*p;i<sf.length;i+=p*p)sf[i]=0;
let ps=[],sieve=new Uint8Array(1025);
for(let p=2;p<=1024;p++){
 if(sieve[p])continue;if(p>2)ps.push(p);
 for(let q=p*p;q<=1024;q+=p)sieve[q]=1;
}
let count=0,rows=0,stats=0,survivors=[];
function check(x){
 while(x%2===0)x/=2;
 for(let p of ps){
  if(x%p)continue;
  x/=p;if(x%p)return p;
  while(x%p===0)x/=p;
 }
 stats++;let n=BigInt(x);
 return (root(n,2)**2n===n||root(n,3)**3n===n)?0:-x;
}
for(let z=1;BigInt(z)**22n<=lim;z++){
 if(!sf[z])continue;
 let maxy=Number(root(lim/(BigInt(z)**22n),11));
 for(let y=1;y<=maxy;y++){
  if(!sf[y]||gcd(y,z)!==1||y===1&&z===1)continue;
  let W=Number(root(lim/(BigInt(y)**11n*BigInt(z)**22n),12));rows++;
  for(let w=1;w<=W;w++){
   count++;let R=w*w*w*y*y*z*z*z*z;
   if(!Number.isSafeInteger(R)||BigInt(R)>maxR)throw Error("range");
   if(check(R-1)===0)survivors.push({w,y,z,R,right:check(R+1)});
  }
 }
}
if(count!==1817981||rows!==247372||stats!==416508||survivors.length!==17||survivors.some(s=>s.right===0))throw Error("counts");
for(const s of survivors){
 let p=s.right>0?s.right:5741;
 if((s.R+1)%p||((s.R+1)/p)%p===0)throw Error("bad witness");
 for(let q=2;q*q<=p;q++)if(p%q===0)throw Error("nonprime");
}
console.log({count,rows,stats,survivors});
```

Number arithmetic is exact because the factors R±1 and intermediate nonnegative products are at most 2^50+1; BigInt root corrections supply exact comparisons. The squares/cubes residual argument is identical in logical shape to the source search, but the split linear factors greatly simplify replay.

Archive connections: [separate return chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [boundary prime divisor order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), and [marked norm bounds](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a). The parallel current class-field norm probes concern primitive sign-flips across coprime prime blocks; here separating the two literal linear factors similarly isolates only one shared valuation. No Sierpiński prime occurrence follows.
